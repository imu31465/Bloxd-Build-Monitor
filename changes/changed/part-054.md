# Changed — Bundle Modifications Report (Part 054 / 134)

- **Updated at**: `2026-12-02T20:23 JST`
- **Part**: `54 / 134` (**250** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 053](part-053.md) · [Part 055 →](part-055.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/299.js` (pvr3rl.a3e107be → e4gpbt.0c8acc4d · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/299.js` (351 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a)

#### 45. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L1720-L1724` → after: `L930-L942`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR930) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L930-L942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L930-L942) · [Before (L1720-L1724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L1720-L1724)

```diff
-       enumerable: !0,
-       configurable: !0
-     }), Object.defineProperty(hF.b.prototype, "loadingUIBackgroundColor", {
-       set: function(FF) {
-         this.loadingScreen.loadingUIBackgroundColor = FF
+       Bp = /^\s*(.*?)(?:\((.*?)\))?(?:^|@)?((?:[-a-z]+)?:\/.*?|\[native code\]|[^@]*(?:bundle|\d+\.js)|\/[\w\-. /=]+)(?::(\d+))?(?::(\d+))?\s*$/i,
+       Qp = /(\S+) line (\d+)(?: > eval line \d+)* > eval/i,
+       op = (VV, XV) => {
+         const PV = Bp.exec(VV);
+         if (PV) {
+           if (PV[3] && PV[3].indexOf(" > eval") > -1) {
+             const VV = Qp.exec(PV[3]);
+             VV && (PV[1] = PV[1] || "eval", PV[3] = VV[1], PV[4] = VV[2], PV[5] = "")
+           }
+           let VV = PV[3],
+             tV = PV[1] || "?";
+           return [tV, VV] = ap(tV, VV), dp(XV, VV, tV, PV[4] ? +PV[4] : void 0, PV[5] ? +PV[5] : void 0)
+         }
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L1726-L1848` → after: `L944-L963`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR944) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L944-L963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L944-L963) · [Before (L1726-L1848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L1726-L1848)

```diff
-       enumerable: !0,
-       configurable: !0
-     })), (0, pF(42768).b)();
-     let OF = !1;
-     OF || (OF = !0, hF.b.prototype.getInputElement = function() {
-       return this._renderingCanvas
-     }, hF.b.prototype.getDepthFunction = function() {
-       return this._depthCullingState.depthFunc
-     }, hF.b.prototype.setDepthFunction = function(FF) {
-       this._depthCullingState.depthFunc = FF
-     }, hF.b.prototype.setDepthFunctionToGreater = function() {
-       this.setDepthFunction(516)
-     }, hF.b.prototype.setDepthFunctionToGreaterOrEqual = function() {
-       this.setDepthFunction(518)
-     }, hF.b.prototype.setDepthFunctionToLess = function() {
-       this.setDepthFunction(513)
- ... (107 more removed lines; see GitHub link above)
+       hp = /\(error: (.*)\)/;
+ 
+     function qp(VV, XV) {
+       return VV.filename === XV.filename && VV.function === XV.function && VV.module === XV.module && VV.lineno === XV.lineno && VV.colno === XV.colno
+     }
+ 
+     function Gp(VV) {
+       for (let XV = 1; 10 >= XV; XV++) {
+         const PV = VV.length - 2 * XV;
+         if (0 > PV) break;
+         let tV = !0;
+         for (let pV = 0; XV > pV; pV++)
+           if (!qp(VV[PV + pV], VV[PV + XV + pV])) {
+             tV = !1;
+             break
+           } if (tV) {
+ ... (4 more added lines; see GitHub link above)
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L1885-L1911` → after: `L968-L972`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR968) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L968-L972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L968-L972) · [Before (L1885-L1911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L1885-L1911)

```diff
-     class KF {
-       constructor(FF) {
-         this._samples = new Array(FF), this.reset()
-       }
-       add(FF) {
-         let jF;
-         if (this.isSaturated()) {
-           const FF = this._samples[this._pos];
-           jF = FF - this.average, this.average -= jF / (this._sampleCount - 1), this._m2 -= jF * (FF - this.average)
-         } else this._sampleCount++;
-         jF = FF - this.average, this.average += jF / this._sampleCount, this._m2 += jF * (FF - this.average), this.variance = this._m2 / (this._sampleCount - 1), this._samples[this._pos] = FF, this._pos++, this._pos %= this._samples.length
-       }
-       history(FF) {
-         if (FF >= this._sampleCount || FF >= this._samples.length) return 0;
-         const jF = this._wrapPosition(this._pos - 1);
-         return this._samples[this._wrapPosition(jF - FF)]
- ... (11 more removed lines; see GitHub link above)
+ 
+     function Jp(VV, XV) {
+       const PV = XV.start + XV.length,
+         tV = Rp(VV, XV);
+       tV && VV.splice(PV + tV === VV.length ? PV : XV.start, tV)
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L1919-L1977` → after: `L975-L978`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR975) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L975-L978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L975-L978) · [Before (L1919-L1977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L1919-L1977)

```diff
-     function lF(FF) {
-       const jF = function(FF) {
-         if (!(0, iF.g)() || !document.body) return null;
-         const jF = document.createElement("span");
-         jF.textContent = "Hg", jF.style.font = FF;
-         const pF = document.createElement("div");
-         pF.style.display = "inline-block", pF.style.width = "1px", pF.style.height = "0px", pF.style.verticalAlign = "bottom";
-         const HF = document.createElement("div");
-         let oF, vF;
-         HF.style.whiteSpace = "nowrap", HF.appendChild(jF), HF.appendChild(pF), document.body.appendChild(HF);
-         try {
-           vF = pF.getBoundingClientRect().top - jF.getBoundingClientRect().top, pF.style.verticalAlign = "baseline", oF = pF.getBoundingClientRect().top - jF.getBoundingClientRect().top
-         } finally {
-           document.body.removeChild(HF)
-         }
-         const WF = {
- ... (43 more removed lines; see GitHub link above)
+     function Np(VV, XV) {
+       let PV = XV.start;
+       for (; PV > 0 && qp(VV[PV - 1], VV[PV - 1 + XV.length]);) PV--;
+       return XV.start - PV
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L1980-L1981` → after: `L981-L985`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR981) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L981-L985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L981-L985) · [Before (L1980-L1981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L1980-L1981)

```diff
-     function sF(FF) {
-       return Number.isFinite(FF.ascent) && Number.isFinite(FF.height) && Number.isFinite(FF.descent) && FF.height > 0
+     function Rp(VV, XV) {
+       const PV = XV.start + XV.length;
+       let tV = PV;
+       for (; VV.length > tV && qp(VV[tV], VV[tV - XV.length]);) tV++;
+       return tV - PV
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L1984-L1990` → after: `L988-L992`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR988) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L988-L992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L988-L992) · [Before (L1984-L1990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L1984-L1990)

```diff
-     function ZF(FF) {
-       if (FF.requestPointerLock) {
-         const jF = FF.requestPointerLock();
-         jF instanceof Promise ? jF.then((() => {
-           FF.focus()
-         })).catch((() => {})) : FF.focus()
-       }
+     function Mp(VV, XV) {
+       const PV = XV[0];
+       let tV = VV.length - (PV ? Np(VV, PV) : 0);
+       for (const pV of XV) tV -= Rp(VV, pV);
+       return tV
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L1992-L2134` → after: `L994-L999`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR994) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L994-L999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L994-L999) · [Before (L1992-L2134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L1992-L2134)

```diff
-     var yF = pF(42759),
-       JF = pF(42701),
-       RF = pF(42768),
-       DF = pF(42775);
-     class hF extends vF.ThinEngine {
-       static get NpmPackage() {
-         return gF.b.NpmPackage
-       }
-       static get Version() {
-         return gF.b.Version
-       }
-       static get Instances() {
-         return oF.e.Instances
-       }
-       static get LastCreatedEngine() {
-         return oF.e.LastCreatedEngine
- ... (127 more removed lines; see GitHub link above)
+ 
+     function Ap(VV, XV, PV) {
+       for (let tV = 0; VV.length > tV; tV++) {
+         const pV = VV[(XV + tV) % VV.length],
+           fV = VV[(PV + tV) % VV.length];
+         if (pV !== fV) return fV > pV
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L2136-L2191` → after: `L1001-L1005`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR1001) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L1001-L1005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L1001-L1005) · [Before (L2136-L2191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L2136-L2191)

```diff
-       _deletePipelineContext(FF) {
-         const jF = FF;
-         jF && jF.program && jF.transformFeedback && (this.deleteTransformFeedback(jF.transformFeedback), jF.transformFeedback = null), super._deletePipelineContext(FF)
-       }
-       createShaderProgram(FF, jF, pF, HF, oF) {
-         let vF = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null;
-         oF = oF || this._gl, this.onBeforeShaderCompilationObservable.notifyObservers(this);
-         const WF = super.createShaderProgram(FF, jF, pF, HF, oF, vF);
-         return this.onAfterShaderCompilationObservable.notifyObservers(this), WF
-       }
-       _createShaderProgram(FF, jF, pF, HF) {
-         let oF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
-         const vF = HF.createProgram();
-         if (FF.program = vF, !vF) throw new Error("Unable to create program");
-         if (HF.attachShader(vF, jF), HF.attachShader(vF, pF), this.Ys > 1 && oF) {
-           const jF = this.createTransformFeedback();
- ... (40 more removed lines; see GitHub link above)
+       return !1
+     }
+     var yp = class {
+         match(VV) {
+           return this.isDOMException(VV) || this.isDOMError(VV)
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L2193-L2214` → after: `L1007-L1083`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR1007) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L1007-L1083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L1007-L1083) · [Before (L2193-L2214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L2193-L2214)

```diff
-       }
-       wrapWebGLTexture(FF) {
-         let jF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
-           pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 3,
-           oF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
-           vF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0;
-         const WF = new qF.d(FF, this._gl),
-           tF = new HF.d(this, 15, !0);
-         return tF._hardwareTexture = WF, tF.baseWidth = oF, tF.baseHeight = vF, tF.width = oF, tF.height = vF, tF.isReady = !0, tF.useMipMaps = jF, this.updateTextureSamplingMode(pF, tF), tF
-       }
-       updateWrappedWebGLTexture(FF, jF) {
-         if (15 !== FF.source) throw new Error("updateWrappedWebGLTexture: target InternalTexture was not produced by wrapWebGLTexture.");
-         for (const HF of this._renderTargetWrapperCache)
-           if (HF.textures?.includes(FF)) {
-             if (HF.isMulti) throw new Error("updateWrappedWebGLTexture: wrapped texture is part of a multi render-target; not supported. Dispose and re-wrap.");
-             if (HF._depthStencilTexture) throw new Error("updateWrappedWebGLTexture: wrapped texture's render-target wrapper has a depth/stencil texture; not supported. Dispose and re-wrap.")
- ... (6 more removed lines; see GitHub link above)
+         coerce(VV, XV) {
+           const PV = EP(VV.stack);
+           return {
+             type: this.getType(VV),
+             value: this.getValue(VV),
+             stack: PV ? VV.stack : void 0,
+             cause: VV.cause ? XV.next(VV.cause) : void 0,
+             synthetic: !1
+           }
+         }
+         getType(VV) {
+           return this.isDOMError(VV) ? "DOMError" : "DOMException"
+         }
+         getValue(VV) {
+           const XV = VV.name || (this.isDOMError(VV) ? "DOMError" : "DOMException");
+           return VV.message ? `${XV}: ${VV.message}` : XV
+ ... (61 more added lines; see GitHub link above)
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L2216-L2221` → after: `L1085-L1087`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR1085) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L1085-L1087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L1085-L1087) · [Before (L2216-L2221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L2216-L2221)

```diff
-             vF = HF.samples,
-             WF = vF > 1;
-           oF._framebuffer && pF.deleteFramebuffer(oF._framebuffer), !WF && oF._depthStencilBuffer && (pF.deleteRenderbuffer(oF._depthStencilBuffer), oF._depthStencilBuffer = null);
-           const tF = this._currentFramebuffer,
-             KF = pF.createFramebuffer();
-           this._bindUnboundFramebuffer(KF), pF.framebufferTexture2D(pF.FRAMEBUFFER, pF.COLOR_ATTACHMENT0, pF.TEXTURE_2D, jF, 0), WF || (oF._depthStencilBuffer = this._setupFramebufferDepthAttachments(HF._generateStencilBuffer, HF._generateDepthBuffer, HF.width, HF.height)), this. … [truncated]
+             pV = null !== (XV = tV.lineno) && void 0 !== XV ? XV : 0,
+             fV = null !== (PV = tV.colno) && void 0 !== PV ? PV : 0;
+           if (EP(tV.filename) && 0 !== tV.filename.length && 0 !== pV) return `Error\n    at ${tV.filename}:${pV}:${fV}`
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L2224-L2268` → after: `L1095-L1103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR1095) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L1095-L1103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L1095-L1103) · [Before (L2224-L2268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L2224-L2268)

```diff
-       _uploadImageToTexture(FF, jF) {
-         let pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
-           HF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
-         const oF = this._gl,
-           vF = this._getWebGLTextureType(FF.type),
-           WF = this._getInternalFormat(FF.format),
-           tF = this._getRGBABufferInternalSizedFormat(FF.type, WF),
-           KF = FF.isCube ? oF.TEXTURE_CUBE_MAP : oF.TEXTURE_2D;
-         this._bindTextureDirectly(KF, FF, !0), this._unpackFlipY(FF.invertY);
-         let zF = oF.TEXTURE_2D;
-         FF.isCube && (zF = oF.TEXTURE_CUBE_MAP_POSITIVE_X + pF), oF.texImage2D(zF, HF, tF, WF, vF, jF), this._bindTextureDirectly(KF, null, !0)
-       }
-       updateTextureComparisonFunction(FF, jF) {
-         if (1 === this.Ys) return void CF.e.Error("WebGL 1 does not support texture comparison.");
-         const pF = this._gl;
-         FF.isCube ? (this._bindTextureDirectly(this._gl.TEXTURE_CUBE_MAP, FF, !0), 0 === jF ? (pF.texParameteri(pF.TEXTURE_CUBE_MAP, pF.TEXTURE_COMPARE_FUNC, 515), pF.texParameteri(pF.TEXTURE_CUBE_MAP, pF.TEXTURE_COMPARE_MODE, pF.NONE)) : (pF.texParameteri(pF.TEXTURE_CUBE_MAP, pF … [truncated]
- ... (29 more removed lines; see GitHub link above)
+       coerce(VV, XV) {
+         var PV;
+         const [tV, pV] = this.getInfos(VV);
+         return {
+           type: null != tV ? tV : "Error",
+           value: null != pV ? pV : VV,
+           stack: null === (PV = XV.syntheticException) || void 0 === PV ? void 0 : PV.stack,
+           synthetic: !0
+         }
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L2270-L2276` → after: `L1105-L1109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR1105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L1105-L1109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L1105-L1109) · [Before (L2270-L2276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L2270-L2276)

```diff
-       dispose() {
-         this.hideLoadingUI?.(), this._rescalePostProcess && this._rescalePostProcess.dispose(),
-           function(FF, jF) {
-             1 === oF.e.Instances.length && gF.b.audioEngine && (gF.b.audioEngine.dispose(), gF.b.audioEngine = null);
-             const pF = FF.getHostWindow();
-             pF && "function" === typeof pF.removeEventListener && (pF.removeEventListener("blur", FF._onBlur), pF.removeEventListener("focus", FF._onFocus)), jF && (jF.removeEventListener("focus", FF._onCanvasFocus), jF.removeEventListener("blur", FF._onCanvasBlur), jF.removeEven … [truncated]
-           }(this, this._renderingCanvas), super.dispose()
+       getInfos(VV) {
+         let XV = "Error",
+           PV = VV;
+         const tV = VV.match(mp);
+         return tV && (XV = tV[1], PV = tV[2]), [XV, PV]
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L2279-L2422` → after: `L1124-L1165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR1124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L1124-L1165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L1124-L1165) · [Before (L2279-L2422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L2279-L2422)

```diff
-     hF.ALPHA_DISABLE = 0, hF.ALPHA_ADD = 1, hF.ALPHA_COMBINE = 2, hF.ALPHA_SUBTRACT = 3, hF.ALPHA_MULTIPLY = 4, hF.ALPHA_MAXIMIZED = 5, hF.ALPHA_ONEONE = 6, hF.ALPHA_PREMULTIPLIED = 7, hF.ALPHA_PREMULTIPLIED_PORTERDUFF = 8, hF.ALPHA_INTERPOLATE = 9, hF.ALPHA_SCREENMODE = 10, hF.D … [truncated]
-   },
-   42800: (FF, jF, pF) => {
-     pF.d(jF, {
-       e: () => oF
-     });
-     var HF = pF(42757);
-     class oF {
-       get depthStencilTexture() {
-         return this._depthStencilTexture
-       }
-       setDepthStencilTexture(FF) {
-         (!(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1]) && this._depthStencilTexture && this._depthStencilTexture.dispose(), this._depthStencilTexture = FF, this._generateDepthBuffer = this._generateStencilBuffer = this._depthStencilTextureWithStencil = !1, F … [truncated]
-       }
-       get depthStencilTextureWithStencil() {
-         return this._depthStencilTextureWithStencil
- ... (128 more removed lines; see GitHub link above)
+     var tf = class {
+         match(VV) {
+           return "object" == typeof VV && null !== VV
+         }
+         coerce(VV, XV) {
+           var PV, tV;
+           const pV = this.getErrorPropertyFromObject(VV);
+           return pV ? XV.apply(pV) : {
+             type: this.getType(VV),
+             value: this.getValue(VV),
+             stack: null !== (PV = this.getStack(VV)) && void 0 !== PV ? PV : null === (tV = XV.syntheticException) || void 0 === tV ? void 0 : tV.stack,
+             level: this.isSeverityLevel(VV.level) ? VV.level : "error",
+             synthetic: !0
+           }
+         }
+         getType(VV) {
+ ... (26 more added lines; see GitHub link above)
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L2424-L2452` → after: `L1167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR1167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L1167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L1167) · [Before (L2424-L2452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L2424-L2452)

```diff
-               WF.push(pF.samplingMode), tF.push(pF.type), KF.push(pF.format);
-               void 0 !== iF[pF.uniqueId] ? (zF.push(-1), gF.push(0)) : (iF[pF.uniqueId] = FF, pF.is2DArray ? (zF.push(35866), gF.push(pF.depth)) : pF.isCube ? (zF.push(34067), gF.push(0)) : pF.is3D ? (zF.push(32879), gF.push(pF.depth)) : (zF.push(3553), gF.push(0))), this._faceIn … [truncated]
-             }
-             const lF = {
-                 samplingModes: WF,
-                 generateMipMaps: jF[0].generateMipMaps,
-                 generateDepthBuffer: this._generateDepthBuffer,
-                 generateStencilBuffer: this._generateStencilBuffer,
-                 generateDepthTexture: pF,
-                 depthTextureFormat: oF,
-                 types: tF,
-                 formats: KF,
-                 GKF: HF,
-                 targetTypes: zF,
-                 faceIndex: CF,
-                 layerIndex: qF,
- ... (13 more removed lines; see GitHub link above)
+               if (vP(PV)) return PV
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L2455-L2464` → after: `L1177-L1190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR1177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L1177-L1190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L1177-L1190) · [Before (L2455-L2464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L2455-L2464)

```diff
-         } else {
-           const jF = {};
-           if (jF.generateDepthBuffer = this._generateDepthBuffer, jF.generateMipMaps = this.texture?.generateMipMaps ?? !1, jF.generateStencilBuffer = this._generateStencilBuffer, jF.samplingMode = this.texture?.samplingMode, jF.type = this.texture?.type, jF.format = this.texture … [truncated]
-           else {
-             const pF = {
-               width: this.width,
-               height: this.height,
-               layers: this.is2DArray || this.is3D ? this.texture?.depth : void 0
-             };
-             FF = this._engine.createRenderTargetTexture(pF, jF)
+         }
+       },
+       pf = class {
+         match(VV) {
+           return DP(VV)
+         }
+         coerce(VV, XV) {
+           var PV;
+           const tV = VV.constructor.name;
+           return {
+             type: tV,
+             value: `${tV} captured as exception with keys: ${Pf(VV)}`,
+             stack: null === (PV = XV.syntheticException) || void 0 === PV ? void 0 : PV.stack,
+             synthetic: !0
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L2468-L2482` → after: `L1193-L1204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR1193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L1193-L1204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L1193-L1204) · [Before (L2468-L2482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L2468-L2482)

```diff
-         return FF
-       }
-       _swapRenderTargetWrapper(FF) {
-         if (this._textures && FF._textures)
-           for (let jF = 0; jF < this._textures.length; ++jF) this._textures[jF]._swapAndDie(FF._textures[jF], !1), FF._textures[jF].isReady = !0;
-         this._depthStencilTexture && FF._depthStencilTexture && (this._depthStencilTexture._swapAndDie(FF._depthStencilTexture), FF._depthStencilTexture.isReady = !0), this._textures = null, this._depthStencilTexture = null
-       }
-       _rebuild() {
-         const FF = this._cloneRenderTargetWrapper();
-         if (FF) {
-           if (this._depthStencilTexture) {
-             const jF = this._depthStencilTexture.samplingMode,
-               pF = this._depthStencilTexture.format,
-               HF = 2 === jF || 3 === jF || 11 === jF;
-             FF.createDepthStencilTexture(this._depthStencilTexture._comparisonFunction, HF, this._depthStencilTextureWithStencil, this._depthStencilTexture.samples, pF, this._depthStencilTextureLabel)
+       },
+       ff = class {
+         match(VV) {
+           return zP(VV)
+         }
+         coerce(VV, XV) {
+           var PV;
+           return {
+             type: "Error",
+             value: `Primitive value captured as exception: ${String(VV)}`,
+             stack: null === (PV = XV.syntheticException) || void 0 === PV ? void 0 : PV.stack,
+             synthetic: !0
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L2486-L2494` → after: `L1207-L1252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR1207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L1207-L1252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L1207-L1252) · [Before (L2486-L2494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L2486-L2494)

```diff
-       }
-       releaseTextures() {
-         if (this._textures)
-           for (let FF = 0; FF < this._textures.length; ++FF) this._textures[FF].dispose();
-         this._textures = null
-       }
-       dispose() {
-         arguments.length > 0 && void 0 !== arguments[0] && arguments[0] || (this._depthStencilTexture?.dispose(), this._depthStencilTexture = null, this.releaseTextures()), this._engine._releaseRenderTargetWrapper(this)
-       }
+       },
+       If = class {
+         match(VV) {
+           return uP(VV, "PromiseRejectionEvent") || this.isCustomEventWrappingRejection(VV)
+         }
+         isCustomEventWrappingRejection(VV) {
+           if (!DP(VV)) return !1;
+           try {
+             const XV = VV.detail;
+             return null != XV && "object" == typeof XV && "reason" in XV
+           } catch (VV) {
+             return !1
+           }
+         }
+         coerce(VV, XV) {
+           var PV;
+ ... (30 more added lines; see GitHub link above)
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L2496-L2506` → after: `L1254-L1256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR1254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L1254-L1256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L1254-L1256) · [Before (L2496-L2506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L2496-L2506)

```diff
-   },
-   43202: (FF, jF, pF) => {
-     pF.d(jF, {
-       e: () => HF
-     });
-     class HF {
-       static get ForceFullSceneLoadingForIncremental() {
-         return HF._ForceFullSceneLoadingForIncremental
-       }
-       static set ForceFullSceneLoadingForIncremental(FF) {
-         HF._ForceFullSceneLoadingForIncremental = FF
+     var kf = class {
+       constructor(VV) {
+         this._entries = [], this._totalBytes = 0, this._config = bf(VV)
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L2508-L2509` → after: `L1258-L1259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR1258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L1258-L1259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L1258-L1259) · [Before (L2508-L2509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L2508-L2509)

```diff
-       static get ShowLoadingScreen() {
-         return HF._ShowLoadingScreen
+       setConfig(VV) {
+         this._config = bf(VV), this._trimToMaxBytes()
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L2511-L2512` → after: `L1261-L1296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR1261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L1261-L1296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L1261-L1296) · [Before (L2511-L2512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L2511-L2512)

```diff
-       static set ShowLoadingScreen(FF) {
-         HF._ShowLoadingScreen = FF
+       add(VV) {
+         const XV = function(VV) {
+           let XV;
+           try {
+             XV = TP(VV)
+           } catch (VV) {
+             return
+           }
+           try {
+             const VV = JSON.parse(XV);
+             if (!UP(VV)) return;
+             const PV = VV,
+               tV = PV[Sf],
+               pV = PV[gf];
+             if (!EP(tV) || 0 === tV.trim().length) return;
+             if (!EP(pV) && !rP(pV)) return;
+ ... (20 more added lines; see GitHub link above)
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L2514-L2515` → after: `L1298-L1299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR1298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L1298-L1299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L1298-L1299) · [Before (L2514-L2515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L2514-L2515)

```diff
-       static get loggingLevel() {
-         return HF._LoggingLevel
+       getAttachable() {
+         return this._entries.map((VV => VV.step))
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L2517-L2518` → after: `L1301-L1302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR1301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L1301-L1302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L1301-L1302) · [Before (L2517-L2518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L2517-L2518)

```diff
-       static set loggingLevel(FF) {
-         HF._LoggingLevel = FF
+       clear() {
+         this._entries = [], this._totalBytes = 0
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L2520-L2521` → after: `L1304-L1305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR1304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L1304-L1305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L1304-L1305) · [Before (L2520-L2521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L2520-L2521)

```diff
-       static get CleanBoneMatrixWeights() {
-         return HF._CleanBoneMatrixWeights
+       size() {
+         return this._entries.length
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L2523-L2524` → after: `L1307-L1311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR1307) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L1307-L1311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L1307-L1311) · [Before (L2523-L2524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L2523-L2524)

```diff
-       static set CleanBoneMatrixWeights(FF) {
-         HF._CleanBoneMatrixWeights = FF
+       _trimToMaxBytes() {
+         for (; this._totalBytes > this._config.max_bytes && this._entries.length > 0;) {
+           const VV = this._entries.shift();
+           VV && (this._totalBytes -= VV.bytes)
+         }
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L2526-L2540` → after: `L1313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR1313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L1313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L1313) · [Before (L2526-L2540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L2526-L2540)

```diff
-     }
-     HF._ForceFullSceneLoadingForIncremental = !1, HF._ShowLoadingScreen = !0, HF._CleanBoneMatrixWeights = !1, HF._LoggingLevel = 0
-   },
-   42895: (FF, jF, pF) => {
-     pF.d(jF, {
-       e: () => WF
-     });
-     var HF = pF(41093);
-     const oF = new Map;
- 
-     function vF(FF, jF) {
-       (function(FF) {
-         return oF.delete(FF)
-       })(FF) && HF.e.Warn(`Extension with the name '${FF}' already exists`), oF.set(FF, jF)
-     }
+     };
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L2543-L2545` → after: `L1316-L1318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR1316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L1316-L1318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L1316-L1318) · [Before (L2543-L2545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L2543-L2545)

```diff
-       "image/ktx" !== jF && "image/ktx2" !== jF || (FF = ".ktx"), oF.has(FF) || (FF.endsWith(".ies") && vF(".ies", (async () => await pF.e(643).then((() => pF(55180))).then((FF => new FF._IESTextureLoader)))), FF.endsWith(".dds") && vF(".dds", (async () => await pF.e(641).then((( … [truncated]
-       const HF = oF.get(FF);
-       return HF ? Promise.resolve(HF(jF)) : null
+       if (!rP(VV) || 1 / 0 === VV || -1 / 0 === VV) return XV;
+       const PV = Math.floor(VV);
+       return 0 > PV ? XV : PV
```

#### 71. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L2547-L2626` → after: `L1320-L1324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR1320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L1320-L1324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L1320-L1324) · [Before (L2547-L2626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L2547-L2626)

```diff
-   },
-   43224: (FF, jF, pF) => {
-     pF.d(jF, {
-       d: () => WF,
-       e: () => zF
-     });
-     var HF = pF(43073),
-       oF = pF(42838),
-       vF = pF(39443);
-     class WF extends HF.d {
-       get ujF() {
-         return this._subMaterials
-       }
-       set ujF(FF) {
-         this._subMaterials = FF, this._hookArray(FF)
-       }
- ... (64 more removed lines; see GitHub link above)
+     const Tf = VV => {
+       if ("string" != typeof VV) return VV;
+       try {
+         return JSON.parse(VV)
+       } catch (pV) {
```

#### 72. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L2629-L2639` → after: `L1327-L1330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR1327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L1327-L1330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L1327-L1330) · [Before (L2629-L2639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L2629-L2639)

```diff
-       dispose(FF, jF, pF) {
-         const HF = this.TE();
-         if (!HF) return;
-         if (pF)
-           for (let vF = 0; vF < this.ujF.length; vF++) {
-             const pF = this.ujF[vF];
-             pF && pF.dispose(FF, jF)
-           }
-         const oF = HF.multiMaterials.indexOf(this);
-         oF >= 0 && HF.multiMaterials.splice(oF, 1), super.dispose(FF, jF)
-       }
+     };
+ 
+     function wf(VV) {
+       return "string" == typeof VV || VV
```

#### 73. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L2643-L2648` → after: `L1333-L1334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR1333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L1333-L1334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L1333-L1334) · [Before (L2643-L2648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L2643-L2648)

```diff
-     function KF(FF, jF) {
-       const pF = new WF(FF.name, jF);
-       if (pF.id = FF.id, pF._loadedUniqueId = FF.uniqueId, oF.c && oF.c.AddTagsTo(pF, FF.tags), FF.materialsUniqueIds) pF._waitingSubMaterialsUniqueIds = FF.materialsUniqueIds;
-       else
-         for (const HF of FF.materials) pF.ujF.push(jF.getLastMaterialById(HF));
-       return pF
+     function nf(VV) {
+       return "string" == typeof VV ? VV : void 0
```

#### 74. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L2652` → after: `L1373-L1396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR1373) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L1373-L1396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L1373-L1396) · [Before (L2652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L2652)

```diff
-       tF || (tF = !0, WF.ParseMultiMaterial = KF, (0, vF.d)("BABYLON.MultiMaterial", WF))
+       return Kf = GP((function*(VV) {
+         let XV = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
+           PV = arguments.length > 2 ? arguments[2] : void 0;
+         try {
+           const XV = (new TextEncoder).encode(VV),
+             PV = new globalThis.CompressionStream("gzip"),
+             pV = PV.writable.getWriter(),
+             fV = pV.write(XV).then((() => pV.close())).catch((tV = GP((function*(VV) {
+               try {
+                 yield pV.abort(VV)
+               } catch (VV) {}
+               throw VV
+             })), function(VV) {
+               return tV.apply(this, arguments)
+             })),
+             IV = new Response(PV.readable).blob(),
+ ... (8 more added lines; see GitHub link above)
```

#### 75. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L2654-L2690` → after: `L1398-L1412`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR1398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L1398-L1412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L1398-L1412) · [Before (L2654-L2690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L2654-L2690)

```diff
-   },
-   43017: (FF, jF, pF) => {
-     pF.d(jF, {
-       e: () => WF
-     });
-     var HF, oF, vF = pF(39410);
-     ! function(FF) {
-       FF[FF.LOCAL = 0] = "LOCAL", FF[FF.WORLD = 1] = "WORLD", FF[FF.BONE = 2] = "BONE"
-     }(HF || (HF = {}));
-     class WF {}
-     WF.X = new vF.q(1, 0, 0), WF.Y = new vF.q(0, 1, 0), WF.Z = new vF.q(0, 0, 1),
-       function(FF) {
-         FF[FF.X = 0] = "X", FF[FF.Y = 1] = "Y", FF[FF.Z = 2] = "Z"
-       }(oF || (oF = {}))
-   },
-   42805: (FF, jF, pF) => {
- ... (21 more removed lines; see GitHub link above)
+ 
+     function rf(VV, XV) {
+       if (null == VV) return {};
+       var PV, tV, pV = function(VV, XV) {
+         if (null == VV) return {};
+         var PV = {};
+         for (var tV in VV)
+           if ({}.hasOwnProperty.call(VV, tV)) {
+             if (XV.includes(tV)) continue;
+             PV[tV] = VV[tV]
+           } return PV
+       }(VV, XV);
+       if (Object.getOwnPropertySymbols) {
+         var fV = Object.getOwnPropertySymbols(VV);
+         for (tV = 0; fV.length > tV; tV++) XV.includes(PV = fV[tV]) || {}.propertyIsEnumerable.call(VV, PV) && (pV[PV] = VV[PV])
```

#### 76. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L2692-L2693` → after: `L1414-L1475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR1414) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L1414-L1475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L1414-L1475) · [Before (L2692-L2693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L2692-L2693)

```diff
-       convertIncidentRadianceToIrradiance() {
-         this.l00.scaleInPlace(tF[0]), this.l1_1.scaleInPlace(tF[1]), this.l10.scaleInPlace(tF[2]), this.l11.scaleInPlace(tF[3]), this.l2_2.scaleInPlace(tF[4]), this.l2_1.scaleInPlace(tF[5]), this.l20.scaleInPlace(tF[6]), this.l21.scaleInPlace(tF[7]), this.l22.scaleInPlace(tF[8])
+       return pV
+     }
+     const Wf = "[redacted]",
+       df = /^[A-Za-z0-9+/\n\r]+=*$/,
+       af = /^[A-Za-z0-9_-]+={0,2}$/,
+       zf = /[-_]/,
+       uf = /^data:[^,\s]*;base64,/i,
+       vf = /^[A-Za-z0-9+/_-]+={0,2}$/,
+       Df = /\bph[a-z]_[A-Za-z0-9_-]{20,}\b/g,
+       Bf = /^(authorization|cookie|set-cookie|x-api-key|api[-_]?key|api[-_]?token|access[-_]?token|refresh[-_]?token|token|password|secret|client[-_]?secret|private[-_]?key)$/i,
+       Qf = /[a-z][a-z0-9+.-]{0,63}:[^\s<>"]+/gi,
+       of = /[\s<>"]/,
+       hf = new RegExp(Qf.source, "i"),
+       qf = /[a-z][a-z0-9+.-]{0,63}:\/\//i,
+       Gf = new RegExp(`^${qf.source}`, "i"),
+       Jf = new RegExp(qf.source, "gi"),
+ ... (46 more added lines; see GitHub link above)
```

#### 77. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L2695-L2696` → after: `L1477-L1487`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR1477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L1477-L1487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L1477-L1487) · [Before (L2695-L2696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L2695-L2696)

```diff
-       convertIrradianceToLambertianRadiance() {
-         this.scaleInPlace(1 / Math.PI)
+     }
+ 
+     function SI(VV, XV) {
+       if (!VV.includes("=")) return {
+         value: gI(VV, XV),
+         lastFieldSensitive: !1
+       };
+       const PV = II(VV, XV);
+       return {
+         value: PV.changed ? PV.serialized : VV,
+         lastFieldSensitive: PV.lastFieldSensitive
```

#### 78. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L2698-L2699` → after: `L1489-L1630`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR1489) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L1489-L1630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L1489-L1630) · [Before (L2698-L2699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L2698-L2699)

```diff
-       preScaleForRendering() {
-         this.preScaled = !0, this.l00.scaleInPlace(oF[0]), this.l1_1.scaleInPlace(oF[1]), this.l10.scaleInPlace(oF[2]), this.l11.scaleInPlace(oF[3]), this.l2_2.scaleInPlace(oF[4]), this.l2_1.scaleInPlace(oF[5]), this.l20.scaleInPlace(oF[6]), this.l21.scaleInPlace(oF[7]), this.l22 … [truncated]
+     }
+ 
+     function gI(VV, XV) {
+       return XV ? cI(VV, {
+         allowNestedUrls: !1,
+         stripPunctuation: !0
+       }) : hf.test(VV) ? Wf : VV
+     }
+ 
+     function jI(VV, XV, PV) {
+       return "#" === VV ? !XV.fragment && (XV.fragment = !0) : "?" === VV && (XV.fragment ? "=" !== PV && !XV.fragmentQuery && (XV.fragmentQuery = !0) : !XV.query && (XV.query = !0))
+     }
+ 
+     function ZI(VV, XV) {
+       var PV;
+       if (VV.length > 8192 && Gf.test(VV)) return Wf;
+ ... (126 more added lines; see GitHub link above)
```

#### 79. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L2701-L2702` → after: `L1632-L1670`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR1632) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L1632-L1670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L1632-L1670) · [Before (L2701-L2702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L2701-L2702)

```diff
-       updateFromArray(FF) {
-         return HF.q.FromArrayToRef(FF[0], 0, this.l00), HF.q.FromArrayToRef(FF[1], 0, this.l1_1), HF.q.FromArrayToRef(FF[2], 0, this.l10), HF.q.FromArrayToRef(FF[3], 0, this.l11), HF.q.FromArrayToRef(FF[4], 0, this.l2_2), HF.q.FromArrayToRef(FF[5], 0, this.l2_1), HF.q.FromArrayTo … [truncated]
+     }
+ 
+     function nI(VV, XV, PV, tV) {
+       if (0 >= PV.remainingNodes) return {
+         stringValue: Pp
+       };
+       if (PV.remainingNodes--, dP(VV)) return {
+         boolValue: VV
+       };
+       if ("bigint" == typeof VV) return function(VV, XV) {
+         const PV = VV.toString(),
+           tV = BigInt("9223372036854775808");
+         return VV >= tV || -tV > VV ? (null == XV || XV.debug(`Attribute ${PV} is outside the int64 range; encoding it as a string`), {
+           stringValue: PV
+         }) : {
+           intValue: PV
+ ... (23 more added lines; see GitHub link above)
```

#### 80. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L2704-L2705` → after: `L1672-L1712`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR1672) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L1672-L1712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L1672-L1712) · [Before (L2704-L2705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L2704-L2705)

```diff
-       updateFromFloatsArray(FF) {
-         return HF.q.FromFloatsToRef(FF[0], FF[1], FF[2], this.l00), HF.q.FromFloatsToRef(FF[3], FF[4], FF[5], this.l1_1), HF.q.FromFloatsToRef(FF[6], FF[7], FF[8], this.l10), HF.q.FromFloatsToRef(FF[9], FF[10], FF[11], this.l11), HF.q.FromFloatsToRef(FF[12], FF[13], FF[14], this. … [truncated]
+       if ("string" == typeof VV) return {
+         stringValue: pp(VV)
+       };
+       if ("function" == typeof VV) return {
+         stringValue: "[Function]"
+       };
+       if ("symbol" == typeof VV) return {
+         stringValue: String(VV)
+       };
+       if ("object" == typeof VV && null !== VV) {
+         if (PV.ancestors.has(VV)) return {
+           stringValue: "[Circular]"
+         };
+         if (tV >= 20) return {
+           stringValue: Pp
+         };
+ ... (25 more added lines; see GitHub link above)
```

#### 81. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L2707-L2708` → after: `L1714-L1715`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR1714) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L1714-L1715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L1714-L1715) · [Before (L2707-L2708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L2707-L2708)

```diff
-       static FromArray(FF) {
-         return (new KF).updateFromArray(FF)
+       return {
+         stringValue: pp(String(VV))
```

#### 82. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L2710-L2712` → after: `L1717-L1730`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR1717) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L1717-L1730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L1717-L1730) · [Before (L2710-L2712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L2710-L2712)

```diff
-       static FromPolynomial(FF) {
-         const jF = new KF;
-         return jF.l00 = FF.xx.scale(.376127).add(FF.yy.scale(.376127)).add(FF.zz.scale(.376126)), jF.l1_1 = FF.y.scale(.977204), jF.l10 = FF.z.scale(.977204), jF.l11 = FF.x.scale(.977204), jF.l2_2 = FF.xy.scale(1.16538), jF.l2_1 = FF.yz.scale(1.16538), jF.l20 = FF.zz.scale(1.3456 … [truncated]
+     }
+ 
+     function eI(VV, XV, PV, tV) {
+       const pV = [],
+         fV = Math.min(VV.length, 1e3);
+       let IV = 0;
+       for (; fV > IV && PV.remainingNodes > 0; IV++) try {
+         const fV = IV in VV ? VV[IV] : void 0;
+         if (KP(fV)) continue;
+         pV.push(nI(fV, XV, PV, tV))
+       } catch (VV) {
+         pV.push({
+           stringValue: tp
+         })
```

#### 83. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L2715-L2717` → after: `L1736-L1833`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR1736) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L1736-L1833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L1736-L1833) · [Before (L2715-L2717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L2715-L2717)

```diff
-     class zF {
-       constructor() {
-         this.x = HF.q.Zero(), this.y = HF.q.Zero(), this.z = HF.q.Zero(), this.xx = HF.q.Zero(), this.yy = HF.q.Zero(), this.zz = HF.q.Zero(), this.xy = HF.q.Zero(), this.yz = HF.q.Zero(), this.zx = HF.q.Zero()
+ 
+     function sI(VV, XV, PV, tV) {
+       const pV = [];
+       for (const fV in VV)
+         if (TI.call(VV, fV)) {
+           if (!fV) {
+             null == XV || XV.debug("Dropping an attribute with an empty key");
+             continue
+           }
+           if (pV.length >= 1e3 || 0 >= PV.remainingNodes) {
+             null == XV || XV.debug("Attributes truncated: the value exceeds the OTLP encoder budget");
+             break
+           }
+           try {
+             const IV = VV[fV];
+             if (FP(IV) || lP(IV)) continue;
+ ... (82 more added lines; see GitHub link above)
```

#### 84. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L2719-L2720` → after: `L1835-L1871`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR1835) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L1835-L1871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L1835-L1871) · [Before (L2719-L2720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L2719-L2720)

```diff
-       get preScaledHarmonics() {
-         return this._harmonics || (this._harmonics = KF.FromPolynomial(this)), this._harmonics.preScaled || this._harmonics.preScaleForRendering(), this._harmonics
+     }
+ 
+     function KI(VV, XV, PV, tV) {
+       const pV = VV.level || "info",
+         {
+           text: fV,
+           number: IV
+         } = EI[pV] || OI,
+         SV = function() {
+           let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Date.now();
+           return String(VV) + "000000"
+         }(rP(tV) ? tV : void 0),
+         gV = {};
+       XV.distinctId && (gV.posthogDistinctId = XV.distinctId), XV.sessionId && (gV.sessionId = XV.sessionId), XV.windowId && (gV["window.id"] = XV.windowId), KP(XV.sessionStartTimestamp) || (gV.sessionStartTimestamp = String(XV.sessionStartTimestamp)), KP(XV.lastActivityTimestamp … [truncated]
+       const jV = sp({}, gV),
+         ZV = VV.attributes;
+ ... (21 more added lines; see GitHub link above)
```

#### 85. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L2722-L2725` → after: `L1873-L1903`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR1873) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L1873-L1903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L1873-L1903) · [Before (L2722-L2725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L2722-L2725)

```diff
-       addAmbient(FF) {
-         HF.m.wl[0].FpF(FF.r, FF.g, FF.b);
-         const jF = HF.m.wl[0];
-         this.xx.addInPlace(jF), this.yy.addInPlace(jF), this.zz.addInPlace(jF)
+       const cV = {
+         timeUnixNano: SV,
+         observedTimeUnixNano: SV,
+         severityNumber: IV,
+         severityText: fV,
+         body: {
+           stringValue: FI(VV.body)
+         },
+         attributes: wI(jV, PV)
+       };
+       return VV.trace_id && (cV.traceId = VV.trace_id), VV.span_id && (cV.spanId = VV.span_id), lP(VV.trace_flags) || (cV.flags = VV.trace_flags), cV
+     }
+ 
+     function rI(VV, XV, PV) {
+       return YI(VV, XV, PV)
+     }
+ ... (15 more added lines; see GitHub link above)
```

#### 86. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L2727-L2728` → after: `L1905-L1908`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR1905) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L1905-L1908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L1905-L1908) · [Before (L2727-L2728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L2727-L2728)

```diff
-       scaleInPlace(FF) {
-         this.x.scaleInPlace(FF), this.y.scaleInPlace(FF), this.z.scaleInPlace(FF), this.xx.scaleInPlace(FF), this.yy.scaleInPlace(FF), this.zz.scaleInPlace(FF), this.yz.scaleInPlace(FF), this.zx.scaleInPlace(FF), this.xy.scaleInPlace(FF)
+     }
+     var dI = class {
+       constructor(VV) {
+         this._onFire = VV, this._firesAt = 0
```

#### 87. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L2730-L2731` → after: `L1910-L1911`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR1910) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L1910-L1911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L1910-L1911) · [Before (L2730-L2731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L2730-L2731)

```diff
-       updateFromHarmonics(FF) {
-         return this._harmonics = FF, this.x.wT(FF.l11), this.x.scaleInPlace(1.02333).scaleInPlace(-1), this.y.wT(FF.l1_1), this.y.scaleInPlace(1.02333).scaleInPlace(-1), this.z.wT(FF.l10), this.z.scaleInPlace(1.02333), this.xx.wT(FF.l00), HF.m.wl[0].wT(FF.l20).scaleInPlace(.24770 … [truncated]
+       get pending() {
+         return !!this._timer
```

#### 88. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L2733-L2734` → after: `L1913-L1916`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR1913) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L1913-L1916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L1913-L1916) · [Before (L2733-L2734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L2733-L2734)

```diff
-       static FromHarmonics(FF) {
-         return (new zF).updateFromHarmonics(FF)
+       arm(VV) {
+         this.clear(), this._firesAt = Date.now() + VV, this._timer = kp((() => {
+           this._timer = void 0, this._onFire()
+         }), VV)
```

#### 89. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L2736-L2738` → after: `L1918-L1919`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR1918) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L1918-L1919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L1918-L1919) · [Before (L2736-L2738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L2736-L2738)

```diff
-       static FromArray(FF) {
-         const jF = new zF;
-         return HF.q.FromArrayToRef(FF[0], 0, jF.x), HF.q.FromArrayToRef(FF[1], 0, jF.y), HF.q.FromArrayToRef(FF[2], 0, jF.z), HF.q.FromArrayToRef(FF[3], 0, jF.xx), HF.q.FromArrayToRef(FF[4], 0, jF.yy), HF.q.FromArrayToRef(FF[5], 0, jF.zz), HF.q.FromArrayToRef(FF[6], 0, jF.yz), HF … [truncated]
+       armNoEarlierThan(VV) {
+         this._timer && Date.now() + VV <= this._firesAt || this.arm(VV)
```

#### 90. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L2740-L2758` → after: `L1921-L1922`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR1921) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L1921-L1922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L1921-L1922) · [Before (L2740-L2758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L2740-L2758)

```diff
-     }
-   },
-   43213: (FF, jF, pF) => {
-     pF.d(jF, {
-       d: () => LF,
-       f: () => fF
-     });
-     var HF = pF(42813),
-       oF = pF(39429),
-       vF = pF(39410),
-       WF = pF(42944),
-       tF = pF(43197),
-       KF = pF(43220),
-       zF = pF(42938),
-       CF = pF(43092),
-       qF = pF(42934);
- ... (3 more removed lines; see GitHub link above)
+       clear() {
+         this._timer && (clearTimeout(this._timer), this._timer = void 0)
```

#### 91. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L2760-L2770` → after: `L1924`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR1924) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L1924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L1924) · [Before (L2760-L2770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L2760-L2770)

```diff
-     }
-     var iF, lF, sF, ZF = pF(42697),
-       yF = pF(42882),
-       JF = pF(43104),
-       RF = pF(39509),
-       DF = pF(39416),
-       hF = pF(43017),
-       bF = pF(41093),
-       OF = pF(42815),
-       YF = pF(42709),
-       XF = pF(39443);
+     };
```

#### 92. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L2772-L2773` → after: `L1926-L1927`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR1926) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L1926-L1927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L1926-L1927) · [Before (L2772-L2773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L2772-L2773)

```diff
-     function QF(FF, jF) {
-       return FF - Math.floor(FF / jF) * jF
+     function aI() {
+       return .75 + .5 * Math.random()
```

#### 93. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L2776-L2807` → after: `L1930-L1933`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR1930) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L1930-L1933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L1930-L1933) · [Before (L2776-L2807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L2776-L2807)

```diff
-     function mF(FF, jF, pF) {
-       FF instanceof Float32Array ? vF.e.FromArrayToRef(FF, jF, pF) : pF.FpF((0, yF.c)(FF[jF]), (0, yF.c)(FF[jF + 1]), (0, yF.c)(FF[jF + 2]), (0, yF.c)(FF[jF + 3]), (0, yF.c)(FF[jF + 4]), (0, yF.c)(FF[jF + 5]), (0, yF.c)(FF[jF + 6]), (0, yF.c)(FF[jF + 7]), (0, yF.c)(FF[jF + 8]), ( … [truncated]
-     }
- 
-     function IF(FF, jF, pF, HF, oF, tF, KF, zF, CF) {
-       const qF = pF.texture,
-         gF = qF?.getInternalTexture(),
-         iF = gF?._bufferView;
-       if (!(iF instanceof Float32Array) && !(iF instanceof Uint16Array)) return bF.e.Warn("Baked vertex animation bounding info requires CPU-readable Float32Array or Uint16Array texture data.", 1), !1;
-       const lF = qF.getSize(),
-         sF = function(FF, jF) {
-           const pF = FF.y - FF.x + 1,
-             HF = jF * FF.w / pF,
-             oF = HF < 1 ? 0 : 1,
-             vF = pF - oF;
-           let WF = QF(HF - Math.floor(HF), 1) * vF;
- ... (16 more removed lines; see GitHub link above)
+     function iI(VV, XV, PV, tV) {
+       const pV = Math.min(Math.max(0, XV - 1), 6),
+         fV = VV * Math.pow(2, pV);
+       return Math.round((void 0 === tV ? fV : Math.min(fV, Math.max(tV, VV))) * PV)
```

#### 94. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L2809-L2816` → after: `L1935-L1940`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR1935) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L1935-L1940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L1935-L1940) · [Before (L2809-L2816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L2809-L2816)

```diff
-     class MF {
-       constructor() {
-         this.facetNb = 0, this.partitioningSubdivisions = 10, this.partitioningBBoxRatio = 1.01, this.facetDataEnabled = !1, this.facetParameters = {}, this.bbSize = vF.q.Zero(), this.subDiv = {
-           max: 1,
-           X: 1,
-           Y: 1,
-           Z: 1
-         }, this.facetDepthSort = !1, this.facetDepthSortEnabled = !1
+     var zI = class {
+       constructor(VV, XV, PV, tV, pV) {
+         let fV = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : () => Promise.resolve(),
+           IV = arguments.length > 6 ? arguments[6] : void 0;
+         var SV;
+         this._instance = VV, this._config = XV, this._logger = PV, this._getContext = tV, this._onReady = pV, this._waitForStoragePersist = fV, this._scopeName = IV, this._flushTimer = new dI((() => this._flushInBackground())), this._flushPromise = null, this._evictedSinceAdvance … [truncated]
```

#### 95. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L2818-L2821` → after: `L1942-L1943`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR1942) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L1942-L1943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L1942-L1943) · [Before (L2818-L2821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L2818-L2821)

```diff
-     }
-     class TF {
-       constructor() {
-         this._hasVertexAlpha = !1, this._useVertexColors = !0, this._numBoneInfluencers = 4, this._applyFog = !0, this._receiveShadows = !1, this._facetData = new MF, this._visibility = 1, this._skeleton = null, this._layerMask = 268435455, this._computeBonesUsingShaders = !0, th … [truncated]
+       clearQueue() {
+         this._queueGeneration++, this._instance.setPersistedProperty(gP.LogsQueue, [])
```

#### 96. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L2823-L2824` → after: `L1945-L1951`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR1945) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L1945-L1951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L1945-L1951) · [Before (L2823-L2824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L2823-L2824)

```diff
-     }
-     let LF = (() => {
+       reset() {
+         this._flushTimer.clear(), this._intervalWindowStart = 0, this._intervalLogCount = 0, this._droppedWarned = !1, this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._retryAfter.reset(), this._maxBatchRecordsPerPost = this._config.maxBatchRecordsPerPost
+       }
+       onReconnect() {
+         this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._retryAfter.isOpen() ? this._hasQueuedRecords() && this._armFlushTimer() : this._flushInBackground()
+       }
+       captureLog(VV, XV) {
```

#### 97. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L2826-L2833` → after: `L1953-L2015`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR1953) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L1953-L2015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L1953-L2015) · [Before (L2826-L2833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L2826-L2833)

```diff
-         let jF, gF = KF.d,
-           iF = [];
-         return FF = class extends gF {
-           static get BILLBOARDMODE_NONE() {
-             return KF.d.BILLBOARDMODE_NONE
-           }
-           static get BILLBOARDMODE_X() {
-             return KF.d.BILLBOARDMODE_X
+         if (this._instance.isDisabled) return;
+         if (this._instance.optedOut) return;
+         if (!(null == VV ? void 0 : VV.body)) return;
+         const tV = this._runBeforeSend(VV);
+         if (null === tV) return;
+         if (!tV.body) return void this._logger.info("Log was rejected in beforeSend function");
+         if (!this._checkRateLimit()) return;
+         const pV = {
+           record: KI(tV, null !== (PV = null == XV ? void 0 : XV.context) && void 0 !== PV ? PV : this._getContext(), this._logger, null == XV ? void 0 : XV.occurredAtMs)
+         };
+         this._onReady((() => this._enqueue(pV)))
+       }
+       _runBeforeSend(VV) {
+         const XV = this._config.beforeSend;
+         if (!XV) return VV;
+         const PV = sP(XV) ? XV : [XV];
+ ... (47 more added lines; see GitHub link above)
```

#### 98. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L2835-L2836` → after: `L2017-L2195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR2017) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L2017-L2195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L2017-L2195) · [Before (L2835-L2836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L2835-L2836)

```diff
-           static get BILLBOARDMODE_Y() {
-             return KF.d.BILLBOARDMODE_Y
+         }))()
+       }
+       _persistQueueAdvance(VV) {
+         var XV = this;
+         return GP((function*() {
+           var PV;
+           const tV = Math.max(0, VV - XV._evictedSinceAdvance),
+             pV = null !== (PV = XV._instance.getPersistedProperty(gP.LogsQueue)) && void 0 !== PV ? PV : [];
+           XV._instance.setPersistedProperty(gP.LogsQueue, pV.slice(tV)), yield XV._waitForStoragePersist()
+         }))()
+       }
+       _buildResourceAttributes() {
+         return rI(this._config, this._instance.getLibraryId(), this._instance.getLibraryVersion())
+       }
+       _enqueue(VV) {
+         var XV;
+ ... (163 more added lines; see GitHub link above)
```

#### 99. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L2838-L2970` → after: `L2197-L2408`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR2197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L2197-L2408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L2197-L2408) · [Before (L2838-L2970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L2838-L2970)

```diff
-           static get BILLBOARDMODE_Z() {
-             return KF.d.BILLBOARDMODE_Z
-           }
-           static get BILLBOARDMODE_ALL() {
-             return KF.d.BILLBOARDMODE_ALL
-           }
-           static get BILLBOARDMODE_USE_POSITION() {
-             return KF.d.BILLBOARDMODE_USE_POSITION
-           }
-           get facetNb() {
-             return this._internalAbstractMeshDataInfo._facetData.facetNb
-           }
-           get partitioningSubdivisions() {
-             return this._internalAbstractMeshDataInfo._facetData.partitioningSubdivisions
-           }
-           set partitioningSubdivisions(FF) {
- ... (117 more removed lines; see GitHub link above)
+         }
+       }
+       _runBeforeSend(VV) {
+         const XV = this._config.beforeSend;
+         if (!XV) return VV;
+         const PV = sP(XV) ? XV : [XV];
+         let tV = VV;
+         for (const pV of PV) try {
+           const VV = pV(tV);
+           if (!VV) return this._logger.info("Metric was rejected in beforeSend function"), null;
+           tV = VV
+         } catch (VV) {
+           return this._logger.error("Error in beforeSend function for metric:", VV), null
+         }
+         return tV
+       }
+ ... (196 more added lines; see GitHub link above)
```

#### 100. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L2972-L2973` → after: `L2410-L2495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR2410) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L2410-L2495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L2410-L2495) · [Before (L2972-L2973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L2972-L2973)

```diff
-           set useVertexColors(FF) {
-             this._internalAbstractMeshDataInfo._useVertexColors !== FF && (this._internalAbstractMeshDataInfo._useVertexColors = FF, this._markSubMeshesAsAttributesDirty())
+         }
+       },
+       MI = function(VV) {
+         const XV = {};
+         return GI(VV, (function(VV, PV) {
+           (EP(VV) && VV.length > 0 || rP(VV)) && (XV[PV] = VV)
+         })), XV
+       };
+ 
+     function AI(VV) {
+       const XV = sp({}, VV);
+       for (const PV of ["name", "message", "stack", "cause", "errors"]) try {
+         PV in VV && (XV[PV] = VV[PV])
+       } catch (VV) {}
+       return XV
+     }
+ ... (70 more added lines; see GitHub link above)
```

#### 101. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L2975-L2976` → after: `L2497-L2508`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR2497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L2497-L2508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L2497-L2508) · [Before (L2975-L2976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L2975-L2976)

```diff
-           get computeBonesUsingShaders() {
-             return this._internalAbstractMeshDataInfo._computeBonesUsingShaders
+           return 0
+         }
+       },
+       PS = class {
+         generate() {
+           const VV = this.generateOrAbort();
+           if (!lP(VV)) return VV;
+           {
+             this._timestamp = 0;
+             const VV = this.generateOrAbort();
+             if (lP(VV)) throw new Error("Could not generate UUID after timestamp reset");
+             return VV
```

#### 102. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L2978-L2979` → after: `L2510-L2519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR2510) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L2510-L2519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L2510-L2519) · [Before (L2978-L2979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L2978-L2979)

```diff
-           set computeBonesUsingShaders(FF) {
-             this._internalAbstractMeshDataInfo._computeBonesUsingShaders !== FF && (this._internalAbstractMeshDataInfo._computeBonesUsingShaders = FF, this._markSubMeshesAsAttributesDirty())
+         }
+         generateOrAbort() {
+           const VV = (() => {
+             const VV = Date.now();
+             return rP(VV) && isFinite(VV) ? Math.min(Math.max(Math.floor(VV), 0), 0xffffffffffff) : 0
+           })();
+           if (VV > this._timestamp) this._timestamp = VV, this._resetCounter();
+           else {
+             if (this._timestamp >= VV + 1e4) return;
+             this._counter++, this._counter > 4398046511103 && (this._timestamp++, this._resetCounter())
```

#### 103. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L2981-L2982` → after: `L2521-L2607`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR2521) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L2521-L2607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L2521-L2607) · [Before (L2981-L2982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L2981-L2982)

```diff
-           get numBoneInfluencers() {
-             return this._internalAbstractMeshDataInfo._numBoneInfluencers
+           return XS.fromFieldsV7(this._timestamp, Math.trunc(this._counter / Math.pow(2, 30)), this._counter & Math.pow(2, 30) - 1, this._random.nextUint32())
+         }
+         _resetCounter() {
+           this._counter = 1024 * this._random.nextUint32() + (1023 & this._random.nextUint32())
+         }
+         constructor() {
+           this._timestamp = 0, this._counter = 0, this._random = new pS
+         }
+       };
+     let tS = VV => {
+       if ("u" > typeof UUIDV7_DENY_WEAK_RNG && UUIDV7_DENY_WEAK_RNG) throw new Error("no cryptographically strong RNG available");
+       for (let XV = 0; VV.length > XV; XV++) VV[XV] = 65536 * Math.trunc(65536 * Math.random()) + Math.trunc(65536 * Math.random());
+       return VV
+     };
+     yX && !lP(yX.crypto) && crypto.getRandomValues && (tS = VV => crypto.getRandomValues(VV));
+     var pS = class {
+ ... (71 more added lines; see GitHub link above)
```

#### 104. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L2984-L2985` → after: `L2609-L2634`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR2609) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L2609-L2634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L2609-L2634) · [Before (L2984-L2985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L2984-L2985)

```diff
-           set numBoneInfluencers(FF) {
-             this._internalAbstractMeshDataInfo._numBoneInfluencers !== FF && (this._internalAbstractMeshDataInfo._numBoneInfluencers = FF, this._markSubMeshesAsAttributesDirty())
+           pV && (IV = "; secure");
+           const gV = VV + "=" + encodeURIComponent(JSON.stringify(XV)) + fV + "; SameSite=Lax; path=/" + SV + IV;
+           return gV.length > 3686.4 && oI.warn("cookieStore warning: large cookie, len=" + gV.length), mX.cookie = gV, !0
+         } catch (VV) {
+           return !1
+         }
+       },
+       _remove(VV, XV) {
+         if ((null == mX ? void 0 : mX.cookie) && (!XV || !FP(VS(VV)))) try {
+           cS._set(VV, "", -1, XV)
+         } catch (VV) {
+           return
+         }
+       }
+     };
+     let bS = null;
+ ... (10 more added lines; see GitHub link above)
```

#### 105. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L2987-L2988` → after: `L2636-L2645`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR2636) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L2636-L2645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L2636-L2645) · [Before (L2987-L2988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L2987-L2988)

```diff
-           get applyFog() {
-             return this._internalAbstractMeshDataInfo._applyFog
+           return VV || oI.error("localStorage unsupported; falling back to cookie store"), bS = VV, VV
+         },
+         _error(VV) {
+           oI.error("localStorage error: " + VV)
+         },
+         _get(VV) {
+           try {
+             return null == yX ? void 0 : yX.localStorage.getItem(VV)
+           } catch (VV) {
+             kS._error(VV)
```

#### 106. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L2990-L2991` → after: `L2647-L2659`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR2647) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L2647-L2659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L2647-L2659) · [Before (L2990-L2991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L2990-L2991)

```diff
-           set applyFog(FF) {
-             this._internalAbstractMeshDataInfo._applyFog !== FF && (this._internalAbstractMeshDataInfo._applyFog = FF, this._markSubMeshesAsMiscDirty())
+           return null
+         },
+         _parse(VV) {
+           try {
+             return JSON.parse(kS._get(VV)) || {}
+           } catch (VV) {}
+           return null
+         },
+         _set(VV, XV) {
+           try {
+             return null == yX || yX.localStorage.setItem(VV, JSON.stringify(XV)), !0
+           } catch (VV) {
+             kS._error(VV)
```

#### 107. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L2993-L2994` → after: `L2661-L2667`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR2661) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L2661-L2667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L2661-L2667) · [Before (L2993-L2994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L2993-L2994)

```diff
-           get enableDistantPicking() {
-             return this._internalAbstractMeshDataInfo._enableDistantPicking
+           return !1
+         },
+         _remove(VV) {
+           try {
+             null == yX || yX.localStorage.removeItem(VV)
+           } catch (VV) {
+             kS._error(VV)
```

#### 108. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L2996-L2997` → after: `L2669-L2713`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR2669) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L2669-L2713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L2669-L2713) · [Before (L2996-L2997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L2996-L2997)

```diff
-           set enableDistantPicking(FF) {
-             this._internalAbstractMeshDataInfo._enableDistantPicking = FF
+         }
+       },
+       LS = [TV, SV, kV, gV, eV, cV, ZV, jV, wV],
+       TS = [EV, lV, HV, mV, EX, lX, WV, eX],
+       wS = VV => VV + "_cpm",
+       nS = ["__proto__", "constructor", "prototype"],
+       eS = VV => {
+         if (!UP(VV)) return {};
+         const XV = {};
+         return Object.keys(VV).forEach((PV => {
+           -1 === nS.indexOf(PV) && (XV[PV] = VV[PV])
+         })), XV
+       },
+       sS = function(VV) {
+         let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
+         const PV = {};
+ ... (29 more added lines; see GitHub link above)
```

#### 109. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L2999-L3000` → after: `L2715-L2718`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR2715) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L2715-L2718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L2715-L2718) · [Before (L2999-L3000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L2999-L3000)

```diff
-           get layerMask() {
-             return this._internalAbstractMeshDataInfo._layerMask
+         } catch (VV) {
+           return {
+             properties: [],
+             isValid: !1
```

#### 110. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L3002-L3003` → after: `L2720-L4053`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR2720) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L2720-L4053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L2720-L4053) · [Before (L3002-L3003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L3002-L3003)

```diff
-           set layerMask(FF) {
-             FF !== this._internalAbstractMeshDataInfo._layerMask && (this._internalAbstractMeshDataInfo._layerMask = FF, this._resyncLightSources())
+         }
+       },
+       lS = (VV, XV) => XV + "|" + (cS._get(wS(VV)) || ""),
+       ES = {},
+       OS = {
+         _is_supported: () => !0,
+         _error(VV) {
+           oI.error("memoryStorage error: " + VV)
+         },
+         _get: VV => VV in ES ? ES[VV] : null,
+         _parse: VV => VV in ES ? ES[VV] : null,
+         _set: (VV, XV) => (ES[VV] = XV, !0),
+         _remove(VV) {
+           delete ES[VV]
+         }
+       };
+ ... (1318 more added lines; see GitHub link above)
```

#### 111. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L3005-L3006` → after: `L4055-L4233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR4055) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L4055-L4233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L4055-L4233) · [Before (L3005-L3006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L3005-L3006)

```diff
-           get collisionMask() {
-             return this._internalAbstractMeshDataInfo._meshCollisionData._collisionMask
+         }
+         IV.size ? this._setCrossTabFeatureFlagChangesPending(VV, IV) : this._pendingCrossTabFeatureFlagChanges.delete(VV)
+       }
+       _saveDebounceMs() {
+         var VV;
+         const XV = null === (VV = this._config) || void 0 === VV ? void 0 : VV.persistence_save_debounce_ms;
+         return rP(XV) && XV > 0 ? XV : 0
+       }
+       _rememberCurrentCookieProperties(VV) {
+         if (this._config.cookieWinsOnConflict && "localstorage+cookie" === this._config.persistence.toLowerCase())
+           if (VV) try {
+             const XV = sS(VV, this._config.cookie_persisted_properties || []),
+               PV = US(XV, this._config.cookie_persisted_properties || []),
+               tV = JSON.stringify(XV) + "|" + JSON.stringify(PV),
+               pV = cS._get(this._name) || void 0;
+             pV && lS(this._name, pV) === tV && (this._lastSeenCookiePropertiesFingerprint = tV, this._lastSeenMainCookieValue = pV)
+ ... (163 more added lines; see GitHub link above)
```

#### 112. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L3008-L3009` → after: `L4235-L4274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR4235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L4235-L4274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L4235-L4274) · [Before (L3008-L3009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L3008-L3009)

```diff
-           set collisionMask(FF) {
-             this._internalAbstractMeshDataInfo._meshCollisionData._collisionMask = isNaN(FF) ? -1 : FF
+         })), VV
+       }
+       load() {
+         let VV = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
+         if (this._disabled && !VV) return;
+         const XV = this._config.cookieWinsOnConflict && "localstorage+cookie" === this._config.persistence.toLowerCase(),
+           PV = XV ? kS._parse(this._name) : null;
+         let tV = {};
+         if (XV) try {
+           tV = eS(cS._parse(this._name)), GI(tV, ((VV, XV) => {
+             (lP(VV) || FP(VV) || "" === VV) && delete tV[XV]
+           }))
+         } catch (VV) {}
+         const pV = this.ET._parse(this._name);
+         if (pV && (this.props = JI({}, pV)), this._splitStorage && this._loadGroupEntries(), XV && pV) {
+           var fV, IV;
+ ... (24 more added lines; see GitHub link above)
```

#### 113. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L3011-L3012` → after: `L4276-L4284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR4276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L4276-L4284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L4276-L4284) · [Before (L3011-L3012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L3011-L3012)

```diff
-           get collisionResponse() {
-             return this._internalAbstractMeshDataInfo._meshCollisionData._collisionResponse
+         }
+         KS._get(gj(this._name)) && (this._cookieIdentityChangePending = !0)
+       }
+       _loadGroupEntries() {
+         for (const VV of ag) {
+           const XV = kS._parse(this._groupEntryName(VV));
+           if (XV && !CP(XV)) {
+             const PV = this._slotWriteState(VV);
+             PV.persisted = !0, this._mainCarriesGroupKey(VV) || (PV.fingerprint = this._entryFingerprint(XV, VV)), this._groupEntryIsStale(VV, XV) || JI(this.props, XV)
```

#### 114. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L3014-L3015` → after: `L4286-L4311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR4286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L4286-L4311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L4286-L4311) · [Before (L3014-L3015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L3014-L3015)

```diff
-           set collisionResponse(FF) {
-             this._internalAbstractMeshDataInfo._meshCollisionData._collisionResponse = FF
+         }
+       }
+       _mainCarriesGroupKey(VV) {
+         return Object.keys(this.props).some((XV => {
+           var PV;
+           return (null === (PV = ug(XV)) || void 0 === PV ? void 0 : PV.storageGroup) === VV
+         }))
+       }
+       _groupEntryIsStale(VV, XV) {
+         const PV = Ij[VV];
+         if (!PV) return !1;
+         const tV = XV[PV],
+           pV = this.props[PV];
+         return rP(tV) && rP(pV) && pV > tV
+       }
+       refreshKey(VV) {
+ ... (10 more added lines; see GitHub link above)
```

#### 115. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L3017-L3018` → after: `L4313-L4355`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR4313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L4313-L4355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L4313-L4355) · [Before (L3017-L3018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L3017-L3018)

```diff
-           get collisionGroup() {
-             return this._internalAbstractMeshDataInfo._meshCollisionData._collisionGroup
+           this._deleteProp(VV, !1)
+         }
+       }
+       save() {
+         if (this._disabled) return;
+         const VV = this._saveDebounceMs();
+         VV > 0 ? lP(this._pendingSaveTimer) && (this._pendingSaveTimer = setTimeout((() => {
+           this._pendingSaveTimer = void 0, this._writeNow()
+         }), VV)) : this._writeNow()
+       }
+       flush() {
+         lP(this._pendingSaveTimer) || (clearTimeout(this._pendingSaveTimer), this._pendingSaveTimer = void 0, this._writeNow())
+       }
+       _writeNow() {
+         let VV = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
+         if (this._disabled || this._cookieSyncSuppressed && !VV) return;
+ ... (27 more added lines; see GitHub link above)
```

#### 116. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L3020-L3021` → after: `L4357-L4604`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR4357) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L4357-L4604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L4357-L4604) · [Before (L3020-L3021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L3020-L3021)

```diff
-           set collisionGroup(FF) {
-             this._internalAbstractMeshDataInfo._meshCollisionData._collisionGroup = isNaN(FF) ? -1 : FF
+           const PV = this._writeEntry(kS, this._groupEntryName(pV), VV, pV);
+           "failed" !== PV && cj.forEach((VV => {
+             const XV = ug(VV);
+             (null == XV ? void 0 : XV.storageGroup) !== pV || "written" !== PV && XV.volatile || this._pendingCrossTabFeatureFlagChanges.delete(VV)
+           }))
+         }
+       }
+       _partitionProps() {
+         const VV = {},
+           XV = {
+             flags: {},
+             surveys: {}
+           };
+         return GI(this.props, ((PV, tV) => {
+           var pV;
+           const fV = null === (pV = ug(tV)) || void 0 === pV ? void 0 : pV.storageGroup;
+ ... (232 more added lines; see GitHub link above)
```

#### 117. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L3023-L3024` → after: `L4606-L4624`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR4606) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L4606-L4624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L4606-L4624) · [Before (L3023-L3024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L3023-L3024)

```diff
-           get surroundingMeshes() {
-             return this._internalAbstractMeshDataInfo._meshCollisionData._surroundingMeshes
+         }
+       }
+     }
+     const uj = "product tour shown",
+       vj = "$product_tour_last_seen_date",
+       Dj = "$product_tour_type",
+       Bj = hI("[RateLimiter]");
+     var Qj = class {
+       constructor(VV) {
+         this.serverLimits = {}, this.lastEventRateLimited = !1, this.checkForLimiting = VV => {
+           const XV = VV.text;
+           if (XV && XV.length) try {
+             (JSON.parse(XV).quota_limited || []).forEach((VV => {
+               Bj.info(`${VV||"events"} is quota limited.`), this.serverLimits[VV] = (new Date).getTime() + 6e4
+             }))
+           } catch (VV) {
+ ... (3 more added lines; see GitHub link above)
```

#### 118. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L3026-L3027` → after: `L4626-L5061`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR4626) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L4626-L5061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L4626-L5061) · [Before (L3026-L3027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L3026-L3027)

```diff
-           set surroundingMeshes(FF) {
-             this._internalAbstractMeshDataInfo._meshCollisionData._surroundingMeshes = FF
+         }, this.instance = VV, this.lastEventRateLimited = this.clientRateLimitContext(!0).isRateLimited
+       }
+       get captureEventsPerSecond() {
+         var VV;
+         return (null === (VV = this.instance.config.rate_limiting) || void 0 === VV ? void 0 : VV.events_per_second) || 10
+       }
+       get captureEventsBurstLimit() {
+         var VV;
+         return Math.max((null === (VV = this.instance.config.rate_limiting) || void 0 === VV ? void 0 : VV.events_burst_limit) || 10 * this.captureEventsPerSecond, this.captureEventsPerSecond)
+       }
+       clientRateLimitContext() {
+         let VV = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
+         var XV, PV, tV;
+         const {
+           captureEventsBurstLimit: pV,
+           captureEventsPerSecond: fV
+ ... (420 more added lines; see GitHub link above)
```

#### 119. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L3029-L3030` → after: `L5063-L5072`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR5063) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L5063-L5072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L5063-L5072) · [Before (L3029-L3030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L3029-L3030)

```diff
-           get lightSources() {
-             return this._lightSources
+         }
+         if (PV === sj.Base64) {
+           const VV = function(VV) {
+               return VV ? btoa(encodeURIComponent(VV).replace(/%([0-9A-F]{2})/g, ((VV, XV) => String.fromCharCode(parseInt(XV, 16))))) : VV
+             }(og(XV)),
+             PV = (VV => "data=" + encodeURIComponent("string" == typeof VV ? VV : og(VV)))(VV);
+           return {
+             contentType: "application/x-www-form-urlencoded",
+             body: PV,
+             estimatedSize: new Blob([PV]).size
```

#### 120. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L3032-L3034` → after: `L5074-L5192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR5074) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L5074-L5192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L5074-L5192) · [Before (L3032-L3034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L3032-L3034)

```diff
-           set skeleton(FF) {
-             const jF = this._internalAbstractMeshDataInfo._skeleton;
-             jF && jF.needInitialSkinMatrix && jF._unregisterMeshWithPoseMatrix(this), FF && FF.needInitialSkinMatrix && FF._registerMeshWithPoseMatrix(this), this._internalAbstractMeshDataInfo._skeleton = FF, this._internalAbstractMeshDataInfo._skeleton || (this._bonesTransformMa … [truncated]
+         }
+         const tV = og(XV);
+         return {
+           contentType: "application/json",
+           body: tV,
+           estimatedSize: new Blob([tV]).size
+         }
+       },
+       rZ = VV => {
+         const XV = () => "sendBeacon" === VV.transport ? {
+           url: FZ(VV.url, {
+             compression: sj.Base64
+           }),
+           encodedBody: KZ(sp(sp({}, VV), {}, {
+             compression: sj.Base64,
+             _encodedBody: void 0
+ ... (103 more added lines; see GitHub link above)
```

#### 121. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L3036-L3037` → after: `L5194-L5224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR5194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L5194-L5224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L5194-L5224) · [Before (L3036-L3037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L3036-L3037)

```diff
-           get skeleton() {
-             return this._internalAbstractMeshDataInfo._skeleton
+         }, PV.send(IV)
+       },
+       vZ = VV => {
+         const XV = WZ(VV);
+         if (!XV) return;
+         const {
+           url: PV,
+           encodedBody: tV
+         } = XV, {
+           contentType: pV,
+           body: fV,
+           estimatedSize: IV
+         } = null != tV ? tV : {}, SV = new Headers;
+         GI(VV.headers, (function(VV, XV) {
+           SV.append(XV, VV)
+         })), pV && SV.append("Content-Type", pV);
+ ... (15 more added lines; see GitHub link above)
```

#### 122. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L3039` → after: `L5226-L5248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR5226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L5226-L5248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L5226-L5248) · [Before (L3039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L3039)

```diff
-           constructor(jF) {
+         }
+         let ZV = !1;
+         const cV = XV => {
+           var PV;
+           ZV || (ZV = !0, jV && "AbortError" === (null == XV ? void 0 : XV.name) || iZ(XV) ? oI.warn(XV) : oI.error(XV), null === (PV = VV.callback) || void 0 === PV || PV.call(VV, {
+             statusCode: 0,
+             error: XV
+           }))
+         };
+         let bV = 0;
+         const kV = () => {
+           lZ -= bV, bV = 0, gV && clearTimeout(gV.timeout)
+         };
+         try {
+           const XV = sp({
+               method: (null == VV ? void 0 : VV.method) || "GET",
+ ... (7 more added lines; see GitHub link above)
```

#### 123. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L3041-L3053` → after: `L5250-L5258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR5250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L5250-L5258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L5250-L5258) · [Before (L3041-L3053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L3041-L3053)

```diff
-             let HF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
-             switch (super(jF, HF, !1), pF = this, this._internalAbstractMeshDataInfo = new TF, this._waitingMaterialId = null, this._waitingMorphTargetManagerId = null, this._waitingSkeletonId = null, this._waitingSkeletonUniqueId = null, this.cullingStrategy = FF.CULLINGSTRATEGY … [truncated]
-                 lods: null,
-                 actions: null,
-                 pB: null
-               }, this._bonesTransformMatrices = null, this._transformMatrixTexture = null, this.onRebuildObservable = new oF.d, this._onCollisionPositionChange = function(FF, jF) {
-                 let HF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
-                 jF.subtractToRef(pF._internalAbstractMeshDataInfo._meshCollisionData._oldPositionForCollisions, pF._internalAbstractMeshDataInfo._meshCollisionData._diffPositionForCollisions), pF._internalAbstractMeshDataInfo._meshCollisionData._diffPositionForCollisions.length() … [truncated]
-               }, HF = this.TE(), this.layerMask = HF.defaultRenderableLayerMask, HF.ZvF(this), this._resyncLightSources(), this._uniformBuffer = new qF.c(this.TE().Gl(), void 0, void 0, jF, !this.TE().Gl().isWebGPU), this._buildUniformLayout(), HF.performancePriority) {
-               case 2:
-                 this.ul = !0;
-               case 1:
-                 this.Sl = !0, this.gZ = !1
+             if (ZV) return;
+             const pV = {
+               statusCode: XV.status,
+               text: PV
+             };
+             if (200 === XV.status) try {
+               pV.json = JSON.parse(PV)
+             } catch (VV) {
+               oI.error(VV)
```

#### 124. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L3056-L3057` → after: `L5296-L5337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR5296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L5296-L5337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L5296-L5337) · [Before (L3056-L3057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L3056-L3057)

```diff
-           _buildUniformLayout() {
-             this._uniformBuffer.addUniform("world", 16), this._uniformBuffer.addUniform("visibility", 1), this._uniformBuffer.create()
+           oI.warn(`Beacon of ~${null!=IV?IV:0} bytes was rejected by the browser, falling back to ${XP?"fetch":"XHR"}`), XP ? vZ(sp(sp({}, VV), {}, {
+             _keepaliveDisabled: !0
+           })) : uZ(VV)
+         } catch (VV) {
+           oI.warn("Beacon send failed", VV)
+         }
+       },
+       BZ = (VV, XV, PV, tV) => {
+         const pV = "query" === tV ? "POST" === XV ? "sent_at" : "_" : void 0;
+         return FZ(PV === sj.GZipJS ? OZ(VV, "compression") : VV, sp(sp({}, pV ? {
+           [pV]: Date.now().toString()
+         } : {}), PV === sj.GZipJS ? {} : {
+           compression: PV
+         }))
+       },
+       QZ = (() => {
+ ... (26 more added lines; see GitHub link above)
```

#### 125. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L3059-L3061` → after: `L5339-L5375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR5339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L5339-L5375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L5339-L5375) · [Before (L3059-L3061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L3059-L3061)

```diff
-           transferToEffect(FF) {
-             const jF = this._uniformBuffer;
-             jF.djF("world", FF), jF.updateFloat("visibility", this._internalAbstractMeshDataInfo._visibility), jF.update()
+         });
+         fV.timeout = fV.timeout || 6e4;
+         const IV = null !== (PV = fV.transport) && void 0 !== PV ? PV : "fetch";
+         "sendBeacon" === IV && lP(fV.compression) && fV.data && (fV.compression = sj.Base64), "POST" === fV.method && fV.data && ("capture-body" === fV.timestampMode ? fV.data = (VV => {
+           var XV, PV;
+           const tV = (sP(VV) ? VV : [VV]).map((VV => sp(sp({}, VV), VV.timestamp instanceof Date && !isNaN(VV.timestamp.getTime()) ? {
+               timestamp: VV.timestamp.toISOString()
+             } : {}))),
+             pV = tV[0];
+           return {
+             api_key: null !== (XV = null == pV || null === (PV = pV.properties) || void 0 === PV ? void 0 : PV.token) && void 0 !== XV ? XV : null == pV ? void 0 : pV.token,
+             batch: tV,
+             sent_at: (new Date).toISOString()
+           }
+         })(fV.data) : "body" === fV.timestampMode && (fV.data = function(VV) {
+           let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : (new Date).toISOString();
+ ... (21 more added lines; see GitHub link above)
```

#### 126. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L3063-L3064` → after: `L5377-L5543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR5377) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L5377-L5543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L5377-L5543) · [Before (L3063-L3064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L3063-L3064)

```diff
-           getMeshUniformBuffer() {
-             return this._uniformBuffer
+         };
+         "sendBeacon" !== IV && !fV.preferSyncCompression && fV.data && fV.compression === sj.GZipJS && pP && "undefined" != typeof Promise && !EZ ? dZ(fV).then((VV => {
+           jV(VV)
+         })).catch((XV => {
+           if (Cf(XV)) return EZ = !0, void jV(sp(sp({}, fV), {}, {
+             compression: void 0,
+             url: BZ(VV.url, VV.method, void 0, VV.timestampMode)
+           }));
+           (VV => {
+             if (!VV || "object" != typeof VV) return !1;
+             const XV = "name" in VV ? String(VV.name) : "";
+             return Cf(VV) || XV === sf
+           })(XV) && (EZ = !0), jV(fV)
+         })) : jV(fV)
+       })(XV, ((tV, pV) => {
+         var fV, IV, SV;
+ ... (151 more added lines; see GitHub link above)
```

#### 127. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L3066-L3067` → after: `L5545-L5558`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR5545) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L5545-L5558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L5545-L5558) · [Before (L3066-L3067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L3066-L3067)

```diff
-           get _isGaussianSplatting() {
-             return !1
+           this._queue = []
+         }
+       },
+       NZ = class {
+         constructor(VV) {
+           this._instance = VV, this._updateScrollData = () => {
+             var VV, XV, PV, tV;
+             this._context || (this._context = {});
+             const pV = this.scrollElement(),
+               fV = this.scrollY(),
+               IV = pV ? Math.max(0, pV.scrollHeight - pV.clientHeight) : 0,
+               SV = fV + ((null == pV ? void 0 : pV.clientHeight) || 0),
+               gV = (null == pV ? void 0 : pV.scrollHeight) || 0;
+             this._context.lastScrollY = Math.ceil(fV), this._context.maxScrollY = Math.max(fV, null !== (VV = this._context.maxScrollY) && void 0 !== VV ? VV : 0), this._context.maxScrollHeight = Math.max(IV, null !== (XV = this._context.maxScrollHeight) && void 0 !== XV ? XV : 0 … [truncated]
```

#### 128. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L3069-L3070` → after: `L5560-L5587`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR5560) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L5560-L5587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L5560-L5587) · [Before (L3069-L3070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L3069-L3070)

```diff
-           getClassName() {
-             return "AbstractMesh"
+         }
+         get _scrollRoot() {
+           return this._instance.config.scroll_root_selector
+         }
+         getContext() {
+           return this._context
+         }
+         resetContext() {
+           const VV = this._context;
+           return this._context = void 0, setTimeout(this._updateScrollData, 0), VV
+         }
+         startMeasuringScrollPosition() {
+           HI(yX, "scroll", this._updateScrollData, {
+             capture: !0
+           }), HI(yX, "scrollend", this._updateScrollData, {
+             capture: !0
+ ... (12 more added lines; see GitHub link above)
```

#### 129. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L3072-L3076` → after: `L5589-L5595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR5589) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L5589-L5595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L5589-L5595) · [Before (L3072-L3076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L3072-L3076)

```diff
-           toString(FF) {
-             let jF = "Name: " + this.name + ", isInstance: " + ("InstancedMesh" === this.getClassName() ? "YES" : "NO");
-             jF += ", # of submeshes: " + (this.hY ? this.hY.length : 0);
-             const pF = this._internalAbstractMeshDataInfo._skeleton;
-             return pF && (jF += ", skeleton: " + pF.name), FF && (jF += ", billboard mode: " + ["NONE", "X", "Y", null, "Z", null, null, "ALL"][this.billboardMode], jF += ", freeze wrld mat: " + (this._isWorldMatrixFrozen || this._waitingData.pB ? "YES" : "NO")), jF
+         }
+         _scrollPosition(VV) {
+           var XV, PV;
+           const tV = "y" === VV ? "scrollTop" : "scrollLeft";
+           if (this._scrollRoot) {
+             const VV = this.scrollElement();
+             return VV && VV[tV] || 0
```

#### 130. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L3078-L3079` → after: `L5597-L5647`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR5597) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L5597-L5647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L5597-L5647) · [Before (L3078-L3079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L3078-L3079)

```diff
-           _getEffectiveParent() {
-             return this._masterMesh && this.billboardMode !== KF.d.BILLBOARDMODE_NONE ? this._masterMesh : super._getEffectiveParent()
+           return yX ? "y" === VV ? yX.scrollY || yX.pageYOffset || (null === (XV = yX.document) || void 0 === XV || null === (XV = XV.documentElement) || void 0 === XV ? void 0 : XV.scrollTop) || 0 : yX.scrollX || yX.pageXOffset || (null === (PV = yX.document) || void 0 === PV || … [truncated]
+         }
+         scrollY() {
+           return this._scrollPosition("y")
+         }
+         scrollX() {
+           return this._scrollPosition("x")
+         }
+       };
+     const RZ = VV => tj(null == VV ? void 0 : VV.config.mask_personal_data_properties, null == VV ? void 0 : VV.config.custom_personal_data_properties, null == VV ? void 0 : VV.config.disable_capture_url_hashes);
+     var MZ = class {
+         constructor(VV, XV, PV, tV) {
+           this._onSessionIdCallback = VV => {
+             const XV = this._getStored();
+             if (XV && XV.sessionId === VV) return;
+             const PV = {
+ ... (35 more added lines; see GitHub link above)
```

#### 131. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L3081-L3085` → after: `L5649-L5806`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR5649) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L5649-L5806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L5649-L5806) · [Before (L3081-L3085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L3081-L3085)

```diff
-           _getActionManagerForTrigger(FF) {
-             let jF = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
-             if (this.actionManager && (jF || this.actionManager.isRecursive)) {
-               if (!FF) return this.actionManager;
-               if (this.actionManager.hasSpecificTrigger(FF)) return this.actionManager
+         }
+         emit(VV, XV) {
+           for (const PV of this._events[VV] || []) PV(XV);
+           for (const PV of this._events["*"] || []) PV(VV, XV)
+         }
+         constructor() {
+           this._events = {}
+         }
+       };
+     const yZ = hI("[SessionId]"),
+       xZ = 864e5;
+     var HZ = class {
+       on(VV, XV) {
+         return this._eventEmitter.on(VV, XV)
+       }
+       constructor(VV, XV, PV) {
+ ... (142 more added lines; see GitHub link above)
```

#### 132. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L3087-L3093` → after: `L5808-L5879`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR5808) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L5808-L5879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L5808-L5879) · [Before (L3087-L3093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L3087-L3093)

```diff
-             return this.parent ? this.parent._getActionManagerForTrigger(FF, !1) : null
-           }
-           _releaseRenderPassId(FF) {}
-           _rebuild() {
-             if (this.onRebuildObservable.notifyObservers(this), null !== this._occlusionQuery && (this._occlusionQuery = null), this.hY) {
-               for (const FF of this.hY) FF._rebuild();
-               this.resetDrawCache()
+           }), gV = VV ? bV.sessionStartTimestamp : tV, this._pendingBootstrapSession = void 0, TV = !0
+         } else cV || (cV = this._windowIdGenerator(), TV = !0), wV = wV || SV !== eV, wV && (yZ.info("adopted cross-tab session id", {
+           sessionId: SV,
+           windowId: cV
+         }), TV = !0);
+         const YV = WP(ZV) && VV && !LV ? ZV : tV,
+           UV = WP(gV) ? gV : (new Date).getTime();
+         this._setWindowId(cV), this._setSessionId(SV, YV, UV), VV || this._resetIdleTimer();
+         const CV = {
+           noSessionId: nV,
+           activityTimeout: sV,
+           sessionPastMaximumLength: LV,
+           crossTabAdoption: wV
+         };
+         return TV && this._sessionIdChangedHandlers.forEach((VV => VV(SV, cV, CV))), {
+           sessionId: SV,
+ ... (56 more added lines; see GitHub link above)
```

#### 133. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L3096-L3099` → after: `L5977-L6061`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR5977) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L5977-L6061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L5977-L6061) · [Before (L3096-L3099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L3096-L3099)

```diff
-           _resyncLightSources() {
-             this._lightSources.length = 0;
-             for (const FF of this.TE().lights) FF.isEnabled() && FF.canAffectMesh(this) && this._lightSources.push(FF);
-             this._markSubMeshesAsLightDirty()
+         }
+         return tV
+       }
+       isIngestionEndpoint(VV) {
+         const XV = this._ingestionEndpoints,
+           PV = this._urlKey(VV);
+         return (null == XV ? void 0 : XV.apiHost) === this.apiHost && XV.rewriteRequestPath === this.instance.config.rewriteRequestPath && !!PV && XV.urls.has(PV)
+       }
+       endpointFor(VV) {
+         let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
+         if (XV && (XV = "/" === XV[0] ? XV : `/${XV}`), "ui" === VV) return this._prepareEndpoint(VV, XV, this.uiHost + XV);
+         if ("flags" === VV) return this._prepareEndpoint(VV, XV, this.flagsApiHost + XV);
+         if ("assets" === VV) {
+           const PV = this._staticAssetHostOverride(XV);
+           if (PV) return this._prepareEndpoint(VV, XV, `${PV}${XV}`)
+         }
+ ... (69 more added lines; see GitHub link above)
```

#### 134. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L3101-L3110` → after: `L6063-L6085`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR6063) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L6063-L6085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L6063-L6085) · [Before (L3101-L3110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L3101-L3110)

```diff
-           _resyncLightSource(FF) {
-             const jF = FF.isEnabled() && FF.canAffectMesh(this),
-               pF = this._lightSources.indexOf(FF);
-             let HF = !1;
-             if (-1 === pF) {
-               if (!jF) return;
-               this._lightSources.push(FF)
-             } else {
-               if (jF) return;
-               HF = !0, this._lightSources.splice(pF, 1)
+           return PV
+         }
+         set(VV, XV) {
+           var PV;
+           null === (PV = this._instance.persistence) || void 0 === PV || PV.register("string" == typeof VV ? {
+             [VV]: XV
+           } : VV)
+         }
+         remove(VV) {
+           var XV;
+           null === (XV = this._instance.persistence) || void 0 === XV || XV.unregister(VV)
+         }
+       },
+       Oc = class {
+         constructor(VV) {
+           this.instance = VV, this._logger = oI, this.kv = new Ec(VV), this.onEvent = VV => zj(this.instance._addCaptureHook(((XV, PV) => {
+ ... (7 more added lines; see GitHub link above)
```

#### 135. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L3112-L3125` → after: `L6087-L6092`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR6087) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L6087-L6092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L6087-L6092) · [Before (L3112-L3125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L3112-L3125)

```diff
-             this._markSubMeshesAsLightDirty(HF)
-           }
-           _unBindEffect() {
-             for (const FF of this.hY) FF.setEffect(null)
-           }
-           _removeLightSource(FF, jF) {
-             const pF = this._lightSources.indexOf(FF); - 1 !== pF && (this._lightSources.splice(pF, 1), this._markSubMeshesAsLightDirty(jF))
-           }
-           _markSubMeshesAsDirty(FF) {
-             if (this.hY)
-               for (const jF of this.hY)
-                 for (let pF = 0; pF < jF._drawWrappers.length; ++pF) {
-                   const HF = jF._drawWrappers[pF];
-                   HF && HF.defines && HF.defines.markAllAsDirty && FF(HF.defines)
+           }))), this.onRemoteConfig = VV => {
+             const XV = XV => {
+                 try {
+                   VV(XV)
+                 } catch (VV) {
+                   this._logger.error("Browser extension remote config listener failed", VV)
```

#### 136. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L3128-L3224` → after: `L6098-L6116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR6098) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L6098-L6116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L6098-L6116) · [Before (L3128-L3224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L3128-L3224)

```diff
-           _markSubMeshesAsLightDirty() {
-             let FF = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-             this._markSubMeshesAsDirty((jF => jF.markAsLightDirty(FF)))
-           }
-           _markSubMeshesAsAttributesDirty() {
-             this._markSubMeshesAsDirty((FF => FF.markAsAttributesDirty()))
-           }
-           _markSubMeshesAsMiscDirty() {
-             this._markSubMeshesAsDirty((FF => FF.markAsMiscDirty()))
-           }
-           AHF(FF) {
-             return this._currentRenderId = Number.MAX_VALUE, super.AHF(FF), this._isDirty = !0, this
-           }
-           resetDrawCache(FF) {
-             let jF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-             if (this.hY)
- ... (81 more removed lines; see GitHub link above)
+         }
+         get logger() {
+           return this._logger
+         }
+         get distinctId() {
+           return this.instance.get_distinct_id()
+         }
+         get anonymousId() {
+           var VV;
+           return null !== (VV = this.instance.get_property("$device_id")) && void 0 !== VV ? VV : this.distinctId
+         }
+         get deviceId() {
+           const VV = this.instance.get_property(EV);
+           return "string" == typeof VV ? VV : void 0
+         }
+         get library() {
+ ... (3 more added lines; see GitHub link above)
```

#### 137. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L3226-L3231` → after: `L6118-L6142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR6118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L6118-L6142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L6118-L6142) · [Before (L3226-L3231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L3226-L3231)

```diff
-           calcMovePOV(FF, jF, pF) {
-             const HF = new vF.e;
-             (this.rotationQuaternion ? this.rotationQuaternion : vF.f.RotationYawPitchRoll(this.rotation.y, this.rotation.x, this.rotation.z)).toRotationMatrix(HF);
-             const oF = vF.q.Zero(),
-               WF = this.definedFacingForward ? -1 : 1;
-             return vF.q.TransformCoordinatesFromFloatsToRef(FF * WF, jF, pF * WF, HF, oF), oF
+         }
+         get initialPersonProperties() {
+           var VV, XV;
+           return null !== (VV = null === (XV = this.instance.persistence) || void 0 === XV ? void 0 : XV.get_initial_props()) && void 0 !== VV ? VV : {}
+         }
+         get groups() {
+           return this.instance.getGroups()
+         }
+         get session() {
+           try {
+             var VV, XV, PV, tV, pV;
+             const fV = null === (VV = this.instance.sessionManager) || void 0 === VV ? void 0 : VV.checkAndGetSessionAndWindowId(!0);
+             return {
+               sessionId: null !== (XV = null == fV ? void 0 : fV.sessionId) && void 0 !== XV ? XV : "",
+               windowId: null !== (PV = null == fV ? void 0 : fV.windowId) && void 0 !== PV ? PV : "",
+               sessionStartTimestamp: null !== (tV = null == fV ? void 0 : fV.sessionStartTimestamp) && void 0 !== tV ? tV : 0,
+ ... (9 more added lines; see GitHub link above)
```

#### 138. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L3233-L3234` → after: `L6144-L6168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR6144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L6144-L6168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L6144-L6168) · [Before (L3233-L3234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L3233-L3234)

```diff
-           rotatePOV(FF, jF, pF) {
-             return this.rotation.addInPlace(this.calcRotatePOV(FF, jF, pF)), this
+         }
+         get isOptedOut() {
+           return this.instance.has_opted_out_capturing()
+         }
+         get canCapture() {
+           return YP(this.instance.is_capturing) ? this.instance.is_capturing() : !this.isOptedOut
+         }
+         get projectToken() {
+           return this.instance.config.token
+         }
+         getExtension(VV) {
+           let XV;
+           switch (VV) {
+             case Uc:
+             case "featureFlagsCommon":
+               XV = this.instance.featureFlags;
+ ... (9 more added lines; see GitHub link above)
```

#### 139. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L3236-L3238` → after: `L6170-L6440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR6170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L6170-L6440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L6170-L6440) · [Before (L3236-L3238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L3236-L3238)

```diff
-           calcRotatePOV(FF, jF, pF) {
-             const HF = this.definedFacingForward ? 1 : -1;
-             return new vF.q(FF * HF, jF, pF * HF)
+           return XV
+         }
+         capture(VV, XV, PV) {
+           PV ? this.instance.capture(VV, XV, {
+             timestamp: PV.timestamp,
+             uuid: PV.uuid,
+             $set: PV.set,
+             $set_once: PV.setOnce
+           }) : this.instance.capture(VV, XV)
+         }
+         registerDynamicEventProperties(VV) {
+           return zj(this.instance._registerExtensionEventProperties(VV))
+         }
+         sendRequest(VV) {
+           var XV = this;
+           return GP((function*(VV) {
+ ... (255 more added lines; see GitHub link above)
```

#### 140. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L3240-L3243` → after: `L6442-L6503`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR6442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L6442-L6503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L6442-L6503) · [Before (L3240-L3243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L3240-L3243)

```diff
-           _refreshBoundingInfo(FF, jF) {
-             if (FF) {
-               const pF = (0, JF.f)(FF, 0, this.getTotalVertices(), jF);
-               this._boundingInfo ? this._boundingInfo.reConstruct(pF.minimum, pF.maximum) : this._boundingInfo = new CF.d(pF.minimum, pF.maximum)
+           return this._init(XV, PV, tV)
+         }
+         _init(VV) {
+           let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
+             PV = arguments.length > 2 ? arguments[2] : void 0;
+           var tV, pV, IV;
+           const SV = EP(VV) ? VV.trim() : "";
+           if (!SV) return oI.critical("PostHog was initialized without a token. This likely indicates a misconfiguration. Please check the first argument passed to posthog.init()"), this;
+           var gV;
+           if (this.__loaded) return SV !== (null === (gV = this.config) || void 0 === gV ? void 0 : gV.token) ? console.warn("[PostHog.js]", `You have already initialized PostHog with a different project token! Re-initializing is a no-op, so events will keep going to the project  … [truncated]
+           this.__loaded = !0, this.config = Gc(XV.defaults), XV.debug = this._checkLocalStorageForDebug(XV.debug), this._originalUserConfig = XV, this._triggered_notifs = [], XV.person_profiles ? this._initialPersonProfilesConfig = XV.person_profiles : XV.process_person && (this. … [truncated]
+           const jV = Gc(XV.defaults),
+             ZV = Nc(XV),
+             cV = JI({}, jV, ZV, {
+               name: PV,
+               token: SV
+ ... (46 more added lines; see GitHub link above)
```

#### 141. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L3269-L3326` → after: `L6506-L6545`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR6506) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L6506-L6545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L6506-L6545) · [Before (L3269-L3326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L3269-L3326)

```diff
-           _getData(jF, pF) {
-             let HF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : WF.j.PositionKind;
-             const oF = jF.cache,
-               tF = FF => {
-                 if (oF) {
-                   const jF = oF._vertexData || (oF._vertexData = {});
-                   return jF[FF] || this.copyVerticesData(FF, jF), jF[FF]
-                 }
-                 return this.getVerticesData(FF)
-               };
-             if (pF || (pF = tF(HF)), !pF) return null;
-             oF ? (oF._outputData ? oF._outputData.set(pF) : oF._outputData = new Float32Array(pF), pF = oF._outputData) : (jF.applyMorph && this.morphTargetManager || jF.applySkeleton && this.skeleton || jF.applyBakedVertexAnimation && this.bakedVertexAnimationManager?.isEnabled) … [truncated]
-               let HF;
-               switch (jF) {
-                 case WF.j.PositionKind:
-                   HF = FF => FF.getPositions();
- ... (42 more removed lines; see GitHub link above)
+           if (wV) this.register_once({
+             distinct_id: OX,
+             $device_id: null
+           }, "");
+           else if (!this.get_distinct_id()) {
+             const VV = this.config.get_device_id(IS());
+             this.register_once({
+               distinct_id: VV,
+               $device_id: VV
+             }, ""), this.persistence.set_property(eX, hX)
+           }
+           return HI(yX, "onpagehide" in self ? "pagehide" : "unload", this._handle_unload.bind(this), {
+             passive: !1
+           }), HI(yX, "pageshow", (() => {
+             var VV;
+             this._isPageUnloading = !1, this._isShutdown || null === (VV = this._retryQueue) || void 0 === VV || VV.resume()
+ ... (24 more added lines; see GitHub link above)
```

#### 142. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L3329-L3337` → after: `L6548-L6579`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR6548) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L6548-L6579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L6548-L6579) · [Before (L3329-L3337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L3329-L3337)

```diff
-             if (!zF && jF.applySkeleton && this.skeleton) {
-               const jF = tF(WF.j.MatricesIndicesKind),
-                 oF = tF(WF.j.MatricesWeightsKind);
-               if (oF && jF) {
-                 const vF = this.numBoneInfluencers > 4,
-                   KF = vF ? tF(WF.j.MatricesIndicesExtraKind) : null,
-                   zF = vF ? tF(WF.j.MatricesWeightsExtraKind) : null,
-                   CF = this.skeleton.getTransformMatrices(this);
-                 FF._ApplySkeleton(pF, HF, CF, jF, oF, KF, zF)
+           }))) : this._extensions.push(VV)
+         }
+         _enrollFeatureFlags() {
+           var XV, PV, tV, pV = this;
+           const fV = null !== (XV = null === (PV = this.config.__extensionClasses) || void 0 === PV ? void 0 : PV.featureFlags) && void 0 !== XV ? XV : null === (tV = VV.__defaultExtensionClasses) || void 0 === tV ? void 0 : tV.featureFlags;
+           var IV, SV, gV;
+           if (fV)
+             if (this.featureFlags && this.featureFlags instanceof fV || (null === (IV = this._featureFlagsReloadingUnsubscribe) || void 0 === IV || IV.call(this), this._featureFlagsReloadingUnsubscribe = void 0, this.featureFlags = new fV(this)), YP(this.featureFlags.onReloading) … [truncated]
+               if (!this._featureFlagsReloadingUnsubscribe) {
+                 this._featureFlagsReloadingUnsubscribe = this.featureFlags.onReloading((() => {
+                   this._internalEventEmitter.emit("featureFlagsReloading", !0)
+                 }));
+                 const VV = this.featureFlags;
+                 GP((function*() {
+                   try {
+                     yield VV.setup(pV._getBrowserClientAdapter())
+ ... (16 more added lines; see GitHub link above)
```

#### 143. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L3340-L3377` → after: `L6603-L6614`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR6603) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L6603-L6614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L6603-L6614) · [Before (L3340-L3377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L3340-L3377)

```diff
-             if (!1 !== jF.updatePositionsArray && HF === WF.j.PositionKind) {
-               const FF = this._internalAbstractMeshDataInfo._positions || [],
-                 jF = FF.length;
-               if (FF.length = pF.length / 3, jF < FF.length)
-                 for (let pF = jF; pF < FF.length; pF++) FF[pF] = new vF.q;
-               for (let HF = 0, oF = 0; HF < FF.length; HF++, oF += 3) FF[HF].FpF(pF[oF], pF[oF + 1], pF[oF + 2]);
-               this._internalAbstractMeshDataInfo._positions = FF
-             }
-             return pF
-           }
-           getNormalsData() {
-             let FF = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
-               jF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-             return this._getData({
-               applySkeleton: FF,
-               applyMorph: jF,
- ... (22 more removed lines; see GitHub link above)
+           })), this._processInitTaskQueue(pV, PV)
+         }
+         _processInitTaskQueue(VV, XV) {
+           for (; VV.length > 0;) {
+             if (this.config.__preview_deferred_init_extensions && performance.now() - XV >= 30 && VV.length > 0) return void(this._extensionInitTimeout = setTimeout((() => {
+               this._extensionInitTimeout = void 0, this._processInitTaskQueue(VV, XV)
+             }), 0));
+             const PV = VV.shift();
+             if (PV) try {
+               PV()
+             } catch (VV) {
+               oI.error("Error initializing extension:", VV)
```

#### 144. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L3404-L3405` → after: `L6617-L6630`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR6617) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L6617-L6630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L6617-L6630) · [Before (L3404-L3405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L3404-L3405)

```diff
-           get checkCollisions() {
-             return this._internalAbstractMeshDataInfo._meshCollisionData._checkCollisions
+           const PV = Math.round(performance.now() - XV);
+           this.register_for_session({
+             [KX]: this.config.__preview_deferred_init_extensions ? "deferred" : "synchronous",
+             [rX]: PV
+           }), this.config.__preview_deferred_init_extensions && oI.info(`PostHog extensions initialized (${PV}ms)`)
+         }
+         _onRemoteConfig(VV) {
+           if (!mX || !mX.body) return oI.info("document not ready yet, trying again in 500 milliseconds..."), void setTimeout((() => {
+             this._onRemoteConfig(VV)
+           }), 500);
+           if (this.config.__preview_deferred_init_extensions && (this._pendingRemoteConfig = VV), this._lastRemoteConfig = VV, this.compression = void 0, VV.ok) {
+             var XV;
+             const PV = VV.config;
+             PV.supportedCompression && !this.config.disable_compression && (this.compression = bP(PV.supportedCompression, sj.GZipJS) ? sj.GZipJS : bP(PV.supportedCompression, sj.Base64) ? sj.Base64 : void 0), (null === (XV = PV.analytics) || void 0 === XV ? void 0 : XV.endpoint) … [truncated]
```

#### 145. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L3407-L3408` → after: `L6632-L6643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR6632) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L6632-L6643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L6632-L6643) · [Before (L3407-L3408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L3407-L3408)

```diff
-           set checkCollisions(FF) {
-             this._internalAbstractMeshDataInfo._meshCollisionData._checkCollisions = FF
+           this.set_config({
+             person_profiles: this._initialPersonProfilesConfig ? this._initialPersonProfilesConfig : GX
+           }), this._internalEventEmitter.emit("extensionsRemoteConfig", VV), this._extensions.forEach((XV => {
+             var PV;
+             return null === (PV = XV.onRemoteConfig) || void 0 === PV ? void 0 : PV.call(XV, VV)
+           }))
+         }
+         _loaded() {
+           try {
+             this.config.loaded(this)
+           } catch (VV) {
+             oI.critical("`loaded` function failed", VV)
```

#### 146. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L3410-L3411` → after: `L6645-L6648`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR6645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L6645-L6648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L6645-L6648) · [Before (L3410-L3411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L3410-L3411)

```diff
-           get collider() {
-             return this._internalAbstractMeshDataInfo._meshCollisionData._collider
+           if (this._start_queue_if_opted_in(), this.config.internal_or_test_user_hostname && (null == VP ? void 0 : VP.hostname)) {
+             const VV = VP.hostname,
+               XV = this.config.internal_or_test_user_hostname;
+             ("string" == typeof XV ? VV === XV : XV.test(VV)) && this.setInternalOrTestUser()
```

#### 147. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L3413-L3425` → after: `L6650-L6733`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR6650) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L6650-L6733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L6650-L6733) · [Before (L3413-L3425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L3413-L3425)

```diff
-           moveWithCollisions(FF) {
-             let jF = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
-             this.getAbsolutePosition().addToRef(this.ellipsoidOffset, this._internalAbstractMeshDataInfo._meshCollisionData._oldPositionForCollisions);
-             const pF = this.TE().collisionCoordinator;
-             return this._internalAbstractMeshDataInfo._meshCollisionData._collider || (this._internalAbstractMeshDataInfo._meshCollisionData._collider = pF.createCollider()), this._internalAbstractMeshDataInfo._meshCollisionData._collider._radius = this.ellipsoid, pF.getNewPositi … [truncated]
-           }
-           _collideForSubMesh(FF, jF, pF) {
-             if (this._generatePointsArray(), !this._positions) return this;
-             if (!FF._lastColliderWorldVertices || !FF._lastColliderTransformMatrix.equals(jF)) {
-               FF._lastColliderTransformMatrix = jF.clone(), FF._lastColliderWorldVertices = [], FF._trianglePlanes = [];
-               const pF = FF.verticesStart,
-                 HF = FF.verticesStart + FF.verticesCount;
-               for (let oF = pF; oF < HF; oF++) FF._lastColliderWorldVertices.push(vF.q.TransformCoordinates(this._positions[oF], jF))
+           this.config.capture_pageview && setTimeout((() => {
+             (this.consent.isOptedIn() || this._inCookielessMode()) && this._captureInitialPageview()
+           }), 1), this._remoteConfigLoader = new hj(this), this._remoteConfigLoader.load()
+         }
+         _start_queue_if_opted_in() {
+           var VV;
+           this.is_capturing() && this.config.request_batching && (null === (VV = this._requestQueue) || void 0 === VV || VV.enable())
+         }
+         _dom_loaded() {
+           this.is_capturing() && qI(this.__request_queue, (VV => this._send_retriable_request(VV))), this.__request_queue = [], this._start_queue_if_opted_in()
+         }
+         _handle_unload() {
+           var VV, XV, PV, tV, pV, fV;
+           this._isPageUnloading = !0, null === (VV = this.surveys) || void 0 === VV || null === (XV = VV.handlePageUnload) || void 0 === XV || XV.call(VV), null === (PV = this.metrics) || void 0 === PV || PV.flush("sendBeacon"), this.config.request_batching ? (this._shouldCapture … [truncated]
+             transport: "sendBeacon"
+           })
+ ... (68 more added lines; see GitHub link above)
```

#### 148. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L3429-L3434` → after: `L6736-L6754`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR6736) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L6736-L6754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L6736-L6754) · [Before (L3429-L3434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L3429-L3434)

```diff
-           _processCollisionsForSubMeshes(FF, jF) {
-             const pF = this._scene.getCollidingSubMeshCandidates(this, FF),
-               HF = pF.length;
-             for (let oF = 0; oF < HF; oF++) {
-               const vF = pF.data[oF];
-               HF > 1 && !vF._checkCollision(FF) || this._collideForSubMesh(vF, jF, FF)
+         }
+         get _facebookBrowserIdChannel() {
+           return {
+             property: dV,
+             persistenceKey: aV,
+             cookieName: "_fbp",
+             pattern: Qc,
+             register: (VV, XV) => {
+               var PV;
+               return null === (PV = this.persistence) || void 0 === PV ? void 0 : PV.register({
+                 [aV]: {
+                   value: VV,
+                   delivered: XV
+                 }
+               })
+             },
+ ... (3 more added lines; see GitHub link above)
```

#### 149. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L3441-L3470` → after: `L6757-L6857`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR6757) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L6757-L6857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L6757-L6857) · [Before (L3441-L3470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L3441-L3470)

```diff
-           _checkCollision(FF) {
-             if (!this.KU()._checkCollision(FF)) return this;
-             const jF = vF.m.Matrix[0],
-               pF = vF.m.Matrix[1];
-             return vF.e.ScalingToRef(1 / FF._radius.x, 1 / FF._radius.y, 1 / FF._radius.z, jF), this.worldMatrixFromCache.multiplyToRef(jF, pF), this._processCollisionsForSubMeshes(FF, pF), this
-           }
-           _generatePointsArray() {
-             return !1
-           }
-           intersects(FF, jF, pF) {
-             let HF = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
-               oF = arguments.length > 4 ? arguments[4] : void 0,
-               WF = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
-             const tF = new zF.d,
-               KF = this.getClassName(),
-               CF = "InstancedLinesMesh" === KF || "LinesMesh" === KF || "GreasedLineMesh" === KF ? this.intersectionThreshold : 0,
- ... (14 more removed lines; see GitHub link above)
+         }
+         _getPersistedMetaIdentifier(VV) {
+           var XV;
+           const PV = null === (XV = this.persistence) || void 0 === XV ? void 0 : XV.get_property(VV.persistenceKey);
+           return EP(PV) && VV.pattern.test(PV) ? {
+             value: PV,
+             delivered: !1
+           } : UP(PV) && EP(PV.value) && VV.pattern.test(PV.value) ? {
+             value: PV.value,
+             delivered: !0 === PV.delivered
+           } : void 0
+         }
+         _storeMetaIdentifier(VV, XV, PV) {
+           return XV === (null == PV ? void 0 : PV.value) ? {
+             value: XV,
+             pending: !PV.delivered
+ ... (85 more added lines; see GitHub link above)
```

#### 150. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L3473-L3517` → after: `L6876-L6895`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR6876) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L6876-L6895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L6876-L6895) · [Before (L3473-L3517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L3473-L3517)

```diff
-             if (!sF) return tF.hit = !0, tF.pickedMesh = this, tF.distance = vF.q.Distance(FF.origin, qF.DKF.center), tF.subMeshId = -1, tF;
-             for (let vF = 0; vF < lF; vF++) {
-               const HF = iF.data[vF];
-               if (lF > 1 && !WF && !HF.canIntersects(FF)) continue;
-               const oF = HF.intersects(FF, this._positions, this.DvF(), jF, pF);
-               if (oF && (jF || !gF || oF.distance < gF.distance) && (gF = oF, gF.subMeshId = HF._id, gF._internalSubMeshId = vF, jF)) break
-             }
-             if (gF) {
-               const jF = oF ?? this.getWorldMatrix(),
-                 pF = vF.m.wl[0],
-                 HF = vF.m.wl[1];
-               vF.q.TransformCoordinatesToRef(FF.origin, jF, pF), FF.direction.scaleToRef(gF.distance, HF);
-               const WF = vF.q.TransformNormal(HF, jF).addInPlace(pF);
-               return tF.hit = !0, tF.distance = vF.q.Distance(pF, WF), tF.pickedPoint = WF, tF.pickedMesh = this, tF.bu = gF.bu || 0, tF.bv = gF.bv || 0, tF.subMeshFaceId = gF.faceId, tF.faceId = gF.faceId + iF.data[gF._internalSubMeshId].indexStart / (-1 !== this.getClassName(). … [truncated]
-             }
-             return tF
- ... (29 more removed lines; see GitHub link above)
+             of sV) aV && !0 === cV.properties.$process_person_profile && aV.pending && !dV && !bV && (cV.$set = sp({
+             [rV.property]: aV.value
+           }, cV.$set));
+           const YV = null == PV ? void 0 : PV.$unset;
+           YV && (cV.$unset = YV);
+           const UV = bV ? void 0 : this._calculate_set_once_properties(null == PV ? void 0 : PV.$set_once, VV !== AX, VV === MX);
+           if (UV && (cV.$set_once = UV), (null == PV ? void 0 : PV._noTruncate) || (CV = this.config.properties_string_max_length, cV = function(VV, XV) {
+               const PV = new Set;
+               return function VV(tV, pV) {
+                 if (tV !== Object(tV)) return XV ? XV(tV) : tV;
+                 if (PV.has(tV)) return;
+                 let fV;
+                 if (PV.add(tV), sP(tV)) fV = [], qI(tV, (XV => {
+                   fV.push(VV(XV))
+                 }));
+                 else {
+ ... (4 more added lines; see GitHub link above)
```

#### 151. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L3519-L3565` → after: `L6897-L6903`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR6897) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L6897-L6903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L6897-L6903) · [Before (L3519-L3565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L3519-L3565)

```diff
-               }
-             }
-             this.releaseSubMeshes(HF._isDisposing);
-             const vF = HF.Gl();
-             if (null !== this._occlusionQuery && (this.isOcclusionQueryInProgress = !1, vF.deleteQuery(this._occlusionQuery), this._occlusionQuery = null), vF.wipeCaches(), HF.zB(this), this._parentContainer) {
-               const FF = this._parentContainer.meshes.indexOf(this);
-               FF > -1 && this._parentContainer.meshes.splice(FF, 1), this._parentContainer = null
-             }
-             if (pF && this.material && ("MultiMaterial" === this.material.getClassName() ? this.material.dispose(!1, !0, !0) : this.material.dispose(!1, !0)), !FF)
-               for (jF = 0; jF < HF.bY.length; jF++) HF.bY[jF].emitter === this && (HF.bY[jF].dispose(), jF--);
-             this._internalAbstractMeshDataInfo._facetData.facetDataEnabled && this.disableFacetData(), this._uniformBuffer.dispose(), this.onAfterWorldMatrixUpdateObservable.clear(), this.onCollideObservable.clear(), this.onCollisionPositionChangeObservable.clear(), this.onRebuil … [truncated]
-           }
-           _initFacetData() {
-             const FF = this._internalAbstractMeshDataInfo._facetData;
-             FF.facetNormals || (FF.facetNormals = []), FF.facetPositions || (FF.facetPositions = []), FF.facetPartitioning || (FF.facetPartitioning = new Array), FF.facetNb = this.DvF().length / 3 | 0, FF.partitioningSubdivisions = FF.partitioningSubdivisions ? FF.partitioningSub … [truncated]
-             for (let jF = 0; jF < FF.facetNb; jF++) FF.facetNormals[jF] = vF.q.Zero(), FF.facetPositions[jF] = vF.q.Zero();
- ... (31 more removed lines; see GitHub link above)
+                 return fV
+               }(VV)
+             }(cV, (VV => EP(VV) ? VV.slice(0, CV) : VV))), cV.timestamp = jV, lP(null == PV ? void 0 : PV.timestamp) || (cV.properties.$event_time_override_provided = !0, cV.properties.$event_time_override_system_time = gV), bV && (cV.properties = function(VV) {
+               let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
+               const PV = {},
+                 tV = XV => {
+                   void 0 !== VV[XV] && (PV[XV] = VV[XV])
```

#### 152. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L3567-L3649` → after: `L6905-L6926`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR6905) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L6905-L6926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L6905-L6926) · [Before (L3567-L3649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L3567-L3649)

```diff
-                 FF.depthSortedFacets.push(pF)
-               }
-               FF.invertedMatrix = vF.e.Identity(), FF.facetDepthSortOrigin = vF.q.Zero()
-             }
-             FF.bbSize.x = oF.maximum.x - oF.minimum.x > DF.b ? oF.maximum.x - oF.minimum.x : DF.b, FF.bbSize.y = oF.maximum.y - oF.minimum.y > DF.b ? oF.maximum.y - oF.minimum.y : DF.b, FF.bbSize.z = oF.maximum.z - oF.minimum.z > DF.b ? oF.maximum.z - oF.minimum.z : DF.b;
-             let KF = FF.bbSize.x > FF.bbSize.y ? FF.bbSize.x : FF.bbSize.y;
-             if (KF = KF > FF.bbSize.z ? KF : FF.bbSize.z, FF.subDiv.max = FF.partitioningSubdivisions, FF.subDiv.X = Math.floor(FF.subDiv.max * FF.bbSize.x / KF), FF.subDiv.Y = Math.floor(FF.subDiv.max * FF.bbSize.y / KF), FF.subDiv.Z = Math.floor(FF.subDiv.max * FF.bbSize.z / KF … [truncated]
-               FF.depthSortedFacets.sort(FF.facetDepthSortFunction);
-               const jF = FF.depthSortedIndices.length / 3 | 0;
-               for (let HF = 0; HF < jF; HF++) {
-                 const jF = FF.depthSortedFacets[HF].ind;
-                 FF.depthSortedIndices[3 * HF] = pF[jF], FF.depthSortedIndices[3 * HF + 1] = pF[jF + 1], FF.depthSortedIndices[3 * HF + 2] = pF[jF + 2]
-               }
-               this.updateIndices(FF.depthSortedIndices, void 0, !0)
-             }
-             return this
- ... (67 more removed lines; see GitHub link above)
+               return ef.forEach(tV), XV.forEach(tV), PV
+             }(cV.properties, oc)), VV === Fj || VV === Kj) {
+             const PV = null == XV ? void 0 : XV[rj],
+               tV = null == XV ? void 0 : XV[Wj];
+             Lc({
+               id: PV,
+               current_iteration: tV
+             }), cV.$set = sp(sp({}, cV.$set), {}, {
+               [Xc({
+                 id: PV,
+                 current_iteration: tV
+               }, VV === Kj ? "responded" : "dismissed")]: !0
+             })
+           } else VV === Oj && (cV.$set = sp(sp({}, cV.$set), {}, {
+             [dj]: (new Date).toISOString()
+           }));
+ ... (6 more added lines; see GitHub link above)
```

#### 153. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L3651-L3652` → after: `L6928-L6932`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR6928) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L6928-L6932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L6928-L6932) · [Before (L3651-L3652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L3651-L3652)

```diff
-           updateIndices(FF, jF) {
-             return this
+           const lV = sp(sp({}, cV.properties.$set), cV.$set);
+           if (CP(lV) || this.setPersonPropertiesForFlags(lV), !KP(this.config.before_send)) {
+             const VV = this._runBeforeSend(cV);
+             if (!VV) return;
+             cV = VV, cV.uuid = jp(cV.uuid, IS)
```

#### 154. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L3654-L3656` → after: `L6934-L6971`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR6934) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L6934-L6971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L6934-L6971) · [Before (L3654-L3656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L3654-L3656)

```diff
-           createNormals(FF) {
-             const jF = this.getVerticesData(WF.j.PositionKind),
-               pF = this.DvF();
+           this.sessionRecording && !this._replayDebugPropertiesPaused && vc(VV) && (this._replayDebugPropertiesPaused = !0, setTimeout((() => this._replayDebugPropertiesPaused = !1), 3e4));
+           const EV = sV.filter((VV => {
+             let {
+               channel: XV,
+               update: PV
+             } = VV;
+             var tV, pV, fV;
+             const IV = null !== (tV = null === (pV = cV.$set) || void 0 === pV ? void 0 : pV[XV.property]) && void 0 !== tV ? tV : UP(null === (fV = cV.properties) || void 0 === fV ? void 0 : fV.$set) ? cV.properties.$set[XV.property] : void 0;
+             return (null == PV ? void 0 : PV.pending) && IV === PV.value
+           }));
+           this._internalEventEmitter.emit("eventCaptured", cV);
+           const OV = null !== (tV = null == PV ? void 0 : PV._url) && void 0 !== tV ? tV : this.requestRouter.endpointFor("api", this.analyticsDefaultEndpoint),
+             FV = "recordings" === (null == PV ? void 0 : PV._batchKey) || /\/s\/(?:\?|$)/.test(OV),
+             KV = sp(sp(sp({
+               method: "POST",
+               url: OV,
+ ... (22 more added lines; see GitHub link above)
```

#### 155. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L3658-L3660` → after: `L6973-L6994`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR6973) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L6973-L6994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L6973-L6994) · [Before (L3658-L3660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L3658-L3660)

```diff
-             return HF = this.isVerticesDataPresent(WF.j.NormalKind) ? this.getVerticesData(WF.j.NormalKind) : [], tF.e.ComputeNormals(jF, pF, HF, {
-               useRightHandedSystem: this.TE().useRightHandedSystem
-             }), this.setVerticesData(WF.j.NormalKind, HF, FF), this
+             !KV.transport && !KV.callback && CP(null !== (WV = this.config.request_headers) && void 0 !== WV ? WV : {}) && this._isPageUnloading && (VV = "sendBeacon"), this._send_retriable_request(KV, VV)
+           } else this._requestQueue.enqueue(KV);
+           return cV
+         }
+         _addCaptureHook(VV) {
+           return this.on("eventCaptured", (XV => VV(XV.event, XV)))
+         }
+         getExtension(VV) {
+           var XV;
+           return null === (XV = this._browserClientAdapter) || void 0 === XV ? void 0 : XV.getExtension(VV)
+         }
+         _getBrowserClientAdapter() {
+           var VV;
+           return null !== (VV = this._browserClientAdapter) && void 0 !== VV ? VV : this._browserClientAdapter = new Oc(this)
+         }
+         _registerExtensionEventProperties(VV) {
+ ... (6 more added lines; see GitHub link above)
```

#### 156. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L3662-L3664` → after: `L6996-L7071`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR6996) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L6996-L7071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L6996-L7071) · [Before (L3662-L3664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L3662-L3664)

```diff
-           async optimizeIndicesAsync() {
-             const FF = this.DvF();
-             if (!FF) return this;
+         }
+         _processCookieIdentityChange() {
+           let VV = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
+           var XV, PV, tV;
+           return !!(null === (XV = this.persistence) || void 0 === XV ? void 0 : XV.consumeCookieIdentityChange()) && (this._cachedPersonProperties = null, "anonymous" === this.persistence.get_property("$user_state") && (null === (tV = this.sessionPersistence) || void 0 === tV || … [truncated]
+         }
+         calculateEventProperties(VV, XV, PV, tV, fV) {
+           if (PV = PV || new Date, !this.persistence || !this.sessionPersistence) return XV;
+           this._syncCookielessIdentity(), this.persistence.syncCookieProperties(), this._processCookieIdentityChange();
+           const IV = fV ? void 0 : this.persistence.remove_event_timer(VV);
+           let SV = sp({}, XV);
+           if (SV.token = this.config.token, SV.$config_defaults = this.config.defaults, this._inCookielessMode() && (SV[FX] = !0), "$snapshot" === VV) {
+             const VV = sp(sp({}, this.persistence.properties()), this.sessionPersistence.properties());
+             return SV.distinct_id = VV.distinct_id, (!EP(SV.distinct_id) && !rP(SV.distinct_id) || OP(SV.distinct_id)) && oI.error("Invalid distinct_id for replay event. This indicates a bug in your implementation"), SV
+           }
+           const gV = function(VV, XV, PV) {
+ ... (60 more added lines; see GitHub link above)
```

#### 157. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L3666-L3668` → after: `L7073-L7076`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR7073) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L7073-L7076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L7073-L7076) · [Before (L3666-L3668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L3666-L3668)

```diff
-               OptimizeIndices: jF
-             } = await pF.e(685).then((() => pF(55990)));
-             return jF(FF), this.setIndices(FF, this.getTotalVertices()), this
+               sessionId: VV,
+               windowId: XV
+             } = this.sessionManager.checkAndGetSessionAndWindowId(fV, PV.getTime(), !0);
+             SV.$session_id = VV, SV.$window_id = XV
```

#### 158. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L3670-L3674` → after: `L7078-L7088`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR7078) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L7078-L7088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L7078-L7088) · [Before (L3670-L3674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L3670-L3674)

```diff
-           alignWithNormal(FF, jF) {
-             jF || (jF = hF.e.Y);
-             const pF = vF.m.wl[0],
-               HF = vF.m.wl[1];
-             return vF.q.CrossToRef(jF, FF, HF), vF.q.CrossToRef(FF, HF, pF), this.rotationQuaternion ? vF.f.RotationQuaternionFromAxisToRef(pF, FF, HF, this.rotationQuaternion) : vF.q.RotationFromAxisToRef(pF, FF, HF, this.rotation), this
+           this.sessionPropsManager && JI(SV, this.sessionPropsManager.getSessionProps());
+           try {
+             var jV;
+             if (this.sessionRecording) {
+               const XV = this.sessionRecording.sdkDebugProperties,
+                 PV = !this._replayDebugPropertiesPaused && vc(VV);
+               for (const VV in XV)(PV || bP(zc, VV)) && (SV[VV] = XV[VV])
+             }
+             SV.$sdk_debug_retry_queue_size = null === (jV = this._retryQueue) || void 0 === jV ? void 0 : jV.length
+           } catch (VV) {
+             SV.$sdk_debug_error_capturing_properties = String(VV)
```

#### 159. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L3676-L3677` → after: `L7090-L7261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR7090) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L7090-L7261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L7090-L7261) · [Before (L3676-L3677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L3676-L3677)

```diff
-           _checkOcclusionQuery() {
-             return !1
+           let ZV;
+           if (this.requestRouter.region === gc && (SV.$lib_custom_api_host = this.config.api_host), ZV = "$pageview" !== VV || fV ? "$pageleave" !== VV || fV ? this.pageViewManager.doEvent() : this.pageViewManager.doPageLeave(PV) : this.pageViewManager.doPageView(PV, tV), SV = JI … [truncated]
+             const VV = PV.getTime() - IV;
+             SV.$duration = parseFloat((VV / 1e3).toFixed(3))
+           }
+           fP && this.config.opt_out_useragent_filter && (SV.$browser_type = this._is_bot() ? "bot" : "browser");
+           const cV = this.persistence.properties(),
+             bV = this.sessionPersistence.properties(),
+             kV = SV.$groups,
+             LV = cV.$groups;
+           UP(kV) && !CP(kV) && (SV.$groups = sp(sp({}, UP(LV) ? LV : {}), kV)), GI(["$referrer", "$referring_domain"], (VV => {
+             VV in cV && delete bV[VV]
+           }));
+           const TV = {};
+           if (this._extensionEventPropertyProducers.length > 0)
+             for (const pV of this._extensionEventPropertyProducers.slice()) try {
+ ... (156 more added lines; see GitHub link above)
```

#### 160. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L3679-L3706` → after: `L7263-L7269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR7263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L7263-L7269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L7263-L7269) · [Before (L3679-L3706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L3679-L3706)

```diff
-           disableEdgesRendering() {
-             throw (0, ZF.l)("EdgesRenderer")
-           }
-           enableEdgesRendering(FF, jF, pF) {
-             throw (0, ZF.l)("EdgesRenderer")
-           }
-           getConnectedParticleSystems() {
-             return this._scene.bY.filter((FF => FF.emitter === this))
-           }
-         }, (() => {
-           const pF = "function" === typeof Symbol && Symbol.metadata ? Object.create(gF[Symbol.metadata] ?? null) : void 0;
-           jF = [OF.e.filter((function() {
-             return !Array.isArray(arguments.length <= 0 ? void 0 : arguments[0]) && !Array.isArray(arguments.length <= 3 ? void 0 : arguments[3]) && !Array.isArray(arguments.length <= 4 ? void 0 : arguments[4]) && !Array.isArray(arguments.length <= 5 ? void 0 : arguments[5]) && ! … [truncated]
-           }))], (0, HF.i)(FF, null, jF, {
-             kind: "method",
-             name: "_ApplySkeleton",
- ... (12 more removed lines; see GitHub link above)
+         }
+         canRenderSurveyAsync(VV) {
+           let XV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+           var PV, tV;
+           return null !== (PV = null === (tV = this.surveys) || void 0 === tV ? void 0 : tV.canRenderSurveyAsync(VV, XV)) && void 0 !== PV ? PV : Promise.resolve({
+             visible: !1,
+             disabledReason: dc
```

#### 161. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L3708-L3813` → after: `L7271-L7530`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR7271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L7271-L7530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L7271-L7530) · [Before (L3708-L3813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L3708-L3813)

```diff
-         })(), FF.OCCLUSION_TYPE_NONE = ((0, HF.k)(FF, iF), 0), FF.OCCLUSION_TYPE_OPTIMISTIC = 1, FF.OCCLUSION_TYPE_STRICT = 2, FF.OCCLUSION_ALGORITHM_TYPE_ACCURATE = 0, FF.OCCLUSION_ALGORITHM_TYPE_CONSERVATIVE = 1, FF.CULLINGSTRATEGY_STANDARD = 0, FF.CULLINGSTRATEGY_BOUNDINGSPHER … [truncated]
-       })(),
-       xF = !1;
- 
-     function fF() {
-       xF || (xF = !0, (0, XF.d)("BABYLON.AbstractMesh", LF))
-     }(iF = LF.prototype).createOrUpdateSubmeshesOctree ?? (iF.createOrUpdateSubmeshesOctree = (0, ZF.k)("AbstractMesh", "createOrUpdateSubmeshesOctree")), (lF = LF.prototype).getPhysicsImpostor ?? (lF.getPhysicsImpostor = (0, ZF.k)("AbstractMesh", "getPhysicsImpostor")), (sF = LF … [truncated]
-   },
-   43200: (FF, jF, pF) => {
-     pF.d(jF, {
-       b: () => yF
-     });
-     var HF = pF(39410),
-       oF = pF(39509),
-       vF = pF(43197),
-       WF = pF(42944),
- ... (90 more removed lines; see GitHub link above)
+         }
+         _validateIdentifyId(VV) {
+           return !VV || OP(VV) ? (oI.critical("Unique user id has not been set in posthog.identify"), !1) : "$posthog_cookieless" === VV ? (oI.critical(`The string "${VV}" was set in posthog.identify which indicates an error. This ID is only used as a sentinel value.`), !1) : ![" … [truncated]
+         }
+         identify(VV, XV, PV) {
+           if (!this.__loaded || !this.persistence) return oI.uninitializedWarning("posthog.identify");
+           if (rP(VV) && (VV = VV.toString(), oI.warn("The first argument to posthog.identify was a number, but it should be a string. It has been converted to a string.")), !this._validateIdentifyId(VV)) return;
+           if (!this._requirePersonProcessing("posthog.identify")) return;
+           this._syncCookielessIdentity();
+           const tV = this.get_distinct_id(),
+             pV = this.persistence.syncCookieProperties() && this.get_distinct_id() !== tV,
+             fV = this._processCookieIdentityChange(!1),
+             IV = this.persistence._beginCookieSyncSuppression();
+           let SV = !1;
+           try {
+             const tV = this.get_distinct_id();
+ ... (244 more added lines; see GitHub link above)
```

#### 162. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L3816-L3834` → after: `L7534-L7568`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR7534) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L7534-L7568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L7534-L7568) · [Before (L3816-L3834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L3816-L3834)

```diff
-         this._notifyUpdate(oF)
-       }
-       updateVerticesDataDirectly(FF, jF, pF) {
-         let HF = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
-         const oF = this.getVertexBuffer(FF);
-         oF && (oF.updateDirectly(jF, pF, HF), this._notifyUpdate(FF))
-       }
-       updateVerticesData(FF, jF) {
-         let pF = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
-         const HF = this.getVertexBuffer(FF);
-         HF && (HF.update(jF), FF === WF.j.PositionKind && this._updateBoundingInfo(pF, jF), this._notifyUpdate(FF))
-       }
-       _updateBoundingInfo(FF, jF) {
-         if (FF && this._updateExtend(jF), this._resetPointsArrayCache(), FF) {
-           const FF = this._meshes;
-           for (const jF of FF) {
- ... (3 more removed lines; see GitHub link above)
+         alias(VV, XV) {
+           return VV === this.get_property("$people_distinct_id") ? (oI.critical("Attempting to create alias for existing People user - aborting."), -2) : this._requirePersonProcessing("posthog.alias") ? (lP(XV) && (XV = this.get_distinct_id()), VV !== XV ? (this._register_single( … [truncated]
+             alias: VV,
+             distinct_id: XV
+           })) : (oI.warn("alias matches current distinct_id - skipping api call."), this.identify(VV), -1)) : void 0
+         }
+         set_config(VV) {
+           const XV = sp({}, this.config);
+           if (UP(VV)) {
+             var PV, tV, pV, IV, SV, gV, jV, ZV, cV, bV, kV, LV, TV, wV;
+             JI(this.config, Nc(VV));
+             const UV = this._is_persistence_disabled();
+             if (this.persistence) {
+               const VV = "sessionStorage" === this.config.persistence || "memory" === this.config.persistence;
+               var nV, eV;
+               if (VV && this.sessionPersistence !== this.persistence && (null === (nV = this.sessionPersistence) || void 0 === nV || nV.remove(), null === (eV = this.sessionPersistence) || void 0 === eV || eV.destroy()), this.persistence.update_config(this.config, XV, UV), VV) th … [truncated]
+ ... (19 more added lines; see GitHub link above)
```

#### 163. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L3837-L3941` → after: `L7571-L7572`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR7571) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L7571-L7572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L7571-L7572) · [Before (L3837-L3941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L3837-L3941)

```diff
-       }
-       _bind(FF, jF, pF, HF) {
-         if (!FF) return;
-         void 0 === jF && (jF = this._indexBuffer);
-         const oF = this.getVertexBuffers();
-         if (!oF) return;
-         if (jF != this._indexBuffer || !this._vertexArrayObjects && !HF) return void this._engine.bindBuffers(oF, jF, FF, pF);
-         const vF = HF || this._vertexArrayObjects,
-           WF = this._engine;
-         vF[FF.key] || (vF[FF.key] = WF.recordVertexArrayObject(oF, jF, FF, pF)), WF.bindVertexArrayObject(vF[FF.key], jF)
-       }
-       getTotalVertices() {
-         return this.isReady() ? this._totalVertices : 0
-       }
-       getVerticesData(FF, jF, pF) {
-         const HF = this.getVertexBuffer(FF);
- ... (89 more removed lines; see GitHub link above)
+         _overrideSDKInfo(VV, XV) {
+           fV.LIB_NAME = VV, fV.LIB_VERSION = XV
```

#### 164. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L3943-L3958` → after: `L7574-L7596`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR7574) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L7574-L7596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L7574-L7596) · [Before (L3943-L3958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L3943-L3958)

```diff
-       }
-       _applyToMesh(FF) {
-         for (const jF in this._vertexBuffers) {
-           const pF = this._vertexBuffers[jF];
-           pF._buffer.getBuffer() || pF.create(), jF === WF.j.PositionKind && (this._extend || this._updateExtend(), FF.buildBoundingInfo(this._extend.minimum, this._extend.maximum), FF._createGlobalSubMesh(FF.isUnIndexed), FF._updateBoundingInfo())
-         }!this._indexBuffer && this._indices && this._indices.length > 0 && (this._indexBuffer = this._engine.createIndexBuffer(this._indices, this._updatable, "Geometry_" + this.id + "_IndexBuffer")), FF._syncGeometryWithMorphTargetManager(), FF.synchronizeInstances()
-       }
-       _notifyUpdate(FF) {
-         this.onGeometryUpdated && this.onGeometryUpdated(this, FF), this._vertexArrayObjects && this._disposeVertexArrayObjects();
-         for (const jF of this._meshes) jF._markSubMeshesAsAttributesDirty()
-       }
-       load(FF, jF) {
-         2 !== this.delayLoadState && (this.isReady() ? jF && jF() : (this.delayLoadState = 2, this._queueLoad(FF, jF)))
-       }
-       _queueLoad(FF, jF) {
-         this.delayLoadingFile && (FF.addPendingData(this), (async () => {
+         startSessionRecording(VV) {
+           const XV = !0 === VV,
+             PV = {
+               sampling: XV || !!(null == VV ? void 0 : VV.sampling),
+               linked_flag: XV || !!(null == VV ? void 0 : VV.linked_flag),
+               url_trigger: XV || !!(null == VV ? void 0 : VV.url_trigger),
+               event_trigger: XV || !!(null == VV ? void 0 : VV.event_trigger)
+             };
+           var tV, pV, fV, IV, SV;
+           Object.values(PV).some(Boolean) && (null === (tV = this.sessionManager) || void 0 === tV || tV.checkAndGetSessionAndWindowId(), PV.sampling && (null === (pV = this.sessionRecording) || void 0 === pV || pV.overrideSampling()), PV.linked_flag && (null === (fV = this.sessi … [truncated]
+             disable_session_recording: !1
+           })
+         }
+         stopSessionRecording() {
+           this.set_config({
+             disable_session_recording: !0
+ ... (7 more added lines; see GitHub link above)
```

#### 165. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L3960-L3966` → after: `L7598-L7603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR7598) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L7598-L7603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L7598-L7603) · [Before (L3960-L3966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L3960-L3966)

```diff
-             const pF = await FF._loadDelayedFileAsync(this.delayLoadingFile, !1, !0);
-             if (!this._delayLoadingFunction) return void FF.removePendingData(this);
-             this._delayLoadingFunction(JSON.parse(pF), this), this.delayLoadState = 1, this._delayInfo = [], FF.removePendingData(this);
-             const HF = this._meshes,
-               oF = HF.length;
-             for (let FF = 0; FF < oF; FF++) this._applyToMesh(HF[FF]);
-             jF && jF()
+             if (!this.exceptions) return;
+             const PV = this.exceptions.buildProperties(VV, {
+               handled: !0,
+               syntheticException: new Error("PostHog syntheticException")
+             });
+             return this.exceptions.sendExceptionEvent(sp(sp({}, PV), XV))
```

#### 166. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L3968-L3977` → after: `L7605`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR7605) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L7605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L7605) · [Before (L3968-L3977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L3968-L3977)

```diff
-             FF.removePendingData(this), FF.BX || qF.e.Error(`Unable to delay load geometry "${this.id}" from "${this.delayLoadingFile}": ${pF}`)
-           }
-         })())
-       }
-       toLeftHanded() {
-         const FF = this.DvF(!1);
-         if (null != FF && FF.length > 0) {
-           for (let jF = 0; jF < FF.length; jF += 3) {
-             const pF = FF[jF + 0];
-             FF[jF + 0] = FF[jF + 2], FF[jF + 2] = pF
+             return
```

#### 167. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L3981-L3984` → after: `L7608-L7610`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR7608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L7608-L7610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L7608-L7610) · [Before (L3981-L3984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L3981-L3984)

```diff
-         const jF = this.getVerticesData(WF.j.PositionKind, !1);
-         if (null != jF && jF.length > 0) {
-           for (let FF = 0; FF < jF.length; FF += 3) jF[FF + 2] = -jF[FF + 2];
-           this.setVerticesData(WF.j.PositionKind, jF, !1)
+         addExceptionStep(VV, XV) {
+           var PV;
+           null === (PV = this.exceptions) || void 0 === PV || PV.addExceptionStep(VV, XV)
```

#### 168. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L3986-L3989` → after: `L7612-L7614`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR7612) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L7612-L7614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L7612-L7614) · [Before (L3986-L3989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L3986-L3989)

```diff
-         const pF = this.getVerticesData(WF.j.NormalKind, !1);
-         if (null != pF && pF.length > 0) {
-           for (let FF = 0; FF < pF.length; FF += 3) pF[FF + 2] = -pF[FF + 2];
-           this.setVerticesData(WF.j.NormalKind, pF, !1)
+         captureLog(VV) {
+           var XV;
+           null === (XV = this.logs) || void 0 === XV || XV.captureLog(VV)
```

#### 169. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L3991-L4012` → after: `L7616-L7618`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR7616) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L7616-L7618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L7616-L7618) · [Before (L3991-L4012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L3991-L4012)

```diff
-       }
-       _resetPointsArrayCache() {
-         this._positions = null
-       }
-       _generatePointsArray() {
-         if (this._positions) return !0;
-         const FF = this.getVerticesData(WF.j.PositionKind);
-         if (!FF || 0 === FF.length) return !1;
-         for (let jF = 3 * this._positionsCache.length, pF = this._positionsCache.length; jF < FF.length; jF += 3, ++pF) this._positionsCache[pF] = HF.q.FromArray(FF, jF);
-         for (let jF = 0, pF = 0; jF < FF.length; jF += 3, ++pF) this._positionsCache[pF].set(FF[0 + jF], FF[1 + jF], FF[2 + jF]);
-         return this._positionsCache.length = FF.length / 3, this._positions = this._positionsCache, !0
-       }
-       BX() {
-         return this._isDisposed
-       }
-       _disposeVertexArrayObjects() {
- ... (6 more removed lines; see GitHub link above)
+         get logger() {
+           var XV, PV;
+           return null !== (XV = null === (PV = this.logs) || void 0 === PV ? void 0 : PV.logger) && void 0 !== XV ? XV : VV._noopLogger
```

#### 170. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L4014-L4063` → after: `L7620-L7623`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR7620) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L7620-L7623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L7620-L7623) · [Before (L4014-L4063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L4014-L4063)

```diff
-       }
-       dispose() {
-         const FF = this._meshes,
-           jF = FF.length;
-         let pF;
-         for (pF = 0; pF < jF; pF++) this.releaseForMesh(FF[pF]);
-         this._meshes.length = 0, this._disposeVertexArrayObjects();
-         for (const HF in this._vertexBuffers) this._vertexBuffers[HF].dispose();
-         if (this._vertexBuffers = {}, this._totalVertices = 0, this._indexBuffer && this._engine._releaseBuffer(this._indexBuffer), this._indexBuffer = null, this._indices = [], this.delayLoadState = 0, this.delayLoadingFile = null, this._delayLoadingFunction = null, this._delayI … [truncated]
-           const FF = this._parentContainer.geometries.indexOf(this);
-           FF > -1 && this._parentContainer.geometries.splice(FF, 1), this._parentContainer = null
-         }
-         this._isDisposed = !0
-       }
-       copy(FF) {
-         const jF = new yF(FF, this._scene),
- ... (34 more removed lines; see GitHub link above)
+         startExceptionAutocapture(VV) {
+           this.set_config({
+             capture_exceptions: null == VV || VV
+           })
```

#### 171. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L4065-L4170` → after: `L7625-L7690`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR7625) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L7625-L7690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L7625-L7690) · [Before (L4065-L4170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L4065-L4170)

```diff
-         for (HF in jF._updatable = oF, jF.delayLoadState = this.delayLoadState, jF.delayLoadingFile = this.delayLoadingFile, jF._delayLoadingFunction = this._delayLoadingFunction, this._delayInfo) jF._delayInfo = jF._delayInfo || [], jF._delayInfo.push(HF);
-         return jF._boundingInfo = new zF.d(this._extend.minimum, this._extend.maximum), jF
-       }
-       serialize() {
-         const FF = {};
-         return FF.id = this.id, FF.uniqueId = this.uniqueId, FF.updatable = this._updatable, gF.c && gF.c.HasTags(this) && (FF.tags = gF.c.GetTags(this)), FF
-       }
-       _toNumberArray(FF) {
-         return Array.isArray(FF) ? FF : Array.prototype.slice.call(FF)
-       }
-       clearCachedData() {
-         this._totalIndices = this._indices.length, this._indices = [], this._resetPointsArrayCache();
-         for (const FF in this._vertexBuffers) Object.prototype.hasOwnProperty.call(this._vertexBuffers, FF) && (this._vertexBuffers[FF]._buffer._data = null)
-       }
-       serializeVerticeData() {
-         const FF = this.serialize();
- ... (90 more removed lines; see GitHub link above)
+         stopExceptionAutocapture() {
+           this.set_config({
+             capture_exceptions: !1
+           })
+         }
+         loadToolbar(VV) {
+           var XV, PV;
+           return null !== (XV = null === (PV = this.toolbar) || void 0 === PV ? void 0 : PV.loadToolbar(VV)) && void 0 !== XV && XV
+         }
+         get_property(VV) {
+           var XV;
+           return null === (XV = this.persistence) || void 0 === XV ? void 0 : XV.props[VV]
+         }
+         getSessionProperty(VV) {
+           var XV;
+           return null === (XV = this.sessionPersistence) || void 0 === XV ? void 0 : XV.props[VV]
+ ... (50 more added lines; see GitHub link above)
```

#### 172. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L4172-L4191` → after: `L7692-L7761`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR7692) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L7692-L7761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L7692-L7761) · [Before (L4172-L4191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L4172-L4191)

```diff
-             jF.setVerticesData(WF.j.MatricesIndicesExtraKind, oF, !1)
-           }
-           if (pF.matricesWeightsAttrDesc && pF.matricesWeightsAttrDesc.count > 0) {
-             const HF = new Float32Array(FF, pF.matricesWeightsAttrDesc.offset, pF.matricesWeightsAttrDesc.count);
-             jF.setVerticesData(WF.j.MatricesWeightsKind, HF, !1)
-           }
-           if (pF.indicesAttrDesc && pF.indicesAttrDesc.count > 0) {
-             const HF = new Int32Array(FF, pF.indicesAttrDesc.offset, pF.indicesAttrDesc.count);
-             jF.setIndices(HF, null)
-           }
-           if (pF.subMeshesAttrDesc && pF.subMeshesAttrDesc.count > 0) {
-             const HF = new Int32Array(FF, pF.subMeshesAttrDesc.offset, 5 * pF.subMeshesAttrDesc.count);
-             jF.hY = [];
-             for (let FF = 0; FF < pF.subMeshesAttrDesc.count; FF++) {
-               const pF = HF[5 * FF + 0],
-                 oF = HF[5 * FF + 1],
- ... (4 more removed lines; see GitHub link above)
+             var cV, bV;
+             this.consent.optInOut(!0), this._sync_opt_out_with_persistence(), this._start_queue_if_opted_in(), null === (PV = this.sessionRecording) || void 0 === PV || PV.startIfEnabledOrStop(), "on_reject" == this.config.cookieless_mode && (null === (cV = this.surveys) || void  … [truncated]
+               send_instantly: !0
+             }), this.config.capture_pageview && this._captureInitialPageview()
+           } else oI.warn(Wc)
+         }
+         opt_out_capturing() {
+           "always" !== this.config.cookieless_mode ? (this.consent.optInOut(!1), this._sync_opt_out_with_persistence(), "on_reject" === this.config.cookieless_mode && this._enterCookielessMode()) : oI.warn(Wc)
+         }
+         _enterCookielessMode() {
+           var VV, XV;
+           const PV = this.sessionRecording;
+           null == PV || PV.dispose({
+             discardBufferedEvents: !0
+           }), "$posthog_cookieless" !== this.get_distinct_id() && this._reset(!0, !0), this.register({
+             distinct_id: OX,
+ ... (54 more added lines; see GitHub link above)
```

#### 173. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L4194-L4213` → after: `L7767-L7769`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR7767) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L7767-L7769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L7767-L7769) · [Before (L4194-L4213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L4194-L4213)

```diff
-         } else if (FF.positions && FF.normals && FF.indices) {
-           if (jF.setVerticesData(WF.j.PositionKind, FF.positions, FF.positions._updatable || FF.positionsUpdatable), jF.setVerticesData(WF.j.NormalKind, FF.normals, FF.normals._updatable || FF.normalsUpdatable), FF.tangents && jF.setVerticesData(WF.j.TangentKind, FF.tangents, FF. … [truncated]
-             if (FF.matricesIndices._isExpanded || FF.matricesIndicesExpanded) delete FF.matricesIndices._isExpanded, delete FF.matricesIndicesExpanded, jF.setVerticesData(WF.j.MatricesIndicesKind, FF.matricesIndices, FF.matricesIndices._updatable || FF.matricesIndicesUpdatable);
-             else {
-               const pF = [];
-               for (let jF = 0; jF < FF.matricesIndices.length; jF++) {
-                 const HF = FF.matricesIndices[jF];
-                 pF.push(255 & HF), pF.push((65280 & HF) >> 8), pF.push((16711680 & HF) >> 16), pF.push(HF >> 24 & 255)
-               }
-               jF.setVerticesData(WF.j.MatricesIndicesKind, pF, FF.matricesIndices._updatable || FF.matricesIndicesUpdatable)
-             } if (FF.matricesIndicesExtra)
-             if (FF.matricesIndicesExtraExpanded || FF.matricesIndicesExtra._isExpanded) delete FF.matricesIndices._isExpanded, delete FF.matricesIndicesExtraExpanded, jF.setVerticesData(WF.j.MatricesIndicesExtraKind, FF.matricesIndicesExtra, FF.matricesIndicesExtra._updatable ||  … [truncated]
-             else {
-               const pF = [];
-               for (let jF = 0; jF < FF.matricesIndicesExtra.length; jF++) {
-                 const HF = FF.matricesIndicesExtra[jF];
- ... (4 more removed lines; see GitHub link above)
+           for (const fV of PV)
+             if (pV.properties && KP(pV.properties[fV])) return oI.warn(`Event '${VV.event}' had its '${fV}' property removed in a beforeSend function. This property is required for ingestion, so the event will be dropped.`), null;
+           return pV
```

#### 174. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L4215-L4220` → after: `L7771-L7773`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR7771) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L7771-L7773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L7771-L7773) · [Before (L4215-L4220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L4215-L4220)

```diff
-         if (FF.hY) {
-           jF.hY = [];
-           for (let pF = 0; pF < FF.hY.length; pF++) {
-             const HF = FF.hY[pF];
-             tF.e.AddToMesh(HF.materialIndex, HF.verticesStart, HF.verticesCount, HF.indexStart, HF.indexCount, jF)
-           }
+         getPageViewId() {
+           var VV;
+           return null === (VV = this.pageViewManager._currentPageview) || void 0 === VV ? void 0 : VV.pageViewId
```

#### 175. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L4222-L4257` → after: `L7775-L7779`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR7775) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L7775-L7779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L7775-L7779) · [Before (L4222-L4257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L4222-L4257)

```diff
-         jF._shouldGenerateFlatShading && (jF.convertToFlatShadedMesh(), jF._shouldGenerateFlatShading = !1), jF.computeWorldMatrix(!0), pF.onMeshImportedObservable.notifyObservers(jF)
-       }
-       static _CleanMatricesWeights(FF, jF) {
-         const pF = .001;
-         if (!KF.e.CleanBoneMatrixWeights) return;
-         let HF;
-         if (!(FF.skeletonId > -1)) return;
-         {
-           const pF = jF.TE().getLastSkeletonById(FF.skeletonId);
-           if (!pF) return;
-           HF = pF.bones.length
-         }
-         const oF = jF.getVerticesData(WF.j.MatricesIndicesKind),
-           vF = jF.getVerticesData(WF.j.MatricesIndicesExtraKind),
-           tF = FF.matricesWeights,
-           zF = FF.matricesWeightsExtra,
- ... (20 more removed lines; see GitHub link above)
+         captureTraceFeedback(VV, XV) {
+           this.capture("$ai_feedback", {
+             $ai_trace_id: String(VV),
+             $ai_feedback_text: XV
+           })
```

#### 176. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L4259-L4287` → after: `L7781-L7786`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR7781) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L7781-L7786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L7781-L7786) · [Before (L4259-L4287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L4259-L4287)

```diff
-         jF.setVerticesData(WF.j.MatricesIndicesKind, oF), FF.matricesWeightsExtra && jF.setVerticesData(WF.j.MatricesIndicesExtraKind, vF)
-       }
-       static Parse(FF, jF, pF) {
-         const oF = new yF(FF.id, jF, void 0, FF.updatable);
-         return oF._loadedUniqueId = FF.uniqueId, gF.c && gF.c.AddTagsTo(oF, FF.tags), FF.delayLoadingFile ? (oF.delayLoadState = 4, oF.delayLoadingFile = pF + FF.delayLoadingFile, oF._boundingInfo = new zF.d(HF.q.FromArray(FF.boundingBoxMinimum), HF.q.FromArray(FF.boundingBoxMaxi … [truncated]
-       }
-     }
-   },
-   43237: (FF, jF, pF) => {
-     pF.d(jF, {
-       b: () => qF,
-       c: () => lF
-     });
-     var HF = pF(39410),
-       oF = pF(41093),
-       vF = pF(43213),
- ... (13 more removed lines; see GitHub link above)
+         captureTraceMetric(VV, XV, PV) {
+           this.capture("$ai_metric", {
+             $ai_trace_id: String(VV),
+             $ai_metric_name: XV,
+             $ai_metric_value: String(PV)
+           })
```

#### 177. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L4289-L4402` → after: `L7788-L7791`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR7788) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L7788-L7791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L7788-L7791) · [Before (L4289-L4402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L4289-L4402)

```diff
-         this._syncSubMeshes()
-       }
-       getClassName() {
-         return "InstancedMesh"
-       }
-       get lightSources() {
-         return this._sourceMesh._lightSources
-       }
-       _resyncLightSources() {}
-       _resyncLightSource() {}
-       _removeLightSource() {}
-       get receiveShadows() {
-         return this._sourceMesh.receiveShadows
-       }
-       set receiveShadows(FF) {
-         this._sourceMesh?.receiveShadows !== FF && oF.e.Warn("Setting receiveShadows on an instanced mesh has no effect")
- ... (98 more removed lines; see GitHub link above)
+         _checkLocalStorageForDebug(VV) {
+           const XV = dP(VV) && !VV,
+             PV = kS._is_supported() && "true" === kS._get("ph_debug");
+           return !XV && (!!PV || VV)
```

#### 178. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L4404-L4413` → after: `L7793-L7802`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR7793) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L7793-L7802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L7793-L7802) · [Before (L4404-L4413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L4404-L4413)

```diff
-         return !1
-       }
-       _postActivate() {
-         this._sourceMesh.edgesShareWithInstances && this._sourceMesh._edgesRenderer && this._sourceMesh._edgesRenderer.isEnabled && this._sourceMesh._renderingGroup ? (this._sourceMesh._renderingGroup._edgesRenderers.pushNoDuplicate(this._sourceMesh._edgesRenderer), this._sourceM … [truncated]
-       }
-       getWorldMatrix() {
-         if (this._currentLOD && this._currentLOD !== this._sourceMesh && this._currentLOD.billboardMode !== KF.d.BILLBOARDMODE_NONE && this._currentLOD._masterMesh !== this) {
-           this._billboardWorldMatrix || (this._billboardWorldMatrix = new HF.e);
-           const FF = this._currentLOD._masterMesh;
-           return this._currentLOD._masterMesh = this, HF.m.wl[7].wT(this._currentLOD.position), this._currentLOD.position.set(0, 0, 0), this._billboardWorldMatrix.wT(this._currentLOD.computeWorldMatrix(!0)), this._currentLOD.position.wT(HF.m.wl[7]), this._currentLOD._masterMesh = … [truncated]
+       };
+     Mc.__defaultExtensionClasses = {}, Mc._noopLogger = (() => {
+         const VV = () => {};
+         return {
+           trace: VV,
+           debug: VV,
+           info: VV,
+           warn: VV,
+           error: VV,
+           fatal: VV
```

#### 179. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L4415-L4468` → after: `L7804-L7828`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR7804) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L7804-L7828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L7804-L7828) · [Before (L4415-L4468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L4415-L4468)

```diff
-         return super.getWorldMatrix()
-       }
-       get uE() {
-         return !0
-       }
-       getLOD(FF) {
-         if (!FF) return this;
-         const jF = this.AKF.getLODLevels();
-         if (jF && 0 !== jF.length) {
-           const jF = this.KU();
-           this._currentLOD = this.AKF.getLOD(FF, jF.DKF)
-         } else this._currentLOD = this.AKF;
-         return this._currentLOD
-       }
-       _preActivateForIntermediateRendering(FF) {
-         return this.AKF._preActivateForIntermediateRendering(FF)
- ... (38 more removed lines; see GitHub link above)
+       })(),
+       function(VV, XV) {
+         for (let PV = 0; XV.length > PV; PV++) VV.prototype[XV[PV]] = RI(VV.prototype[XV[PV]])
+       }(Mc, ["identify"]);
+     var Ac = class {
+       constructor(VV) {
+         this.disabled = !1 === VV;
+         const XV = UP(VV) ? VV : {};
+         this.thresholdPx = XV.threshold_px || 30, this.timeoutMs = XV.timeout_ms || 1e3, this.clickCount = XV.click_count || 3, this.clicks = []
+       }
+       isRageClick(VV, XV, PV) {
+         if (this.disabled) return !1;
+         const tV = this.clicks[this.clicks.length - 1];
+         if (tV && Math.abs(VV - tV.x) + Math.abs(XV - tV.y) < this.thresholdPx && this.timeoutMs > PV - tV.timestamp) {
+           if (this.clicks.push({
+               x: VV,
+ ... (9 more added lines; see GitHub link above)
```

#### 180. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L4470-L4471` → after: `L7830-L7832`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR7830) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L7830-L7832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L7830-L7832) · [Before (L4470-L4471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L4470-L4471)

```diff
-     }
-     let gF = !1;
+     };
+     const yc = "$copy_autocapture",
+       xc = hI("[AutoCapture]");
```

#### 181. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L4473-L4478` → after: `L7834-L7835`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR7834) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L7834-L7835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L7834-L7835) · [Before (L4473-L4478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L4473-L4478)

```diff
-     function iF(FF, jF, pF, HF, oF) {
-       for (let vF = 0; vF < jF.length; vF++) {
-         const WF = FF[jF[vF]] ?? 0,
-           tF = oF + pF[vF];
-         WF.toArray ? WF.toArray(HF, tF) : WF.copyToArray ? WF.copyToArray(HF, tF) : HF[tF] = WF
-       }
+     function Hc(VV, XV) {
+       return XV.length > VV ? XV.slice(0, VV) + "..." : XV
```

#### 182. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L4481-L4486` → after: `L7838-L7884`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR7838) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L7838-L7884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L7838-L7884) · [Before (L4481-L4486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L4481-L4486)

```diff
-     function lF() {
-       gF || (gF = !0, WF.b._instancedMeshFactory = (FF, jF) => {
-         const pF = new qF(FF, jF);
-         if (jF.vU) {
-           pF.vU = {};
-           for (const FF in jF.vU) pF.vU[FF] = jF.vU[FF]
+     function mc(VV) {
+       if (VV.previousElementSibling) return VV.previousElementSibling;
+       let XV = VV;
+       do {
+         XV = XV.previousSibling
+       } while (XV && !aS(XV));
+       return XV
+     }
+     var Vb = class {
+         _clearPointer() {
+           this._pointerDown = void 0, clearTimeout(this._pointerExpiry), this._pointerExpiry = void 0
+         }
+         _isExcludedPointerTarget(VV) {
+           var XV;
+           if (!Sg(VV)) return !0;
+           const PV = null !== (XV = this._refreshConfig().css_selector_ignorelist) && void 0 !== XV ? XV : RS,
+ ... (31 more added lines; see GitHub link above)
```

#### 183. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L4488-L4556` → after: `L7886-L7900`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR7886) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L7886-L7900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L7886-L7900) · [Before (L4488-L4556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L4488-L4556)

```diff
-         return pF
-       }, WF.b.prototype.pU = function(FF, jF) {
-         if (!this.vU) {
-           this.vU = {};
-           for (const FF of this.instances) FF.vU = {}
-         }
-         this._userInstancedBuffersStorage || (this._userInstancedBuffersStorage = {
-           data: {},
-           vertexBuffers: {},
-           strides: {},
-           sizes: {},
-           vertexArrayObjects: this.Gl().getCaps().vertexArrayObject ? {} : void 0
-         }), this.vU[FF] = null, this._userInstancedBuffersStorage.strides[FF] = jF;
-         const pF = this._userInstancedBuffersStorage;
-         pF.interleavedKinds = [], pF.interleavedOffsets = [], pF.interleavedRowStride = 0;
-         for (const HF in pF.strides) pF.interleavedKinds.push(HF), pF.interleavedOffsets.push(pF.interleavedRowStride), pF.interleavedRowStride += pF.strides[HF];
- ... (53 more removed lines; see GitHub link above)
+         _recoverClickTarget(VV) {
+           var XV;
+           const PV = this._pointerDown;
+           this._clearPointer();
+           const tV = hS(VV);
+           if ((null == PV ? void 0 : PV.released) && PV.target.isConnected && PV.distinctId === (null === (XV = this._client) || void 0 === XV ? void 0 : XV.distinctId) && VV.pointerId === PV.id && (VV.detail > 0 || "touch" === VV.pointerType || "pen" === VV.pointerType) && 0 === … [truncated]
+             var pV;
+             if (PV.excluded) return null;
+             const VV = null !== (pV = this._refreshConfig().css_selector_ignorelist) && void 0 !== pV ? pV : RS;
+             return [tV, null == mX ? void 0 : mX.documentElement, null == mX ? void 0 : mX.body].some((XV => {
+               if (!XV) return !1;
+               const PV = BS(XV);
+               return bP(PV, "ph-no-capture") || bP(PV, "ph-sensitive") || !Sg(XV) || gg(XV) || VV.some((VV => GS(XV, VV)))
+             })) ? null : PV.target
+           }
```

#### 184. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L4558-L4615` → after: `L7902-L8307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR7902) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L7902-L8307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L7902-L8307) · [Before (L4558-L4615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L4558-L4615)

```diff
-         this._invalidateInstanceVertexArrayObject(), this.vU = {}
-       }, (0, CF.d)("BABYLON.InstancedMesh", qF))
-     }
-   },
-   43187: (FF, jF, pF) => {
-     pF.d(jF, {
-       b: () => kF,
-       e: () => NF,
-       g: () => eF
-     });
-     var HF, oF, vF, WF, tF, KF, zF, CF, qF, gF, iF, lF, sF, ZF, yF = pF(39429),
-       JF = pF(42910),
-       RF = pF(42853),
-       DF = pF(41087),
-       hF = pF(42838),
-       bF = pF(43193),
- ... (42 more removed lines; see GitHub link above)
+         constructor(VV) {
+           this._configSource = VV, this.name = Yc, this._initialized = !1, this._isDisabledServerSide = null, this._hasReceivedConfigResponse = !1, this._elementSelectorsByOwner = new Map, this._elementsChainAsString = !1, this._config = {
+             enabled: !1,
+             rageclick: !1,
+             maskAllElementAttributes: !1,
+             maskAllText: !1,
+             disableCaptureUrlHashes: !1,
+             remoteRequestsDisabled: !1
+           }, this._disposed = !1, this._configSource.refresh(this._config), this.rageclicks = new Ac(this._config.rageclick), this._elementSelectors = null
+         }
+         setup(VV) {
+           this._compileUrlPatterns(), this._client = VV;
+           const XV = VV.onRemoteConfig(this.onRemoteConfig.bind(this));
+           this._disposed ? XV.dispose() : (this._remoteConfigSubscription = XV, this.startIfEnabled())
+         }
+         dispose() {
+ ... (390 more added lines; see GitHub link above)
```

#### 185. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L4618-L4621` → after: `L8310-L8323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR8310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L8310-L8323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L8310-L8323) · [Before (L4618-L4621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L4618-L4621)

```diff
-     class uF {
-       constructor() {
-         this._areNormalsFrozen = !1, this._source = null, this.meshMap = null, this._preActivateId = -1, this._LODLevels = new Array, this._useLODScreenCoverage = !1, this._effectiveMaterial = null, this._forcedInstanceCount = 0, this._overrideRenderingFillMode = null
-       }
+     const Ib = hI("[TracingHeaders]"),
+       Sb = hI("[Web Vitals]"),
+       gb = 9e5,
+       jb = ["CLS", "FCP", "INP", "LCP"],
+       Zb = ["INP", "LCP"],
+       cb = ["interactionTarget", "interactionType", "inputDelay", "processingDuration", "presentationDelay", "loadState", "target", "url", "timeToFirstByte", "resourceLoadDelay", "resourceLoadDuration", "elementRenderDelay", "largestShiftTarget", "largestShiftTime", "largestShift … [truncated]
+       bb = "disabled",
+       kb = "lazy_loading",
+       Lb = hI("[SessionRecording]"),
+       Tb = [WX, dX, aX, iX, zX, uX, vX, DX, BX],
+       wb = hI("[Heatmaps]");
+ 
+     function nb(VV) {
+       return UP(VV) && "clientX" in VV && "clientY" in VV && rP(VV.clientX) && rP(VV.clientY)
```

#### 186. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L4623-L4677` → after: `L8325-L8358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR8325) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L8325-L8358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L8325-L8358) · [Before (L4623-L4677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L4623-L4677)

```diff
-     const rF = {
-       source: null,
-       parent: null,
-       doNotCloneChildren: !1,
-       clonePhysicsImpostor: !0,
-       cloneThinInstances: !1
-     };
-     class kF extends TF.d {
-       static _GetDefaultSideOrientation(FF) {
-         return FF || kF.FRONTSIDE
-       }
-       get useLODScreenCoverage() {
-         return this._internalMeshDataInfo._useLODScreenCoverage
-       }
-       set useLODScreenCoverage(FF) {
-         this._internalMeshDataInfo._useLODScreenCoverage = FF, this._sortLODLevels()
- ... (39 more removed lines; see GitHub link above)
+     const eb = hI("[Product Tours]"),
+       sb = VV => {
+         var XV;
+         return !VV.config.disable_product_tours && !!(null === (XV = VV.persistence) || void 0 === XV ? void 0 : XV.get_property(hV))
+       },
+       Yb = ["$set_once", "$set"],
+       Ub = hI("[SiteApps]"),
+       Cb = "Error while initializing PostHog app with config id ",
+       lb = (VV, XV) => (null == VV ? void 0 : VV.then) ? VV.then(XV) : XV(VV),
+       Eb = "SDK is not enabled or survey functionality is not yet loaded",
+       Ob = "Disabled. Not loading surveys.";
+     var Fb = class {
+       constructor(VV, XV) {
+         this._configSource = VV, this._initialClientState = XV, this.name = lc, this._surveyEventReceiver = null, this._surveyManager = null, this._isInitializingSurveys = !1, this._surveyInitializationFailed = !1, this._surveyCallbacks = [], this._activeMatchingSurveyCallbacks = … [truncated]
+           if (this._disposed) return;
+           if (this._config.disableSurveys) return;
+ ... (18 more added lines; see GitHub link above)
```

#### 187. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L4679-L4680` → after: `L8360-L8364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR8360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L8360-L8364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L8360-L8364) · [Before (L4679-L4680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L4679-L4680)

```diff
-       set sideOrientation(FF) {
-         this._internalMeshDataInfo._sideOrientation = FF, this._internalAbstractMeshDataInfo._sideOrientationHint = this._scene.useRightHandedSystem && 1 === FF || !this._scene.useRightHandedSystem && 0 === FF
+       dispose() {
+         var VV, XV, PV, tV, pV;
+         this._disposed || (this._disposed = !0, this._initializingClient = void 0, this._client = void 0, null === (VV = this._remoteConfigSubscription) || void 0 === VV || VV.dispose(), this._remoteConfigSubscription = void 0, null === (XV = this._surveyEventReceiver) || void 0  … [truncated]
+           VV.active = !1
+         })), this._activeMatchingSurveyCallbacks = [], null === (pV = this._activeMatchingSurveyConditionsUnsubscribe) || void 0 === pV || pV.call(this), this._activeMatchingSurveyConditionsUnsubscribe = void 0, this._getSurveysInFlightPromise = null, this._renderTimeouts.forEach … [truncated]
```

#### 188. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L4682-L4683` → after: `L8366-L8367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR8366) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L8366-L8367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L8366-L8367) · [Before (L4682-L4683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L4682-L4683)

```diff
-       get _effectiveSideOrientation() {
-         return this._internalMeshDataInfo._effectiveSideOrientation
+       get _config() {
+         return this._configSource.get()
```

#### 189. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L4685-L4686` → after: `L8369-L8370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR8369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L8369-L8370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L8369-L8370) · [Before (L4685-L4686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L4685-L4686)

```diff
-       get overrideMaterialSideOrientation() {
-         return this.sideOrientation
+       initialize() {
+         this.loadIfEnabled()
```

#### 190. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L4688-L4689` → after: `L8372-L8415`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR8372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L8372-L8415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L8372-L8415) · [Before (L4688-L4689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L4688-L4689)

```diff
-       set overrideMaterialSideOrientation(FF) {
-         this.sideOrientation = FF, this.material && (this.material.sideOrientation = null)
+       reset() {
+         var VV, XV;
+         null === (VV = this._surveyManager) || void 0 === VV || null === (XV = VV.clearInMemoryInProgressSurveyState) || void 0 === XV || XV.call(VV);
+         try {
+           var PV;
+           null === (PV = this._surveyEventReceiver) || void 0 === PV || PV.reset(), localStorage.removeItem("lastSeenSurveyDate");
+           const VV = [];
+           for (let XV = 0; XV < localStorage.length; XV++) {
+             const PV = localStorage.key(XV);
+             ((null == PV ? void 0 : PV.startsWith("seenSurvey_")) || (null == PV ? void 0 : PV.startsWith("inProgressSurvey_"))) && VV.push(PV)
+           }
+           VV.forEach((VV => localStorage.removeItem(VV)))
+         } catch (VV) {}
+         this._notifyActiveMatchingSurveyCallbacks()
+       }
+       loadIfEnabled() {
+ ... (28 more added lines; see GitHub link above)
```

#### 191. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L4691-L4692` → after: `L8417-L8424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR8417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L8417-L8424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L8417-L8424) · [Before (L4691-L4692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L4691-L4692)

```diff
-       get overrideRenderingFillMode() {
-         return this._internalMeshDataInfo._overrideRenderingFillMode
+       _completeSurveyInitialization(VV, XV) {
+         var PV, tV;
+         if (this._disposed) return;
+         this._surveyManager = VV(XV), this._surveyEventReceiver = this._configSource.createEventReceiver(this._notifyActiveMatchingSurveyCallbacks);
+         const pV = null === (PV = null !== (tV = this._client) && void 0 !== tV ? tV : this._initialClientState) || void 0 === PV ? void 0 : PV.kv.get(IX);
+         pV && this._registerEventOrActionBasedSurveys(pV), kc.info("Surveys loaded successfully"), this._startActiveMatchingSurveyConditions(), this._notifyActiveMatchingSurveyCallbacks(), this._notifySurveyCallbacks({
+           isLoaded: !0
+         })
```

#### 192. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L4694-L4695` → after: `L8426-L8433`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR8426) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L8426-L8433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L8426-L8433) · [Before (L4694-L4695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L4694-L4695)

```diff
-       set overrideRenderingFillMode(FF) {
-         this._internalMeshDataInfo._overrideRenderingFillMode = FF
+       _handleSurveyLoadError(VV, XV) {
+         this._surveyInitializationFailed = !0, kc.error(VV, XV), this._notifyActiveMatchingSurveyCallbacks({
+           isLoaded: !1,
+           error: VV
+         }), this._notifySurveyCallbacks({
+           isLoaded: !1,
+           error: VV
+         })
```

#### 193. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L4697-L4698` → after: `L8435-L8440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR8435) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L8435-L8440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L8435-L8440) · [Before (L4697-L4698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L4697-L4698)

```diff
-       get material() {
-         return this._internalAbstractMeshDataInfo._material
+       onSurveysLoaded(VV) {
+         return this._surveyCallbacks.push(VV), this._surveyManager && this._notifySurveyCallbacks({
+           isLoaded: !0
+         }), () => {
+           this._surveyCallbacks = this._surveyCallbacks.filter((XV => XV !== VV))
+         }
```

#### 194. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L4700-L4701` → after: `L8442-L8523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR8442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L8442-L8523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L8442-L8523) · [Before (L4700-L4701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L4700-L4701)

```diff
-       set material(FF) {
-         FF && (this.material && null === this.material.sideOrientation || this._internalAbstractMeshDataInfo._sideOrientationHint) && (FF.sideOrientation = null), this._setMaterial(FF)
+       getSurveys(VV) {
+         let XV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+         var PV;
+         const tV = null !== (PV = this._client) && void 0 !== PV ? PV : this._initialClientState;
+         if (!tV || this._disposed) return;
+         if (this._config.disableSurveys) return kc.info(Ob), VV([]);
+         const pV = tV.kv.get(IX);
+         if (pV && !XV) return VV(pV, {
+           isLoaded: !0
+         }), void(this._shouldBackgroundRefreshSurveys() && this.getSurveys((() => {}), !0));
+         if (this._getSurveysInFlightPromise) return void this._getSurveysInFlightPromise.then((XV => {
+           let {
+             surveys: PV,
+             context: tV
+           } = XV;
+           this._disposed || VV(PV, tV)
+ ... (66 more added lines; see GitHub link above)
```

#### 195. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L4703-L4704` → after: `L8525-L8556`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR8525) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L8525-L8556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L8525-L8556) · [Before (L4703-L4704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L4703-L4704)

```diff
-       get source() {
-         return this._internalMeshDataInfo._source
+       _registerEventOrActionBasedSurveys(VV) {
+         var XV;
+         const PV = VV.filter((VV => function(VV) {
+           return !(!VV.start_date || VV.end_date)
+         }(VV) && (Pc(VV) || function(VV) {
+           var XV;
+           return !!(null === (XV = VV.conditions) || void 0 === XV || null === (XV = XV.actions) || void 0 === XV || null === (XV = XV.values) || void 0 === XV ? void 0 : XV.length)
+         }(VV))));
+         null === (XV = this._surveyEventReceiver) || void 0 === XV || XV.replace(PV)
+       }
+       _shouldBackgroundRefreshSurveys() {
+         return this._isSurveyCacheStale() && !this._getSurveysInFlightPromise && !this._isSurveyRefreshBackingOff()
+       }
+       _isSurveyCacheStale() {
+         var VV, XV;
+         const PV = null === (VV = null !== (XV = this._client) && void 0 !== XV ? XV : this._initialClientState) || void 0 === VV ? void 0 : VV.kv.get(SX);
+ ... (16 more added lines; see GitHub link above)
```

#### 196. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L4706-L4707` → after: `L8558-L8564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR8558) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L8558-L8564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L8558-L8564) · [Before (L4706-L4707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L4706-L4707)

```diff
-       get cloneMeshMap() {
-         return this._internalMeshDataInfo.meshMap
+       _notifySurveyCallbacks(VV) {
+         for (const XV of this._surveyCallbacks) try {
+           if (!VV.isLoaded) return XV([], VV);
+           this.getSurveys(XV)
+         } catch (VV) {
+           kc.error("Error in survey callback", VV)
+         }
```

#### 197. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L4709-L4710` → after: `L8566-L8569`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR8566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L8566-L8569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L8566-L8569) · [Before (L4709-L4710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L4709-L4710)

```diff
-       get isUnIndexed() {
-         return this._unIndexed
+       getActiveMatchingSurveys(VV) {
+         let XV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+         if (!KP(this._surveyManager)) return this._surveyManager.getActiveMatchingSurveys(VV, XV);
+         kc.warn("init was not called")
```

#### 198. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L4712-L4713` → after: `L8571-L8611`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR8571) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L8571-L8611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L8571-L8611) · [Before (L4712-L4713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L4712-L4713)

```diff
-       set isUnIndexed(FF) {
-         this._unIndexed !== FF && (this._unIndexed = FF, this._markSubMeshesAsAttributesDirty())
+       onActiveMatchingSurveysChanged(VV) {
+         var XV, PV;
+         if (this._disposed) return () => {};
+         const tV = {
+           callback: VV,
+           active: !0,
+           revision: 0
+         };
+         this._activeMatchingSurveyCallbacks.push(tV), this._startActiveMatchingSurveyConditions();
+         const pV = null === (XV = null !== (PV = this._client) && void 0 !== PV ? PV : this._initialClientState) || void 0 === XV ? void 0 : XV.kv.get(IX);
+         return this._config.disableSurveys || !this._surveyManager && this._surveyInitializationFailed && !this._isInitializingSurveys || !pV && !KP(this._lastSurveyRefreshFailedAt) && !this._getSurveysInFlightPromise ? this._notifyActiveMatchingSurveyCallback(tV, {
+           isLoaded: !1
+         }) : this._surveyManager && this._notifyActiveMatchingSurveyCallback(tV), () => {
+           var VV;
+           tV.active = !1, this._activeMatchingSurveyCallbacks = this._activeMatchingSurveyCallbacks.filter((VV => VV !== tV)), 0 === this._activeMatchingSurveyCallbacks.length && (null === (VV = this._activeMatchingSurveyConditionsUnsubscribe) || void 0 === VV || VV.call(this), t … [truncated]
+         }
+ ... (25 more added lines; see GitHub link above)
```

#### 199. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L4715-L4717` → after: `L8613-L8629`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR8613) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L8613-L8629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L8613-L8629) · [Before (L4715-L4717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L4715-L4717)

```diff
-       get worldMatrixInstancedBuffer() {
-         const FF = this._instanceDataStorage.useMonoDataStorageRenderPass ? this._instanceDataStorage.dataStorageRenderPass : this._instanceDataStorage.renderPasses[this._instanceDataStorage.engine.currentRenderPassId];
-         return FF ? FF.instancesData : void 0
+       _getSurveyById(VV) {
+         let XV = null;
+         return this.getSurveys((PV => {
+           var tV;
+           XV = null !== (tV = PV.find((XV => XV.id === VV))) && void 0 !== tV ? tV : null
+         })), XV
+       }
+       _checkSurveyEligibility(VV) {
+         if (KP(this._surveyManager)) return {
+           eligible: !1,
+           reason: Eb
+         };
+         const XV = "string" == typeof VV ? this._getSurveyById(VV) : VV;
+         return XV ? this._surveyManager.checkSurveyEligibility(XV) : {
+           eligible: !1,
+           reason: "Survey not found"
+ ... (1 more added lines; see GitHub link above)
```

#### 200. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L4719-L4721` → after: `L8631-L8644`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR8631) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L8631-L8644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L8631-L8644) · [Before (L4719-L4721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L4719-L4721)

```diff
-       get previousWorldMatrixInstancedBuffer() {
-         const FF = this._instanceDataStorage.useMonoDataStorageRenderPass ? this._instanceDataStorage.dataStorageRenderPass : this._instanceDataStorage.renderPasses[this._instanceDataStorage.engine.currentRenderPassId];
-         return FF ? FF.instancesPreviousData : void 0
+       _checkSurveyRenderability(VV) {
+         if (!this._configSource.isCapturing()) return {
+           eligible: !1,
+           reason: "PostHog is not capturing, so a survey response cannot be recorded"
+         };
+         if (KP(this._surveyManager)) return {
+           eligible: !1,
+           reason: Eb
+         };
+         const XV = "string" == typeof VV ? this._getSurveyById(VV) : VV;
+         return XV ? this._surveyManager.checkSurveyRenderability(XV) : {
+           eligible: !1,
+           reason: "Survey not found"
+         }
```

#### 201. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L4723-L4724` → after: `L8646-L8655`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR8646) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L8646-L8655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L8646-L8655) · [Before (L4723-L4724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L4723-L4724)

```diff
-       get manualUpdateOfWorldMatrixInstancedBuffer() {
-         return this._instanceDataStorage.manualUpdate
+       canRenderSurvey(VV) {
+         if (KP(this._surveyManager)) return kc.warn("init was not called"), {
+           visible: !1,
+           disabledReason: Eb
+         };
+         const XV = this._checkSurveyRenderability(VV);
+         return {
+           visible: XV.eligible,
+           disabledReason: XV.reason
+         }
```

#### 202. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L4726-L4727` → after: `L8657-L8676`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR8657) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L8657-L8676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L8657-L8676) · [Before (L4726-L4727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L4726-L4727)

```diff
-       set manualUpdateOfWorldMatrixInstancedBuffer(FF) {
-         this._instanceDataStorage.manualUpdate = FF
+       canRenderSurveyAsync(VV, XV) {
+         return KP(this._surveyManager) ? (kc.warn("init was not called"), Promise.resolve({
+           visible: !1,
+           disabledReason: Eb
+         })) : new Promise((PV => {
+           this.getSurveys((XV => {
+             var tV;
+             const pV = null !== (tV = XV.find((XV => XV.id === VV))) && void 0 !== tV ? tV : null;
+             if (pV) {
+               const VV = this._checkSurveyRenderability(pV);
+               PV({
+                 visible: VV.eligible,
+                 disabledReason: VV.reason
+               })
+             } else PV({
+               visible: !1,
+ ... (4 more added lines; see GitHub link above)
```

#### 203. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L4729-L4730` → after: `L8678-L8713`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR8678) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L8678-L8713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L8678-L8713) · [Before (L4729-L4730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L4729-L4730)

```diff
-       get manualUpdateOfPreviousWorldMatrixInstancedBuffer() {
-         return this._instanceDataStorage.previousManualUpdate
+       renderSurvey(VV, XV, PV) {
+         var tV;
+         if (!this._configSource.isCapturing()) return;
+         if (KP(this._surveyManager)) return void kc.warn("init was not called");
+         const pV = "string" == typeof VV ? this._getSurveyById(VV) : VV;
+         if (!(null == pV ? void 0 : pV.id)) return void kc.warn("Survey not found");
+         if (!Tc.includes(pV.type)) return void kc.warn(`Surveys of type ${pV.type} cannot be rendered in the app`);
+         const fV = null == mX ? void 0 : mX.querySelector(XV);
+         if (fV) {
+           if (null === (tV = pV.appearance) || void 0 === tV ? void 0 : tV.surveyPopupDelaySeconds) {
+             kc.info(`Rendering survey ${pV.id} with delay of ${pV.appearance.surveyPopupDelaySeconds} seconds`);
+             const VV = setTimeout((() => {
+               var XV, tV;
+               this._renderTimeouts.delete(VV), !this._disposed && this._configSource.isCapturing() && (kc.info(`Rendering survey ${pV.id} with delay of ${null===(XV=pV.appearance)||void 0===XV?void 0:XV.surveyPopupDelaySeconds} seconds`), null === (tV = this._surveyManager) || vo … [truncated]
+             }), 1e3 * pV.appearance.surveyPopupDelaySeconds);
+             return void this._renderTimeouts.add(VV)
+ ... (20 more added lines; see GitHub link above)
```

#### 204. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L4732-L4733` → after: `L8715-L8716`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR8715) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L8715-L8716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L8715-L8716) · [Before (L4732-L4733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L4732-L4733)

```diff
-       set manualUpdateOfPreviousWorldMatrixInstancedBuffer(FF) {
-         this._instanceDataStorage.previousManualUpdate = FF
+       cancelPendingSurvey(VV) {
+         KP(this._surveyManager) ? kc.warn("init was not called") : this._surveyManager.cancelSurvey(VV)
```

#### 205. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L4735-L4736` → after: `L8718-L8720`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR8718) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L8718-L8720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L8718-L8720) · [Before (L4735-L4736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L4735-L4736)

```diff
-       get forceWorldMatrixInstancedBufferUpdate() {
-         return this._instanceDataStorage.forceMatrixUpdates
+       handlePageUnload() {
+         var VV, XV;
+         null === (VV = this._surveyManager) || void 0 === VV || null === (XV = VV.handlePageUnload) || void 0 === XV || XV.call(VV)
```

#### 206. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L4738-L4739` → after: `L8722-L8740`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR8722) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L8722-L8740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L8722-L8740) · [Before (L4738-L4739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L4738-L4739)

```diff
-       set forceWorldMatrixInstancedBufferUpdate(FF) {
-         this._instanceDataStorage.forceMatrixUpdates = FF
+     };
+ 
+     function Kb(VV, XV, PV) {
+       if (KP(VV)) return !1;
+       switch (PV) {
+         case "exact":
+           return VV === XV;
+         case "contains": {
+           const PV = XV.replace(/[.*+?^${}()|[\]\\]/g, "\\$&").replace(/_/g, ".").replace(/%/g, ".*");
+           return new RegExp(PV, "i").test(VV)
+         }
+         case "regex":
+           try {
+             return new RegExp(XV).test(VV)
+           } catch (VV) {
+             return !1
+ ... (3 more added lines; see GitHub link above)
```

#### 207. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L4741-L4753` → after: `L8742-L8771`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR8742) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L8742-L8771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L8742-L8771) · [Before (L4741-L4753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L4741-L4753)

```diff
-       _copySource(FF, jF) {
-         let pF = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
-           HF = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
-         const oF = this.TE();
-         if (FF._geometry && FF._geometry.applyToMesh(this), DF.b.DeepCopy(FF, this, ["name", "material", "skeleton", "instances", "parent", "uniqueId", "source", "metadata", "morphTargetManager", "BKF", "worldMatrixInstancedBuffer", "previousWorldMatrixInstancedBuffer", "hasLODLe … [truncated]
-           const jF = FF._ranges;
-           for (const FF in jF) Object.prototype.hasOwnProperty.call(jF, FF) && jF[FF] && this.createAnimationRange(FF, jF[FF].from, jF[FF].to)
-         }
-         if (FF.metadata && FF.metadata.clone ? this.metadata = FF.metadata.clone() : this.metadata = FF.metadata, this._internalMetadata = FF._internalMetadata, this.meshBlendingTag = FF.meshBlendingTag, hF.c && hF.c.HasTags(FF) && hF.c.AddTagsTo(this, hF.c.GetTags(FF, !0)), this … [truncated]
-           const oF = FF.getDescendants(!0);
-           for (let FF = 0; FF < oF.length; FF++) {
-             const vF = oF[FF];
-             vF._isMesh ? (rF.parent = this, rF.doNotCloneChildren = jF, rF.clonePhysicsImpostor = pF, rF.cloneThinInstances = HF, vF.clone(this.name + "." + vF.name, rF)) : vF.clone && vF.clone(this.name + "." + vF.name, this)
+     }
+     var rb = class {
+         constructor(VV) {
+           this._instance = VV, this._actionRegistry = new Set, this._actionEvents = new Set, this._debugEventEmitter = new AZ, this._checkStep = (VV, XV) => this._checkStepEvent(VV, XV) && this._checkStepUrl(VV, XV) && this._checkStepElement(VV, XV) && this._checkStepProperties(V … [truncated]
+         }
+         init() {
+           var VV, XV;
+           lP(null === (VV = this._instance) || void 0 === VV ? void 0 : VV._addCaptureHook) || (this._captureHookUnsubscribe = null === (XV = this._instance) || void 0 === XV ? void 0 : XV._addCaptureHook(((VV, XV) => {
+             this.on(VV, XV)
+           })))
+         }
+         dispose() {
+           var VV, XV;
+           null === (VV = this._captureHookUnsubscribe) || void 0 === VV || VV.call(this), this._captureHookUnsubscribe = void 0, null === (XV = this._instance) || void 0 === XV || null === (XV = XV.autocapture) || void 0 === XV || XV.setElementSelectors(new Set, this), this._debu … [truncated]
+         }
+         register(VV) {
+ ... (14 more added lines; see GitHub link above)
```

#### 208. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L4756-L4762` → after: `L8774-L8775`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR8774) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L8774-L8775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L8774-L8775) · [Before (L4756-L4762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L4756-L4762)

```diff
-         if (FF.morphTargetManager && (this.morphTargetManager = FF.morphTargetManager), (0, BF.d)(oF.getPhysicsEngine)) {
-           const jF = oF.getPhysicsEngine();
-           if (pF && jF)
-             if (1 === jF.getPluginVersion()) {
-               const pF = jF.getImpostorForPhysicsObject(FF);
-               pF && (this.physicsImpostor = pF.clone(this))
-             } else 2 === jF.getPluginVersion() && FF.physicsBody && FF.physicsBody.clone(this)
+         replace(VV) {
+           this._actionRegistry.clear(), this._actionEvents.clear(), this.register(VV)
```

#### 209. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L4764-L4766` → after: `L8777-L8780`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR8777) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L8777-L8780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L8777-L8780) · [Before (L4764-L4766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L4764-L4766)

```diff
-         for (let vF = 0; vF < oF.bY.length; vF++) {
-           const jF = oF.bY[vF];
-           jF.emitter === FF && jF.clone(jF.name, this)
+         on(VV, XV) {
+           null != XV && 0 != VV.length && (this._actionEvents.has(VV) || this._actionEvents.has(XV.event)) && this._actionRegistry.forEach((VV => {
+             this._checkAction(XV, VV) && this._debugEventEmitter.emit("actionCaptured", VV.name)
+           }))
```

#### 210. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L4768-L4770` → after: `L8782-L8783`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR8782) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L8782-L8783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L8782-L8783) · [Before (L4768-L4770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L4768-L4770)

```diff
-         if (this.skeleton = FF.skeleton, HF && (FF._thinInstanceDataStorage.matrixData ? (this.wjF("matrix", new Float32Array(FF._thinInstanceDataStorage.matrixData), 16, !FF._thinInstanceDataStorage.matrixBuffer.isUpdatable()), this._thinInstanceDataStorage.matrixBufferSize = FF … [truncated]
-           const jF = FF._userThinInstanceBuffersStorage;
-           for (const FF in jF.data) this.wjF(FF, new Float32Array(jF.data[FF]), jF.strides[FF], !jF.vertexBuffers?.[FF]?.isUpdatable()), this._userThinInstanceBuffersStorage.sizes[FF] = jF.sizes[FF]
+         _addActionHook(VV) {
+           this.onAction("actionCaptured", (XV => VV(XV)))
```

#### 211. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L4772-L4847` → after: `L8785-L8789`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR8785) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L8785-L8789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L8785-L8789) · [Before (L4772-L4847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L4772-L4847)

```diff
-         this.refreshBoundingInfo(!0, !0), this.computeWorldMatrix(!0)
-       }
-       constructor(FF) {
-         let jF, pF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
-           HF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
-           oF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
-           vF = arguments.length > 4 ? arguments[4] : void 0,
-           WF = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
-         super(FF, pF), this._internalMeshDataInfo = new uF, this.delayLoadState = 0, this.instances = [], this._creationDataStorage = null, this._geometry = null, this._thinInstanceDataStorage = new cF, this._shouldGenerateFlatShading = !1, this._originalBuilderSideOrientation =  … [truncated]
-           FF && pF && (this._uniformBuffer ? this.transferToEffect(jF) : pF.bindOnlyWorldMatrix(jF))
-         };
-         let tF = !1;
-         if (HF && void 0 === HF._addToSceneRootNodes) {
-           const FF = HF;
-           jF = FF.parent ?? null, oF = FF.source ?? null, vF = FF.doNotCloneChildren ?? !1, WF = FF.clonePhysicsImpostor ?? !0, tF = FF.cloneThinInstances ?? !1
-         } else jF = HF;
- ... (60 more removed lines; see GitHub link above)
+         _checkAction(VV, XV) {
+           if (null == (null == XV ? void 0 : XV.steps)) return !1;
+           for (const PV of XV.steps)
+             if (this._checkStep(VV, PV)) return !0;
+           return !1
```

#### 212. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L4849-L4877` → after: `L8791-L8841`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR8791) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L8791-L8841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L8791-L8841) · [Before (L4849-L4877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L4849-L4877)

```diff
-         return null
-       }
-       removeLODLevel(FF) {
-         const jF = this._internalMeshDataInfo;
-         for (let pF = 0; pF < jF._LODLevels.length; pF++) jF._LODLevels[pF].mesh === FF && (jF._LODLevels.splice(pF, 1), FF && (FF._masterMesh = null));
-         return this._sortLODLevels(), this
-       }
-       getLOD(FF, jF) {
-         const pF = this._internalMeshDataInfo;
-         if (!pF._LODLevels || 0 === pF._LODLevels.length) return this;
-         const HF = jF || this.KU().DKF,
-           oF = FF.mode === OF.e.ORTHOGRAPHIC_CAMERA ? FF.minZ : HF.centerWorld.subtract(FF.globalPosition).length();
-         let vF = oF,
-           WF = 1;
-         if (pF._useLODScreenCoverage) {
-           const jF = FF.screenArea;
- ... (13 more removed lines; see GitHub link above)
+         onAction(VV, XV) {
+           return this._debugEventEmitter.on(VV, XV)
+         }
+         _checkStepUrl(VV, XV) {
+           if (null == XV ? void 0 : XV.url) {
+             var PV;
+             const tV = null == VV || null === (PV = VV.properties) || void 0 === PV ? void 0 : PV.$current_url;
+             if (!tV || "string" != typeof tV) return !1;
+             if (!Kb(tV, XV.url, XV.url_matching || "contains")) return !1
+           }
+           return !0
+         }
+         _checkStepElement(VV, XV) {
+           return !!this._checkStepHref(VV, XV) && !!this._checkStepText(VV, XV) && !!this._checkStepSelector(VV, XV)
+         }
+         _checkStepHref(VV, XV) {
+ ... (35 more added lines; see GitHub link above)
```

#### 213. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L4880-L4906` → after: `L8845-L8847`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR8845) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L8845-L8847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L8845-L8847) · [Before (L4880-L4906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L4880-L4906)

```diff
-         return this.onLODLevelSelection && this.onLODLevelSelection(vF, this, this), this
-       }
-       get geometry() {
-         return this._geometry
-       }
-       getTotalVertices() {
-         return null === this._geometry || void 0 === this._geometry ? 0 : this._geometry.getTotalVertices()
-       }
-       getVerticesData(FF, jF, pF, HF) {
-         if (!this._geometry) return null;
-         let oF = HF ? void 0 : this._userInstancedBuffersStorage?.vertexBuffers[FF]?.getFloatData(this.instances.length + 1, pF || jF && 1 !== this._geometry.meshes.length);
-         return oF || (oF = this._geometry.getVerticesData(FF, jF, pF)), oF
-       }
-       copyVerticesData(FF, jF) {
-         this._geometry && this._geometry.copyVerticesData(FF, jF)
-       }
- ... (11 more removed lines; see GitHub link above)
+         _getElementsList(VV) {
+           var XV;
+           return null == (null == VV || null === (XV = VV.properties) || void 0 === XV ? void 0 : XV.$elements) ? [] : null == VV ? void 0 : VV.properties.$elements
```

#### 214. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L4908-L4911` → after: `L8849-L8915`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR8849) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L8849-L8915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L8849-L8915) · [Before (L4908-L4911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L4908-L4911)

```diff
-         return this._geometry.isVertexBufferUpdatable(FF)
-       }
-       getVerticesDataKinds(FF) {
-         if (!this._geometry) {
+         _checkStepProperties(VV, XV) {
+           return !(null == XV ? void 0 : XV.properties) || 0 === XV.properties.length || Ic(XV.properties.reduce(((VV, XV) => {
+             const PV = sP(XV.value) ? XV.value.map(String) : null != XV.value ? [String(XV.value)] : [];
+             return VV[XV.key] = {
+               values: PV,
+               operator: XV.operator || "exact"
+             }, VV
+           }), {}), null == VV ? void 0 : VV.properties)
+         }
+       },
+       Wb = class {
+         constructor(VV, XV) {
+           var PV, tV;
+           this._pendingActivatedItems = [], this._instance = VV, this._onActivationChanged = XV, this._eventToItems = new Map, this._cancelEventToItems = new Map, this._actionToItems = new Map, this._sessionIdUnsubscribe = null === (PV = this._instance) || void 0 === PV || null = … [truncated]
+         }
+         _shouldPersistArmedActivation(VV) {
+ ... (51 more added lines; see GitHub link above)
```

#### 215. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L4913-L4914` → after: `L8917-L9101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR8917) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L8917-L9101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L8917-L9101) · [Before (L4913-L4914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L4913-L4914)

```diff
-           if (this._delayInfo)
-             for (const jF of this._delayInfo) FF.push(jF);
+           PV.forEach((VV => {
+             var XV;
+             null === (XV = VV.conditions) || void 0 === XV || null === (XV = XV.actions) || void 0 === XV || XV.values.forEach((XV => {
+               if (pV.push(XV), XV.name) {
+                 var PV;
+                 const tV = null !== (PV = this._actionToItems.get(XV.name)) && void 0 !== PV ? PV : [];
+                 tV.includes(VV.id) || tV.push(VV.id), this._actionToItems.set(XV.name, tV)
+               }
+             }))
+           })), XV ? this._actionMatcher.replace(pV) : this._actionMatcher.register(pV)
+         }
+         _mergeItemMaps(VV, XV) {
+           XV.forEach(((XV, PV) => {
+             var tV;
+             const pV = null !== (tV = VV.get(PV)) && void 0 !== tV ? tV : [];
+             XV.forEach((VV => {
+ ... (169 more added lines; see GitHub link above)
```

#### 216. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L4917-L4967` → after: `L9104-L9213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR9104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L9104-L9213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L9104-L9213) · [Before (L4917-L4967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L4917-L4967)

```diff
-         const jF = this._geometry.getVerticesDataKinds();
-         if (!FF && this._userInstancedBuffersStorage)
-           for (const pF in this._userInstancedBuffersStorage.vertexBuffers) - 1 === jF.indexOf(pF) && jF.push(pF);
-         return jF
-       }
-       getTotalIndices() {
-         return this._geometry ? this._geometry.getTotalIndices() : 0
-       }
-       DvF(FF, jF) {
-         return this._geometry ? this._geometry.DvF(FF, jF) : []
-       }
-       get isBlocked() {
-         return null !== this._masterMesh && void 0 !== this._masterMesh
-       }
-       isReady() {
-         let FF = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
- ... (35 more removed lines; see GitHub link above)
+         _getActivatedSessionKey() {
+           return jX
+         }
+         _getActivationTimestampsKey() {
+           return ZX
+         }
+         _writeActivationTimestamps(VV) {
+           var XV;
+           null === (XV = this._instance) || void 0 === XV || null === (XV = XV.persistence) || void 0 === XV || XV.register({
+             $surveys_activated_timestamps: VV
+           })
+         }
+         _clearActivationTimestampsStore() {
+           var VV;
+           null === (VV = this._instance) || void 0 === VV || null === (VV = VV.persistence) || void 0 === VV || VV.unregister("$surveys_activated_timestamps")
+         }
+ ... (94 more added lines; see GitHub link above)
```

#### 217. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L4970-L5032` → after: `L9216-L9242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR9216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L9216-L9242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L9216-L9242) · [Before (L4970-L5032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L4970-L5032)

```diff
-         for (const tF of this._internalMeshDataInfo._LODLevels)
-           if (tF.mesh && !tF.mesh.isReady(oF)) return !1;
-         return !0
-       }
-       get areNormalsFrozen() {
-         return this._internalMeshDataInfo._areNormalsFrozen
-       }
-       kl() {
-         return this._internalMeshDataInfo._areNormalsFrozen = !0, this
-       }
-       unfreezeNormals() {
-         return this._internalMeshDataInfo._areNormalsFrozen = !1, this
-       }
-       set overridenInstanceCount(FF) {
-         this._instanceDataStorage.overridenInstanceCount = FF
-       }
- ... (47 more removed lines; see GitHub link above)
+         isOptedOut() {
+           return this._instance.consent.isOptedOut()
+         }
+         isCapturing() {
+           return this._instance.is_capturing()
+         }
+         getExtensions() {
+           const VV = null == SP ? void 0 : SP.__PosthogExtensions__;
+           if (!VV) return;
+           const {
+             generateSurveys: XV,
+             loadExternalDependency: PV
+           } = VV;
+           return {
+             generateSurveys: XV ? VV => XV(this._instance, VV) : void 0,
+             loadExternalDependency: PV ? VV => PV(this._instance, "surveys", VV) : void 0
+ ... (11 more added lines; see GitHub link above)
```

#### 218. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L5034-L5046` → after: `L9244-L9249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR9244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L9244-L9249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L9244-L9249) · [Before (L5034-L5046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L5034-L5046)

```diff
-           if (FF) oF = !0;
-           else
-             for (const FF of this.hY) {
-               if (FF.indexStart + FF.indexCount > HF) {
-                 oF = !0;
-                 break
-               }
-               if (FF.verticesStart + FF.verticesCount > jF) {
-                 oF = !0;
-                 break
-               }
-             }
-           if (!oF) return this.hY[0]
+           const pV = this._instance.onFeatureFlags((() => {
+             tV && VV()
+           }));
+           return tV = !0, () => {
+             tV = !1, XV(), pV(), null == yX || yX.removeEventListener("PHSurveyShown", PV)
+           }
```

#### 219. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L5048-L5068` → after: `L9251-L9298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR9251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L9251-L9298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L9251-L9298) · [Before (L5048-L5068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L5048-L5068)

```diff
-         return this.releaseSubMeshes(), new LF.e(0, 0, jF, 0, this.getTotalIndices() || (this.isUnIndexed ? jF : 0), this)
-       }
-       subdivide(FF) {
-         if (FF < 1) return;
-         const jF = this.getTotalIndices();
-         let pF = jF / FF | 0,
-           HF = 0;
-         for (; pF % 3 !== 0;) pF++;
-         this.releaseSubMeshes();
-         for (let oF = 0; oF < FF && !(HF >= jF); oF++) LF.e.CreateFromIndices(0, HF, HF + pF >= jF ? jF - HF : pF, this, void 0, !1), HF += pF;
-         this.refreshBoundingInfo(), this.synchronizeInstances()
-       }
-       setVerticesData(FF, jF) {
-         let pF = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
-           HF = arguments.length > 3 ? arguments[3] : void 0;
-         if (this._geometry) this._geometry.setVerticesData(FF, jF, pF, HF);
- ... (5 more removed lines; see GitHub link above)
+       };
+     const zb = (null == yX ? void 0 : yX.location) ? Jg(yX.location.hash, "__posthog") || Jg(location.hash, "state") : null,
+       ub = "_postHogToolbarParams",
+       vb = hI("[Toolbar]"),
+       Db = hI("[FeatureFlags]"),
+       Bb = hI("[FeatureFlags]", {
+         debugEnabled: !0
+       }),
+       Qb = "\" failed. Feature flags didn't load in time.",
+       ob = [502, 504],
+       hb = ["click", "keydown", "wheel", "touchstart", "pointerdown"],
+       qb = "connection_error",
+       Gb = VV => {
+         const XV = {};
+         for (let PV = 0; VV.length > PV; PV++) XV[VV[PV]] = !0;
+         return XV
+ ... (32 more added lines; see GitHub link above)
```

#### 220. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L5070` → after: `L9300-L9302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR9300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L9300-L9302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L9300-L9302) · [Before (L5070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L5070)

```diff
-         return this
+         return this._initializingClient = VV, this._logger = VV.logger.createLogger("[FeatureFlags]"), lb(VV.kv.initialize(), (() => {
+           this._initializingClient === VV && (this._initializingClient = void 0, this._client = VV, this._finishSetup(VV))
+         }))
```

#### 221. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L5072-L5073` → after: `L9304-L9308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR9304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L9304-L9308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L9304-L9308) · [Before (L5072-L5073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L5072-L5073)

```diff
-       removeVerticesData(FF) {
-         this._geometry && this._geometry.removeVerticesData(FF)
+       _finishSetup(VV) {
+         var XV;
+         if (this._client === VV) return this._window && HI(this._window, "online", this._onOnline), this._syncAutomaticRefresh(), this._dynamicProperties = VV.registerDynamicEventProperties((() => this._isCacheStale() ? this._baseEventProperties : this._eventPropertiesWithFlagVal … [truncated]
+           this._clearBootstrapState(), this._rebuildEventProperties(), this._fireFeatureFlagsCallbacks()
+         })), this._rebuildEventProperties(), this.initialize()
```

#### 222. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L5075-L5078` → after: `L9310-L9311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR9310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L9310-L9311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L9310-L9311) · [Before (L5075-L5078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L5075-L5078)

```diff
-       markVerticesDataAsUpdatable(FF) {
-         let jF = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
-         const pF = this.getVertexBuffer(FF);
-         pF && pF.isUpdatable() !== jF && this.setVerticesData(FF, this.getVerticesData(FF), jF)
+       _resumeConfiguredInterval() {
+         this._hadUserInteraction = !0, this._dueRefreshIntervalMs = this._refreshIntervalMs, this._refreshIfDue()
```

#### 223. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L5080-L5083` → after: `L9313-L9321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR9313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L9313-L9321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L9313-L9321) · [Before (L5080-L5083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L5080-L5083)

```diff
-       setVerticesBuffer(FF) {
-         let jF = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
-           pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
-         return this._geometry || (this._geometry = MF.b.CreateGeometryForMesh(this)), this._geometry.setVerticesBuffer(FF, pF, jF), this
+       _syncAutomaticRefresh() {
+         var VV;
+         const XV = this._config.refreshIntervalMs,
+           PV = !this._config.remoteRequestsDisabled && this._document && !lP(XV) && XV > 0 ? XV : void 0;
+         this._config.idleRefreshBackoff || (this._dueRefreshIntervalMs = PV), PV !== this._refreshIntervalMs && (this._stopAutomaticRefresh(), lP(PV) || (this._refreshIntervalMs = PV, this._dueRefreshIntervalMs = PV, this._scheduleNextRefresh(), (null === (VV = this._document) || … [truncated]
+           HI(this._document, VV, this._onUserInteraction, {
+             capture: !0
+           })
+         })))))
```

#### 224. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L5085-L5086` → after: `L9323-L9324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR9323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L9323-L9324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L9323-L9324) · [Before (L5085-L5086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L5085-L5086)

```diff
-       updateVerticesData(FF, jF, pF, HF) {
-         return this._geometry ? (HF ? (this.makeGeometryUnique(), this.updateVerticesData(FF, jF, pF, !1)) : this._geometry.updateVerticesData(FF, jF, pF), this) : this
+       _scheduleNextRefresh() {
+         lP(this._refreshIntervalMs) || (lP(this._refreshInterval) || clearInterval(this._refreshInterval), this._lastRefreshAt = Date.now(), this._refreshInterval = setInterval(this._refreshIfDue, this._refreshIntervalMs))
```

#### 225. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L5088-L5123` → after: `L9326-L9333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR9326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L9326-L9333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L9326-L9333) · [Before (L5088-L5123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L5088-L5123)

```diff
-       updateMeshPositions(FF) {
-         let jF = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
-         const pF = this.getVerticesData(mF.j.PositionKind);
-         if (!pF) return this;
-         if (FF(pF), this.updateVerticesData(mF.j.PositionKind, pF, !1, !1), jF) {
-           const FF = this.DvF(),
-             jF = this.getVerticesData(mF.j.NormalKind);
-           if (!jF) return this;
-           IF.e.ComputeNormals(pF, FF, jF), this.updateVerticesData(mF.j.NormalKind, jF, !1, !1)
-         }
-         return this
-       }
-       makeGeometryUnique() {
-         if (!this._geometry) return this;
-         if (1 === this._geometry.meshes.length) return this;
-         const FF = this._geometry,
- ... (20 more removed lines; see GitHub link above)
+       _stopAutomaticRefresh() {
+         var VV, XV;
+         lP(this._refreshInterval) || (clearInterval(this._refreshInterval), this._refreshInterval = void 0, null === (VV = this._document) || void 0 === VV || null === (XV = VV.removeEventListener) || void 0 === XV || XV.call(VV, "visibilitychange", this._onVisibilityChange), qI( … [truncated]
+           var XV, PV;
+           null === (XV = this._document) || void 0 === XV || null === (PV = XV.removeEventListener) || void 0 === PV || PV.call(XV, VV, this._onUserInteraction, {
+             capture: !0
+           })
+         }))), this._refreshIntervalMs = void 0, this._dueRefreshIntervalMs = void 0, this._hadUserInteraction = !1, this._lastRefreshAt = void 0
```

#### 226. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L5125-L5127` → after: `L9335-L9336`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR9335) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L9335-L9336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L9335-L9336) · [Before (L5125-L5127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L5125-L5127)

```diff
-       updateIndices(FF, jF) {
-         let pF = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
-         return this._geometry ? (this._geometry.updateIndices(FF, jF, pF), this) : this
+       destroy() {
+         this._dispose()
```

#### 227. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L5129-L5130` → after: `L9338-L9339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR9338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L9338-L9339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L9338-L9339) · [Before (L5129-L5130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L5129-L5130)

```diff
-       toLeftHanded() {
-         return this._geometry ? (this._geometry.toLeftHanded(), this) : this
+       dispose() {
+         this._dispose()
```

#### 228. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L5132-L5151` → after: `L9341-L9343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR9341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L9341-L9343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L9341-L9343) · [Before (L5132-L5151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L5132-L5151)

```diff
-       _bind(FF, jF, pF) {
-         let HF = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
-         if (!this._geometry) return this;
-         const oF = this.TE().Gl();
-         let vF;
-         if (this._unIndexed)
-           if (this._getRenderingFillMode(pF) === xF.d.WireFrameFillMode) vF = FF._getLinesIndexBuffer(this.DvF(), oF);
-           else vF = null;
-         else switch (this._getRenderingFillMode(pF)) {
-           case xF.d.PointFillMode:
-             vF = null;
-             break;
-           case xF.d.WireFrameFillMode:
-             vF = FF._getLinesIndexBuffer(this.DvF(), oF);
-             break;
-           default:
- ... (4 more removed lines; see GitHub link above)
+       _dispose() {
+         var VV, XV, PV;
+         this._stopAutomaticRefresh(), this._requestGeneration++, this._additionalReloadRequested = !1, this._initializingClient = void 0, this._settleReloads(this._pendingReloads, "iV"), this._settleReloads(this._activeReloads, "iV"), this._client && (this._clearDebouncer(), null … [truncated]
```

#### 229. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L5153-L5163` → after: `L9345-L9346`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR9345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L9345-L9346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L9345-L9346) · [Before (L5153-L5163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L5153-L5163)

```diff
-       _bindDirect(FF, jF) {
-         let pF = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
-         if (!this._geometry) return this;
-         if (this.morphTargetManager && this.morphTargetManager.isUsingTextureForTargets && this.morphTargetManager._bind(FF), pF && this._userInstancedBuffersStorage && !this.hasThinInstances) {
-           if (!this._instanceDataStorage.useMonoDataStorageRenderPass && this._userInstancedBuffersStorage.renderPasses && this._userInstancedBuffersStorage.renderPasses[this._instanceDataStorage.engine.currentRenderPassId]) {
-             const FF = this._userInstancedBuffersStorage.renderPasses[this._instanceDataStorage.engine.currentRenderPassId];
-             for (const jF in FF) this._userInstancedBuffersStorage.vertexBuffers[jF] = FF[jF]
-           }
-           this._geometry._bind(FF, jF, this._userInstancedBuffersStorage.vertexBuffers, this._userInstancedBuffersStorage.vertexArrayObjects)
-         } else this._geometry._bind(FF, jF);
-         return this
+       get _config() {
+         return this._configSource.get()
```

#### 230. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L5165-L5171` → after: `L9348-L9350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR9348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L9348-L9350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L9348-L9350) · [Before (L5165-L5171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L5165-L5171)

```diff
-       _draw(FF, jF, pF) {
-         if (!this._geometry || !this._geometry.getVertexBuffers() || !this._unIndexed && !this._geometry.getIndexBuffer()) return this;
-         this._internalMeshDataInfo._onBeforeDrawObservable && this._internalMeshDataInfo._onBeforeDrawObservable.notifyObservers(this);
-         const HF = this.TE().Gl(),
-           oF = HF._currentMaterialContext,
-           vF = oF && oF.useVertexPulling;
-         return this._unIndexed && jF !== xF.d.WireFrameFillMode || jF == xF.d.PointFillMode ? HF.drawArraysType(jF, FF.verticesStart, FF.verticesCount, this.forcedInstanceCount || pF) : jF == xF.d.WireFrameFillMode ? HF.drawElementsType(jF, 0, FF._linesIndexCount, this.forcedInst … [truncated]
+       _prop(VV) {
+         var XV;
+         return this._bootstrapState && VV in this._bootstrapState ? this._bootstrapState[VV] : null === (XV = this._client) || void 0 === XV ? void 0 : XV.kv.get(VV)
```

#### 231. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L5173-L5174` → after: `L9352-L9353`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR9352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L9352-L9353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L9352-L9353) · [Before (L5173-L5174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L5173-L5174)

```diff
-       registerBeforeRender(FF) {
-         return this.onBeforeRenderObservable.add(FF), this
+       _clearBootstrapState() {
+         return !!this._bootstrapState && (this._bootstrapState = void 0, !0)
```

#### 232. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L5176-L5177` → after: `L9355-L9357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR9355) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L9355-L9357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L9355-L9357) · [Before (L5176-L5177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L5176-L5177)

```diff
-       unregisterBeforeRender(FF) {
-         return this.onBeforeRenderObservable.removeCallback(FF), this
+       _fallBackToPersistedFlags() {
+         var VV;
+         return !lP(null === (VV = this._client) || void 0 === VV ? void 0 : VV.kv.get("$enabled_feature_flags")) && this._clearBootstrapState()
```

#### 233. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L5179-L5180` → after: `L9359-L9363`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR9359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L9359-L9363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L9359-L9363) · [Before (L5179-L5180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L5179-L5180)

```diff
-       registerAfterRender(FF) {
-         return this.onAfterRenderObservable.add(FF), this
+       _set(VV) {
+         this._persist((() => {
+           var XV;
+           return null === (XV = this._client) || void 0 === XV ? void 0 : XV.kv.set(VV)
+         }))
```

#### 234. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L5182-L5183` → after: `L9365-L9398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR9365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L9365-L9398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L9365-L9398) · [Before (L5182-L5183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L5182-L5183)

```diff
-       unregisterAfterRender(FF) {
-         return this.onAfterRenderObservable.removeCallback(FF), this
+       _markCrossTabFeatureFlagSnapshot(VV, XV, PV) {
+         if (!this._crossTabPersistence || !VV.$enabled_feature_flags) return;
+         const tV = this._prop("$enabled_feature_flags") || {},
+           pV = VV.$enabled_feature_flags || {},
+           fV = XV.flags || XV.featureFlags,
+           IV = XV.flags ? Object.entries(XV.flags).filter((VV => {
+             let [, XV] = VV;
+             return !(null == XV ? void 0 : XV.failed)
+           })).map((VV => {
+             let [XV] = VV;
+             return XV
+           })) : [],
+           jV = !!XV.errorsWhileComputingFlags && !!XV.flags,
+           LV = jV ? IV : PV && !sP(fV) ? Object.keys(fV || {}) : Array.from(new Set([...Object.keys(tV), ...Object.keys(pV)])),
+           TV = this._prop("$feature_flag_payloads") || {},
+           wV = VV.$feature_flag_payloads || {},
+ ... (18 more added lines; see GitHub link above)
```

#### 235. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L5185-L5292` → after: `L9400-L9404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR9400) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L9400-L9404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L9400-L9404) · [Before (L5185-L5292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L5185-L5292)

```diff
-       _getInstancesRenderList(FF) {
-         let jF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-         const pF = this._instanceDataStorage.useMonoDataStorageRenderPass ? this._instanceDataStorage.dataStorageRenderPass : this._getInstanceDataStorage();
-         if (this._instanceDataStorage.isFrozen) {
-           if (jF) return pF.batchCacheReplacementModeInFrozenMode.hardwareInstancedRendering[FF] = !1, pF.batchCacheReplacementModeInFrozenMode.renderSelf[FF] = !0, pF.batchCacheReplacementModeInFrozenMode;
-           if (pF.previousBatch) return pF.previousBatch
-         }
-         const HF = this.TE(),
-           oF = HF._isInIntermediateRendering(),
-           vF = oF ? this._internalAbstractMeshDataInfo._onlyForInstancesIntermediate : this._internalAbstractMeshDataInfo._onlyForInstances,
-           WF = pF.batchCache;
-         if (WF.mustReturn = !1, WF.renderSelf[FF] = jF || !vF && this.isEnabled() && this.isVisible, WF.visibleInstances[FF] = null, pF.visibleInstances && !jF) {
-           const jF = pF.visibleInstances,
-             vF = HF.getRenderId(),
-             tF = oF ? jF.intermediateDefaultRenderId : jF.defaultRenderId;
-           WF.visibleInstances[FF] = jF[vF], !WF.visibleInstances[FF] && tF && (WF.visibleInstances[FF] = jF[tF])
- ... (92 more removed lines; see GitHub link above)
+       _persist(VV) {
+         try {
+           VV()
+         } catch (VV) {
+           this._logger.error("Failed to update feature flag persistence", VV)
```

#### 236. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L5300-L5311` → after: `L9407-L9411`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR9407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L9407-L9411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L9407-L9411) · [Before (L5300-L5311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L5300-L5311)

```diff
-       _rebuild() {
-         let FF = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-         for (const jF in this._instanceDataStorage.renderPasses) {
-           const pF = this._instanceDataStorage.renderPasses[jF];
-           this._disposeInstanceDataStorageRenderPass(pF, FF)
-         }
-         if (this._disposeInstanceDataStorageRenderPass(this._instanceDataStorage.dataStorageRenderPass, FF), this._userInstancedBuffersStorage) {
-           for (const jF in this._userInstancedBuffersStorage.vertexBuffers) {
-             const pF = this._userInstancedBuffersStorage.vertexBuffers[jF];
-             pF && (FF && pF.dispose(), this._userInstancedBuffersStorage.vertexBuffers[jF] = null)
-           }
-           this._userInstancedBuffersStorage.vertexArrayObjects && (this._userInstancedBuffersStorage.vertexArrayObjects = {})
+       _rebuildEventProperties() {
+         const VV = {};
+         for (const tV of [SV, eV, cV, sV]) {
+           const XV = this._prop(tV);
+           lP(XV) || (VV[tV] = XV)
```

#### 237. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L5313` → after: `L9413-L9441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR9413) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L9413-L9441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L9413-L9441) · [Before (L5313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L5313)

```diff
-         this._internalMeshDataInfo._effectiveMaterial = null, super._rebuild(FF)
+         this._baseEventProperties = VV;
+         const XV = sp({}, VV),
+           PV = this._prop(kV);
+         if (PV)
+           for (const [tV, pV] of Object.entries(PV)) XV[`$feature/${tV}`] = pV;
+         this._eventPropertiesWithFlagValues = XV
+       }
+       _isCacheStale() {
+         const VV = this._config.cacheTtlMs;
+         if (!VV || 0 >= VV) return !1;
+         const XV = this._prop(ZV);
+         return "number" != typeof XV || Date.now() - XV > VV
+       }
+       _checkAndTriggerStaleRefresh() {
+         return !!this._isCacheStale() && (this._staleCacheRefreshTriggered || this._requestInFlight || (this._staleCacheRefreshTriggered = !0, this._logger.warn("Feature flag cache is stale, triggering refresh..."), this.reloadFeatureFlags()), !0)
+       }
+ ... (13 more added lines; see GitHub link above)
```

#### 238. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L5315-L5476` → after: `L9443-L9457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR9443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L9443-L9457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L9443-L9457) · [Before (L5315-L5476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L5315-L5476)

```diff
-       _releaseRenderPassId(FF) {
-         const jF = this._instanceDataStorage.renderPasses[FF];
-         if (jF && (this._disposeInstanceDataStorageRenderPass(jF, !0), delete this._instanceDataStorage.renderPasses[FF]), this._userInstancedBuffersStorage?.renderPasses) {
-           const jF = this._userInstancedBuffersStorage.renderPasses[FF];
-           if (jF)
-             for (const FF in jF) jF[FF]?.dispose();
-           delete this._userInstancedBuffersStorage.renderPasses[FF]
-         }
-         const pF = this._userInstancedBuffersStorage?.interleavedBuffers;
-         pF?.[FF] && (pF[FF].buffer.dispose(), delete pF[FF])
-       }
-       _freeze() {
-         if (this.hY) {
-           for (let FF = 0; FF < this.hY.length; FF++) this._getInstancesRenderList(FF);
-           this._internalMeshDataInfo._effectiveMaterial = null, this._instanceDataStorage.isFrozen = !0
-         }
- ... (146 more removed lines; see GitHub link above)
+       initialize() {
+         var VV, XV;
+         const PV = this._config,
+           tV = null !== (VV = null === (XV = PV.bootstrap) || void 0 === XV ? void 0 : XV.featureFlags) && void 0 !== VV ? VV : {};
+         if (Object.keys(tV).length) {
+           var pV, fV;
+           const VV = null !== (pV = null === (fV = PV.bootstrap) || void 0 === fV ? void 0 : fV.featureFlagPayloads) && void 0 !== pV ? pV : {},
+             XV = Object.keys(tV).filter((VV => !lP(tV[VV]))).reduce(((VV, XV) => (VV[XV] = tV[XV], VV)), {}),
+             IV = Object.keys(VV).filter((VV => XV[VV])).reduce(((XV, PV) => (XV[PV] = VV[PV], XV)), {});
+           return this._receivedFeatureFlags({
+             featureFlags: XV,
+             featureFlagPayloads: IV
+           }, void 0, {
+             persist: !1
+           })
```

#### 239. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L5480-L5489` → after: `L9460-L9476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR9460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L9460-L9476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L9460-L9476) · [Before (L5480-L5489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L5480-L5489)

```diff
-       _normalizeSkinWeightsAndExtra() {
-         const FF = this.getVerticesData(mF.j.MatricesWeightsExtraKind),
-           jF = this.getVerticesData(mF.j.MatricesWeightsKind),
-           pF = jF.length;
-         for (let HF = 0; HF < pF; HF += 4) {
-           let pF = jF[HF] + jF[HF + 1] + jF[HF + 2] + jF[HF + 3];
-           if (pF += FF[HF] + FF[HF + 1] + FF[HF + 2] + FF[HF + 3], 0 === pF) jF[HF] = 1;
-           else {
-             const oF = 1 / pF;
-             jF[HF] *= oF, jF[HF + 1] *= oF, jF[HF + 2] *= oF, jF[HF + 3] *= oF, FF[HF] *= oF, FF[HF + 1] *= oF, FF[HF + 2] *= oF, FF[HF + 3] *= oF
+       updateFlags(VV, XV, PV) {
+         var tV, pV;
+         const fV = (null == PV ? void 0 : PV.merge) && null !== (tV = this._prop("$enabled_feature_flags")) && void 0 !== tV ? tV : {},
+           IV = (null == PV ? void 0 : PV.merge) && null !== (pV = this._prop("$feature_flag_payloads")) && void 0 !== pV ? pV : {},
+           SV = sp(sp({}, fV), VV),
+           gV = sp(sp({}, IV), XV),
+           jV = {};
+         for (const [ZV, cV] of Object.entries(SV)) jV[ZV] = {
+           key: ZV,
+           enabled: wf(cV),
+           variant: nf(cV),
+           reason: void 0,
+           metadata: lP(null == gV ? void 0 : gV[ZV]) ? void 0 : {
+             id: 0,
+             version: void 0,
+             description: void 0,
+ ... (1 more added lines; see GitHub link above)
```

#### 240. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L5502-L5539` → after: `L9479-L9481`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR9479) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L9479-L9481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L9479-L9481) · [Before (L5502-L5539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L5502-L5539)

```diff
-         const pF = jF.length;
-         let HF = 0,
-           oF = 0,
-           vF = 0,
-           WF = 0;
-         const tF = null === FF ? 4 : 8,
-           KF = [];
-         for (let iF = 0; iF <= tF; iF++) KF[iF] = 0;
-         for (let iF = 0; iF < pF; iF += 4) {
-           let pF = jF[iF],
-             zF = pF,
-             CF = 0 === zF ? 0 : 1;
-           for (let oF = 1; oF < tF; oF++) {
-             const vF = oF < 4 ? jF[iF + oF] : FF[iF + oF - 4];
-             vF > pF && HF++, 0 !== vF && CF++, zF += vF, pF = vF
-           }
- ... (22 more removed lines; see GitHub link above)
+         this._receivedFeatureFlags({
+           flags: jV
+         })
```

#### 241. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L5541-L5543` → after: `L9483-L9529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR9483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L9483-L9529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L9483-L9529) · [Before (L5541-L5543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L5541-L5543)

```diff
-       _checkDelayState() {
-         const FF = this.TE();
-         return this._geometry ? this._geometry.load(FF) : 4 === this.delayLoadState && (this.delayLoadState = 2, this._queueLoad(FF)), this
+       get hasLoadedFlags() {
+         return this._hasLoadedFlags
+       }
+       getFlags() {
+         return Object.keys(this.getFlagVariants())
+       }
+       getFlagsWithDetails() {
+         const VV = this._prop(gV),
+           XV = this._prop(sV),
+           PV = this._prop(YV);
+         if (!PV && !XV) return VV || {};
+         const tV = JI({}, VV || {}),
+           pV = [...new Set([...Object.keys(PV || {}), ...Object.keys(XV || {})])];
+         for (const SV of pV) {
+           var fV, IV;
+           const VV = tV[SV],
+ ... (31 more added lines; see GitHub link above)
```

#### 242. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L5545-L5548` → after: `L9531-L9558`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR9531) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L9531-L9558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L9531-L9558) · [Before (L5545-L5548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L5545-L5548)

```diff
-       _queueLoad(FF) {
-         FF.addPendingData(this);
-         const jF = -1 !== this.delayLoadingFile.indexOf(".babylonbinarymeshdata");
-         return (async () => {
+       getFlagVariants() {
+         const VV = this._prop(kV),
+           XV = this._prop(sV);
+         if (!XV) return VV || {};
+         const PV = JI({}, VV || {}),
+           tV = Object.keys(XV);
+         for (let pV = 0; tV.length > pV; pV++) PV[tV[pV]] = XV[tV[pV]];
+         return this._override_warning || (this._logger.warn(" Overriding feature flags!", {
+           enabledFlags: VV,
+           overriddenFlags: XV,
+           finalFlags: PV
+         }), this._override_warning = !0), PV
+       }
+       getFlagPayloads() {
+         const VV = this._prop(eV),
+           XV = this._prop(YV);
+ ... (12 more added lines; see GitHub link above)
```

#### 243. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L5550-L5553` → after: `L9560`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR9560) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L9560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L9560) · [Before (L5550-L5553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L5550-L5553)

```diff
-             const pF = await FF._loadDelayedFileAsync(this.delayLoadingFile, jF, !0);
-             pF instanceof ArrayBuffer ? this._delayLoadingFunction(pF, this) : this._delayLoadingFunction(JSON.parse(pF), this);
-             for (const FF of this.instances) FF.refreshBoundingInfo(), FF._syncSubMeshes();
-             this.delayLoadState = 1, FF.removePendingData(this)
+             VV()
```

#### 244. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L5555` → after: `L9562`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR9562) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L9562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L9562) · [Before (L5555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L5555)

```diff
-             FF.removePendingData(this), FF.BX || dF.e.Error(`Unable to delay load geometry data for mesh "${this.name}" from "${this.delayLoadingFile}": ${pF}`)
+             this._logger.error("Error while running feature flags reloading callback", VV)
```

#### 245. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L5557` → after: `L9564-L9566`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR9564) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L9564-L9566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L9564-L9566) · [Before (L5557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L5557)

```diff
-         })(), this
+         })), this._reloadDebouncer = setTimeout((() => {
+           this._callFlagsEndpoint()
+         }), 5)))
```

#### 246. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L5559-L5560` → after: `L9568-L9573`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR9568) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L9568-L9573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L9568-L9573) · [Before (L5559-L5560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L5559-L5560)

```diff
-       isInFrustum(FF) {
-         return 2 !== this.delayLoadState && (!!super.isInFrustum(FF) && (this._checkDelayState(), !0))
+       reloadFeatureFlagsAsync() {
+         return !this._client || this._reloadingDisabled || this._config.featureFlagsDisabled || this._config.remoteRequestsDisabled || this._hasStatusZeroCircuitBreakerTripped() ? Promise.resolve({
+           status: "skipped"
+         }) : new Promise((VV => {
+           this._pendingReloads.add(VV), this.reloadFeatureFlags()
+         }))
```

#### 247. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L5562-L5592` → after: `L9575-L9578`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR9575) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L9575-L9578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L9575-L9578) · [Before (L5562-L5592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L5562-L5592)

```diff
-       setMaterialById(FF) {
-         const jF = this.TE().materials;
-         let pF;
-         for (pF = jF.length - 1; pF > -1; pF--)
-           if (jF[pF].id === FF) return this.material = jF[pF], this;
-         const HF = this.TE().multiMaterials;
-         for (pF = HF.length - 1; pF > -1; pF--)
-           if (HF[pF].id === FF) return this.material = HF[pF], this;
-         return this
-       }
-       getAnimatables() {
-         const FF = [];
-         return this.material && FF.push(this.material), this.skeleton && FF.push(this.skeleton), FF
-       }
-       bakeTransformIntoVertices(FF) {
-         if (!this.isVerticesDataPresent(mF.j.PositionKind)) return this;
- ... (15 more removed lines; see GitHub link above)
+       _settleReloads(VV, XV) {
+         VV.forEach((VV => VV({
+           status: XV
+         }))), VV.clear()
```

#### 248. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L5594-L5596` → after: `L9580-L9581`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR9580) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L9580-L9581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L9580-L9581) · [Before (L5594-L5596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L5594-L5596)

```diff
-       bakeCurrentTransformIntoVertices() {
-         let FF = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
-         return arguments.length > 1 && void 0 !== arguments[1] && arguments[1] && this.makeGeometryUnique(), this.bakeTransformIntoVertices(this.computeWorldMatrix(!0)), this.resetLocalMatrix(FF), this
+       _clearDebouncer() {
+         clearTimeout(this._reloadDebouncer), this._reloadDebouncer = void 0
```

#### 249. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L5598-L5599` → after: `L9583-L9586`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR9583) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L9583-L9586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L9583-L9586) · [Before (L5598-L5599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L5598-L5599)

```diff
-       get _positions() {
-         return this._internalAbstractMeshDataInfo._positions || this._geometry && this._geometry._positions || null
+       onReloading(VV) {
+         return this._reloadingHandlers.push(VV), () => {
+           this._reloadingHandlers = this._reloadingHandlers.filter((XV => XV !== VV))
+         }
```

#### 250. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L5601-L5602` → after: `L9588-L9589`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR9588) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L9588-L9589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L9588-L9589) · [Before (L5601-L5602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L5601-L5602)

```diff
-       _resetPointsArrayCache() {
-         return this._geometry && this._geometry._resetPointsArrayCache(), this
+       ensureFlagsLoaded() {
+         this._hasLoadedFlags || this._requestInFlight || this._reloadDebouncer || this.reloadFeatureFlags()
```

#### 251. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L5604-L5605` → after: `L9591-L9592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR9591) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L9591-L9592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L9591-L9592) · [Before (L5604-L5605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L5604-L5605)

```diff
-       _generatePointsArray() {
-         return !!this._geometry && this._geometry._generatePointsArray()
+       setAnonymousDistinctId(VV) {
+         this.$anon_distinct_id = VV
```

#### 252. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L5607-L5616` → after: `L9594-L9595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR9594) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L9594-L9595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L9594-L9595) · [Before (L5607-L5616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L5607-L5616)

```diff
-       clone() {
-         let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "",
-           jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
-           pF = arguments.length > 2 ? arguments[2] : void 0,
-           HF = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
-         if (jF && void 0 === jF._addToSceneRootNodes) {
-           const pF = jF;
-           return rF.source = this, rF.doNotCloneChildren = pF.doNotCloneChildren, rF.clonePhysicsImpostor = pF.clonePhysicsImpostor, rF.cloneThinInstances = pF.cloneThinInstances, new kF(FF, this.TE(), rF)
-         }
-         return new kF(FF, this.TE(), jF, this, pF, HF)
+       setReloadingPaused(VV) {
+         this._reloadingDisabled = VV
```

#### 253. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L5618-L5686` → after: `L9597-L9598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR9597) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L9597-L9598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L9597-L9598) · [Before (L5618-L5686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L5618-L5686)

```diff
-       dispose(FF) {
-         let jF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-         this.morphTargetManager = null, this._geometry && this._geometry.releaseForMesh(this, !0);
-         const pF = this._internalMeshDataInfo;
-         if (pF._onBeforeDrawObservable && pF._onBeforeDrawObservable.clear(), pF._onBeforeBindObservable && pF._onBeforeBindObservable.clear(), pF._onBeforeRenderObservable && pF._onBeforeRenderObservable.clear(), pF._onAfterRenderObservable && pF._onAfterRenderObservable.clear() … [truncated]
-           if (pF.meshMap)
-             for (const FF in pF.meshMap) {
-               const jF = pF.meshMap[FF];
-               jF && (jF._internalMeshDataInfo._source = null, pF.meshMap[FF] = void 0)
-             }
-           pF._source && pF._source._internalMeshDataInfo.meshMap && (pF._source._internalMeshDataInfo.meshMap[this.uniqueId] = void 0)
-         } else {
-           const FF = this.TE().meshes;
-           for (const jF of FF) {
-             const FF = jF;
-             FF._internalMeshDataInfo && FF._internalMeshDataInfo._source && FF._internalMeshDataInfo._source === this && (FF._internalMeshDataInfo._source = null)
- ... (53 more removed lines; see GitHub link above)
+       resetFlagCallReported() {
+         this._remove(wV)
```

#### 254. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L5688-L5698` → after: `L9600-L9629`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR9600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L9600-L9629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L9600-L9629) · [Before (L5688-L5698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L5688-L5698)

```diff
-       _convertToUnIndexedMesh() {
-         let FF = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-         const jF = this.getVerticesDataKinds().filter((FF => !this.getVertexBuffer(FF)?.getIsInstanced())),
-           pF = this.DvF(!1, !0),
-           HF = {},
-           oF = (FF, jF) => {
-             const HF = new Float32Array(pF.length * jF);
-             let oF = 0;
-             for (let vF = 0; vF < pF.length; vF++)
-               for (let WF = 0; WF < jF; WF++) HF[oF++] = FF[pF[vF] * jF + WF];
-             return HF
+       _callFlagsEndpoint(VV) {
+         var XV;
+         this._clearDebouncer();
+         const PV = this._client;
+         if (!PV || this._config.remoteRequestsDisabled || this._hasStatusZeroCircuitBreakerTripped()) return void this._settleReloads(this._pendingReloads, "skipped");
+         if (this._requestInFlight) return void(this._additionalReloadRequested = !0);
+         const tV = {
+           token: PV.projectToken,
+           distinct_id: PV.distinctId,
+           groups: PV.groups,
+           $anon_distinct_id: this.$anon_distinct_id,
+           person_properties: sp(sp(sp({}, PV.initialPersonProperties), this._prop("$stored_person_properties") || {}), {}, {
+             $lib: PV.library.name,
+             $lib_version: PV.library.version
+           }),
+           group_properties: this._prop(LV),
+ ... (14 more added lines; see GitHub link above)
```

#### 255. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L5700-L5733` → after: `L9631-L9672`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR9631) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L9631-L9672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L9631-L9672) · [Before (L5700-L5733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L5700-L5733)

```diff
-           vF = this.KU(),
-           WF = this.geometry ? this.hY.slice(0) : [];
-         for (const tF of jF) HF[tF] = this.getVerticesData(tF);
-         for (const tF of jF) {
-           const jF = this.getVertexBuffer(tF),
-             vF = jF.getSize();
-           if (FF && tF === mF.j.NormalKind) {
-             const FF = this._getFlattenedNormals(pF, HF[mF.j.PositionKind]);
-             this.setVerticesData(mF.j.NormalKind, FF, jF.isUpdatable(), vF)
-           } else this.setVerticesData(tF, oF(HF[tF], vF), jF.isUpdatable(), vF)
-         }
-         if (this.morphTargetManager) {
-           for (let jF = 0; jF < this.morphTargetManager.numTargets; jF++) {
-             const HF = this.morphTargetManager.getTarget(jF),
-               vF = HF.getPositions();
-             HF.SKF(oF(vF, 3));
- ... (18 more removed lines; see GitHub link above)
+           bV = VV => {
+             var XV, PV;
+             const pV = null !== (XV = VV.json) && void 0 !== XV ? XV : {},
+               fV = 200 !== VV.statusCode;
+             if (this._requestInFlight = !1, gV !== this._requestGeneration) return void cV();
+             if (this._trackStatusZeroReachability(VV.statusCode), fV || this._additionalReloadRequested || (this.$anon_distinct_id = void 0), tV.disable_flags && !this._additionalReloadRequested) return void this._settleReloads(ZV, "skipped");
+             this._flagsLoadedFromRemote = !fV;
+             const SV = [];
+             VV.error ? SV.push(VV.error instanceof Error && "AbortError" === VV.error.name ? "timeout" : VV.error instanceof Error ? qb : "unknown_error") : 200 !== VV.statusCode && SV.push(`api_error_${VV.statusCode}`), pV.errorsWhileComputingFlags && SV.push("errors_while_compu … [truncated]
+             const bV = !!(null === (PV = pV.quotaLimited) || void 0 === PV ? void 0 : PV.includes("feature_flags"));
+             bV && SV.push("quota_limited"), this._set({
+               [jV]: SV
+             }), bV ? this._logger.warn("You have hit your feature flags quota limit, and will not be able to load feature flags until the quota is reset.  Please visit https://posthog.com/docs/billing/limits-alerts to learn more.") : tV.disable_flags || this._receivedFeatureFlags … [truncated]
+               partialResponse: IV
+             }), this._settleReloads(ZV, tV.disable_flags ? "skipped" : SV.length || !pV.flags && !pV.featureFlags ? "error" : "loaded"), cV()
+           },
+ ... (26 more added lines; see GitHub link above)
```

#### 256. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L5735-L5736` → after: `L9674-L9675`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR9674) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L9674-L9675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L9674-L9675) · [Before (L5735-L5736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L5735-L5736)

```diff
-       convertToFlatShadedMesh() {
-         return this._convertToUnIndexedMesh(!0)
+       _hasStatusZeroCircuitBreakerTripped() {
+         return Bg(this._consecutiveStatusZeroFailures, 3)
```

#### 257. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L5738-L5739` → after: `L9677-L9678`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR9677) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L9677-L9678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L9677-L9678) · [Before (L5738-L5739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L5738-L5739)

```diff
-       convertToUnIndexedMesh() {
-         return this._convertToUnIndexedMesh()
+       _trackStatusZeroReachability(VV) {
+         this._consecutiveStatusZeroFailures = Qg(VV, this._consecutiveStatusZeroFailures, 3, (() => this._logger.warn("Feature flag requests are failing before receiving an HTTP response; this can happen due to network issues, CORS, browser blocking, or ad blockers. Stopped refre … [truncated]
```

#### 258. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L5741-L5810` → after: `L9680-L9724`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR9680) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L9680-L9724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L9680-L9724) · [Before (L5741-L5810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L5741-L5810)

```diff
-       flipFaces() {
-         let FF = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-         const jF = IF.e.ExtractFromMesh(this);
-         let pF;
-         if (FF && this.isVerticesDataPresent(mF.j.NormalKind) && jF.normals) {
-           for (pF = 0; pF < jF.normals.length; pF++) jF.normals[pF] *= -1;
-           this.setVerticesData(mF.j.NormalKind, jF.normals, this.isVertexBufferUpdatable(mF.j.NormalKind))
-         }
-         if (jF.indices) {
-           let FF;
-           for (pF = 0; pF < jF.indices.length; pF += 3) FF = jF.indices[pF + 1], jF.indices[pF + 1] = jF.indices[pF + 2], jF.indices[pF + 2] = FF;
-           this.setIndices(jF.indices, null, this.isVertexBufferUpdatable(mF.j.PositionKind), !0)
-         }
-         return this
-       }
-       increaseVertices() {
- ... (54 more removed lines; see GitHub link above)
+       getFeatureFlag(VV) {
+         let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
+         var PV;
+         if (XV.fresh && !this._flagsLoadedFromRemote) return;
+         if (!(this._hasLoadedFlags || this.getFlags() && this.getFlags().length > 0)) return void this._logger.warn('getFeatureFlag for key "' + VV + Qb);
+         if (this._checkAndTriggerStaleRefresh()) return;
+         const tV = this.getFeatureFlagResult(VV, XV);
+         return null !== (PV = null == tV ? void 0 : tV.variant) && void 0 !== PV ? PV : null == tV ? void 0 : tV.enabled
+       }
+       getFeatureFlagDetails(VV) {
+         return this.getFlagsWithDetails()[VV]
+       }
+       getFeatureFlagPayload(VV) {
+         const XV = this.getFeatureFlagResult(VV, {
+           send_event: !1
+         });
+ ... (29 more added lines; see GitHub link above)
```

#### 259. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L5812-L5851` → after: `L9726-L9761`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR9726) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L9726-L9761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L9726-L9761) · [Before (L5812-L5851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L5812-L5851)

```diff
-           const zF = [],
-             CF = [],
-             qF = [],
-             gF = [],
-             iF = [],
-             lF = [],
-             sF = [],
-             ZF = [];
-           let yF, JF = 0;
-           const RF = {};
-           let DF, hF;
-           for (let FF = 0; FF < pF.length; FF += 3) {
-             hF = [pF[FF], pF[FF + 1], pF[FF + 2]], yF = [];
-             for (let FF = 0; FF < 3; FF++) {
-               yF[FF] = "";
-               for (let jF = 0; jF < 3; jF++) Math.abs(HF[3 * hF[FF] + jF]) < 1e-8 && (HF[3 * hF[FF] + jF] = 0), yF[FF] += HF[3 * hF[FF] + jF] + "|"
- ... (24 more removed lines; see GitHub link above)
+           var bV, kV, LV, TV, eV, sV, YV, UV, CV, lV, EV, OV, FV;
+           sP(ZV[VV]) ? ZV[VV].push(IV) : ZV[VV] = [IV], this._set(sp({
+             [wV]: ZV
+           }, jV ? {
+             [nV]: jV
+           } : {}));
+           const XV = this.getFeatureFlagDetails(VV),
+             PV = [...null !== (bV = this._prop("$feature_flag_errors")) && void 0 !== bV ? bV : []];
+           lP(pV) && PV.push("flag_missing");
+           const tV = {
+             $feature_flag: VV,
+             $feature_flag_response: pV,
+             $feature_flag_payload: null != fV ? fV : null,
+             $feature_flag_request_id: SV,
+             $feature_flag_evaluated_at: gV,
+             $feature_flag_bootstrapped_response: null !== (kV = null === (LV = this._config.bootstrap) || void 0 === LV || null === (LV = LV.featureFlags) || void 0 === LV ? void 0 : LV[VV]) && void 0 !== kV ? kV : null,
+ ... (20 more added lines; see GitHub link above)
```

#### 260. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L5854-L5868` → after: `L9764-L9765`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR9764) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L9764-L9765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L9764-L9765) · [Before (L5854-L5868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L5854-L5868)

```diff
-       static _instancedMeshFactory(FF, jF) {
-         throw (0, BF.l)("InstancedMesh")
-       }
-       static _PhysicsImpostorParser(FF, jF, pF) {
-         throw (0, BF.l)("PhysicsImpostor")
-       }
-       createInstance(FF) {
-         const jF = kF._instancedMeshFactory(FF, this);
-         return jF.parent = this.parent, jF
-       }
-       synchronizeInstances() {
-         for (let FF = 0; FF < this.instances.length; FF++) {
-           this.instances[FF]._syncSubMeshes()
-         }
-         return this
+       getRemoteConfigPayload(VV, XV) {
+         this._getRemoteConfigPayload(VV, XV)
```

#### 261. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L5870-L5939` → after: `L9767-L9771`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR9767) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L9767-L9771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L9767-L9771) · [Before (L5870-L5939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L5870-L5939)

```diff
-       optimizeIndices(FF) {
-         const jF = this.DvF(),
-           pF = this.getVerticesData(mF.j.PositionKind);
-         if (!pF || !jF) return this;
-         const HF = [];
-         for (let vF = 0; vF < pF.length; vF += 3) HF.push(YF.q.FromArray(pF, vF));
-         const oF = [];
-         return JF.e.SyncAsyncForLoop(HF.length, 40, (FF => {
-           const jF = HF.length - 1 - FF,
-             pF = HF[jF];
-           for (let vF = 0; vF < jF; ++vF) {
-             const FF = HF[vF];
-             if (pF.equals(FF)) {
-               oF[jF] = vF;
-               break
-             }
- ... (54 more removed lines; see GitHub link above)
+       _getRemoteConfigPayload(VV, XV) {
+         var PV = this;
+         return GP((function*() {
+           const tV = PV._client;
+           if (!tV) return;
```

#### 262. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L5941-L6000` → after: `L9773-L9777`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR9773) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L9773-L9777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L9773-L9777) · [Before (L5941-L6000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L5941-L6000)

```diff
-             data: {},
-             sizes: {},
-             strides: {}
-           };
-           for (const FF in this._userThinInstanceBuffersStorage.data) jF.data[FF] = Array.from(this._userThinInstanceBuffersStorage.data[FF]), jF.sizes[FF] = this._userThinInstanceBuffersStorage.sizes[FF], jF.strides[FF] = this._userThinInstanceBuffersStorage.strides[FF];
-           FF.thinInstances.userThinInstance = jF
-         }
-         return EF.b.AppendSerializedAnimations(this, FF), FF.TZ = this.serializeAnimationRanges(), FF.layerMask = this.layerMask, FF.alphaIndex = this.alphaIndex, FF.hasVertexAlpha = this.hasVertexAlpha, FF.overlayAlpha = this.overlayAlpha, FF.overlayColor = this.overlayColor.RvF … [truncated]
-       }
-       _syncGeometryWithMorphTargetManager() {
-         if (!this.geometry) return;
-         this._markSubMeshesAsAttributesDirty();
-         const FF = this._internalAbstractMeshDataInfo._morphTargetManager;
-         if (FF && FF.vertexCount) {
-           if (FF.vertexCount !== this.getTotalVertices()) return dF.e.Error("Mesh is incompatible with morph targets. Targets and mesh must all have the same vertices count."), void(this.morphTargetManager = null);
-           if (FF.isUsingTextureForTargets) return;
- ... (44 more removed lines; see GitHub link above)
+               distinct_id: tV.distinctId,
+               token: tV.projectToken,
+               person_properties: {
+                 $lib: tV.library.name,
+                 $lib_version: tV.library.version
```

#### 263. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L6002-L6003` → after: `L9779-L9797`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR9779) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L9779-L9797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L9779-L9797) · [Before (L6002-L6003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L6002-L6003)

```diff
-               QF.d.ParseAnimationRanges(oF, pF, jF), pF.autoAnimate && jF.beginAnimation(oF, pF.autoAnimateFrom, pF.autoAnimateTo, pF.autoAnimateLoop, pF.autoAnimateSpeed || 1)
-             }
+             },
+             fV = PV._getValidEvaluationEnvironments();
+           fV.length && (pV.evaluation_contexts = fV);
+           const IV = PV._getValidFlagKeys();
+           let SV;
+           lP(IV) || (pV.flag_keys = IV);
+           try {
+             var gV;
+             const XV = null === (gV = (yield tV.sendRequest("/flags/?v=2", {
+               target: "flags",
+               method: "POST",
+               body: pV,
+               compression: PV._config.compression,
+               sentAt: "body",
+               timeoutMs: PV._config.requestTimeoutMs
+             })).json) || void 0 === gV ? void 0 : gV.featureFlagPayloads;
+ ... (3 more added lines; see GitHub link above)
```

#### 264. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L6005-L6009` → after: `L9799-L9802`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR9799) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L9799-L9802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L9799-L9802) · [Before (L6005-L6009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L6005-L6009)

```diff
-         if (FF.thinInstances) {
-           const jF = FF.thinInstances;
-           if (HF.LHF = !!jF.enablePicking, jF.matrixData ? (HF.wjF("matrix", new Float32Array(jF.matrixData), 16, !1), HF._thinInstanceDataStorage.matrixBufferSize = jF.matrixBufferSize, HF._thinInstanceDataStorage.instancesCount = jF.instancesCount) : HF._thinInstanceDataStorage … [truncated]
-             const jF = FF.thinInstances.userThinInstance;
-             for (const FF in jF.data) HF.wjF(FF, new Float32Array(jF.data[FF]), jF.strides[FF], !1), HF._userThinInstanceBuffersStorage.sizes[FF] = jF.sizes[FF]
+           try {
+             XV(SV)
+           } catch (VV) {
+             PV._logger.error("Remote config feature flag callback failed", VV)
```

#### 265. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L6011-L6012` → after: `L9804`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR9804) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L9804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L9804) · [Before (L6011-L6012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L6011-L6012)

```diff
-         }
-         return HF
+         }))()
```

#### 266. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L6014-L6071` → after: `L9806-L9811`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR9806) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L9806-L9811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L9806-L9811) · [Before (L6014-L6071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L6014-L6071)

```diff
-       setPositionsForCPUSkinning() {
-         const FF = this._internalMeshDataInfo;
-         if (!FF._sourcePositions) {
-           const jF = this.getVerticesData(mF.j.PositionKind);
-           if (!jF) return FF._sourcePositions;
-           FF._sourcePositions = new Float32Array(jF), this.isVertexBufferUpdatable(mF.j.PositionKind) || this.setVerticesData(mF.j.PositionKind, jF, !0)
-         }
-         return FF._sourcePositions
-       }
-       setNormalsForCPUSkinning() {
-         const FF = this._internalMeshDataInfo;
-         if (!FF._sourceNormals) {
-           const jF = this.getVerticesData(mF.j.NormalKind);
-           if (!jF) return FF._sourceNormals;
-           FF._sourceNormals = new Float32Array(jF), this.isVertexBufferUpdatable(mF.j.NormalKind) || this.setVerticesData(mF.j.NormalKind, jF, !0)
-         }
- ... (42 more removed lines; see GitHub link above)
+       isFeatureEnabled(VV) {
+         let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
+         if (XV.fresh && !this._flagsLoadedFromRemote) return XV.defaultValue;
+         if (!(this._hasLoadedFlags || this.getFlags() && this.getFlags().length > 0)) return this._logger.warn('isFeatureEnabled for key "' + VV + Qb), XV.defaultValue;
+         const PV = this.getFeatureFlag(VV, XV);
+         return lP(PV) ? XV.defaultValue : !!PV
```

#### 267. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L6073-L6086` → after: `L9813-L9814`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR9813) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L9813-L9814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L9813-L9814) · [Before (L6073-L6086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L6073-L6086)

```diff
-       static MinMax(FF) {
-         let jF = null,
-           pF = null;
-         for (const HF of FF) {
-           const FF = HF.KU().boundingBox;
-           jF && pF ? (jF.minimizeInPlace(FF.minimumWorld), pF.maximizeInPlace(FF.maximumWorld)) : (jF = FF.minimumWorld.clone(), pF = FF.maximumWorld.clone())
-         }
-         return jF && pF ? {
-           min: jF,
-           max: pF
-         } : {
-           min: YF.q.Zero(),
-           max: YF.q.Zero()
-         }
+       addFeatureFlagsHandler(VV) {
+         this.featureFlagEventHandlers.push(VV)
```

#### 268. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L6088-L6090` → after: `L9816-L9817`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR9816) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L9816-L9817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L9816-L9817) · [Before (L6088-L6090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L6088-L6090)

```diff
-       static Center(FF) {
-         const jF = FF instanceof Array ? kF.MinMax(FF) : FF;
-         return YF.q.Center(jF.min, jF.max)
+       removeFeatureFlagsHandler(VV) {
+         this.featureFlagEventHandlers = this.featureFlagEventHandlers.filter((XV => XV !== VV))
```

#### 269. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L6092-L6098` → after: `L9819-L9820`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR9819) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L9819-L9820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L9819-L9820) · [Before (L6092-L6098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L6092-L6098)

```diff
-       static MergeMeshes(FF) {
-         let jF = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
-           pF = arguments.length > 2 ? arguments[2] : void 0,
-           HF = arguments.length > 3 ? arguments[3] : void 0,
-           oF = arguments.length > 4 ? arguments[4] : void 0,
-           vF = arguments.length > 5 ? arguments[5] : void 0;
-         return (0, bF.k)(kF._MergeMeshesCoroutine(FF, jF, pF, HF, oF, vF, !1))
+       receivedFeatureFlags(VV, XV, PV) {
+         this._receivedFeatureFlags(VV, XV, PV)
```

#### 270. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L6100-L6132` → after: `L9822-L9860`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR9822) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L9822-L9860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L9822-L9860) · [Before (L6100-L6132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L6100-L6132)

```diff
-       static async MergeMeshesAsync(FF) {
-         let jF = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
-           pF = arguments.length > 2 ? arguments[2] : void 0,
-           HF = arguments.length > 3 ? arguments[3] : void 0,
-           oF = arguments.length > 4 ? arguments[4] : void 0,
-           vF = arguments.length > 5 ? arguments[5] : void 0;
-         return await (0, bF.i)(kF._MergeMeshesCoroutine(FF, jF, pF, HF, oF, vF, !0), (0, bF.c)())
-       }
-       static * _MergeMeshesCoroutine(FF) {
-         let jF, pF = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
-           HF = arguments.length > 2 ? arguments[2] : void 0,
-           oF = arguments.length > 3 ? arguments[3] : void 0,
-           vF = arguments.length > 4 ? arguments[4] : void 0,
-           WF = arguments.length > 5 ? arguments[5] : void 0,
-           tF = arguments.length > 6 ? arguments[6] : void 0;
-         if (0 === (FF = FF.filter(Boolean)).length) return null;
- ... (17 more removed lines; see GitHub link above)
+       _receivedFeatureFlags(VV, XV, PV) {
+         if (!this._client) return;
+         this._hasLoadedFlags = !0;
+         const tV = function(VV) {
+           let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
+             PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
+             tV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {},
+             pV = arguments.length > 4 ? arguments[4] : void 0,
+             fV = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : Db;
+           const IV = ((VV, XV) => {
+               const PV = VV.flags;
+               if (PV) {
+                 const XV = Object.fromEntries(Object.keys(PV).map((VV => {
+                     var XV;
+                     return [VV, null !== (XV = PV[VV].variant) && void 0 !== XV ? XV : PV[VV].enabled]
+                   }))),
+ ... (23 more added lines; see GitHub link above)
```

#### 271. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L6134-L6157` → after: `L9862-L9867`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR9862) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L9862-L9867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L9862-L9867) · [Before (L6134-L6157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L6134-L6157)

```diff
-               if (pF.material) {
-                 const jF = pF.material;
-                 if (jF instanceof aF.d) {
-                   for (let FF = 0; FF < jF.ujF.length; FF++) zF.indexOf(jF.ujF[FF]) < 0 && zF.push(jF.ujF[FF]);
-                   for (let HF = 0; HF < pF.hY.length; HF++) CF.push(zF.indexOf(jF.ujF[pF.hY[HF].materialIndex])), qF.push({
-                     start: FF + pF.hY[HF].indexStart,
-                     count: pF.hY[HF].indexCount
-                   })
-                 } else {
-                   zF.indexOf(jF) < 0 && zF.push(jF);
-                   for (let HF = 0; HF < pF.hY.length; HF++) CF.push(zF.indexOf(jF)), qF.push({
-                     start: FF + pF.hY[HF].indexStart,
-                     count: pF.hY[HF].indexCount
-                   })
-                 }
-               } else
- ... (8 more removed lines; see GitHub link above)
+               for (let XV = 0; LV.length > XV; XV++) VV[LV[XV]] = !0;
+             return {
+               [SV]: LV,
+               [kV]: VV,
+               [bV]: !1
+             }
```

#### 272. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L6159-L6165` → after: `L9869-L9969`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR9869) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L9869-L9969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L9869-L9969) · [Before (L6159-L6165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L6159-L6165)

```diff
-         }
-         if (WF && qF.length > 1) {
-           let FF = 0;
-           for (let jF = 1; jF < qF.length; jF++) {
-             const pF = qF[FF],
-               HF = qF[jF];
-             CF[jF] === CF[FF] && pF.start + pF.count === HF.start ? pF.count += HF.count : (FF++, qF[FF] = HF, CF[FF] = CF[jF])
+           let sV = LV,
+             YV = TV,
+             UV = jV;
+           if (null == pV ? void 0 : pV.partialResponse) {
+             const VV = Object.keys(sV),
+               pV = YV || {};
+             sV = sp(sp({}, XV), sV), YV = sp(sp({}, PV), pV), VV.forEach((VV => {
+               VV in pV || null == YV || delete YV[VV]
+             })), UV = sp(sp({}, tV), UV)
+           } else if (VV.errorsWhileComputingFlags)
+             if (jV) {
+               const VV = new Set(Object.keys(jV).filter((VV => {
+                 var XV;
+                 return !(null === (XV = jV[VV]) || void 0 === XV ? void 0 : XV.failed)
+               })));
+               sV = sp(sp({}, XV), Object.fromEntries(Object.entries(sV).filter((XV => {
+ ... (85 more added lines; see GitHub link above)
```

#### 273. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L6169-L6174` → after: `L9972-L9978`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR9972) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L9972-L9978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L9972-L9978) · [Before (L6169-L6174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L6169-L6174)

```diff
-         const iF = FF => {
-             const jF = FF.computeWorldMatrix(!0);
-             return {
-               vertexData: IF.e.ExtractFromMesh(FF, !1, !1),
-               transform: jF
-             }
+         return () => this.removeFeatureFlagsHandler(VV)
+       }
+       updateEarlyAccessFeatureEnrollment(VV, XV, PV) {
+         var tV;
+         const pV = (this._prop("$early_access_features") || []).find((XV => XV.flagKey === VV)),
+           fV = {
+             [`$feature_enrollment/${VV}`]: XV
```

#### 274. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L6176-L6196` → after: `L9980-L10002`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR9980) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L9980-L10002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L9980-L10002) · [Before (L6176-L6196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L6176-L6196)

```diff
-           {
-             vertexData: lF,
-             transform: sF
-           } = iF(FF[0]);
-         tF && (yield);
-         const ZF = new Array(FF.length - 1);
-         for (let bF = 1; bF < FF.length; bF++) ZF[bF - 1] = iF(FF[bF]), tF && (yield);
-         const yF = lF._mergeCoroutine(sF, ZF, HF, tF, !pF);
-         let JF = yF.next();
-         for (; !JF.done;) tF && (yield), JF = yF.next();
-         const RF = JF.value;
-         oF || (oF = new kF(KF.name + "_merged", KF.TE()));
-         const DF = RF._applyToCoroutine(oF, void 0, tF);
-         let hF = DF.next();
-         for (; !hF.done;) tF && (yield), hF = DF.next();
-         if (oF.checkCollisions = KF.checkCollisions, oF.sideOrientation = KF.sideOrientation, pF)
- ... (5 more removed lines; see GitHub link above)
+           IV = {
+             $feature_flag: VV,
+             $feature_enrollment: XV,
+             $set: fV
+           };
+         pV && (IV.$early_access_feature_name = pV.name), PV && (IV.$feature_enrollment_stage = PV);
+         const gV = sp(sp({}, this.getFlagVariants()), {}, {
+           [VV]: XV
+         });
+         null === (tV = this._crossTabPersistence) || void 0 === tV || tV.markCrossTabFeatureFlagChanges({
+           $active_feature_flags: [VV],
+           $enabled_feature_flags: [VV],
+           $stored_person_properties: Object.keys(fV)
+         }), this._set({
+           [SV]: Object.keys(Jb(gV)),
+           [kV]: gV,
+ ... (7 more added lines; see GitHub link above)
```

#### 275. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L6206-L6207` → after: `L10005-L10009`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR10005) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L10005-L10009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L10005-L10009) · [Before (L6206-L6207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L6206-L6207)

```diff
-       ajF(FF) {
-         FF._indexInSourceMeshInstanceArray = this.instances.length, this.instances.push(FF)
+       getEarlyAccessFeatures(VV) {
+         let XV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
+           PV = arguments.length > 2 ? arguments[2] : void 0;
+         const tV = this._prop(IV);
+         !tV || XV ? this._getEarlyAccessFeatures(VV, PV) : VV(tV)
```

#### 276. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L6209-L6214` → after: `L10011-L10034`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR10011) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L10011-L10034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L10011-L10034) · [Before (L6209-L6214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L6209-L6214)

```diff
-       EjF(FF) {
-         const jF = FF._indexInSourceMeshInstanceArray;
-         if (-1 != jF) {
-           if (jF !== this.instances.length - 1) {
-             const FF = this.instances[this.instances.length - 1];
-             this.instances[jF] = FF, FF._indexInSourceMeshInstanceArray = jF
+       _getEarlyAccessFeatures(VV, XV) {
+         var PV = this;
+         return GP((function*() {
+           const tV = PV._client;
+           if (!tV) return;
+           const pV = XV ? `&${XV.map((VV=>`stage=${VV}`)).join("&")}` : "";
+           let fV;
+           try {
+             const VV = yield tV.sendRequest(`/api/early_access_features/?token=${tV.projectToken}${pV}`, {
+               target: "api",
+               method: "GET",
+               sentAt: "query"
+             });
+             if (!VV.json) return;
+             fV = VV.json.earlyAccessFeatures, PV._set({
+               [IV]: fV
+ ... (8 more added lines; see GitHub link above)
```

#### 277. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L6216` → after: `L10036-L10043`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR10036) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L10036-L10043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L10036-L10043) · [Before (L6216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L6216)

```diff
-           FF._indexInSourceMeshInstanceArray = -1, this.instances.pop()
+         }))()
+       }
+       _prepareFeatureFlagsForCallbacks() {
+         const VV = this.getFlags(),
+           XV = this.getFlagVariants();
+         return {
+           flags: VV.filter((VV => XV[VV])),
+           flagVariants: Object.keys(XV).filter((VV => XV[VV])).reduce(((VV, PV) => (VV[PV] = XV[PV], VV)), {})
```

#### 278. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L6219-L6220` → after: `L10046-L10089`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR10046) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L10046-L10089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L10046-L10089) · [Before (L6219-L6220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L6219-L6220)

```diff
-       _shouldConvertRHS() {
-         return this._scene.useRightHandedSystem && this.sideOrientation === xF.d.CounterClockWiseSideOrientation
+       _fireFeatureFlagsCallbacks(VV) {
+         this._rebuildEventProperties();
+         const {
+           flags: XV,
+           flagVariants: PV
+         } = this._prepareFeatureFlagsForCallbacks();
+         this.featureFlagEventHandlers.forEach((tV => {
+           try {
+             tV(XV, PV, {
+               errorsLoading: VV
+             })
+           } catch (VV) {
+             this._logger.error("Error while running feature flags callback", VV)
+           }
+         }))
+       }
+ ... (28 more added lines; see GitHub link above)
```

#### 279. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L6222-L6224` → after: `L10091-L10108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR10091) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L10091-L10108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L10091-L10108) · [Before (L6222-L6224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L6222-L6224)

```diff
-       _getRenderingFillMode(FF) {
-         const jF = this.TE();
-         return jF.forcePointsCloud ? xF.d.PointFillMode : jF.forceWireframe ? xF.d.WireFrameFillMode : this.overrideRenderingFillMode ?? FF
+       setGroupPropertiesForFlags(VV) {
+         let XV = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
+         const PV = this._prop("$stored_group_properties") || {},
+           tV = sp({}, PV);
+         for (const pV of Object.keys(VV)) tV[pV] = sp(sp({}, PV[pV]), VV[pV]);
+         this._set({
+           [LV]: tV
+         }), XV && this.reloadFeatureFlags()
+       }
+       resetGroupPropertiesForFlags(VV) {
+         if (VV) {
+           const XV = this._prop("$stored_group_properties") || {};
+           this._set({
+             [LV]: sp(sp({}, XV), {}, {
+               [VV]: {}
+             })
+ ... (2 more added lines; see GitHub link above)
```

#### 280. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L6226-L6227` → after: `L10110-L10111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR10110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L10110-L10111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L10110-L10111) · [Before (L6226-L6227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L6226-L6227)

```diff
-       setMaterialByID(FF) {
-         return this.setMaterialById(FF)
+       reset() {
+         this._requestGeneration++, this._settleReloads(this._pendingReloads, "iV"), this._settleReloads(this._activeReloads, "iV"), this._additionalReloadRequested = !1, this._baseEventProperties = {}, this._eventPropertiesWithFlagValues = {}, this._bootstrapState = void 0, this. … [truncated]
```

#### 281. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L6229-L6230` → after: `L10113-L10144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR10113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L10113-L10144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L10113-L10144) · [Before (L6229-L6230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L6229-L6230)

```diff
-       static CreateRibbon(FF, jF, pF, HF, oF, vF, WF, tF, KF) {
-         throw new Error("Import MeshBuilder to populate this function")
+     };
+     const Rb = hI("[FeatureFlags]");
+     var Mb = class {
+       constructor(VV) {
+         let XV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+         this._loggedEvaluationEnvironmentsDeprecation = !1, this.update(VV, XV)
+       }
+       update(VV, XV) {
+         this._snapshot = ((VV, XV) => {
+           var PV, tV, pV, fV, IV, SV, gV, jV;
+           return {
+             bootstrap: {
+               featureFlags: null !== (PV = null === (tV = VV.bootstrap) || void 0 === tV ? void 0 : tV.featureFlags) && void 0 !== PV ? PV : void 0,
+               featureFlagPayloads: null !== (pV = null === (fV = VV.bootstrap) || void 0 === fV ? void 0 : fV.featureFlagPayloads) && void 0 !== pV ? pV : void 0
+             },
+             remoteRequestsDisabled: XV,
+ ... (16 more added lines; see GitHub link above)
```

#### 282. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L6232-L6233` → after: `L10146-L10210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR10146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L10146-L10210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L10146-L10210) · [Before (L6232-L6233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L6232-L6233)

```diff
-       static CreateDisc(FF, jF, pF, HF, oF, vF) {
-         throw new Error("Import MeshBuilder to populate this function")
+     };
+     const Ab = VV => vP(VV) && ("RangeError" === VV.name && 0 === VV.message.indexOf("Maximum call stack size exceeded") || "InternalError" === VV.name && "too much recursion" === VV.message),
+       yb = hI("[Error tracking]"),
+       xb = "webkit-masked-url:",
+       Hb = [{
+         value: "isolatedAPI.contexts.topHostname",
+         exact: !1
+       }, {
+         value: "No response from target",
+         exact: !0
+       }],
+       mb = ["chrome-extension://", "moz-extension://", "safari-extension:", "safari-web-extension:", xb],
+       Vk = ["__firefox__", "__gCrWeb"],
+       Xk = "Refusing to render web experiment since the viewer is a likely bot",
+       Pk = {
+         icontains: (VV, XV) => XV.toLowerCase().indexOf(VV.toLowerCase()) > -1,
+ ... (49 more added lines; see GitHub link above)
```

#### 283. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L6235-L6236` → after: `L10212-L10233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR10212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L10212-L10233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L10212-L10233) · [Before (L6235-L6236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L6235-L6236)

```diff
-       static CreateBox(FF, jF, pF, HF, oF) {
-         throw new Error("Import MeshBuilder to populate this function")
+     }
+     const Ik = ["debug", "log", "warn", "error", "info"],
+       Sk = VV => {
+         for (; null == VV ? void 0 : VV.__rrweb_original__;) VV = VV.__rrweb_original__;
+         return VV
+       },
+       gk = "console",
+       jk = "__posthogHandledLogsRequestError",
+       Zk = (VV, XV) => {
+         const PV = VV instanceof Error ? VV : new Error(XV);
+         return PV[jk] = !0, PV
+       },
+       ck = VV => !!VV && "object" == typeof VV && !0 === VV[jk];
+     var bk = class {
+       get _coreLogger() {
+         var VV = this;
+ ... (6 more added lines; see GitHub link above)
```

#### 284. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L6238-L6239` → after: `L10235-L10240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR10235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L10235-L10240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L10235-L10240) · [Before (L6238-L6239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L6238-L6239)

```diff
-       static CreateSphere(FF, jF, pF, HF, oF, vF) {
-         throw new Error("Import MeshBuilder to populate this function")
+       constructor(VV, XV) {
+         var PV;
+         this._configSource = VV, this._getSdkContext = XV, this.name = "logs", this._isLogsEnabled = !1, this._isLoaded = !1, this._isLoading = !1, this._logger = hI("[logs]"), this._queue = [], this._consoleQueue = [], this._consecutiveStatusZeroFailures = 0, this._setupStarted  … [truncated]
+           var VV, XV;
+           this._disposed || (this._consecutiveStatusZeroFailures = 0, null === (VV = this._core) || void 0 === VV || VV.onReconnect(), null === (XV = this._consoleCore) || void 0 === XV || XV.onReconnect())
+         }, this._isLogsEnabled = !!(null === (PV = VV.get()) || void 0 === PV ? void 0 : PV.captureConsoleLogs)
```

#### 285. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L6241-L6242` → after: `L10242-L10243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR10242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L10242-L10243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L10242-L10243) · [Before (L6241-L6242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L6241-L6242)

```diff
-       static CreateHemisphere(FF, jF, pF, HF) {
-         throw new Error("Import MeshBuilder to populate this function")
+       get _isRequestReady() {
+         return !0
```

#### 286. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L6244-L6245` → after: `L10245-L10254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR10245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L10245-L10254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L10245-L10254) · [Before (L6244-L6245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L6244-L6245)

```diff
-       static CreateCylinder(FF, jF, pF, HF, oF, vF, WF, tF, KF) {
-         throw new Error("Import MeshBuilder to populate this function")
+       _getConsoleLoader() {}
+       _listenForReconnect() {
+         if (!this._listeningForReconnect) {
+           try {
+             this._window = typeof window > "u" ? void 0 : window
+           } catch (tV) {
+             this._window = void 0
+           }
+           this._window && (HI(this._window, "online", this._onReconnect), this._listeningForReconnect = !0)
+         }
```

#### 287. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L6247-L6248` → after: `L10256-L10259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR10256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L10256-L10259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L10256-L10259) · [Before (L6247-L6248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L6247-L6248)

```diff
-       static CreateTorus(FF, jF, pF, HF, oF, vF, WF) {
-         throw new Error("Import MeshBuilder to populate this function")
+       _buildCore(VV, XV, PV, tV) {
+         this._listenForReconnect();
+         const pV = fk(this._configSource.get(), PV);
+         return [new zI(this._createHost(VV, XV), pV, this._coreLogger, (() => this._getSdkContext()), (VV => VV()), void 0, tV), pV]
```

#### 288. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L6250-L6251` → after: `L10261-L10266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR10261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L10261-L10266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L10261-L10266) · [Before (L6250-L6251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L6250-L6251)

```diff
-       static CreateTorusKnot(FF, jF, pF, HF, oF, vF, WF, tF, KF, zF) {
-         throw new Error("Import MeshBuilder to populate this function")
+       _getCore() {
+         const VV = this._configSource.get();
+         var XV;
+         return this._core && this._resolvedFrom === VV || (null === (XV = this._core) || void 0 === XV || XV.reset(), this._resolvedFrom = VV, [this._core, this._resolvedConfig] = this._buildCore((() => this._queue), (VV => {
+           this._queue = VV
+         }))), this._core
```

#### 289. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L6253-L6254` → after: `L10268-L10281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR10268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L10268-L10281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L10268-L10281) · [Before (L6253-L6254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L6253-L6254)

```diff
-       static CreateLines(FF, jF, pF, HF, oF) {
-         throw new Error("Import MeshBuilder to populate this function")
+       _getConsoleCore() {
+         const VV = this._configSource.get();
+         var XV;
+         return this._consoleCore && this._consoleResolvedFrom === VV || (null === (XV = this._consoleCore) || void 0 === XV || XV.reset(), this._consoleResolvedFrom = VV, [this._consoleCore, this._consoleResolvedConfig] = this._buildCore((() => this._consoleQueue), (VV => {
+           this._consoleQueue = VV
+         }), {
+           serviceNameDefault: "posthog-browser-logs",
+           consoleCapture: !0
+         }, gk)), this._consoleCore
+       }
+       setup(VV) {
+         if (!this._disposed && !this._setupStarted) return this._setupStarted = !0, this._client = VV, this._logger = VV.logger.createLogger("[logs]"), lb(VV.kv.initialize(), (() => {
+           this._disposed || this._finishSetup(VV)
+         }))
```

#### 290. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L6256-L6257` → after: `L10283-L10291`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR10283) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L10283-L10291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L10283-L10291) · [Before (L6256-L6257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L6256-L6257)

```diff
-       static CreateDashedLines(FF, jF, pF, HF, oF, vF, WF, tF) {
-         throw new Error("Import MeshBuilder to populate this function")
+       _finishSetup(VV) {
+         var XV;
+         this._listenForReconnect(), (null === (XV = this._configSource.get()) || void 0 === XV ? void 0 : XV.captureConsoleLogs) && (this._isLogsEnabled = !0), (this._isLogsEnabled || this._configSource.remoteConfigWillArrive && VV.kv.get(this._configSource.captureHintKey)) && th … [truncated]
+         let PV = !1;
+         const tV = VV.onRemoteConfig((VV => {
+           var XV;
+           PV = VV.ok && !0 === (null === (XV = VV.config.logs) || void 0 === XV ? void 0 : XV.captureConsoleLogs), this.onRemoteConfig(VV)
+         }));
+         this._disposed ? tV.dispose() : (this._remoteConfigSubscription = tV, PV || this.loadIfEnabled())
```

#### 291. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L6259-L6260` → after: `L10293-L10295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR10293) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L10293-L10295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L10293-L10295) · [Before (L6259-L6260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L6259-L6260)

```diff
-       static CreatePolygon(FF, jF, pF, HF, oF, vF, WF) {
-         throw new Error("Import MeshBuilder to populate this function")
+       dispose() {
+         var VV, XV, PV, tV, pV, fV, IV;
+         this._disposed || (this._disposed = !0, this._stopConsoleRecorder(), null === (VV = this._remoteConfigSubscription) || void 0 === VV || VV.dispose(), this._remoteConfigSubscription = void 0, this._client = void 0, this._isLoading = !1, null === (XV = this._window) || void … [truncated]
```

#### 292. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L6262-L6263` → after: `L10297-L10301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR10297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L10297-L10301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L10297-L10301) · [Before (L6262-L6263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L6262-L6263)

```diff
-       static ExtrudePolygon(FF, jF, pF, HF, oF, vF, WF, tF) {
-         throw new Error("Import MeshBuilder to populate this function")
+       onRemoteConfig(VV) {
+         var XV, PV;
+         if (this._disposed) return;
+         const tV = VV.ok ? null === (XV = VV.config.logs) || void 0 === XV ? void 0 : XV.captureConsoleLogs : void 0;
+         KP(tV) ? this._stopRecorderStartedByPersistedHint() : (null === (PV = this._client) || void 0 === PV || PV.kv.set(this._configSource.captureHintKey, !!tV), tV ? (this._isLogsEnabled = !0, this._isLoaded || this._startConsoleRecorder(), this.loadIfEnabled()) : this._stopRe … [truncated]
```

#### 293. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L6265-L6266` → after: `L10303-L10305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR10303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L10303-L10305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L10303-L10305) · [Before (L6265-L6266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L6265-L6266)

```diff
-       static ExtrudeShape(FF, jF, pF, HF, oF, vF, WF, tF, KF, zF) {
-         throw new Error("Import MeshBuilder to populate this function")
+       reset() {
+         var VV, XV, PV, tV;
+         this._stopConsoleRecorder(), null === (VV = this._core) || void 0 === VV || VV.clearQueue(), this._queue = [], null === (XV = this._core) || void 0 === XV || XV.reset(), null === (PV = this._consoleCore) || void 0 === PV || PV.clearQueue(), this._consoleQueue = [], null = … [truncated]
```

#### 294. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L6268-L6269` → after: `L10307-L10308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR10307) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L10307-L10308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L10307-L10308) · [Before (L6268-L6269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L6268-L6269)

```diff
-       static ExtrudeShapeCustom(FF, jF, pF, HF, oF, vF, WF, tF, KF, zF, CF, qF) {
-         throw new Error("Import MeshBuilder to populate this function")
+       captureLog(VV) {
+         !this._disposed && this._client && this._getCore().captureLog(VV)
```
