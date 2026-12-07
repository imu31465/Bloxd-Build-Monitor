# Changed — Bundle Modifications Report (Part 021 / 084)

- **Updated at**: `2026-12-08T00:10 JST`
- **Part**: `21 / 84` (**298** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 020](part-020.md) · [Part 022 →](part-022.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/322.js` (tjvbl.ddc90569 → c6caxy.bad429cd · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/322.js` (68 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6)

#### 56. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L1057-L1428` → after: `L669-L928`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R669) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L669-L928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/322.js#L669-L928) · [Before (L1057-L1428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/322.js#L1057-L1428)

```diff
-     class PF extends((0, DF.b)(YF.c)) {}
-     let TF = (() => {
-         var FF, cF, rF, QF, MF, eF, DF, LF, CF, aF, TF, dF, XF, yF, lF, HF, OF, UF, hF, mF, nF, ZF, jF, NF, wF, EF, gF, WF, vF, Fc, cc, Ic, Kc;
-         let sc, Ac, uc, ic, bc, oc, rc, Gc, kc, Qc, Yc, zc, Bc, Jc, Sc, Vc, tc, Rc, pc, fc, Mc, ec, Dc, Lc, Cc, xc, ac, qc, Pc, Tc, dc, Xc, yc, lc, Hc, Oc, Uc, hc, mc, nc, Zc, jc, Nc, wc, Ec, gc, Wc, vc, FI, cI, II, KI, sI, AI, uI, iI, bI, oI, rI, GI, kI, QI, YI, zI, BI, JI, SI,  … [truncated]
-           DI = [],
-           LI = [],
-           CI = [],
-           xI = [],
-           aI = [],
-           qI = [],
-           PI = [],
-           TI = [],
-           dI = [],
-           XI = [],
-           yI = [],
-           lI = [],
- ... (356 more removed lines; see GitHub link above)
+ 
+     function Sb(bb, Lb, Qb, Hb, Sb, rb, fb) {
+       const mb = fb || Vb.loadFile;
+       if (!mb) throw (0, Yb.h)("FileTools");
+       return mb(bb, Lb, Qb, Hb, Sb, rb)
+     }
+ 
+     function rb(bb, Lb, Qb, Yb) {
+       if (bb) return Lb ? bb.IS_NDC_HALF_ZRANGE = "" : delete bb.IS_NDC_HALF_ZRANGE, Qb ? bb.USE_REVERSE_DEPTHBUFFER = "" : delete bb.USE_REVERSE_DEPTHBUFFER, void(Yb ? bb.USE_EXACT_SRGB_CONVERSIONS = "" : delete bb.USE_EXACT_SRGB_CONVERSIONS);
+       {
+         let bb = "";
+         return Lb && (bb += "#define IS_NDC_HALF_ZRANGE"), Qb && (bb && (bb += "\n"), bb += "#define USE_REVERSE_DEPTHBUFFER"), Yb && (bb && (bb += "\n"), bb += "#define USE_EXACT_SRGB_CONVERSIONS"), bb
+       }
+     }
+ 
+     function fb(bb, Lb) {
+ ... (244 more added lines; see GitHub link above)
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L1430-L1549` → after: `L930-L1013`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R930) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L930-L1013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/322.js#L930-L1013) · [Before (L1430-L1549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/322.js#L1430-L1549)

```diff
-           isReadyForSubMesh(cF, IF) {
-             let KF = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
-             this._uniformBufferLayoutBuilt || this.buildUniformLayout();
-             const sF = IF._drawWrapper;
-             if (sF.effect && this.isFrozen && sF._wasPreviouslyReady && sF._wasPreviouslyUsingInstances === KF) return !0;
-             IF.materialDefines || (this._callbackPluginEventGeneric(4, this._eventInfo), IF.materialDefines = new qF(this._eventInfo.defineNames));
-             const AF = this.vN(),
-               uF = IF.materialDefines;
-             if (this._isReadyForSubMesh(IF)) return !0;
-             const iF = AF.gY();
-             if (uF._needNormals = (0, tF.gb)(AF, cF, uF, !0, this._maxSimultaneousLights, this._disableLighting), !(0, tF.e)(AF, cF, this._maxSimultaneousLights, this._disableLighting)) return !1;
-             (0, tF.pb)(AF, uF);
-             const rF = this.needAlphaBlendingForMesh(cF) && this.vN().useOrderIndependentTransparency;
-             if ((0, tF.rb)(AF, uF, this.canRenderToMRT && !rF), (0, tF.qb)(AF, uF, rF), fF.e.PrepareDefines(iF.currentRenderPassId, cF, uF), uF._areTexturesDirty) {
-               this._eventInfo.hasRenderTargetTextures = !1, this._callbackPluginEventHasRenderTargetTextures(this._eventInfo), this._cacheHasRenderTargetTextures = this._eventInfo.hasRenderTargetTextures, uF._needUVs = !1;
-               for (let FF = 1; FF <= 6; ++FF) uF["MAINUV" + FF] = !1;
- ... (104 more removed lines; see GitHub link above)
+         };
+         if (Fb?._features.forceBitmapOverHTMLImageElement) return Pb(Hb, (Yb => {
+           Fb.createImageBitmap(new Blob([Yb], {
+             type: rb
+           }), {
+             premultiplyAlpha: "none",
+             colorSpaceConversion: "none",
+             ...Ab
+           }).then((bb => {
+             Lb(bb), wb && URL.revokeObjectURL(Hb)
+           })).catch((Lb => {
+             Qb && Qb("Error while trying to load image: " + bb, Lb)
+           }))
+         }), void 0, Vb || void 0, !0, ((bb, Lb) => {
+           Xb(Lb)
+         })), null;
+ ... (68 more added lines; see GitHub link above)
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L1553-L1585` → after: `L1016-L1097`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R1016) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L1016-L1097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/322.js#L1016-L1097) · [Before (L1553-L1585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/322.js#L1553-L1585)

```diff
-           buildUniformLayout() {
-             const FF = this._uniformBuffer;
-             FF.addUniform("diffuseLeftColor", 4), FF.addUniform("diffuseRightColor", 4), FF.addUniform("opacityParts", 4), FF.addUniform("reflectionLeftColor", 4), FF.addUniform("reflectionRightColor", 4), FF.addUniform("refractionLeftColor", 4), FF.addUniform("refractionRightCol … [truncated]
-           }
-           bindForSubMesh(cF, IF, KF) {
-             const sF = this.vN(),
-               AF = KF.materialDefines;
-             if (!AF) return;
-             const bF = KF.effect;
-             if (!bF) return;
-             this._activeEffect = bF, IF.getMeshUniformBuffer().bindToEffect(bF, "Mesh"), IF.transferToEffect(cF), this._uniformBuffer.bindToEffect(bF, "Material"), this.prePassConfiguration.bindForSubMesh(this._activeEffect, sF, IF, cF, this.isFrozen), fF.e.Bind(sF.gY().currentRe … [truncated]
-             const oF = sF.activeCamera;
-             oF ? this._uniformBuffer.updateFloat4("cameraInfo", oF.minZ, oF.maxZ, 0, 0) : this._uniformBuffer.updateFloat4("cameraInfo", 0, 0, 0, 0);
-             const rF = this.textureRepetitionHexTilingParams;
-             this._uniformBuffer.updateFloat4("vTextureRepetitionHexTilingParams", rF[0], rF[1], rF[2], rF[3]), this._eventInfo.subMesh = KF, this._callbackPluginEventHardBindForSubMesh(this._eventInfo), AF.OBJECTSPACE_NORMALMAP && (cF.toNormalMatrix(this._normalMatrix), this.bind … [truncated]
-             const GF = this._mustRebind(sF, bF, KF, IF.visibility),
- ... (17 more removed lines; see GitHub link above)
+           zb()
+         }
+         return Tb
+       },
+       zb = (bb, Lb, Qb, Yb, Vb) => {
+         const Sb = new FileReader,
+           rb = {
+             onCompleteObservable: new Hb.c,
+             abort: () => Sb.abort()
+           };
+         return Sb.onloadend = () => rb.onCompleteObservable.notifyObservers(rb), Vb && (Sb.onerror = () => {
+           Vb(new ab(`Unable to read ${bb.name}`, bb))
+         }), Sb.onload = bb => {
+           Lb(bb.target.result)
+         }, Qb && (Sb.onprogress = Qb), Yb ? Sb.readAsArrayBuffer(bb) : Sb.readAsText(bb), rb
+       },
+ ... (66 more added lines; see GitHub link above)
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L1588-L2674` → after: `L1122-L1235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R1122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L1122-L1235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/322.js#L1122-L1235) · [Before (L1588-L2674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/322.js#L1588-L2674)

```diff
-                 this.pointsCloud && QF.updateFloat("pointSize", this.pointSize), QF.updateColor4("vSpecularColor", this.specularColor, this.specularPower), QF.updateColor3("vEmissiveColor", FF.EmissiveTextureEnabled ? this.emissiveColor : iF.d.BlackReadOnly), QF.updateColor4("vDi … [truncated]
-               }
-               sF.texturesEnabled && (this._diffuseTexture && FF.DiffuseTextureEnabled && bF.setTexture("diffuseSampler", this._diffuseTexture), this._ambientTexture && FF.AmbientTextureEnabled && bF.setTexture("ambientSampler", this._ambientTexture), this._opacityTexture && FF.Op … [truncated]
-             } else kF && (this._needToBindSceneUbo = !0);
-             !GF && this.isFrozen && !kF || !sF.lightsEnabled || this._disableLighting || (0, tF.w)(sF, IF, bF, AF, this._maxSimultaneousLights), !GF && this.isFrozen || ((sF.fogEnabled && IF.applyFog && sF.fogMode !== uF.g.FOGMODE_NONE || this._reflectionTexture || this._refracti … [truncated]
-           }
-           _canBindRunFollower(cF, IF, KF, sF, AF) {
-             const uF = cF.prePassRenderer;
-             return this.isFrozen && this._storeEffectOnSubMeshes && this._uniformBufferLayoutBuilt && !this._needToBindSceneUbo && this.isReadyForSubMesh === FF.prototype.isReadyForSubMesh && this.bindForSubMesh === FF.prototype.bindForSubMesh && this._mustRebind === YF.c.prototy … [truncated]
-           }
-           _bindRunFollower(FF, cF, IF, KF) {
-             this._activeEffect = KF, cF.getMeshUniformBuffer().bindToEffect(KF, "Mesh"), cF.transferToEffect(FF);
-             const sF = this._uniformBuffer;
-             sF.bindToEffect(KF, "Material");
-             const AF = this._scene.activeCamera;
-             AF ? sF.updateFloat4("cameraInfo", AF.minZ, AF.maxZ, 0, 0) : sF.updateFloat4("cameraInfo", 0, 0, 0, 0);
- ... (1071 more removed lines; see GitHub link above)
+               };
+             ab(0)
+           };
+         if (Sb && Sb.enableSceneOffline && !bb.startsWith("blob:")) {
+           const Yb = bb => {
+               bb && bb.status > 400 ? fb && fb(bb) : Tb()
+             },
+             Vb = () => {
+               Sb && Sb.loadFile(lb.BaseUrl + bb, (bb => {
+                 !Xb && Lb && Lb(bb), Gb.onCompleteObservable.notifyObservers(Gb)
+               }), Qb ? bb => {
+                 !Xb && Qb && Qb(bb)
+               } : void 0, Yb, rb)
+             };
+           Sb.open(Vb, Yb)
+         } else Tb();
+ ... (98 more added lines; see GitHub link above)
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L2677` → after: `L1238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R1238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L1238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/322.js#L1238) · [Before (L2677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/322.js#L2677)

```diff
-       dF || (dF = !0, (0, GF.f)(), (0, LF.i)("BABYLON.StandardMaterial", TF), uF.g.DefaultMaterialFactory = FF => new TF("default material", FF))
+       Eb || (Eb = !0, Ib(Mb, ob, lb, Kb, eb, Pb, xb, zb, gb, Nb), Ab.e.loadFile = Pb, Ab.e.loadImage = xb, Fb.o.loadFile = Pb)
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L2681-L2686` → after: `L1241-L1258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R1241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L1241-L1258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/322.js#L1241-L1258) · [Before (L2681-L2686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/322.js#L2681-L2686)

```diff
-   43844: (FF, cF, IF) => {
-     function KF(FF) {
-       return class extends FF {
-         constructor() {
-           super(...arguments), this.MAINUV1 = !1, this.MAINUV2 = !1, this.MAINUV3 = !1, this.MAINUV4 = !1, this.MAINUV5 = !1, this.MAINUV6 = !1, this.UV1 = !1, this.UV2 = !1, this.UV3 = !1, this.UV4 = !1, this.UV5 = !1, this.UV6 = !1
-         }
+   44260: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       c: () => rb,
+       g: () => Hb,
+       j: () => Sb
+     });
+     let Yb = null;
+ 
+     function Vb() {
+       if (Yb) return Yb;
+       const bb = new ArrayBuffer(4),
+         Lb = new Float32Array(bb),
+         Qb = new Uint32Array(bb),
+         Vb = new Uint32Array(512),
+         Hb = new Uint32Array(512);
+       for (let Yb = 0; Yb < 256; ++Yb) {
+ ... (2 more added lines; see GitHub link above)
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L2690-L2691` → after: `L1302-L1323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R1302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L1302-L1323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/322.js#L1302-L1323) · [Before (L2690-L2691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/322.js#L2690-L2691)

```diff
-       e: () => KF
-     })
+       e: () => Hb,
+       h: () => Vb,
+       i: () => Yb
+     });
+     const Yb = bb => {
+         const Lb = ArrayBuffer.isView(bb) ? new Uint8Array(bb.buffer, bb.byteOffset, bb.byteLength) : new Uint8Array(bb);
+         return "function" === typeof Lb.toBase64 ? Lb.toBase64() : function(bb) {
+           const Lb = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=";
+           let Qb, Yb, Vb, Hb, Sb, rb, fb, mb = "",
+             Ab = 0;
+           for (; Ab < bb.length;) Qb = bb[Ab++], Yb = Ab < bb.length ? bb[Ab++] : Number.NaN, Vb = Ab < bb.length ? bb[Ab++] : Number.NaN, Hb = Qb >> 2, Sb = (3 & Qb) << 4 | Yb >> 4, rb = (15 & Yb) << 2 | Vb >> 6, fb = 63 & Vb, isNaN(Yb) ? rb = fb = 64 : isNaN(Vb) && (fb = 64), m … [truncated]
+           return mb
+         }(Lb)
+       },
+       Vb = bb => atob(bb),
+       Hb = bb => "function" === typeof Uint8Array.fromBase64 ? Uint8Array.fromBase64(bb).buffer : function(bb) {
+ ... (6 more added lines; see GitHub link above)
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L2693` → after: `L1325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R1325) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L1325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/322.js#L1325) · [Before (L2693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/322.js#L2693)

```diff
-   43837: (FF, cF, IF) => {
+   44076: (bb, Lb, Qb) => {
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L2695` → after: `L1327-L1328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R1327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L1327-L1328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/322.js#L1327-L1328) · [Before (L2695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/322.js#L2695)

```diff
-       c: () => KF
+       d: () => Vb,
+       f: () => Sb
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L2698-L2707` → after: `L1332-L1375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R1332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L1332-L1375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/322.js#L1332-L1375) · [Before (L2698-L2707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/322.js#L2698-L2707)

```diff
-       constructor(FF, cF) {
-         this._webGL = {
-           load: FF,
-           loaded: !1,
-           loadPromise: null
-         }, this._webGPU = {
-           load: cF,
-           loaded: !1,
-           loadPromise: null
-         }
+       static SetImmediate(bb) {
+         0 === Yb.length && setTimeout((() => {
+           const bb = Yb;
+           Yb = [];
+           for (const Lb of bb) Lb()
+         }), 1), Yb.push(bb)
+       }
+     }
+ 
+     function Hb(bb, Lb, Qb) {
+       try {
+         if (bb()) return Lb(), !0
+       } catch (Yb) {
+         return Qb?.(Yb), !0
+       }
+       return !1
+ ... (28 more added lines; see GitHub link above)
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L2709-L2712` → after: `L1377-L1401`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R1377) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L1377-L1401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/322.js#L1377-L1401) · [Before (L2709-L2712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/322.js#L2709-L2712)

```diff
-       getLoadCallback(FF) {
-         const cF = 1 === FF ? this._webGPU : this._webGL;
-         return cF.loaded ? void 0 : async () => {
-           await this._loadAsync(cF)
+       static _CollectCustomizations(bb) {
+         const Lb = {
+           ...arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}
+         };
+         if (Yb._ShouldSkipRequestModifications(bb)) return {
+           url: bb,
+           headers: Lb
+         };
+         for (const Vb in Yb.CustomRequestHeaders) {
+           const bb = Yb.CustomRequestHeaders[Vb];
+           bb && (Lb[Vb] = bb)
+         }
+         const Qb = {
+           setRequestHeader: (bb, Qb) => {
+             Lb[bb] = Qb
+           }
+ ... (9 more added lines; see GitHub link above)
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L2715-L2724` → after: `L1404-L1416`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R1404) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L1404-L1416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/322.js#L1404-L1416) · [Before (L2715-L2724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/322.js#L2715-L2724)

```diff
-       async _loadAsync(FF) {
-         if (FF.loaded) return;
-         let cF = FF.loadPromise;
-         const IF = null === cF;
-         IF && (cF = Promise.all(FF.load()), FF.loadPromise = cF);
-         let KF = !1;
-         try {
-           await cF, KF = !0
-         } finally {
-           IF && this._completeLoad(FF, KF)
+       static async FetchAsync(bb) {
+         let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
+         const Qb = Lb.method ?? "GET";
+         if ("undefined" !== typeof fetch) {
+           const {
+             url: Vb,
+             headers: Hb
+           } = Yb._CollectCustomizations(Yb._CleanUrl(bb), Lb.headers ?? {});
+           return await fetch(Vb, {
+             method: Qb,
+             headers: Hb,
+             body: Lb.body ?? void 0
+           })
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L2727-L2728` → after: `L1504-L1505`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R1504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L1504-L1505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/322.js#L1504-L1505) · [Before (L2727-L2728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/322.js#L2727-L2728)

```diff
-       _completeLoad(FF, cF) {
-         FF.loaded = cF, FF.loadPromise = null
+       getResponseHeader(bb) {
+         return this._xhr.getResponseHeader(bb)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/323.js` (tjvbl.ddc90569 → c6caxy.bad429cd)

- **File**: `bundles/preprod.bloxd.io/chunks/js/323.js` (107 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a)

#### 1. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/323.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/323.js#L4)

```diff
-   43767: (FF, cF, IF) => {
+   44297: (bb, Lb, Qb) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L6-L16` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/323.js#L6) · [Before (L6-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/323.js#L6-L16)

```diff
-       d: () => KF
-     });
-     class KF {
-       constructor(FF, cF, IF) {
-         this.bu = FF, this.bv = cF, this.distance = IF, this.faceId = 0, this.subMeshId = 0, this._internalSubMeshId = 0
-       }
-     }
-   },
-   43782: (FF, cF, IF) => {
-     IF.d(cF, {
-       d: () => uF
+       b: () => Hb
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L18-L20` → after: `L8-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/323.js#L8-L9) · [Before (L18-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/323.js#L18-L20)

```diff
-     var KF = IF(40083),
-       sF = IF(40071),
-       AF = IF(40076);
+     var Yb = Qb(42366),
+       Vb = Qb(40674);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L22-L142` → after: `L11-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L11-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/323.js#L11-L22) · [Before (L22-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/323.js#L22-L142)

```diff
-       constructor(FF, cF, IF) {
-         this.vectors = (0, KF.b)(8, sF.o.Zero), this.center = sF.o.Zero(), this.centerWorld = sF.o.Zero(), this.extendSize = sF.o.Zero(), this.extendSizeWorld = sF.o.Zero(), this.directions = (0, KF.b)(3, sF.o.Zero), this.vectorsWorld = (0, KF.b)(8, sF.o.Zero), this.minimumWorld  … [truncated]
-       }
-       reConstruct(FF, cF, IF) {
-         const KF = FF.x,
-           AF = FF.y,
-           uF = FF.z,
-           iF = cF.x,
-           bF = cF.y,
-           oF = cF.z,
-           rF = this.vectors;
-         this.minimum.gIF(KF, AF, uF), this.maximum.gIF(iF, bF, oF), rF[0].gIF(KF, AF, uF), rF[1].gIF(iF, bF, oF), rF[2].gIF(iF, AF, uF), rF[3].gIF(KF, bF, uF), rF[4].gIF(KF, AF, oF), rF[5].gIF(iF, bF, uF), rF[6].gIF(KF, bF, oF), rF[7].gIF(iF, AF, oF), cF.addToRef(FF, this.center) … [truncated]
-       }
-       scale(FF) {
-         const cF = uF._TmpVector3,
-           IF = this.maximum.subtractToRef(this.minimum, cF[0]),
- ... (105 more removed lines; see GitHub link above)
+       static Instantiate(bb) {
+         if (this.RegisteredExternalClasses && this.RegisteredExternalClasses[bb]) return this.RegisteredExternalClasses[bb];
+         const Lb = (0, Vb.c)(bb);
+         if (Lb) return Lb;
+         Yb.d.Warn(bb + " not found, you may have missed an import.");
+         const Qb = bb.split(".");
+         let Hb = "undefined" !== typeof window ? window : "undefined" !== typeof globalThis ? globalThis : this;
+         for (let Yb = 0, Vb = Qb.length; Yb < Vb; Yb++) Hb = Hb[Qb[Yb]];
+         return "function" !== typeof Hb ? null : Hb
+       }
+     }
+     Hb.RegisteredExternalClasses = {}
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L144` → after: `L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/323.js#L24) · [Before (L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/323.js#L144)

```diff
-   43773: (FF, cF, IF) => {
+   44091: (bb, Lb, Qb) => {
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L146` → after: `L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/323.js#L26) · [Before (L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/323.js#L146)

```diff
-       d: () => GF
+       b: () => Vb
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L148-L224` → after: `L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR28) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/323.js#L28) · [Before (L148-L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/323.js#L148-L224)

```diff
-     var KF = IF(40083),
-       sF = IF(40071),
-       AF = IF(43782);
-     class uF {
-       constructor(FF, cF, IF) {
-         this.center = sF.o.Zero(), this.centerWorld = sF.o.Zero(), this.minimum = sF.o.Zero(), this.maximum = sF.o.Zero(), this.reConstruct(FF, cF, IF)
-       }
-       reConstruct(FF, cF, IF) {
-         this.minimum.vy(FF), this.maximum.vy(cF);
-         const KF = sF.o.Distance(FF, cF);
-         cF.addToRef(FF, this.center).scaleInPlace(.5), this.radius = .5 * KF, this._update(IF || sF.e.IdentityReadOnly)
-       }
-       scale(FF) {
-         const cF = uF._TmpVector3,
-           IF = this.maximum.subtractToRef(this.minimum, cF[0]),
-           KF = IF.length();
- ... (61 more removed lines; see GitHub link above)
+     var Yb = Qb(44044);
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L226-L291` → after: `L30-L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L30-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/323.js#L30-L31) · [Before (L226-L291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/323.js#L226-L291)

```diff
-       constructor(FF, cF, IF) {
-         this._isLocked = !1, this.boundingBox = new AF.d(FF, cF, IF), this.foF = new uF(FF, cF, IF)
-       }
-       reConstruct(FF, cF, IF) {
-         this.boundingBox.reConstruct(FF, cF, IF), this.foF.reConstruct(FF, cF, IF)
-       }
-       get minimum() {
-         return this.boundingBox.minimum
-       }
-       get maximum() {
-         return this.boundingBox.maximum
-       }
-       get isLocked() {
-         return this._isLocked
-       }
-       set isLocked(FF) {
- ... (50 more removed lines; see GitHub link above)
+       static get Now() {
+         return (0, Yb.g)() && window.performance && window.performance.now ? window.performance.now() : Date.now()
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L296-L305` → after: `L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/323.js#L35) · [Before (L296-L305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/323.js#L296-L305)

```diff
-   43805: (FF, cF, IF) => {
-     IF.d(cF, {
-       e: () => AF,
-       i: () => bF,
-       m: () => iF,
-       q: () => uF
-     });
-     var KF = IF(43606),
-       sF = IF(40071);
- 
+   44115: (bb, Lb, Qb) => {
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L307` → after: `L37-L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR37) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L37-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/323.js#L37-L41) · [Before (L307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/323.js#L307)

```diff
-       -1 === FF.indexOf("vClipPlane") && FF.push("vClipPlane"), -1 === FF.indexOf("vClipPlane2") && FF.push("vClipPlane2"), -1 === FF.indexOf("vClipPlane3") && FF.push("vClipPlane3"), -1 === FF.indexOf("vClipPlane4") && FF.push("vClipPlane4"), -1 === FF.indexOf("vClipPlane5") &&  … [truncated]
+       let Lb = 1;
+       do {
+         Lb *= 2
+       } while (Lb < bb);
+       return Lb === bb
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L311-L317` → after: `L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/323.js#L45) · [Before (L311-L317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/323.js#L311-L317)

```diff
-       const KF = !!(FF.clipPlane ?? cF.clipPlane),
-         sF = !!(FF.clipPlane2 ?? cF.clipPlane2),
-         AF = !!(FF.clipPlane3 ?? cF.clipPlane3),
-         uF = !!(FF.clipPlane4 ?? cF.clipPlane4),
-         iF = !!(FF.clipPlane5 ?? cF.clipPlane5),
-         bF = !!(FF.clipPlane6 ?? cF.clipPlane6);
-       KF && IF.push("#define CLIPPLANE"), sF && IF.push("#define CLIPPLANE2"), AF && IF.push("#define CLIPPLANE3"), uF && IF.push("#define CLIPPLANE4"), iF && IF.push("#define CLIPPLANE5"), bF && IF.push("#define CLIPPLANE6")
+       return bb * (1 - Qb) + Lb * Qb
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L320-L328` → after: `L48-L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L48-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/323.js#L48-L51) · [Before (L320-L328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/323.js#L320-L328)

```diff
-     function iF(FF, cF, IF) {
-       let KF = !1;
-       const sF = !!(FF.clipPlane ?? cF.clipPlane),
-         AF = !!(FF.clipPlane2 ?? cF.clipPlane2),
-         uF = !!(FF.clipPlane3 ?? cF.clipPlane3),
-         iF = !!(FF.clipPlane4 ?? cF.clipPlane4),
-         bF = !!(FF.clipPlane5 ?? cF.clipPlane5),
-         oF = !!(FF.clipPlane6 ?? cF.clipPlane6);
-       return IF.CLIPPLANE !== sF && (IF.CLIPPLANE = sF, KF = !0), IF.CLIPPLANE2 !== AF && (IF.CLIPPLANE2 = AF, KF = !0), IF.CLIPPLANE3 !== uF && (IF.CLIPPLANE3 = uF, KF = !0), IF.CLIPPLANE4 !== iF && (IF.CLIPPLANE4 = iF, KF = !0), IF.CLIPPLANE5 !== bF && (IF.CLIPPLANE5 = bF, KF = … [truncated]
+     function Hb(bb) {
+       const Lb = Sb(bb),
+         Qb = rb(bb);
+       return Lb - bb > bb - Qb ? Qb : Lb
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L331-L333` → after: `L54-L55`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR54) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L54-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/323.js#L54-L55) · [Before (L331-L333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/323.js#L331-L333)

```diff
-     function bF(FF, cF, IF) {
-       let KF = cF.clipPlane ?? IF.clipPlane;
-       oF(FF, "vClipPlane", KF), KF = cF.clipPlane2 ?? IF.clipPlane2, oF(FF, "vClipPlane2", KF), KF = cF.clipPlane3 ?? IF.clipPlane3, oF(FF, "vClipPlane3", KF), KF = cF.clipPlane4 ?? IF.clipPlane4, oF(FF, "vClipPlane4", KF), KF = cF.clipPlane5 ?? IF.clipPlane5, oF(FF, "vClipPlane5 … [truncated]
+     function Sb(bb) {
+       return bb--, bb |= bb >> 1, bb |= bb >> 2, bb |= bb >> 4, bb |= bb >> 8, bb |= bb >> 16, ++bb
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L336-L340` → after: `L58-L59`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR58) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L58-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/323.js#L58-L59) · [Before (L336-L340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/323.js#L336-L340)

```diff
-     function oF(FF, cF, IF) {
-       if (IF) {
-         const AF = KF.e.vN()?.floatingOriginOffset || sF.o.ZeroReadOnly;
-         FF.setFloat4(cF, IF.normal.x, IF.normal.y, IF.normal.z, IF.d + sF.o.Dot(IF.normal, AF))
-       }
+     function rb(bb) {
+       return bb |= bb >> 1, bb |= bb >> 2, bb |= bb >> 4, bb |= bb >> 8, (bb |= bb >> 16) - (bb >> 1)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L342-L387` → after: `L61-L72`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR61) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L61-L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/323.js#L61-L72) · [Before (L342-L387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/323.js#L342-L387)

```diff
-   },
-   43815: (FF, cF, IF) => {
-     IF.d(cF, {
-       b: () => KF
-     });
-     class KF {
-       constructor() {
-         this._defines = {}, this._currentRank = 32, this._maxRank = -1, this._mesh = null
-       }
-       unBindMesh() {
-         this._mesh = null
-       }
-       addFallback(FF, cF) {
-         this._defines[FF] || (FF < this._currentRank && (this._currentRank = FF), FF > this._maxRank && (this._maxRank = FF), this._defines[FF] = new Array), this._defines[FF].push(cF)
-       }
-       addCPUSkinningFallback(FF, cF) {
- ... (30 more removed lines; see GitHub link above)
+ 
+     function fb(bb, Lb) {
+       let Qb;
+       switch (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 2) {
+         case 1:
+           Qb = rb(bb);
+           break;
+         case 2:
+           Qb = Hb(bb);
+           break;
+         default:
+           Qb = Sb(bb)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L393-L1557` → after: `L77-L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR77) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L77-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/323.js#L77-L82) · [Before (L393-L1557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/323.js#L393-L1557)

```diff
-       c: () => SF
-     });
-     var KF = IF(43459),
-       sF = IF(43467),
-       AF = IF(43558),
-       uF = IF(40097),
-       iF = IF(40093),
-       bF = IF(43762),
-       oF = IF(43585),
-       rF = IF(41720),
-       GF = IF(40762),
-       kF = IF(43796),
-       QF = IF(43481);
-     let YF = (() => {
-       var FF;
-       let cF, IF, AF, uF, iF, bF, oF, rF, GF, kF, YF, zF, BF = [];
- ... (1149 more removed lines; see GitHub link above)
+       d: () => rb,
+       g: () => fb,
+       i: () => Yb,
+       l: () => Vb,
+       n: () => Hb
+     })
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L1559` → after: `L84`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR84) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/323.js#L84) · [Before (L1559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/323.js#L1559)

```diff
-   43809: (FF, cF, IF) => {
+   44290: (bb, Lb, Qb) => {
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L1561` → after: `L86-L89`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR86) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L86-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/323.js#L86-L89) · [Before (L1561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/323.js#L1561)

```diff
-       e: () => sF
+       e: () => lb,
+       f: () => sb,
+       g: () => ib,
+       k: () => ab
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L1563` → after: `L91-L103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR91) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L91-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/323.js#L91-L103) · [Before (L1563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/323.js#L1563)

```diff
-     var KF = IF(43364);
+     var Yb, Vb = Qb(40655),
+       Hb = Qb(44044),
+       Sb = Qb(42366),
+       rb = Qb(42357),
+       fb = Qb(44091),
+       mb = Qb(44066),
+       Ab = Qb(44234),
+       Fb = Qb(40647),
+       wb = Qb(44226),
+       Xb = Qb(44076),
+       Gb = Qb(44297),
+       Tb = Qb(41507),
+       kb = Qb(44115);
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L1565-L1572` → after: `L105-L106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L105-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/323.js#L105-L106) · [Before (L1565-L1572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/323.js#L1565-L1572)

```diff
-       static get DiffuseTextureEnabled() {
-         return this._DiffuseTextureEnabled
-       }
-       static set DiffuseTextureEnabled(FF) {
-         this._DiffuseTextureEnabled !== FF && (this._DiffuseTextureEnabled = FF, KF.e.MarkAllMaterialsAsDirty(1))
-       }
-       static get BaseWeightTextureEnabled() {
-         return this._BaseWeightTextureEnabled
+       static get BaseUrl() {
+         return wb.e.BaseUrl
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L1574-L1575` → after: `L108-L109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L108-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/323.js#L108-L109) · [Before (L1574-L1575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/323.js#L1574-L1575)

```diff
-       static set BaseWeightTextureEnabled(FF) {
-         this._BaseWeightTextureEnabled !== FF && (this._BaseWeightTextureEnabled = FF, KF.e.MarkAllMaterialsAsDirty(1))
+       static set BaseUrl(bb) {
+         wb.e.BaseUrl = bb
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L1577-L1578` → after: `L111-L112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L111-L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/323.js#L111-L112) · [Before (L1577-L1578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/323.js#L1577-L1578)

```diff
-       static get BaseDiffuseRoughnessTextureEnabled() {
-         return this._BaseDiffuseRoughnessTextureEnabled
+       static get CleanUrl() {
+         return wb.e.CleanUrl
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L1580-L1581` → after: `L114-L115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L114-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/323.js#L114-L115) · [Before (L1580-L1581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/323.js#L1580-L1581)

```diff
-       static set BaseDiffuseRoughnessTextureEnabled(FF) {
-         this._BaseDiffuseRoughnessTextureEnabled !== FF && (this._BaseDiffuseRoughnessTextureEnabled = FF, KF.e.MarkAllMaterialsAsDirty(1))
+       static set CleanUrl(bb) {
+         wb.e.CleanUrl = bb
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L1583-L1584` → after: `L117-L118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L117-L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/323.js#L117-L118) · [Before (L1583-L1584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/323.js#L1583-L1584)

```diff
-       static get DetailTextureEnabled() {
-         return this._DetailTextureEnabled
+       static IsAbsoluteUrl(bb) {
+         return 0 === bb.indexOf("//") || -1 !== bb.indexOf("://") && (-1 !== bb.indexOf(".") && (-1 !== bb.indexOf("/") && (!(bb.indexOf(":") > bb.indexOf("/")) && (bb.indexOf("://") < bb.indexOf(".") || (0 === bb.indexOf("data:") || 0 === bb.indexOf("blob:"))))))
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L1586-L1587` → after: `L120-L121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L120-L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/323.js#L120-L121) · [Before (L1586-L1587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/323.js#L1586-L1587)

```diff
-       static set DetailTextureEnabled(FF) {
-         this._DetailTextureEnabled !== FF && (this._DetailTextureEnabled = FF, KF.e.MarkAllMaterialsAsDirty(1))
+       static set ScriptBaseUrl(bb) {
+         wb.e.ScriptBaseUrl = bb
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L1589-L1590` → after: `L123-L124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L123-L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/323.js#L123-L124) · [Before (L1589-L1590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/323.js#L1589-L1590)

```diff
-       static get DecalMapEnabled() {
-         return this._DecalMapEnabled
+       static get ScriptBaseUrl() {
+         return wb.e.ScriptBaseUrl
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L1592-L1593` → after: `L126-L127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L126-L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/323.js#L126-L127) · [Before (L1592-L1593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/323.js#L1592-L1593)

```diff
-       static set DecalMapEnabled(FF) {
-         this._DecalMapEnabled !== FF && (this._DecalMapEnabled = FF, KF.e.MarkAllMaterialsAsDirty(1))
+       static set CDNBaseUrl(bb) {
+         Yb.ScriptBaseUrl = bb, Yb.AssetBaseUrl = bb
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L1595-L1596` → after: `L129-L130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L129-L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/323.js#L129-L130) · [Before (L1595-L1596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/323.js#L1595-L1596)

```diff
-       static get AmbientTextureEnabled() {
-         return this._AmbientTextureEnabled
+       static set ScriptPreprocessUrl(bb) {
+         wb.e.ScriptPreprocessUrl = bb
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L1598-L1599` → after: `L132-L133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L132-L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/323.js#L132-L133) · [Before (L1598-L1599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/323.js#L1598-L1599)

```diff
-       static set AmbientTextureEnabled(FF) {
-         this._AmbientTextureEnabled !== FF && (this._AmbientTextureEnabled = FF, KF.e.MarkAllMaterialsAsDirty(1))
+       static get ScriptPreprocessUrl() {
+         return wb.e.ScriptPreprocessUrl
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L1601-L1602` → after: `L135-L136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L135-L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/323.js#L135-L136) · [Before (L1601-L1602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/323.js#L1601-L1602)

```diff
-       static get OpacityTextureEnabled() {
-         return this._OpacityTextureEnabled
+       static get DefaultRetryStrategy() {
+         return wb.e.DefaultRetryStrategy
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L1604-L1605` → after: `L138-L139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L138-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/323.js#L138-L139) · [Before (L1604-L1605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/323.js#L1604-L1605)

```diff
-       static set OpacityTextureEnabled(FF) {
-         this._OpacityTextureEnabled !== FF && (this._OpacityTextureEnabled = FF, KF.e.MarkAllMaterialsAsDirty(1))
+       static set DefaultRetryStrategy(bb) {
+         wb.e.DefaultRetryStrategy = bb
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L1607-L1608` → after: `L141-L142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L141-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/323.js#L141-L142) · [Before (L1607-L1608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/323.js#L1607-L1608)

```diff
-       static get ReflectionTextureEnabled() {
-         return this._ReflectionTextureEnabled
+       static get CorsBehavior() {
+         return wb.e.CorsBehavior
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L1610-L1611` → after: `L144-L145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L144-L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/323.js#L144-L145) · [Before (L1610-L1611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/323.js#L1610-L1611)

```diff
-       static set ReflectionTextureEnabled(FF) {
-         this._ReflectionTextureEnabled !== FF && (this._ReflectionTextureEnabled = FF, KF.e.MarkAllMaterialsAsDirty(1))
+       static set CorsBehavior(bb) {
+         wb.e.CorsBehavior = bb
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L1613-L1614` → after: `L147-L148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L147-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/323.js#L147-L148) · [Before (L1613-L1614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/323.js#L1613-L1614)

```diff
-       static get EmissiveTextureEnabled() {
-         return this._EmissiveTextureEnabled
+       static get UseFallbackTexture() {
+         return Fb.e.UseFallbackTexture
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L1616-L1617` → after: `L150-L151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L150-L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/323.js#L150-L151) · [Before (L1616-L1617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/323.js#L1616-L1617)

```diff
-       static set EmissiveTextureEnabled(FF) {
-         this._EmissiveTextureEnabled !== FF && (this._EmissiveTextureEnabled = FF, KF.e.MarkAllMaterialsAsDirty(1))
+       static set UseFallbackTexture(bb) {
+         Fb.e.UseFallbackTexture = bb
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L1619-L1620` → after: `L153-L154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L153-L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/323.js#L153-L154) · [Before (L1619-L1620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/323.js#L1619-L1620)

```diff
-       static get SpecularTextureEnabled() {
-         return this._SpecularTextureEnabled
+       static get RegisteredExternalClasses() {
+         return Gb.b.RegisteredExternalClasses
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L1622-L1623` → after: `L156-L157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L156-L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/323.js#L156-L157) · [Before (L1622-L1623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/323.js#L1622-L1623)

```diff
-       static set SpecularTextureEnabled(FF) {
-         this._SpecularTextureEnabled !== FF && (this._SpecularTextureEnabled = FF, KF.e.MarkAllMaterialsAsDirty(1))
+       static set RegisteredExternalClasses(bb) {
+         Gb.b.RegisteredExternalClasses = bb
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L1625-L1626` → after: `L159-L160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L159-L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/323.js#L159-L160) · [Before (L1625-L1626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/323.js#L1625-L1626)

```diff
-       static get BumpTextureEnabled() {
-         return this._BumpTextureEnabled
+       static get fallbackTexture() {
+         return Fb.e.FallbackTexture
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L1628-L1629` → after: `L162-L163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L162-L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/323.js#L162-L163) · [Before (L1628-L1629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/323.js#L1628-L1629)

```diff
-       static set BumpTextureEnabled(FF) {
-         this._BumpTextureEnabled !== FF && (this._BumpTextureEnabled = FF, KF.e.MarkAllMaterialsAsDirty(1))
+       static set fallbackTexture(bb) {
+         Fb.e.FallbackTexture = bb
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L1631-L1632` → after: `L165-L167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L165-L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/323.js#L165-L167) · [Before (L1631-L1632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/323.js#L1631-L1632)

```diff
-       static get LightmapTextureEnabled() {
-         return this._LightmapTextureEnabled
+       static FetchToRef(bb, Lb, Qb, Yb, Vb, Hb) {
+         const Sb = 4 * ((Math.abs(bb) * Qb % Qb | 0) + (Math.abs(Lb) * Yb % Yb | 0) * Qb);
+         Hb.r = Vb[Sb] / 255, Hb.g = Vb[Sb + 1] / 255, Hb.b = Vb[Sb + 2] / 255, Hb.a = Vb[Sb + 3] / 255
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L1634-L1635` → after: `L169-L170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L169-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/323.js#L169-L170) · [Before (L1634-L1635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/323.js#L1634-L1635)

```diff
-       static set LightmapTextureEnabled(FF) {
-         this._LightmapTextureEnabled !== FF && (this._LightmapTextureEnabled = FF, KF.e.MarkAllMaterialsAsDirty(1))
+       static Mix(bb, Lb, Qb) {
+         return 0
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L1637-L1638` → after: `L172-L173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L172-L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/323.js#L172-L173) · [Before (L1637-L1638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/323.js#L1637-L1638)

```diff
-       static get RefractionTextureEnabled() {
-         return this._RefractionTextureEnabled
+       static Instantiate(bb) {
+         return Gb.b.Instantiate(bb)
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L1640-L1641` → after: `L175-L176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L175-L176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/323.js#L175-L176) · [Before (L1640-L1641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/323.js#L1640-L1641)

```diff
-       static set RefractionTextureEnabled(FF) {
-         this._RefractionTextureEnabled !== FF && (this._RefractionTextureEnabled = FF, KF.e.MarkAllMaterialsAsDirty(1))
+       static SetImmediate(bb) {
+         Xb.d.SetImmediate(bb)
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L1643-L1686` → after: `L178-L179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L178-L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/323.js#L178-L179) · [Before (L1643-L1686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/323.js#L1643-L1686)

```diff
-       static get ColorGradingTextureEnabled() {
-         return this._ColorGradingTextureEnabled
-       }
-       static set ColorGradingTextureEnabled(FF) {
-         this._ColorGradingTextureEnabled !== FF && (this._ColorGradingTextureEnabled = FF, KF.e.MarkAllMaterialsAsDirty(1))
-       }
-       static get FresnelEnabled() {
-         return this._FresnelEnabled
-       }
-       static set FresnelEnabled(FF) {
-         this._FresnelEnabled !== FF && (this._FresnelEnabled = FF, KF.e.MarkAllMaterialsAsDirty(4))
-       }
-       static get ClearCoatTextureEnabled() {
-         return this._ClearCoatTextureEnabled
-       }
-       static set ClearCoatTextureEnabled(FF) {
- ... (28 more removed lines; see GitHub link above)
+       static IsExponentOfTwo(bb) {
+         return !0
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L1688-L1689` → after: `L181-L182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L181-L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/323.js#L181-L182) · [Before (L1688-L1689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/323.js#L1688-L1689)

```diff
-       static set ThicknessTextureEnabled(FF) {
-         this._ThicknessTextureEnabled !== FF && (this._ThicknessTextureEnabled = FF, KF.e.MarkAllMaterialsAsDirty(1))
+       static FloatRound(bb) {
+         return Math.fround(bb)
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L1691-L1692` → after: `L184-L186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L184-L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/323.js#L184-L186) · [Before (L1691-L1692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/323.js#L1691-L1692)

```diff
-       static get RefractionIntensityTextureEnabled() {
-         return this._ThicknessTextureEnabled
+       static GetFilename(bb) {
+         const Lb = bb.lastIndexOf("/");
+         return Lb < 0 ? bb : bb.substring(Lb + 1)
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L1694-L1695` → after: `L188-L191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L188-L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/323.js#L188-L191) · [Before (L1694-L1695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/323.js#L1694-L1695)

```diff
-       static set RefractionIntensityTextureEnabled(FF) {
-         this._RefractionIntensityTextureEnabled !== FF && (this._RefractionIntensityTextureEnabled = FF, KF.e.MarkAllMaterialsAsDirty(1))
+       static GetFolderPath(bb) {
+         let Lb = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+         const Qb = bb.lastIndexOf("/");
+         return Qb < 0 ? Lb ? bb : "" : bb.substring(0, Qb + 1)
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L1697-L1698` → after: `L193-L194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L193-L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/323.js#L193-L194) · [Before (L1697-L1698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/323.js#L1697-L1698)

```diff
-       static get TranslucencyIntensityTextureEnabled() {
-         return this._TranslucencyIntensityTextureEnabled
+       static ToDegrees(bb) {
+         return 180 * bb / Math.PI
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L1700-L1701` → after: `L196-L197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L196-L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/323.js#L196-L197) · [Before (L1700-L1701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/323.js#L1700-L1701)

```diff
-       static set TranslucencyIntensityTextureEnabled(FF) {
-         this._TranslucencyIntensityTextureEnabled !== FF && (this._TranslucencyIntensityTextureEnabled = FF, KF.e.MarkAllMaterialsAsDirty(1))
+       static ToRadians(bb) {
+         return bb * Math.PI / 180
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L1703-L1704` → after: `L199-L203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L199-L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/323.js#L199-L203) · [Before (L1703-L1704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/323.js#L1703-L1704)

```diff
-       static get TranslucencyColorTextureEnabled() {
-         return this._TranslucencyColorTextureEnabled
+       static SmoothAngleChange(bb, Lb) {
+         let Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : .9;
+         const Yb = this.ToRadians(bb),
+           Vb = this.ToRadians(Lb);
+         return this.ToDegrees(Math.atan2((1 - Qb) * Math.sin(Vb) + Qb * Math.sin(Yb), (1 - Qb) * Math.cos(Vb) + Qb * Math.cos(Yb)))
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L1706-L1707` → after: `L205-L206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L205-L206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/323.js#L205-L206) · [Before (L1706-L1707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/323.js#L1706-L1707)

```diff
-       static set TranslucencyColorTextureEnabled(FF) {
-         this._TranslucencyColorTextureEnabled !== FF && (this._TranslucencyColorTextureEnabled = FF, KF.e.MarkAllMaterialsAsDirty(1))
+       static MakeArray(bb, Lb) {
+         return !0 === Lb || void 0 !== bb && null != bb ? Array.isArray(bb) ? bb : [bb] : null
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L1709-L1710` → after: `L208-L209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L208-L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/323.js#L208-L209) · [Before (L1709-L1710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/323.js#L1709-L1710)

```diff
-       static get IridescenceTextureEnabled() {
-         return this._IridescenceTextureEnabled
+       static GetPointerPrefix(bb) {
+         return (0, Hb.g)() && !window.PointerEvent ? "mouse" : "pointer"
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L1712-L1713` → after: `L211-L212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L211-L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/323.js#L211-L212) · [Before (L1712-L1713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/323.js#L1712-L1713)

```diff
-       static set IridescenceTextureEnabled(FF) {
-         this._IridescenceTextureEnabled !== FF && (this._IridescenceTextureEnabled = FF, KF.e.MarkAllMaterialsAsDirty(1))
+       static SetCorsBehavior(bb, Lb) {
+         (0, wb.t)(bb, Lb)
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L1715-L1759` → after: `L214-L215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L214-L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/323.js#L214-L215) · [Before (L1715-L1759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/323.js#L1715-L1759)

```diff
-     }
-     sF._DiffuseTextureEnabled = !0, sF._BaseWeightTextureEnabled = !0, sF._BaseDiffuseRoughnessTextureEnabled = !0, sF._DetailTextureEnabled = !0, sF._DecalMapEnabled = !0, sF._AmbientTextureEnabled = !0, sF._OpacityTextureEnabled = !0, sF._ReflectionTextureEnabled = !0, sF._Emis … [truncated]
-   },
-   43798: (FF, cF, IF) => {
-     IF.d(cF, {
-       A: () => zF,
-       Bb: () => YF,
-       D: () => BF,
-       E: () => tF,
-       H: () => xF,
-       K: () => RF,
-       N: () => LF,
-       R: () => CF,
-       V: () => QF,
-       Z: () => kF,
-       _: () => UF,
- ... (29 more removed lines; see GitHub link above)
+       static SetReferrerPolicyBehavior(bb, Lb) {
+         Lb.referrerPolicy = bb
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L1761-L1799` → after: `L217-L218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L217-L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/323.js#L217-L218) · [Before (L1761-L1799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/323.js#L1761-L1799)

```diff
-     }
-     const oF = {
-         r: 0,
-         g: 0,
-         b: 0
-       },
-       rF = {
-         NUM_MORPH_INFLUENCERS: 0,
-         NORMAL: !1,
-         TANGENT: !1,
-         UV: !1,
-         UV2: !1,
-         COLOR: !1
-       };
- 
-     function GF(FF, cF, IF) {
- ... (23 more removed lines; see GitHub link above)
+       static get PreprocessUrl() {
+         return wb.e.PreprocessUrl
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L1801-L1854` → after: `L220-L221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L220-L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/323.js#L220-L221) · [Before (L1801-L1854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/323.js#L1801-L1854)

```diff
-     }
- 
-     function YF(FF) {
-       let cF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-       FF.push("world0"), FF.push("world1"), FF.push("world2"), FF.push("world3"), cF && (FF.push("previousWorld0"), FF.push("previousWorld1"), FF.push("previousWorld2"), FF.push("previousWorld3"))
-     }
- 
-     function zF(FF, cF) {
-       const IF = FF.morphTargetManager;
-       FF && IF && cF.setFloatArray("morphTargetInfluences", IF.influences)
-     }
- 
-     function BF(FF, cF) {
-       cF.bindToEffect(FF, "Scene")
-     }
- 
- ... (38 more removed lines; see GitHub link above)
+       static set PreprocessUrl(bb) {
+         wb.e.PreprocessUrl = bb
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L1856-L1881` → after: `L223-L224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L223-L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/323.js#L223-L224) · [Before (L1856-L1881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/323.js#L1856-L1881)

```diff
-     }
- 
-     function VF(FF, cF, IF) {
-       cF._needUVs = !0, cF[IF] = !0, FF.optimizeUVAllocation && FF.getTextureMatrix().isIdentityAs3x2() ? (cF[IF + "DIRECTUV"] = FF.coordinatesIndex + 1, cF["MAINUV" + (FF.coordinatesIndex + 1)] = !0) : cF[IF + "DIRECTUV"] = 0
-     }
- 
-     function tF(FF, cF, IF) {
-       const KF = FF.getTextureMatrix();
-       cF.dIF(IF + "Matrix", KF)
-     }
- 
-     function RF(FF, cF, IF) {
-       IF.BAKED_VERTEX_ANIMATION_TEXTURE && IF.INSTANCES && FF.push("bakedVertexAnimationSettingsInstanced")
-     }
- 
-     function pF(FF, cF, IF) {
- ... (10 more removed lines; see GitHub link above)
+       static LoadImage(bb, Lb, Qb, Yb, Vb, Hb) {
+         return (0, wb.n)(bb, Lb, Qb, Yb, Vb, Hb)
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L1883-L1896` → after: `L226-L227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L226-L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/323.js#L226-L227) · [Before (L1883-L1896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/323.js#L1883-L1896)

```diff
-     }
- 
-     function fF(FF, cF, IF, KF, sF) {
-       let AF = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
-       FF._bindLight(cF, IF, KF, sF, AF)
-     }
-     const MF = 4,
-       eF = new WeakMap;
- 
-     function DF(FF, cF, IF, KF) {
-       let sF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 4;
-       const AF = Math.min(cF.lightSources.length, sF);
-       for (let uF = 0; uF < AF; uF++) {
-         fF(cF.lightSources[uF], uF, FF, IF, "boolean" === typeof KF ? KF : KF.SPECULARTERM, cF.receiveShadows)
+       static LoadFile(bb, Lb, Qb, Yb, Vb, Hb) {
+         return (0, wb.k)(bb, Lb, Qb, Yb, Vb, Hb)
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L1898-L1927` → after: `L229-L237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L229-L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/323.js#L229-L237) · [Before (L1898-L1927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/323.js#L1898-L1927)

```diff
-     }
- 
-     function LF(FF, cF, IF, KF) {
-       IF.NUM_BONE_INFLUENCERS > 0 && (KF.addCPUSkinningFallback(0, cF), FF.push("matricesIndices"), FF.push("matricesWeights"), IF.NUM_BONE_INFLUENCERS > 4 && (FF.push("matricesIndicesExtra"), FF.push("matricesWeightsExtra")))
-     }
- 
-     function CF(FF, cF) {
-       (cF.INSTANCES || cF.THIN_INSTANCES) && YF(FF, !!cF.PREPASS_VELOCITY), cF.INSTANCESCOLOR && FF.push("instanceColor")
-     }
- 
-     function xF(FF, cF) {
-       let IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 4,
-         KF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
-         sF = 0;
-       for (let AF = 0; AF < IF && FF["LIGHT" + AF]; AF++) AF > 0 && (sF = KF + AF, cF.addFallback(sF, "LIGHT" + AF)), FF.SHADOWS || (FF["SHADOW" + AF] && cF.addFallback(KF, "SHADOW" + AF), FF["SHADOWPCF" + AF] && cF.addFallback(KF, "SHADOWPCF" + AF), FF["SHADOWPCSS" + AF] && cF.a … [truncated]
-       return sF
- ... (14 more removed lines; see GitHub link above)
+       static async LoadFileAsync(bb) {
+         let Lb = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
+         return await new Promise(((Qb, Yb) => {
+           (0, wb.k)(bb, (bb => {
+             Qb(bb)
+           }), void 0, void 0, Lb, ((bb, Lb) => {
+             Yb(Lb)
+           }))
+         }))
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L1929-L2032` → after: `L239-L243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L239-L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/323.js#L239-L243) · [Before (L1929-L2032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/323.js#L1929-L2032)

```diff
-     }
- 
-     function qF(FF, cF, IF) {
-       let KF = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
-       if (!FF.lightsEnabled || KF) return !0;
-       const sF = cF.lightSources,
-         AF = Math.min(sF.length, IF);
-       for (let uF = 0; uF < AF; uF++)
-         if (!sF[uF].areLightTexturesReady()) return !1;
-       return !0
-     }
- 
-     function PF(FF, cF, IF, sF) {
-       let AF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 4,
-         uF = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
-       if (!IF._areLightsDirty) return IF._needNormals;
- ... (88 more removed lines; see GitHub link above)
+       static GetAssetUrl(bb) {
+         if (!bb) return "";
+         if (Yb.AssetBaseUrl && bb.startsWith(Yb._DefaultAssetsUrl)) {
+           const Lb = Yb.AssetBaseUrl.endsWith("/") ? Yb.AssetBaseUrl.slice(0, -1) : Yb.AssetBaseUrl;
+           return bb.replace(Yb._DefaultAssetsUrl, Lb)
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L2035-L2048` → after: `L247-L269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L247-L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/323.js#L247-L269) · [Before (L2035-L2048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/323.js#L2035-L2048)

```diff
-       IF.lightmapMode != AF.e.LIGHTMAP_DEFAULT ? (iF.lightmapMode = !0, sF["LIGHTMAPEXCLUDED" + KF] = !0, sF["LIGHTMAPNOSPECULAR" + KF] = IF.lightmapMode == AF.e.LIGHTMAP_SHADOWSONLY) : (sF["LIGHTMAPEXCLUDED" + KF] = !1, sF["LIGHTMAPNOSPECULAR" + KF] = !1)
-     }
- 
-     function XF(FF, cF, IF, KF, sF) {
-       let AF = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
-         iF = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
-         bF = function(FF, cF) {
-           let IF = !1;
-           if (FF.activeCamera) {
-             const KF = cF.CAMERA_ORTHOGRAPHIC ? 1 : 0,
-               sF = cF.CAMERA_PERSPECTIVE ? 1 : 0,
-               AF = 1 === FF.activeCamera.mode ? 1 : 0,
-               uF = 0 === FF.activeCamera.mode ? 1 : 0;
-             (KF ^ AF || sF ^ uF) && (cF.CAMERA_ORTHOGRAPHIC = 1 === AF, cF.CAMERA_PERSPECTIVE = 1 === uF, IF = !0)
+       static GetBabylonScriptURL(bb, Lb) {
+         if (!bb) return "";
+         if (bb.startsWith(Yb._DefaultCdnUrl))
+           if (Yb.ScriptBaseUrl) {
+             const Lb = Yb.ScriptBaseUrl.endsWith("/") ? Yb.ScriptBaseUrl.slice(0, -1) : Yb.ScriptBaseUrl;
+             bb = bb.replace(Yb._DefaultCdnUrl, Lb)
+           } else if (Yb._CdnVersion) {
+           const Lb = `${Yb._DefaultCdnUrl}/v${Yb._CdnVersion}`;
+           bb.startsWith(Lb) || (bb = bb.replace(Yb._DefaultCdnUrl, Lb))
+         }
+         return bb = Yb.ScriptPreprocessUrl(bb), Lb && !Yb.IsAbsoluteUrl(bb) && (bb = Yb.GetAbsoluteUrl(bb)), bb
+       }
+       static LoadBabylonScript(bb, Lb, Qb, Vb) {
+         bb = Yb.GetBabylonScriptURL(bb), Yb.LoadScript(bb, Lb, Qb)
+       }
+       static async LoadBabylonScriptAsync(bb) {
+ ... (7 more added lines; see GitHub link above)
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L2050-L2093` → after: `L271-L275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L271-L275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/323.js#L271-L275) · [Before (L2050-L2093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/323.js#L2050-L2093)

```diff
-           return IF
-         }(FF, KF);
-       !1 !== AF && (bF = (0, uF.m)(IF, FF, KF)), KF.DEPTHPREPASS !== !cF.getColorWrite() && (KF.DEPTHPREPASS = !KF.DEPTHPREPASS, bF = !0), KF.INSTANCES !== sF && (KF.INSTANCES = sF, bF = !0), KF.THIN_INSTANCES !== iF && (KF.THIN_INSTANCES = iF, bF = !0), bF && KF.markAsUnprocesse … [truncated]
-     }
-     const yF = 40,
-       lF = 64,
-       HF = new WeakMap,
-       OF = new WeakSet;
- 
-     function UF(FF, cF, IF, sF) {
-       let AF = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
-         uF = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
-         iF = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6];
-       if (!cF._areAttributesDirty && cF._needNormals === cF._normals && cF._needUVs === cF._uvs) return !1;
-       cF._normals = cF._needNormals, cF._uvs = cF._needUVs, cF.NORMAL = cF._needNormals && FF.isVerticesDataPresent("normal"), cF._needNormals && FF.isVerticesDataPresent("tangent") && (cF.TANGENT = !0);
-       for (let KF = 1; KF <= 6; ++KF) cF["UV" + KF] = !!cF._needUVs && FF.isVerticesDataPresent(`uv${1===KF?"":KF}`);
- ... (28 more removed lines; see GitHub link above)
+           Yb.LoadFile(bb, (bb => {
+             try {
+               Function(bb).apply(null), Lb && Lb()
+             } catch (Yb) {
+               Qb && Qb("LoadScript Error", Yb)
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L2095-L2174` → after: `L277-L279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L277-L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/323.js#L277-L279) · [Before (L2095-L2174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/323.js#L2095-L2174)

```diff
-           }
-         } else cF.NUM_BONE_INFLUENCERS = 0, cF.BonesPerMesh = 0, void 0 !== cF.BONETEXTURE && (cF.BONETEXTURE = !1)
-       }(FF, cF), AF && function(FF, cF) {
-         const IF = FF.morphTargetManager;
-         IF ? (cF.MORPHTARGETS_UV = IF.supportsUVs && cF.UV1, cF.MORPHTARGETS_UV2 = IF.supportsUV2s && cF.UV2, cF.MORPHTARGETS_TANGENT = IF.supportsTangents && cF.TANGENT, cF.MORPHTARGETS_NORMAL = IF.supportsNormals && cF.NORMAL, cF.MORPHTARGETS_POSITION = IF.supportsPositions, cF … [truncated]
-       }(FF, cF), iF && function(FF, cF) {
-         const IF = FF.bakedVertexAnimationManager;
-         cF.BAKED_VERTEX_ANIMATION_TEXTURE = !(!IF || !IF.isEnabled)
-       }(FF, cF), !0
-     }
- 
-     function hF(FF, cF) {
-       if (FF.activeCamera) {
-         const IF = cF.MULTIVIEW;
-         cF.MULTIVIEW = null !== FF.activeCamera.outputRenderTarget && FF.activeCamera.outputRenderTarget.getViewCount() > 1, cF.MULTIVIEW != IF && cF.markAsUnprocessed()
-       }
- ... (64 more removed lines; see GitHub link above)
+           }), void 0, void 0, !1, ((bb, Lb) => {
+             Qb && Qb("LoadScript Error", Lb)
+           }))
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L2180-L2228` → after: `L282-L320`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L282-L320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/323.js#L282-L320) · [Before (L2180-L2228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/323.js#L2180-L2228)

```diff
-       cF.PREPASS != KF && (cF.markAsUnprocessed(), cF.markAsImageProcessingDirty())
-     }
- 
-     function ZF(FF, cF, IF, KF) {
-       let sF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
-         AF = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
-         uF = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
-         iF = arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
-         bF = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
-         oF = arguments.length > 9 && void 0 !== arguments[9] && arguments[9];
-       sF && sF.push("Light" + FF), AF || (cF.push("vLightData" + FF, "vLightDiffuse" + FF, "vLightSpecular" + FF, "vLightDirection" + FF, "vLightWidth" + FF, "vLightHeight" + FF, "vLightFalloff" + FF, "vLightGround" + FF, "vSliceData" + FF, "vSliceRanges" + FF, "lightMatrix" + FF … [truncated]
-     }
- 
-     function jF(FF, cF, IF) {
-       const KF = ["vReflectionMicrosurfaceInfos", "vReflectionDominantDirection", "reflectionMatrix", "vReflectionInfos", "vReflectionPosition", "vReflectionSize", "vReflectionColor", "vReflectionFilteringInfo"];
-       IF && KF.push("vSphericalX", "vSphericalY", "vSphericalZ", "vSphericalXX_ZZ", "vSphericalYY_ZZ", "vSphericalZZ", "vSphericalXY", "vSphericalYZ", "vSphericalZX", "vSphericalL00", "vSphericalL1_1", "vSphericalL10", "vSphericalL11", "vSphericalL2_2", "vSphericalL2_1", "vSpheri … [truncated]
- ... (33 more removed lines; see GitHub link above)
+       static _LoadScriptWeb(bb, Lb, Qb, Yb) {
+         let Vb = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
+         if ("function" === typeof importScripts) {
+           try {
+             importScripts(bb), Lb && Lb()
+           } catch (fb) {
+             Qb?.(`Unable to load script '${bb}' in worker`, fb)
+           }
+           return
+         }
+         if (!(0, Hb.g)()) return void Qb?.(`Cannot load script '${bb}' outside of a window or a worker`);
+         const Sb = document.getElementsByTagName("head")[0],
+           rb = document.createElement("script");
+         Vb ? (rb.setAttribute("type", "module"), rb.innerText = bb) : (rb.setAttribute("type", "text/javascript"), rb.setAttribute("src", bb)), Yb && (rb.id = Yb), rb.onload = () => {
+           Lb && Lb()
+         }, rb.onerror = Lb => {
+ ... (23 more added lines; see GitHub link above)
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L2230-L2231` → after: `L322-L323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L322-L323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/323.js#L322-L323) · [Before (L2230-L2231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/323.js#L2230-L2231)

```diff
-       getEffect() {
-         return this._storeEffectOnSubMeshes ? this._activeEffect : super.getEffect()
+       static ReadFile(bb, Lb, Qb, Yb, Vb) {
+         return (0, wb.o)(bb, Lb, Qb, Yb, Vb)
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L2233-L2234` → after: `L325-L327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR325) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L325-L327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/323.js#L325-L327) · [Before (L2233-L2234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/323.js#L2233-L2234)

```diff
-       isReady(FF, cF) {
-         return !!FF && (!this._storeEffectOnSubMeshes || (!FF.dL || 0 === FF.dL.length || this.isReadyForSubMesh(FF, FF.dL[0], cF)))
+       static FileAsURL(bb) {
+         const Lb = new Blob([bb]);
+         return window.URL.createObjectURL(Lb)
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L2236-L2238` → after: `L329-L331`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR329) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L329-L331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/323.js#L329-L331) · [Before (L2236-L2238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/323.js#L2236-L2238)

```diff
-       _isReadyForSubMesh(FF) {
-         const cF = FF.materialDefines;
-         return !(this.checkReadyOnEveryCall || !FF.effect || !cF || cF._renderId !== this.vN().getRenderId())
+       static Format(bb) {
+         let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2;
+         return bb.toFixed(Lb)
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L2240-L2241` → after: `L333-L334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L333-L334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/323.js#L333-L334) · [Before (L2240-L2241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/323.js#L2240-L2241)

```diff
-       bindOnlyWorldMatrix(FF) {
-         this._activeEffect.setMatrix("world", FF)
+       static DeepCopy(bb, Lb, Qb, Yb) {
+         rb.d.DeepCopy(bb, Lb, Qb, Yb)
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L2243-L2244` → after: `L336-L339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L336-L339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/323.js#L336-L339) · [Before (L2243-L2244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/323.js#L2243-L2244)

```diff
-       bindOnlyNormalMatrix(FF) {
-         this._activeEffect.setMatrix("normalMatrix", FF)
+       static IsEmpty(bb) {
+         for (const Lb in bb)
+           if (Object.prototype.hasOwnProperty.call(bb, Lb)) return !1;
+         return !0
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L2246-L2247` → after: `L341-L348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L341-L348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/323.js#L341-L348) · [Before (L2246-L2247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/323.js#L2246-L2247)

```diff
-       bind(FF, cF) {
-         cF && this.bindForSubMesh(FF, cF, cF.dL[0])
+       static RegisterTopRootEvents(bb, Lb) {
+         for (let Yb = 0; Yb < Lb.length; Yb++) {
+           const Vb = Lb[Yb];
+           bb.addEventListener(Vb.name, Vb.handler, !1);
+           try {
+             window.parent && window.parent.addEventListener(Vb.name, Vb.handler, !1)
+           } catch (Qb) {}
+         }
```

#### 71. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L2249-L2252` → after: `L350-L357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L350-L357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/323.js#L350-L357) · [Before (L2249-L2252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/323.js#L2249-L2252)

```diff
-       _afterBind(FF) {
-         let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
-           IF = arguments.length > 2 ? arguments[2] : void 0;
-         super._afterBind(FF, cF, IF), this.vN()._cachedEffect = cF, IF ? IF._drawWrapper._forceRebindOnNextCall = !1 : this._drawWrapper._forceRebindOnNextCall = !1
+       static UnregisterTopRootEvents(bb, Lb) {
+         for (let Yb = 0; Yb < Lb.length; Yb++) {
+           const Vb = Lb[Yb];
+           bb.removeEventListener(Vb.name, Vb.handler);
+           try {
+             bb.parent && bb.parent.removeEventListener(Vb.name, Vb.handler)
+           } catch (Qb) {}
+         }
```

#### 72. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L2254-L2256` → after: `L359-L360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L359-L360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/323.js#L359-L360) · [Before (L2254-L2256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/323.js#L2254-L2256)

```diff
-       _mustRebind(FF, cF, IF) {
-         let KF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1;
-         return IF._drawWrapper._forceRebindOnNextCall || FF.isCachedMaterialInvalid(this, cF, KF)
+       static async DumpFramebuffer(bb, Lb, Qb, Yb) {
+         throw (0, mb.h)("DumpTools")
```

#### 73. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L2258-L2259` → after: `L362-L363`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L362-L363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/323.js#L362-L363) · [Before (L2258-L2259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/323.js#L2258-L2259)

```diff
-       dispose(FF, cF, IF) {
-         this._activeEffect = void 0, super.dispose(FF, cF, IF)
+       static DumpData(bb, Lb, Qb, Yb) {
+         throw (0, mb.h)("DumpTools")
```

#### 74. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L2261-L2295` → after: `L365-L366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L365-L366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/323.js#L365-L366) · [Before (L2261-L2295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/323.js#L2261-L2295)

```diff
-     }
-   },
-   43830: (FF, cF, IF) => {
-     IF.d(cF, {
-       e: () => AF,
-       f: () => sF
-     });
-     const KF = new WeakMap;
- 
-     function sF(FF) {
-       const cF = FF.getVertexBuffers();
-       if (!cF) return null;
-       let IF = KF.get(FF);
-       if (IF) {
-         let FF = !1;
-         for (const KF in cF)
- ... (19 more removed lines; see GitHub link above)
+       static async DumpDataAsync(bb, Lb, Qb) {
+         throw (0, mb.h)("DumpTools")
```

#### 75. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L2297-L2325` → after: `L368-L393`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L368-L393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/323.js#L368-L393) · [Before (L2297-L2325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/323.js#L2297-L2325)

```diff
-       return IF
-     }
- 
-     function AF(FF, cF) {
-       cF.forEach(((cF, IF) => {
-         const KF = `vp_${IF}_info`;
-         FF.setFloat4(KF, cF.offset, cF.stride, cF.type, cF.normalized ? 1 : 0)
-       }))
-     }
-   },
-   43789: (FF, cF, IF) => {
-     IF.d(cF, {
-       c: () => iF,
-       g: () => bF
-     });
-     var KF = IF(43459),
- ... (13 more removed lines; see GitHub link above)
+       static _IsOffScreenCanvas(bb) {
+         return void 0 !== bb.convertToBlob
+       }
+       static ToBlob(bb, Lb) {
+         let Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "image/png",
+           Vb = arguments.length > 3 ? arguments[3] : void 0;
+         Yb._IsOffScreenCanvas(bb) || bb.toBlob || (bb.toBlob = function(bb, Lb, Qb) {
+           setTimeout((() => {
+             const Yb = atob(this.toDataURL(Lb, Qb).split(",")[1]),
+               Vb = Yb.length,
+               Hb = new Uint8Array(Vb);
+             for (let bb = 0; bb < Vb; bb++) Hb[bb] = Yb.charCodeAt(bb);
+             bb(new Blob([Hb]))
+           }))
+         }), Yb._IsOffScreenCanvas(bb) ? bb.convertToBlob({
+           type: Qb,
+ ... (10 more added lines; see GitHub link above)
```

#### 76. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L2328-L2333` → after: `L405-L423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L405-L423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/323.js#L405-L423) · [Before (L2328-L2333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/323.js#L2328-L2333)

```diff
-         static extractMinAndMax(FF, cF, IF, KF, sF, AF) {
-           for (let uF = cF, iF = cF * KF; uF < cF + IF; uF++, iF += KF) {
-             const cF = FF[iF],
-               IF = FF[iF + 1],
-               KF = FF[iF + 2];
-             sF.minimizeInPlaceFromFloats(cF, IF, KF), AF.maximizeInPlaceFromFloats(cF, IF, KF)
+       }
+       static EncodeScreenshotCanvasData(bb, Lb) {
+         let Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "image/png",
+           Vb = arguments.length > 3 ? arguments[3] : void 0,
+           Hb = arguments.length > 4 ? arguments[4] : void 0;
+         if ("string" !== typeof Vb && Lb) {
+           if (Lb) {
+             if (Yb._IsOffScreenCanvas(bb)) return void bb.convertToBlob({
+               type: Qb,
+               quality: Hb
+             }).then((bb => {
+               const Qb = new FileReader;
+               Qb.readAsDataURL(bb), Qb.onloadend = () => {
+                 const bb = Qb.result;
+                 Lb(bb)
+               }
+ ... (3 more added lines; see GitHub link above)
```

#### 77. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L2335-L2377` → after: `L425-L427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR425) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L425-L427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/323.js#L425-L427) · [Before (L2335-L2377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/323.js#L2335-L2377)

```diff
-         }
-       }, (() => {
-         const uF = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
-         cF = [AF.f.filter((function() {
-           return !Array.isArray(arguments.length <= 0 ? void 0 : arguments[0]) && !Array.isArray(arguments.length <= 1 ? void 0 : arguments[1])
-         }))], IF = [AF.f.filter((function() {
-           return !Array.isArray(arguments.length <= 0 ? void 0 : arguments[0])
-         }))], (0, KF.f)(FF, null, cF, {
-           kind: "method",
-           name: "extractMinAndMaxIndexed",
-           static: !0,
-           private: !1,
-           access: {
-             has: FF => "extractMinAndMaxIndexed" in FF,
-             get: FF => FF.extractMinAndMaxIndexed
-           },
- ... (27 more removed lines; see GitHub link above)
+         } else this.ToBlob(bb, (function(bb) {
+           bb && Yb.DownloadBlob(bb, Vb), Lb && Lb("")
+         }), Qb, Hb)
```

#### 78. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L2379-L2388` → after: `L429-L435`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L429-L435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/323.js#L429-L435) · [Before (L2379-L2388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/323.js#L2379-L2388)

```diff
-     }
- 
-     function bF(FF, cF, IF) {
-       let KF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
-         AF = arguments.length > 4 ? arguments[4] : void 0;
-       const iF = new sF.o(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE),
-         bF = new sF.o(-Number.MAX_VALUE, -Number.MAX_VALUE, -Number.MAX_VALUE);
-       return AF || (AF = 3), uF.extractMinAndMax(FF, cF, IF, AF, iF, bF), KF && (iF.x -= iF.x * KF.x + KF.y, iF.y -= iF.y * KF.x + KF.y, iF.z -= iF.z * KF.x + KF.y, bF.x += bF.x * KF.x + KF.y, bF.y += bF.y * KF.x + KF.y, bF.z += bF.z * KF.x + KF.y), {
-         minimum: iF,
-         maximum: bF
+       static Download(bb, Lb) {
+         if ("undefined" === typeof URL) return;
+         const Qb = window.URL.createObjectURL(bb),
+           Yb = document.createElement("a");
+         document.body.appendChild(Yb), Yb.style.display = "none", Yb.href = Qb, Yb.download = Lb, Yb.addEventListener("click", (() => {
+           Yb.parentElement && Yb.parentElement.removeChild(Yb)
+         })), Yb.click(), window.URL.revokeObjectURL(Qb)
```

#### 79. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L2390-L2405` → after: `L437-L438`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR437) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L437-L438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/323.js#L437-L438) · [Before (L2390-L2405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/323.js#L2390-L2405)

```diff
-     }
-   },
-   43762: (FF, cF, IF) => {
-     IF.d(cF, {
-       e: () => rF
-     });
-     var KF, sF = IF(43592),
-       AF = IF(43767),
-       uF = IF(43773),
-       iF = IF(43789),
-       bF = IF(43796),
-       oF = IF(43351);
-     class rF {
-       get materialDefines() {
-         const FF = this._mainDrawWrapperOverride ? this._mainDrawWrapperOverride.defines : this._getDrawWrapper()?.defines;
-         return "string" === typeof FF ? null : FF
+       static BackCompatCameraNoPreventDefault(bb) {
+         return "boolean" === typeof bb[0] ? bb[0] : "boolean" === typeof bb[1] && bb[1]
```

#### 80. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L2407-L2408` → after: `L440-L441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L440-L441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/323.js#L440-L441) · [Before (L2407-L2408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/323.js#L2407-L2408)

```diff
-       set materialDefines(FF) {
-         (this._mainDrawWrapperOverride ?? this._getDrawWrapper(void 0, !0)).defines = FF
+       static CreateScreenshot(bb, Lb, Qb, Yb) {
+         throw (0, mb.h)("ScreenshotTools")
```

#### 81. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L2410-L2414` → after: `L443-L444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L443-L444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/323.js#L443-L444) · [Before (L2410-L2414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/323.js#L2410-L2414)

```diff
-       _getDrawWrapper(FF) {
-         let cF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-         FF = FF ?? this._engine.currentRenderPassId;
-         let IF = this._drawWrappers[FF];
-         return !IF && cF && (this._drawWrappers[FF] = IF = new bF.e(this._mesh.vN().gY())), IF
+       static async CreateScreenshotAsync(bb, Lb, Qb) {
+         throw (0, mb.h)("ScreenshotTools")
```

#### 82. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L2416-L2418` → after: `L446-L447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR446) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L446-L447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/323.js#L446-L447) · [Before (L2416-L2418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/323.js#L2416-L2418)

```diff
-       _removeDrawWrapper(FF) {
-         let cF = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
-         (!(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1]) && this._drawWrappers[FF]?.dispose(cF), this._drawWrappers[FF] = void 0
+       static CreateScreenshotUsingRenderTarget(bb, Lb, Qb, Yb) {
+         throw (0, mb.h)("ScreenshotTools")
```

#### 83. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L2420-L2421` → after: `L449-L450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR449) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L449-L450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/323.js#L449-L450) · [Before (L2420-L2421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/323.js#L2420-L2421)

```diff
-       get effect() {
-         return this._mainDrawWrapperOverride ? this._mainDrawWrapperOverride.effect : this._getDrawWrapper()?.effect ?? null
+       static async CreateScreenshotUsingRenderTargetAsync(bb, Lb, Qb) {
+         throw (0, mb.h)("ScreenshotTools")
```

#### 84. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L2423-L2424` → after: `L452-L453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L452-L453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/323.js#L452-L453) · [Before (L2423-L2424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/323.js#L2423-L2424)

```diff
-       get _drawWrapper() {
-         return this._mainDrawWrapperOverride ?? this._getDrawWrapper(void 0, !0)
+       static RandomId() {
+         return (0, Tb.b)()
```

#### 85. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L2426-L2427` → after: `L455-L456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR455) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L455-L456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/323.js#L455-L456) · [Before (L2426-L2427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/323.js#L2426-L2427)

```diff
-       get _drawWrapperOverride() {
-         return this._mainDrawWrapperOverride
+       static IsBase64(bb) {
+         return (0, wb.g)(bb)
```

#### 86. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L2429-L2430` → after: `L458-L459`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L458-L459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/323.js#L458-L459) · [Before (L2429-L2430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/323.js#L2429-L2430)

```diff
-       _setMainDrawWrapperOverride(FF) {
-         this._mainDrawWrapperOverride = FF
+       static DecodeBase64(bb) {
+         return (0, wb.b)(bb)
```

#### 87. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L2432-L2437` → after: `L461-L462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR461) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L461-L462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/323.js#L461-L462) · [Before (L2432-L2437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/323.js#L2432-L2437)

```diff
-       setEffect(FF) {
-         let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
-           IF = arguments.length > 2 ? arguments[2] : void 0,
-           KF = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
-         const sF = this._drawWrapper;
-         sF.setEffect(FF, cF, KF), void 0 !== IF && (sF.materialContext = IF), FF || (sF.defines = null, sF.materialContext = void 0)
+       static get errorsCount() {
+         return Sb.d.errorsCount
```

#### 88. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L2439-L2445` → after: `L464-L465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L464-L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/323.js#L464-L465) · [Before (L2439-L2445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/323.js#L2439-L2445)

```diff
-       resetDrawCache(FF) {
-         let cF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-         if (this._drawWrappers) {
-           if (void 0 !== FF) return void this._removeDrawWrapper(FF, !0, cF);
-           for (const FF of this._drawWrappers) FF?.dispose(cF)
-         }
-         this._drawWrappers = []
+       static Log(bb) {
+         Sb.d.Log(bb)
```

#### 89. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L2447-L2448` → after: `L467-L468`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L467-L468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/323.js#L467-L468) · [Before (L2447-L2448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/323.js#L2447-L2448)

```diff
-       static AddToMesh(FF, cF, IF, KF, sF, AF, uF) {
-         return new rF(FF, cF, IF, KF, sF, AF, uF, !(arguments.length > 7 && void 0 !== arguments[7]) || arguments[7])
+       static Warn(bb) {
+         Sb.d.Warn(bb)
```

#### 90. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L2450-L2453` → after: `L470-L471`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR470) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L470-L471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/323.js#L470-L471) · [Before (L2450-L2453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/323.js#L2450-L2453)

```diff
-       constructor(FF, cF, IF, KF, sF, AF, uF) {
-         let iF = !(arguments.length > 7 && void 0 !== arguments[7]) || arguments[7],
-           bF = !(arguments.length > 8 && void 0 !== arguments[8]) || arguments[8];
-         this.materialIndex = FF, this.verticesStart = cF, this.verticesCount = IF, this.indexStart = KF, this.indexCount = sF, this._mainDrawWrapperOverride = null, this._linesIndexCount = 0, this._linesIndexBuffer = null, this._lastColliderWorldVertices = null, this._lastCollide … [truncated]
+       static Error(bb) {
+         Sb.d.Error(bb)
```

#### 91. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L2455-L2456` → after: `L473-L474`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L473-L474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/323.js#L473-L474) · [Before (L2455-L2456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/323.js#L2455-L2456)

```diff
-       get IsGlobal() {
-         return 0 === this.verticesStart && this.verticesCount === this._mesh.getTotalVertices() && 0 === this.indexStart && this.indexCount === this._mesh.getTotalIndices()
+       static get LogCache() {
+         return Sb.d.LogCache
```

#### 92. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L2458-L2459` → after: `L476-L477`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR476) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L476-L477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/323.js#L476-L477) · [Before (L2458-L2459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/323.js#L2458-L2459)

```diff
-       iW() {
-         return this.IsGlobal || this._mesh.hasThinInstances ? this._mesh.iW() : this._boundingInfo
+       static ClearLogCache() {
+         Sb.d.ClearLogCache()
```

#### 93. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L2461-L2462` → after: `L479-L480`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR479) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L479-L480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/323.js#L479-L480) · [Before (L2461-L2462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/323.js#L2461-L2462)

```diff
-       setBoundingInfo(FF) {
-         return this._boundingInfo = FF, this
+       static set LogLevels(bb) {
+         Sb.d.LogLevels = bb
```

#### 94. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L2464-L2465` → after: `L482-L483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L482-L483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/323.js#L482-L483) · [Before (L2464-L2465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/323.js#L2464-L2465)

```diff
-       getMesh() {
-         return this._mesh
+       static set PerformanceLogLevel(bb) {
+         (bb & Yb.PerformanceUserMarkLogLevel) !== Yb.PerformanceUserMarkLogLevel ? (bb & Yb.PerformanceConsoleLogLevel) !== Yb.PerformanceConsoleLogLevel ? (Yb.StartPerformanceCounter = Yb._StartPerformanceCounterDisabled, Yb.EndPerformanceCounter = Yb._EndPerformanceCounterDisab … [truncated]
```

#### 95. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L2467-L2468` → after: `L485-L493`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR485) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L485-L493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/323.js#L485-L493) · [Before (L2467-L2468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/323.js#L2467-L2468)

```diff
-       getRenderingMesh() {
-         return this._renderingMesh
+       static _StartPerformanceCounterDisabled(bb, Lb) {}
+       static _EndPerformanceCounterDisabled(bb, Lb) {}
+       static _StartUserMark(bb) {
+         let Lb = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
+         if (!Yb._Performance) {
+           if (!(0, Hb.g)()) return;
+           Yb._Performance = window.performance
+         }
+         Lb && Yb._Performance.mark && Yb._Performance.mark(bb + "-Begin")
```

#### 96. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L2470-L2471` → after: `L495-L496`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR495) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L495-L496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/323.js#L495-L496) · [Before (L2470-L2471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/323.js#L2470-L2471)

```diff
-       getReplacementMesh() {
-         return this._mesh._internalAbstractMeshDataInfo._actAsRegularMesh ? this._mesh : null
+       static _EndUserMark(bb) {
+         (!(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1]) && Yb._Performance.mark && (Yb._Performance.mark(bb + "-End"), Yb._Performance.measure(bb, bb + "-Begin", bb + "-End"))
```

#### 97. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L2473-L2475` → after: `L498-L500`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L498-L500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/323.js#L498-L500) · [Before (L2473-L2475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/323.js#L2473-L2475)

```diff
-       getEffectiveMesh() {
-         const FF = this._mesh._internalAbstractMeshDataInfo._actAsRegularMesh ? this._mesh : null;
-         return FF || this._renderingMesh
+       static _StartPerformanceConsole(bb) {
+         let Lb = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
+         Lb && (Yb._StartUserMark(bb, Lb), console.time && console.time(bb))
```

#### 98. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L2477-L2485` → after: `L502-L504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR502) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L502-L504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/323.js#L502-L504) · [Before (L2477-L2485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/323.js#L2477-L2485)

```diff
-       Kz() {
-         let FF = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
-         const cF = this._renderingMesh.getMaterialForRenderPass(this._engine.currentRenderPassId) ?? this._renderingMesh.material;
-         if (!cF) return FF && this._mesh.vN()._hasDefaultMaterial ? this._mesh.vN().defaultMaterial : null;
-         if (this._isMultiMaterial(cF)) {
-           const FF = cF.getSubMaterial(this.materialIndex);
-           return this._currentMaterial !== FF && (this._currentMaterial = FF, this.resetDrawCache()), FF
-         }
-         return cF
+       static _EndPerformanceConsole(bb) {
+         let Lb = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
+         Lb && (Yb._EndUserMark(bb, Lb), console.timeEnd(bb))
```

#### 99. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L2487-L2500` → after: `L506-L511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR506) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L506-L511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/323.js#L506-L511) · [Before (L2487-L2500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/323.js#L2487-L2500)

```diff
-       _isMultiMaterial(FF) {
-         return void 0 !== FF.getSubMaterial
-       }
-       refreshBoundingInfo() {
-         let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
-         if (this._lastColliderWorldVertices = null, this.IsGlobal || !this._renderingMesh || !this._renderingMesh.geometry) return this;
-         if (FF || (FF = this._renderingMesh.getVerticesData(sF.o.PositionKind)), !FF) return this._boundingInfo = this._mesh.iW(), this;
-         const cF = this._renderingMesh.MuF();
-         let IF;
-         if (0 === this.indexStart && this.indexCount === cF.length) {
-           const FF = this._renderingMesh.iW();
-           IF = {
-             minimum: FF.minimum.clone(),
-             maximum: FF.maximum.clone()
+       static _StartMarkNative(bb) {
+         if ((!(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1]) && _native?.startPerformanceCounter)
+           if (Yb._NativePerformanceCounterHandles.has(bb)) Yb.Warn(`Performance counter with name ${bb} is already started.`);
+           else {
+             const Lb = _native.startPerformanceCounter(bb);
+             Yb._NativePerformanceCounterHandles.set(bb, Lb)
```

#### 100. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L2566-L2572` → after: `L514-L517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR514) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L514-L517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/323.js#L514-L517) · [Before (L2566-L2572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/323.js#L2566-L2572)

```diff
-       _intersectUnIndexedLines(FF, cF, IF, KF, sF) {
-         let uF = null;
-         for (let iF = this.verticesStart; iF < this.verticesStart + this.verticesCount; iF += 2) {
-           const IF = cF[iF],
-             bF = cF[iF + 1],
-             oF = FF.intersectionSegment(IF, bF, KF);
-           if (!(oF < 0) && ((sF || !uF || oF < uF.distance) && (uF = new AF.d(null, null, oF), uF.faceId = iF / 2, sF))) break
+       static _EndMarkNative(bb) {
+         if ((!(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1]) && _native?.endPerformanceCounter) {
+           const Lb = Yb._NativePerformanceCounterHandles.get(bb);
+           Lb ? (_native.endPerformanceCounter(Lb), Yb._NativePerformanceCounterHandles.delete(bb)) : Yb.Warn(`Performance counter with name ${bb} was not started.`)
```

#### 101. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L2576-L2596` → after: `L520-L529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L520-L529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/323.js#L520-L529) · [Before (L2576-L2596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/323.js#L2576-L2596)

```diff
-       _intersectTriangles(FF, cF, IF, KF, sF, AF, uF) {
-         let iF = null,
-           bF = -1;
-         for (let oF = this.indexStart; oF < this.indexStart + this.indexCount - (3 - KF); oF += KF) {
-           bF++;
-           const KF = IF[oF],
-             rF = IF[oF + 1],
-             GF = IF[oF + 2];
-           if (sF && 4294967295 === GF) {
-             oF += 2;
-             continue
-           }
-           const kF = cF[KF],
-             QF = cF[rF],
-             YF = cF[GF];
-           if (!kF || !QF || !YF) continue;
- ... (5 more removed lines; see GitHub link above)
+       static get Now() {
+         return fb.b.Now
+       }
+       static GetClassName(bb) {
+         let Lb = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
+           Qb = null;
+         if (!Lb && bb.getClassName) Qb = bb.getClassName();
+         else {
+           if (bb instanceof Object) {
+             Qb = (Lb ? bb : Object.getPrototypeOf(bb)).constructor.__bjsclassName__
```

#### 102. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L2601-L2611` → after: `L535-L548`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR535) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L535-L548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/323.js#L535-L548) · [Before (L2601-L2611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/323.js#L2601-L2611)

```diff
-       _intersectUnIndexedTriangles(FF, cF, IF, KF, sF) {
-         let AF = null;
-         for (let uF = this.verticesStart; uF < this.verticesStart + this.verticesCount; uF += 3) {
-           const IF = cF[uF],
-             iF = cF[uF + 1],
-             bF = cF[uF + 2];
-           if (sF && !sF(IF, iF, bF, FF, -1, -1, -1)) continue;
-           const oF = FF.intersectsTriangle(IF, iF, bF);
-           if (oF) {
-             if (oF.distance < 0) continue;
-             if ((KF || !AF || oF.distance < AF.distance) && (AF = oF, AF.faceId = uF / 3, KF)) break
+       static First(bb, Lb) {
+         for (const Qb of bb)
+           if (Lb(Qb)) return Qb;
+         return null
+       }
+       static getFullClassName(bb) {
+         let Lb = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
+           Qb = null,
+           Yb = null;
+         if (!Lb && bb.getClassName) Qb = bb.getClassName();
+         else {
+           if (bb instanceof Object) {
+             const Vb = Lb ? bb : Object.getPrototypeOf(bb);
+             Qb = Vb.constructor.__bjsclassName__, Yb = Vb.constructor.__bjsmoduleName__
```

#### 103. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L2614` → after: `L552`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR552) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/323.js#L552) · [Before (L2614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/323.js#L2614)

```diff
-         return AF
+         return Qb ? (null != Yb ? Yb + "." : "") + Qb : null
```

#### 104. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L2616-L2617` → after: `L554-L559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR554) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L554-L559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/323.js#L554-L559) · [Before (L2616-L2617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/323.js#L2616-L2617)

```diff
-       _rebuild() {
-         this._linesIndexBuffer && (this._linesIndexBuffer = null)
+       static async DelayAsync(bb) {
+         await new Promise((Lb => {
+           setTimeout((() => {
+             Lb()
+           }), bb)
+         }))
```

#### 105. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L2619-L2626` → after: `L561-L562`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR561) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L561-L562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/323.js#L561-L562) · [Before (L2619-L2626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/323.js#L2619-L2626)

```diff
-       clone(FF, cF) {
-         const IF = new rF(this.materialIndex, this.verticesStart, this.verticesCount, this.indexStart, this.indexCount, FF, cF, !1);
-         if (!this.IsGlobal) {
-           const FF = this.iW();
-           if (!FF) return IF;
-           IF._boundingInfo = new uF.d(FF.minimum, FF.maximum)
-         }
-         return IF
+       static IsSafari() {
+         return !!(0, Hb.f)() && /^((?!chrome|android).)*safari/i.test(navigator.userAgent)
```

#### 106. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L2628-L2646` → after: `L564-L606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR564) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L564-L606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/323.js#L564-L606) · [Before (L2628-L2646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/323.js#L2628-L2646)

```diff
-       dispose() {
-         let FF = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-         this._linesIndexBuffer && (this._mesh.vN().gY()._releaseBuffer(this._linesIndexBuffer), this._linesIndexBuffer = null);
-         const cF = this._mesh.dL.indexOf(this);
-         this._mesh.dL.splice(cF, 1), this.resetDrawCache(void 0, FF)
-       }
-       getClassName() {
-         return "SubMesh"
-       }
-       static CreateFromIndices(FF, cF, IF, KF, sF) {
-         let AF = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
-           uF = Number.MAX_VALUE,
-           iF = -Number.MAX_VALUE;
-         const bF = (sF || KF).MuF();
-         for (let oF = cF; oF < cF + IF; oF++) {
-           const FF = bF[oF];
- ... (3 more removed lines; see GitHub link above)
+     }
+ 
+     function ab(bb, Lb) {
+       return Qb => {
+         Qb.__bjsclassName__ = bb, Qb.__bjsmoduleName__ = null != Lb ? Lb : null
+       }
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
+ ... (27 more added lines; see GitHub link above)
```

#### 107. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L2648` → after: `L608-L613`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L608-L613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/323.js#L608-L613) · [Before (L2648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/323.js#L2648)

```diff
-     }(KF = rF.prototype).projectToRef ?? (KF.projectToRef = (0, oF.h)("SubMesh", "projectToRef"))
+     }
+     let Nb = !1;
+ 
+     function sb() {
+       Nb || (Nb = !0, ib.Mix = kb.l, ib.IsExponentOfTwo = kb.i, Fb.e.FallbackTexture = "data:image/jpg;base64,/9j/4AAQSkZJRgABAQEAYABgAAD/4QBmRXhpZgAATU0AKgAAAAgABAEaAAUAAAABAAAAPgEbAAUAAAABAAAARgEoAAMAAAABAAIAAAExAAIAAAAQAAAATgAAAAAAAABgAAAAAQAAAGAAAAABcGFpbnQubmV0IDQuMC41AP/bAE … [truncated]
+     }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/324.js` (tjvbl.ddc90569 → c6caxy.bad429cd)

- **File**: `bundles/preprod.bloxd.io/chunks/js/324.js` (70 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05)

#### 1. `bundles/preprod.bloxd.io/chunks/js/324.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/324.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/324.js#L4)

```diff
-   56429: (FF, cF, IF) => {
+   44625: (bb, Lb, Qb) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/324.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/324.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/324.js#L6)

```diff
-       c: () => KF
+       d: () => Yb
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/324.js` (Changed code · before: `L8-L9` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/324.js#L8) · [Before (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/324.js#L8-L9)

```diff
-     class KF {}
-     KF.AUTOSAMPLERSUFFIX = "Sampler", KF.DISABLEUA = "#define DISABLE_UNIFORMITY_ANALYSIS", KF.ALPHA_DISABLE = 0, KF.ALPHA_ADD = 1, KF.ALPHA_COMBINE = 2, KF.ALPHA_SUBTRACT = 3, KF.ALPHA_MULTIPLY = 4, KF.ALPHA_MAXIMIZED = 5, KF.ALPHA_ONEONE = 6, KF.ALPHA_PREMULTIPLIED = 7, KF.ALPH … [truncated]
+     let Yb = !1
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/324.js` (Changed code · before: `L11` → after: `L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05) · [After (L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/324.js#L10) · [Before (L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/324.js#L11)

```diff
-   56401: (FF, cF, IF) => {
+   44180: (bb, Lb, Qb) => {
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/324.js` (Changed code · before: `L13` → after: `L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05R12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05) · [After (L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/324.js#L12) · [Before (L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/324.js#L13)

```diff
-       d: () => bF
+       e: () => Gb
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/324.js` (Changed code · before: `L15-L19` → after: `L14-L96`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05R14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05) · [After (L14-L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/324.js#L14-L96) · [Before (L15-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/324.js#L15-L19)

```diff
-     var KF = IF(43459),
-       sF = IF(43467),
-       AF = IF(40071),
-       uF = IF(43715),
-       iF = IF(43678);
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

#### 7. `bundles/preprod.bloxd.io/chunks/js/324.js` (Changed code · before: `L22` → after: `L99-L129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05R99) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05) · [After (L99-L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/324.js#L99-L129) · [Before (L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/324.js#L22)

```diff
-       let cF, IF, bF, oF, rF = uF.c,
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

#### 8. `bundles/preprod.bloxd.io/chunks/js/324.js` (Changed code · before: `L25-L26` → after: `L132-L209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05R132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05) · [After (L132-L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/324.js#L132-L209) · [Before (L25-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/324.js#L25-L26)

```diff
-         constructor() {
-           super(...arguments), this._position = (0, KF.h)(this, GF), this._needProjectionMatrixCompute = !0, this._viewMatrix = AF.e.Identity(), this._projectionMatrix = AF.e.Identity()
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
+ ... (62 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/324.js` (Changed code · before: `L28-L29` → after: `L211-L212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05R211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05) · [After (L211-L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/324.js#L211-L212) · [Before (L28-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/324.js#L28-L29)

```diff
-         _setPosition(FF) {
-           this._position = FF
+         set lodGenerationOffset(bb) {
+           this._texture && (this._texture._lodGenerationOffset = bb)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/324.js` (Changed code · before: `L31-L32` → after: `L214-L215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05R214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05) · [After (L214-L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/324.js#L214-L215) · [Before (L31-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/324.js#L31-L32)

```diff
-         get position() {
-           return this._position
+         get lodGenerationScale() {
+           return this._texture ? this._texture._lodGenerationScale : 0
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/324.js` (Changed code · before: `L34-L35` → after: `L217-L218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05R217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05) · [After (L217-L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/324.js#L217-L218) · [Before (L34-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/324.js#L34-L35)

```diff
-         set position(FF) {
-           this._setPosition(FF)
+         set lodGenerationScale(bb) {
+           this._texture && (this._texture._lodGenerationScale = bb)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/324.js` (Changed code · before: `L37-L38` → after: `L220-L221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05R220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05) · [After (L220-L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/324.js#L220-L221) · [Before (L37-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/324.js#L37-L38)

```diff
-         _setDirection(FF) {
-           this._direction = FF
+         get linearSpecularLOD() {
+           return !!this._texture && this._texture._linearSpecularLOD
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/324.js` (Changed code · before: `L40-L41` → after: `L223-L224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05R223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05) · [After (L223-L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/324.js#L223-L224) · [Before (L40-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/324.js#L40-L41)

```diff
-         get direction() {
-           return this._direction
+         set linearSpecularLOD(bb) {
+           this._texture && (this._texture._linearSpecularLOD = bb)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/324.js` (Changed code · before: `L43-L44` → after: `L226-L227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05R226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05) · [After (L226-L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/324.js#L226-L227) · [Before (L43-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/324.js#L43-L44)

```diff
-         set direction(FF) {
-           this._setDirection(FF)
+         get irradianceTexture() {
+           return this._texture ? this._texture._irradianceTexture : null
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/324.js` (Changed code · before: `L46-L47` → after: `L229-L230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05R229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05) · [After (L229-L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/324.js#L229-L230) · [Before (L46-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/324.js#L46-L47)

```diff
-         get shadowMinZ() {
-           return this._shadowMinZ
+         set irradianceTexture(bb) {
+           this._texture && (this._texture._irradianceTexture = bb)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/324.js` (Changed code · before: `L49-L50` → after: `L232-L233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05R232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05) · [After (L232-L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/324.js#L232-L233) · [Before (L49-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/324.js#L49-L50)

```diff
-         set shadowMinZ(FF) {
-           this._shadowMinZ = FF, this.forceProjectionMatrixCompute()
+         get uid() {
+           return this._uid || (this._uid = (0, fb.b)()), this._uid
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/324.js` (Changed code · before: `L52-L53` → after: `L235-L236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05R235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05) · [After (L235-L236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/324.js#L235-L236) · [Before (L52-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/324.js#L52-L53)

```diff
-         get shadowMaxZ() {
-           return this._shadowMaxZ
+         toString() {
+           return this.name
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/324.js` (Changed code · before: `L55-L56` → after: `L238-L239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05R238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05) · [After (L238-L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/324.js#L238-L239) · [Before (L55-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/324.js#L55-L56)

```diff
-         set shadowMaxZ(FF) {
-           this._shadowMaxZ = FF, this.forceProjectionMatrixCompute()
+         getClassName() {
+           return "BaseTexture"
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/324.js` (Changed code · before: `L58-L59` → after: `L241-L242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05R241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05) · [After (L241-L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/324.js#L241-L242) · [Before (L58-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/324.js#L58-L59)

```diff
-         computeTransformedInformation() {
-           return !(!this.parent || !this.parent.getWorldMatrix) && (this.transformedPosition || (this.transformedPosition = AF.o.Zero()), AF.o.TransformCoordinatesToRef(this.position, this.parent.getWorldMatrix(), this.transformedPosition), this.direction && (this.transformedDire … [truncated]
+         set onDispose(bb) {
+           this._onDisposeObserver && this.x_.remove(this._onDisposeObserver), this._onDisposeObserver = this.x_.add(bb)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/324.js` (Changed code · before: `L61-L62` → after: `L244-L245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05R244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05) · [After (L244-L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/324.js#L244-L245) · [Before (L61-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/324.js#L61-L62)

```diff
-         getDepthScale() {
-           return 50
+         get isBlocking() {
+           return !0
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/324.js` (Changed code · before: `L64-L65` → after: `L247-L248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05R247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05) · [After (L247-L248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/324.js#L247-L248) · [Before (L64-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/324.js#L64-L65)

```diff
-         getShadowDirection(FF) {
-           return this.transformedDirection ? this.transformedDirection : this.direction
+         get loadingError() {
+           return this._loadingError
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/324.js` (Changed code · before: `L67-L68` → after: `L250-L251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05R250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05) · [After (L250-L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/324.js#L250-L251) · [Before (L67-L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/324.js#L67-L68)

```diff
-         getAbsolutePosition() {
-           return this.transformedPosition ? this.transformedPosition : this.position
+         get errorObject() {
+           return this._errorObject
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/324.js` (Changed code · before: `L70-L71` → after: `L253-L255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05R253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05) · [After (L253-L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/324.js#L253-L255) · [Before (L70-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/324.js#L70-L71)

```diff
-         setDirectionToTarget(FF) {
-           return this.direction = AF.o.Normalize(FF.subtract(this.position)), this.direction
+         constructor(Lb) {
+           let Qb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
+           super(null), this.uniqueId = ((0, Yb.l)(this, Ob), (0, Yb.l)(this, Bb, void 0)), this.name = ((0, Yb.l)(this, hb), (0, Yb.l)(this, tb, void 0)), this.displayName = ((0, Yb.l)(this, Cb), (0, Yb.l)(this, qb, void 0)), this.metadata = ((0, Yb.l)(this, ub), (0, Yb.l)(this,  … [truncated]
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/324.js` (Changed code · before: `L73-L77` → after: `L257-L258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05R257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05) · [After (L257-L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/324.js#L257-L258) · [Before (L73-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/324.js#L73-L77)

```diff
-         getRotation() {
-           this.direction.normalize();
-           const FF = AF.o.Cross(this.direction, iF.d.Y),
-             cF = AF.o.Cross(FF, this.direction);
-           return AF.o.RotationFromAxis(FF, cF, this.direction)
+         N_() {
+           return this._scene
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/324.js` (Changed code · before: `L79` → after: `L260-L276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05R260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05) · [After (L260-L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/324.js#L260-L276) · [Before (L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/324.js#L79)

```diff
-         needCube() {
+         _getEngine() {
+           return this._engine
+         }
+         getTextureMatrix() {
+           return Sb.c.IdentityReadOnly
+         }
+         getReflectionTextureMatrix() {
+           return Sb.c.IdentityReadOnly
+         }
+         getRefractionTextureMatrix() {
+           return this.getReflectionTextureMatrix()
+         }
+         isReadyOrNotBlocking() {
+           return !this.isBlocking || this.isReady() || this.loadingError
+         }
+         scale(bb) {}
+ ... (1 more added lines; see GitHub link above)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/324.js` (Changed code · before: `L82-L83` → after: `L279-L295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05R279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05) · [After (L279-L295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/324.js#L279-L295) · [Before (L82-L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/324.js#L82-L83)

```diff
-         needProjectionMatrixCompute() {
-           return this._needProjectionMatrixCompute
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
+         }
+         _rebuild() {}
+         clone() {
+           return null
+         }
+         get textureType() {
+ ... (1 more added lines; see GitHub link above)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/324.js` (Changed code · before: `L85-L86` → after: `L297-L298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05R297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05) · [After (L297-L298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/324.js#L297-L298) · [Before (L85-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/324.js#L85-L86)

```diff
-         forceProjectionMatrixCompute() {
-           this._needProjectionMatrixCompute = !0
+         get textureFormat() {
+           return this._texture && void 0 !== this._texture.format ? this._texture.format : 5
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/324.js` (Changed code · before: `L88-L89` → after: `L300-L302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05R300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05) · [After (L300-L302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/324.js#L300-L302) · [Before (L88-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/324.js#L88-L89)

```diff
-         _initCache() {
-           super._initCache(), this._cache.position = AF.o.Zero()
+         _markAllSubMeshesAsTexturesDirty() {
+           const bb = this.N_();
+           bb && bb.markAllMaterialsAsDirty(1)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/324.js` (Changed code · before: `L91-L92` → after: `L304-L325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05R304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05) · [After (L304-L325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/324.js#L304-L325) · [Before (L91-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/324.js#L91-L92)

```diff
-         _isSynchronized() {
-           return !!this._cache.position.equals(this.position)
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

#### 30. `bundles/preprod.bloxd.io/chunks/js/324.js` (Changed code · before: `L94-L95` → after: `L327-L344`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05R327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05) · [After (L327-L344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/324.js#L327-L344) · [Before (L94-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/324.js#L94-L95)

```diff
-         computeWorldMatrix(FF) {
-           return !FF && this.isSynchronized() ? (this._currentRenderId = this.vN().getRenderId(), this._worldMatrix) : (this._updateCache(), this._cache.position.vy(this.position), this._worldMatrix || (this._worldMatrix = AF.e.Identity()), AF.e.TranslationToRef(this.position.x,  … [truncated]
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
+ ... (2 more added lines; see GitHub link above)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/324.js` (Changed code · before: `L97-L98` → after: `L346-L347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05R346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05) · [After (L346-L347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/324.js#L346-L347) · [Before (L97-L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/324.js#L97-L98)

```diff
-         getDepthMinZ(FF) {
-           return void 0 !== this.shadowMinZ ? this.shadowMinZ : FF?.minZ || 0
+         get _lodTextureHigh() {
+           return this._texture ? this._texture._lodTextureHigh : null
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/324.js` (Changed code · before: `L100-L101` → after: `L349-L350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05R349) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05) · [After (L349-L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/324.js#L349-L350) · [Before (L100-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/324.js#L100-L101)

```diff
-         getDepthMaxZ(FF) {
-           return void 0 !== this.shadowMaxZ ? this.shadowMaxZ : FF?.maxZ || 1e4
+         get _lodTextureMid() {
+           return this._texture ? this._texture._lodTextureMid : null
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/324.js` (Changed code · before: `L103-L104` → after: `L352-L353`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05R352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05) · [After (L352-L353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/324.js#L352-L353) · [Before (L103-L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/324.js#L103-L104)

```diff
-         setShadowProjectionMatrix(FF, cF, IF) {
-           return this.customProjectionMatrixBuilder ? this.customProjectionMatrixBuilder(cF, IF, FF) : this._setDefaultShadowProjectionMatrix(FF, cF, IF), this
+         get _lodTextureLow() {
+           return this._texture ? this._texture._lodTextureLow : null
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/324.js` (Changed code · before: `L106-L107` → after: `L355-L364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05R355) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05) · [After (L355-L364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/324.js#L355-L364) · [Before (L106-L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/324.js#L106-L107)

```diff
-         _syncParentEnabledState() {
-           super._syncParentEnabledState(), this.parent && this.parent.getWorldMatrix || (this.transformedPosition = null, this.transformedDirection = null)
+         dispose() {
+           if (this._scene) {
+             this._scene.stopAnimation && this._scene.stopAnimation(this), this._scene.removePendingData(this);
+             const bb = this._scene.textures.indexOf(this);
+             if (bb >= 0 && this._scene.textures.splice(bb, 1), this._scene.onTextureRemovedObservable.notifyObservers(this), this._scene = null, this._parentContainer) {
+               const bb = this._parentContainer.textures.indexOf(this);
+               bb > -1 && this._parentContainer.textures.splice(bb, 1), this._parentContainer = null
+             }
+           }
+           this.x_.notifyObservers(this), this.x_.clear(), this.metadata = null, super.dispose()
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/324.js` (Changed code · before: `L109-L114` → after: `L366-L370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05R366) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05) · [After (L366-L370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/324.js#L366-L370) · [Before (L109-L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/324.js#L109-L114)

```diff
-         getViewMatrix(FF) {
-           const cF = AF.l.vY[0];
-           let IF = this.position;
-           this.computeTransformedInformation() && (IF = this.transformedPosition), AF.o.NormalizeToRef(this.getShadowDirection(FF), cF), 1 === Math.abs(AF.o.Dot(cF, AF.o.Up())) && (cF.z = 1e-13);
-           const KF = AF.l.vY[1];
-           return IF.addToRef(cF, KF), AF.e.LookAtLHToRef(IF, KF, AF.o.Up(), this._viewMatrix), this._viewMatrix
+         serialize() {
+           let bb = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
+           if (!this.name && !bb) return null;
+           const Lb = wb.b.Serialize(this);
+           return wb.b.AppendSerializedAnimations(this, Lb), Lb
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/324.js` (Changed code · before: `L116-L117` → after: `L372-L387`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05R372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05) · [After (L372-L387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/324.js#L372-L387) · [Before (L116-L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/324.js#L116-L117)

```diff
-         getProjectionMatrix(FF, cF) {
-           return this.setShadowProjectionMatrix(this._projectionMatrix, FF ?? this._viewMatrix, cF ?? []), this._projectionMatrix
+         static WhenAllReady(bb, Lb) {
+           let Qb = bb.length;
+           if (0 !== Qb)
+             for (let Yb = 0; Yb < bb.length; Yb++) {
+               const Vb = bb[Yb];
+               if (Vb.isReady()) 0 === --Qb && Lb();
+               else {
+                 const bb = Vb.onLoadObservable;
+                 bb ? bb.addOnce((() => {
+                   0 === --Qb && Lb()
+                 })) : 0 === --Qb && Lb()
+               }
+             } else Lb()
+         }
+         static _IsScene(bb) {
+           return "Scene" === bb.getClassName()
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/324.js` (Changed code · before: `L121` → after: `L391-L401`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05R391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05) · [After (L391-L401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/324.js#L391-L401) · [Before (L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/324.js#L121)

```diff
-         cF = [(0, sF.I)()], IF = [(0, sF.I)()], bF = [(0, sF.K)()], oF = [(0, sF.K)()], (0, KF.f)(FF, null, cF, {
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
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/324.js` (Changed code · before: `L123` → after: `L403`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05R403) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05) · [After (L403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/324.js#L403) · [Before (L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/324.js#L123)

```diff
-           name: "position",
+           name: "wrapV",
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/324.js` (Changed code · before: `L127-L128` → after: `L407-L408`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05R407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05) · [After (L407-L408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/324.js#L407-L408) · [Before (L127-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/324.js#L127-L128)

```diff
-             has: FF => "position" in FF,
-             get: FF => FF.position
+             has: bb => "wrapV" in bb,
+             get: bb => bb.wrapV
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/324.js` (Changed code · before: `L131` → after: `L411`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05R411) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05) · [After (L411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/324.js#L411) · [Before (L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/324.js#L131)

```diff
-         }, null, GF), (0, KF.f)(FF, null, IF, {
+         }, null, Ob), (0, Yb.i)(bb, null, zb, {
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/324.js` (Changed code · before: `L133` → after: `L413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05R413) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05) · [After (L413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/324.js#L413) · [Before (L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/324.js#L133)

```diff
-           name: "direction",
+           name: "isCube",
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/324.js` (Changed code · before: `L137-L138` → after: `L417-L418`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05R417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05) · [After (L417-L418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/324.js#L417-L418) · [Before (L137-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/324.js#L137-L138)

```diff
-             has: FF => "direction" in FF,
-             get: FF => FF.direction
+             has: bb => "isCube" in bb,
+             get: bb => bb.isCube
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/324.js` (Changed code · before: `L141` → after: `L421`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05R421) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05) · [After (L421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/324.js#L421) · [Before (L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/324.js#L141)

```diff
-         }, null, GF), (0, KF.f)(FF, null, bF, {
+         }, null, Ob), (0, Yb.i)(bb, null, Pb, {
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/324.js` (Changed code · before: `L143` → after: `L423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05R423) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05) · [After (L423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/324.js#L423) · [Before (L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/324.js#L143)

```diff
-           name: "shadowMinZ",
+           name: "is3D",
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/324.js` (Changed code · before: `L147-L148` → after: `L427-L428`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05R427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05) · [After (L427-L428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/324.js#L427-L428) · [Before (L147-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/324.js#L147-L148)

```diff
-             has: FF => "shadowMinZ" in FF,
-             get: FF => FF.shadowMinZ
+             has: bb => "is3D" in bb,
+             get: bb => bb.is3D
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/324.js` (Changed code · before: `L151` → after: `L431`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05R431) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05) · [After (L431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/324.js#L431) · [Before (L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/324.js#L151)

```diff
-         }, null, GF), (0, KF.f)(FF, null, oF, {
+         }, null, Ob), (0, Yb.i)(bb, null, gb, {
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/324.js` (Changed code · before: `L153` → after: `L433-L675`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05R433) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05) · [After (L433-L675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/324.js#L433-L675) · [Before (L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/324.js#L153)

```diff
-           name: "shadowMaxZ",
+           name: "is2DArray",
+           static: !1,
+           private: !1,
+           access: {
+             has: bb => "is2DArray" in bb,
+             get: bb => bb.is2DArray
+           },
+           metadata: Hb
+         }, null, Ob), (0, Yb.i)(bb, null, Jb, {
+           kind: "getter",
+           name: "gammaSpace",
+           static: !1,
+           private: !1,
+           access: {
+             has: bb => "gammaSpace" in bb,
+             get: bb => bb.gammaSpace
+ ... (227 more added lines; see GitHub link above)
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/324.js` (Changed code · before: `L157-L158` → after: `L679-L683`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05R679) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05) · [After (L679-L683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/324.js#L679-L683) · [Before (L157-L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/324.js#L157-L158)

```diff
-             has: FF => "shadowMaxZ" in FF,
-             get: FF => FF.shadowMaxZ
+             has: bb => "isRenderTarget" in bb,
+             get: bb => bb.isRenderTarget,
+             set: (bb, Lb) => {
+               bb.isRenderTarget = Lb
+             }
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/324.js` (Changed code · before: `L161` → after: `L686`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05R686) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05) · [After (L686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/324.js#L686) · [Before (L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/324.js#L161)

```diff
-         }, null, GF), AF && Object.defineProperty(FF, Symbol.metadata, {
+         }, wL, XL), Hb && Object.defineProperty(bb, Symbol.metadata, {
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/324.js` (Changed code · before: `L167-L168` → after: `L692-L694`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05R692) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05) · [After (L692-L694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/324.js#L692-L694) · [Before (L167-L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/324.js#L167-L168)

```diff
-       })(), FF
-     })()
+       })(), bb.DEFAULT_ANISOTROPIC_FILTERING_LEVEL = 4, bb
+     })();
+     (Fb = Gb.prototype).forceSphericalPolynomialsRecompute ?? (Fb.forceSphericalPolynomialsRecompute = (0, Xb.e)("BaseTexture", "forceSphericalPolynomialsRecompute")), Object.getOwnPropertyDescriptor(Gb.prototype, "sphericalPolynomial") || Object.defineProperty(Gb.prototype, "sph … [truncated]
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/324.js` (Changed code · before: `L170` → after: `L696`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05R696) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05) · [After (L696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/324.js#L696) · [Before (L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/324.js#L170)

```diff
-   56427: (FF, cF, IF) => {
+   44671: (bb, Lb, Qb) => {
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/324.js` (Changed code · before: `L172` → after: `L698-L699`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05R698) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05) · [After (L698-L699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/324.js#L698-L699) · [Before (L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/324.js#L172)

```diff
-       d: () => sF
+       b: () => sb,
+       f: () => lb
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/324.js` (Changed code · before: `L174-L199` → after: `L701-L724`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05R701) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05) · [After (L701-L724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/324.js#L701-L724) · [Before (L174-L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/324.js#L174-L199)

```diff
-     var KF = IF(43929);
-     class sF extends KF.e {
-       constructor(FF, cF, IF, sF, AF) {
-         let uF = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
-           iF = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
-           bF = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 3,
-           oF = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : 0,
-           rF = arguments.length > 9 ? arguments[9] : void 0,
-           GF = arguments.length > 10 ? arguments[10] : void 0,
-           kF = arguments.length > 11 ? arguments[11] : void 0,
-           QF = arguments.length > 12 ? arguments[12] : void 0;
-         super(null, AF, !uF, iF, void 0, void 0, void 0, void 0, void 0, void 0, void 0, void 0, rF), this.format = sF, this._engine && (this._engine._caps.textureFloatLinearFiltering || 1 !== oF || (bF = 1), this._engine._caps.textureHalfFloatLinearFiltering || 2 !== oF || (bF = … [truncated]
-       }
-       update(FF) {
-         this.updateMipLevel(FF, 0)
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

#### 54. `bundles/preprod.bloxd.io/chunks/js/324.js` (Changed code · before: `L201-L202` → after: `L726-L735`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05R726) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05) · [After (L726-L735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/324.js#L726-L735) · [Before (L201-L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/324.js#L201-L202)

```diff
-       static CreateLuminanceTexture(FF, cF, IF, KF) {
-         return new sF(FF, cF, IF, 1, KF, !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4], arguments.length > 5 && void 0 !== arguments[5] && arguments[5], arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 3)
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

#### 55. `bundles/preprod.bloxd.io/chunks/js/324.js` (Changed code · before: `L204-L205` → after: `L737-L1240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05R737) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05) · [After (L737-L1240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/324.js#L737-L1240) · [Before (L204-L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/324.js#L204-L205)

```diff
-       static CreateLuminanceAlphaTexture(FF, cF, IF, KF) {
-         return new sF(FF, cF, IF, 2, KF, !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4], arguments.length > 5 && void 0 !== arguments[5] && arguments[5], arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 3)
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

#### 56. `bundles/preprod.bloxd.io/chunks/js/324.js` (Changed code · before: `L207-L208` → after: `L1242-L1243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05R1242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05) · [After (L1242-L1243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/324.js#L1242-L1243) · [Before (L207-L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/324.js#L207-L208)

```diff
-       static CreateAlphaTexture(FF, cF, IF, KF) {
-         return new sF(FF, cF, IF, 0, KF, !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4], arguments.length > 5 && void 0 !== arguments[5] && arguments[5], arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 3)
+       toString() {
+         return `{W: ${this.width}, H: ${this.height}}`
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/324.js` (Changed code · before: `L210-L211` → after: `L1245-L1246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05R1245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05) · [After (L1245-L1246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/324.js#L1245-L1246) · [Before (L210-L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/324.js#L210-L211)

```diff
-       static CreateRGBTexture(FF, cF, IF, KF) {
-         return new sF(FF, cF, IF, 4, KF, !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4], arguments.length > 5 && void 0 !== arguments[5] && arguments[5], arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 3, arguments.length > 7 && void 0 !== arg … [truncated]
+       getClassName() {
+         return "Size"
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/324.js` (Changed code · before: `L213-L214` → after: `L1248-L1250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05R1248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05) · [After (L1248-L1250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/324.js#L1248-L1250) · [Before (L213-L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/324.js#L213-L214)

```diff
-       static CreateRGBATexture(FF, cF, IF, KF) {
-         return new sF(FF, cF, IF, 5, KF, !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4], arguments.length > 5 && void 0 !== arguments[5] && arguments[5], arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 3, arguments.length > 7 && void 0 !== arg … [truncated]
+       getHashCode() {
+         let bb = 0 | this.width;
+         return bb = 397 * bb ^ this.height, bb
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/324.js` (Changed code · before: `L216-L217` → after: `L1252-L1253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05R1252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05) · [After (L1252-L1253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/324.js#L1252-L1253) · [Before (L216-L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/324.js#L216-L217)

```diff
-       static CreateRGBAStorageTexture(FF, cF, IF, KF) {
-         return new sF(FF, cF, IF, 5, KF, !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4], arguments.length > 5 && void 0 !== arguments[5] && arguments[5], arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 3, arguments.length > 7 && void 0 !== arg … [truncated]
+       qD(bb) {
+         this.width = bb.width, this.height = bb.height
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/324.js` (Changed code · before: `L219-L223` → after: `L1255-L1256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05R1255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05) · [After (L1255-L1256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/324.js#L1255-L1256) · [Before (L219-L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/324.js#L219-L223)

```diff
-       static CreateRTexture(FF, cF, IF, AF) {
-         let uF = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
-           iF = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
-           bF = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : KF.e.TRILINEAR_SAMPLINGMODE;
-         return new sF(FF, cF, IF, 6, AF, uF, iF, bF, arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 1)
+       vYb(bb, Lb) {
+         return this.width = bb, this.height = Lb, this
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/324.js` (Changed code · before: `L225-L229` → after: `L1258-L1259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05R1258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05) · [After (L1258-L1259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/324.js#L1258-L1259) · [Before (L225-L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/324.js#L225-L229)

```diff
-       static CreateRStorageTexture(FF, cF, IF, AF) {
-         let uF = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
-           iF = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
-           bF = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : KF.e.TRILINEAR_SAMPLINGMODE;
-         return new sF(FF, cF, IF, 6, AF, uF, iF, bF, arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 1, 1)
+       set(bb, Lb) {
+         return this.vYb(bb, Lb)
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/324.js` (Changed code · before: `L231-L261` → after: `L1261-L1262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05R1261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05) · [After (L1261-L1262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/324.js#L1261-L1262) · [Before (L231-L261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/324.js#L231-L261)

```diff
-     }
-   },
-   56454: (FF, cF, IF) => {
-     IF.d(cF, {
-       b: () => KF.e
-     });
-     var KF = IF(43902);
-     (0, KF.g)()
-   },
-   56410: (FF, cF, IF) => {
-     IF.d(cF, {
-       d: () => KF.b
-     });
-     var KF = IF(43914);
-     (0, KF.c)()
-   },
- ... (15 more removed lines; see GitHub link above)
+       multiplyByFloats(bb, Lb) {
+         return new Yb(this.width * bb, this.height * Lb)
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/324.js` (Changed code · before: `L263-L284` → after: `L1264-L1265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05R1264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05) · [After (L1264-L1265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/324.js#L1264-L1265) · [Before (L263-L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/324.js#L263-L284)

```diff
-       constructor(FF) {
-         let cF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
-           KF = arguments.length > 5 ? arguments[5] : void 0,
-           sF = arguments.length > 6 ? arguments[6] : void 0,
-           iF = arguments.length > 7 ? arguments[7] : void 0;
-         super(FF, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null, cF, arguments.length > 4 ? arguments[4] : void 0), this.useVertexColor = KF, this.useVertexAlpha = sF, this.color = new  … [truncated]
-         const bF = {
-           attributes: [uF.o.PositionKind],
-           uniforms: ["world", "viewProjection"],
-           needAlphaBlending: !0,
-           defines: [],
-           useClipPlane: null,
-           shaderLanguage: 0
-         };
-         if (this.useVertexAlpha ? bF.defines.push("#define VERTEXALPHA") : bF.needAlphaBlending = !1, this.useVertexColor ? (bF.defines.push("#define VERTEXCOLOR"), bF.attributes.push(uF.o.ColorKind)) : (bF.uniforms.push("color"), this._color4 = new AF.e), iF) this.material = iF;
-         else {
- ... (6 more removed lines; see GitHub link above)
+       clone() {
+         return new Yb(this.width, this.height)
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/324.js` (Changed code · before: `L286-L325` → after: `L1267-L1268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05R1267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05) · [After (L1267-L1268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/324.js#L1267-L1268) · [Before (L286-L325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/324.js#L286-L325)

```diff
-       getClassName() {
-         return "LinesMesh"
-       }
-       get material() {
-         return this._internalAbstractMeshDataInfo._material
-       }
-       set material(FF) {
-         const cF = this.material;
-         if (cF === FF) return;
-         const IF = cF && this._ownsMaterial;
-         this._ownsMaterial = !1, this._setInternalMaterial(FF), IF && cF?.dispose()
-       }
-       _setInternalMaterial(FF) {
-         this._setMaterial(FF), this.material && (this.material.fillMode = oF.c.LineListDrawMode, this.material.disableLighting = !0)
-       }
-       get checkCollisions() {
- ... (24 more removed lines; see GitHub link above)
+       equals(bb) {
+         return !!bb && (this.width === bb.width && this.height === bb.height)
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/324.js` (Changed code · before: `L327-L334` → after: `L1270-L1271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05R1270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05) · [After (L1270-L1271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/324.js#L1270-L1271) · [Before (L327-L334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/324.js#L327-L334)

```diff
-       clone(FF) {
-         let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
-           IF = arguments.length > 2 ? arguments[2] : void 0;
-         if (cF && void 0 === cF._addToSceneRootNodes) {
-           const IF = cF;
-           return IF.source = this, new kF(FF, this.vN(), IF.parent, IF.source, IF.doNotCloneChildren)
-         }
-         return new kF(FF, this.vN(), cF, this, IF)
+       get surface() {
+         return this.width * this.height
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/324.js` (Changed code · before: `L336-L342` → after: `L1273-L1274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05R1273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05) · [After (L1273-L1274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/324.js#L1273-L1274) · [Before (L336-L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/324.js#L336-L342)

```diff
-       createInstance(FF) {
-         const cF = new QF(FF, this);
-         if (this.cW) {
-           cF.cW = {};
-           for (const FF in this.cW) cF.cW[FF] = this.cW[FF]
-         }
-         return cF
+       static Zero() {
+         return new Yb(0, 0)
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/324.js` (Changed code · before: `L344-L345` → after: `L1276-L1277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05R1276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05) · [After (L1276-L1277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/324.js#L1276-L1277) · [Before (L344-L345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/324.js#L344-L345)

```diff
-       serialize(FF) {
-         super.serialize(FF), FF.color = this.color.fuF(), FF.alpha = this.alpha
+       add(bb) {
+         return new Yb(this.width + bb.width, this.height + bb.height)
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/324.js` (Changed code · before: `L347-L349` → after: `L1279-L1280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05R1279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05) · [After (L1279-L1280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/324.js#L1279-L1280) · [Before (L347-L349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/324.js#L347-L349)

```diff
-       static Parse(FF, cF) {
-         const IF = new kF(FF.name, cF);
-         return IF.color = AF.d.FromArray(FF.color), IF.alpha = FF.alpha, IF
+       subtract(bb) {
+         return new Yb(this.width - bb.width, this.height - bb.height)
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/324.js` (Changed code · before: `L351-L355` → after: `L1282-L1283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05R1282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05) · [After (L1282-L1283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/324.js#L1282-L1283) · [Before (L351-L355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/324.js#L351-L355)

```diff
-     }
-     kF.ForceGLSL = !1;
-     class QF extends bF.b {
-       constructor(FF, cF) {
-         super(FF, cF), this.intersectionThreshold = cF.intersectionThreshold
+       scale(bb) {
+         return new Yb(this.width * bb, this.height * bb)
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/324.js` (Changed code · before: `L357-L358` → after: `L1285-L1288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05R1285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05) · [After (L1285-L1288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/324.js#L1285-L1288) · [Before (L357-L358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/324.js#L357-L358)

```diff
-       getClassName() {
-         return "InstancedLinesMesh"
+       static Lerp(bb, Lb, Qb) {
+         const Vb = bb.width + (Lb.width - bb.width) * Qb,
+           Hb = bb.height + (Lb.height - bb.height) * Qb;
+         return new Yb(Vb, Hb)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/325.js` (tjvbl.ddc90569 → c6caxy.bad429cd)

- **File**: `bundles/preprod.bloxd.io/chunks/js/325.js` (34 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02)

#### 1. `bundles/preprod.bloxd.io/chunks/js/325.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/325.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/325.js#L4)

```diff
-   43926: (FF, cF, IF) => {
+   44437: (bb, Lb, Qb) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/325.js` (Changed code · before: `L7-L11` → after: `L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02R7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02) · [After (L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/325.js#L7) · [Before (L7-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/325.js#L7-L11)

```diff
-       e: () => RF,
-       g: () => VF,
-       i: () => tF,
-       l: () => SF,
-       o: () => JF
+       e: () => rb
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/325.js` (Changed code · before: `L13-L45` → after: `L9-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02) · [After (L9-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/325.js#L9-L24) · [Before (L13-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/325.js#L13-L45)

```diff
-     var KF = IF(43481),
-       sF = IF(43549),
-       AF = IF(40071),
-       uF = IF(43592),
-       iF = IF(43929),
-       bF = IF(43815),
-       oF = IF(43511),
-       rF = IF(43813),
-       GF = IF(40093),
-       kF = IF(43805),
-       QF = IF(43798),
-       YF = IF(43830),
-       zF = IF(40111);
-     const BF = {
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

#### 4. `bundles/preprod.bloxd.io/chunks/js/325.js` (Changed code · before: `L48-L76` → after: `L27-L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02R27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02) · [After (L27-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/325.js#L27-L31) · [Before (L48-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/325.js#L48-L76)

```diff
-       get shaderPath() {
-         return this._shaderPath
-       }
-       set shaderPath(FF) {
-         this._shaderPath = FF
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

#### 5. `bundles/preprod.bloxd.io/chunks/js/325.js` (Changed code · before: `L78-L79` → after: `L33-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02R33) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02) · [After (L33-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/325.js#L33-L37) · [Before (L78-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/325.js#L78-L79)

```diff
-       removeTexture(FF) {
-         delete this._textures[FF]
+       _addCheckInputs(bb) {
+         const Lb = this.checkInputs;
+         return () => {
+           Lb(), bb()
+         }
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/325.js` (Changed code · before: `L81-L82` → after: `L39-L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02R39) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02) · [After (L39-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/325.js#L39-L40) · [Before (L81-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/325.js#L81-L82)

```diff
-       setTextureArray(FF, cF) {
-         return -1 === this._options.samplers.indexOf(FF) && this._options.samplers.push(FF), this._checkUniform(FF), this._textureArrays[FF] = cF, this
+       attachInput(bb) {
+         this.attachedToElement && bb.attachControl(this.noPreventDefault)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/325.js` (Changed code · before: `L84-L85` → after: `L42-L47`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02R42) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02) · [After (L42-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/325.js#L42-L47) · [Before (L84-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/325.js#L84-L85)

```diff
-       setExternalTexture(FF, cF) {
-         return -1 === this._options.externalTextures.indexOf(FF) && this._options.externalTextures.push(FF), this._externalTextures[FF] = cF, this
+       attachElement() {
+         let bb = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
+         if (!this.attachedToElement) {
+           bb = !Hb.d.ForceAttachControlToAlwaysPreventDefault && bb, this.attachedToElement = !0, this.noPreventDefault = bb;
+           for (const Lb in this.attached) this.attached[Lb].attachControl(bb)
+         }
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/325.js` (Changed code · before: `L87-L88` → after: `L49-L52`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02R49) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02) · [After (L49-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/325.js#L49-L52) · [Before (L87-L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/325.js#L87-L88)

```diff
-       setFloat(FF, cF) {
-         return this._checkUniform(FF), this._floats[FF] = cF, this
+       detachElement() {
+         let bb = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
+         for (const Lb in this.attached) this.attached[Lb].detachControl(), bb && (this.attached[Lb].camera = null);
+         this.attachedToElement = !1
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/325.js` (Changed code · before: `L90-L91` → after: `L54-L59`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02R54) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02) · [After (L54-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/325.js#L54-L59) · [Before (L90-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/325.js#L90-L91)

```diff
-       setInt(FF, cF) {
-         return this._checkUniform(FF), this._ints[FF] = cF, this
+       rebuildInputCheck() {
+         this.checkInputs = () => {};
+         for (const bb in this.attached) {
+           const Lb = this.attached[bb];
+           Lb.checkInputs && (this.checkInputs = this._addCheckInputs(Lb.checkInputs.bind(Lb)))
+         }
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/325.js` (Changed code · before: `L93-L94` → after: `L61-L62`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02R61) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02) · [After (L61-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/325.js#L61-L62) · [Before (L93-L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/325.js#L93-L94)

```diff
-       setUInt(FF, cF) {
-         return this._checkUniform(FF), this._uints[FF] = cF, this
+       clear() {
+         this.attachedToElement && this.detachElement(!0), this.attached = {}, this.attachedToElement = !1, this.checkInputs = () => {}
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/325.js` (Changed code · before: `L96-L97` → after: `L64-L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02R64) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02) · [After (L64-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/325.js#L64-L71) · [Before (L96-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/325.js#L96-L97)

```diff
-       setFloats(FF, cF) {
-         return this._checkUniform(FF), this._floatsArrays[FF] = cF, this
+       serialize(bb) {
+         const Lb = {};
+         for (const Qb in this.attached) {
+           const bb = this.attached[Qb],
+             Yb = Vb.b.Serialize(bb);
+           Lb[bb.getClassName()] = Yb
+         }
+         bb.inputsmgr = Lb
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/325.js` (Changed code · before: `L99-L100` → after: `L73-L92`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02R73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02) · [After (L73-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/325.js#L73-L92) · [Before (L99-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/325.js#L99-L100)

```diff
-       setColor3(FF, cF) {
-         return this._checkUniform(FF), this._colors3[FF] = cF, this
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

#### 13. `bundles/preprod.bloxd.io/chunks/js/325.js` (Changed code · before: `L102-L103` → after: `L94-L511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02R94) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02) · [After (L94-L511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/325.js#L94-L511) · [Before (L102-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/325.js#L102-L103)

```diff
-       setColor3Array(FF, cF) {
-         return this._checkUniform(FF), this._colors3Arrays[FF] = cF.reduce(((FF, cF) => (FF.push(cF.r, cF.g, cF.b), FF)), []), this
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

#### 14. `bundles/preprod.bloxd.io/chunks/js/325.js` (Changed code · before: `L105-L106` → after: `L513-L514`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02R513) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02) · [After (L513-L514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/325.js#L513-L514) · [Before (L105-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/325.js#L105-L106)

```diff
-       setColor4(FF, cF) {
-         return this._checkUniform(FF), this._colors4[FF] = cF, this
+       getClassName() {
+         return "DynamicTexture"
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/325.js` (Changed code · before: `L108-L109` → after: `L516-L517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02R516) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02) · [After (L516-L517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/325.js#L516-L517) · [Before (L108-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/325.js#L108-L109)

```diff
-       setColor4Array(FF, cF) {
-         return this._checkUniform(FF), this._colors4Arrays[FF] = cF.reduce(((FF, cF) => (FF.push(cF.r, cF.g, cF.b, cF.a), FF)), []), this
+       get canRescale() {
+         return !0
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/325.js` (Changed code · before: `L111-L112` → after: `L519-L520`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02R519) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02) · [After (L519-L520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/325.js#L519-L520) · [Before (L111-L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/325.js#L111-L112)

```diff
-       setVector2(FF, cF) {
-         return this._checkUniform(FF), this._vectors2[FF] = cF, this
+       _recreate(bb) {
+         this._canvas.width = bb.width, this._canvas.height = bb.height, this.releaseInternalTexture(), this._texture = this._getEngine().createDynamicTexture(bb.width, bb.height, this._generateMipMaps, this.samplingMode)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/325.js` (Changed code · before: `L114-L115` → after: `L522-L524`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02R522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02) · [After (L522-L524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/325.js#L522-L524) · [Before (L114-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/325.js#L114-L115)

```diff
-       setVector3(FF, cF) {
-         return this._checkUniform(FF), this._vectors3[FF] = cF, this
+       scale(bb) {
+         const Lb = this.getSize();
+         Lb.width *= bb, Lb.height *= bb, this._recreate(Lb)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/325.js` (Changed code · before: `L117-L118` → after: `L526-L528`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02R526) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02) · [After (L526-L528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/325.js#L526-L528) · [Before (L117-L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/325.js#L117-L118)

```diff
-       setVector4(FF, cF) {
-         return this._checkUniform(FF), this._vectors4[FF] = cF, this
+       scaleTo(bb, Lb) {
+         const Qb = this.getSize();
+         Qb.width = bb, Qb.height = Lb, this._recreate(Qb)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/325.js` (Changed code · before: `L120-L121` → after: `L530-L531`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02R530) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02) · [After (L530-L531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/325.js#L530-L531) · [Before (L120-L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/325.js#L120-L121)

```diff
-       setQuaternion(FF, cF) {
-         return this._checkUniform(FF), this._quaternions[FF] = cF, this
+       getContext() {
+         return this._context
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/325.js` (Changed code · before: `L123-L124` → after: `L533-L535`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02R533) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02) · [After (L533-L535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/325.js#L533-L535) · [Before (L123-L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/325.js#L123-L124)

```diff
-       setQuaternionArray(FF, cF) {
-         return this._checkUniform(FF), this._quaternionsArrays[FF] = cF.reduce(((FF, cF) => (cF.toArray(FF, FF.length), FF)), []), this
+       clear(bb) {
+         const Lb = this.getSize();
+         bb && (this._context.fillStyle = bb), this._context.clearRect(0, 0, Lb.width, Lb.height)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/325.js` (Changed code · before: `L126-L127` → after: `L537-L540`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02R537) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02) · [After (L537-L540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/325.js#L537-L540) · [Before (L126-L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/325.js#L126-L127)

```diff
-       setMatrix(FF, cF) {
-         return this._checkUniform(FF), this._matrices[FF] = cF, this
+       update(bb) {
+         let Lb = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
+           Qb = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
+         this._texture && this._getEngine().updateDynamicTexture(this._texture, this._canvas, void 0 === bb || bb, Lb, this._format || void 0, void 0, Qb)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/325.js` (Changed code · before: `L129-L133` → after: `L542-L547`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02R542) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02) · [After (L542-L547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/325.js#L542-L547) · [Before (L129-L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/325.js#L129-L133)

```diff
-       setMatrices(FF, cF) {
-         this._checkUniform(FF);
-         const IF = new Float32Array(16 * cF.length);
-         for (let KF = 0; KF < cF.length; KF++) {
-           cF[KF].copyToArray(IF, 16 * KF)
+       drawText(bb, Lb, Qb, Yb, Vb, Hb, Sb) {
+         let rb = !(arguments.length > 7 && void 0 !== arguments[7]) || arguments[7];
+         const fb = this.getSize();
+         if (Hb && (this._context.fillStyle = Hb, this._context.fillRect(0, 0, fb.width, fb.height)), this._context.font = Yb, null === Lb || void 0 === Lb) {
+           const Qb = this._context.measureText(bb);
+           Lb = (fb.width - Qb.width) / 2
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/325.js` (Changed code · before: `L135-L147` → after: `L549-L553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02R549) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02) · [After (L549-L553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/325.js#L549-L553) · [Before (L135-L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/325.js#L135-L147)

```diff
-         return this._matrixArrays[FF] = IF, this
-       }
-       setMatrix3x3(FF, cF) {
-         return this._checkUniform(FF), this._matrices3x3[FF] = cF, this
-       }
-       setMatrix2x2(FF, cF) {
-         return this._checkUniform(FF), this._matrices2x2[FF] = cF, this
-       }
-       setArray2(FF, cF) {
-         return this._checkUniform(FF), this._vectors2Arrays[FF] = cF, this
-       }
-       setArray3(FF, cF) {
-         return this._checkUniform(FF), this._vectors3Arrays[FF] = cF, this
+         if (null === Qb || void 0 === Qb) {
+           const bb = parseInt(Yb.replace(/\D/g, ""));
+           Qb = fb.height / 2 + bb / 3.65
+         }
+         this._context.fillStyle = Vb || "", this._context.fillText(bb, Lb, Qb), rb && this.update(Sb)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/325.js` (Changed code · before: `L149-L150` → after: `L555-L556`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02R555) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02) · [After (L555-L556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/325.js#L555-L556) · [Before (L149-L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/325.js#L149-L150)

```diff
-       setArray4(FF, cF) {
-         return this._checkUniform(FF), this._vectors4Arrays[FF] = cF, this
+       dispose() {
+         super.dispose(), this._ownCanvas && this._canvas?.remove?.(), this._canvas = null, this._context = null
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/325.js` (Changed code · before: `L152-L153` → after: `L558-L563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02R558) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02) · [After (L558-L563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/325.js#L558-L563) · [Before (L152-L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/325.js#L152-L153)

```diff
-       setUniformBuffer(FF, cF) {
-         return -1 === this._options.uniformBuffers.indexOf(FF) && this._options.uniformBuffers.push(FF), this._uniformBuffers[FF] = cF, this
+       clone() {
+         const bb = this.N_();
+         if (!bb) return this;
+         const Lb = this.getSize(),
+           Qb = new mb(this.name, Lb, bb, this._generateMipMaps);
+         return Qb.hasAlpha = this.hasAlpha, Qb.level = this.level, Qb.wrapU = this.wrapU, Qb.wrapV = this.wrapV, Qb
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/325.js` (Changed code · before: `L155-L156` → after: `L565-L569`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02R565) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02) · [After (L565-L569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/325.js#L565-L569) · [Before (L155-L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/325.js#L155-L156)

```diff
-       setTextureSampler(FF, cF) {
-         return -1 === this._options.samplerObjects.indexOf(FF) && this._options.samplerObjects.push(FF), this._textureSamplers[FF] = cF, this
+       serialize() {
+         const bb = this.N_();
+         bb && !bb.isReady() && Yb.d.Warn("The scene must be ready before serializing the dynamic texture");
+         const Lb = super.serialize();
+         return mb._IsCanvasElement(this._canvas) && (Lb.base64String = this._canvas.toDataURL()), Lb.invertY = this._invertY, Lb.samplingMode = this.samplingMode, Lb
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/325.js` (Changed code · before: `L158-L159` → after: `L571-L572`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02R571) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02) · [After (L571-L572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/325.js#L571-L572) · [Before (L158-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/325.js#L158-L159)

```diff
-       setStorageBuffer(FF, cF) {
-         return -1 === this._options.storageBuffers.indexOf(FF) && this._options.storageBuffers.push(FF), this._storageBuffers[FF] = cF, this
+       static _IsCanvasElement(bb) {
+         return void 0 !== bb.toDataURL
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/325.js` (Changed code · before: `L161-L164` → after: `L574-L575`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02R574) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02) · [After (L574-L575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/325.js#L574-L575) · [Before (L161-L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/325.js#L161-L164)

```diff
-       setDefine(FF, cF) {
-         const IF = FF.trimEnd() + " ",
-           KF = this.options.defines.findIndex((cF => cF === FF || cF.startsWith(IF)));
-         return KF >= 0 && this.options.defines.splice(KF, 1), ("boolean" !== typeof cF || cF) && this.options.defines.push(IF + cF), this
+       _rebuild() {
+         this.update()
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/325.js` (Changed code · before: `L166-L167` → after: `L577-L586`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02R577) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02) · [After (L577-L586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/325.js#L577-L586) · [Before (L166-L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/325.js#L166-L167)

```diff
-       isReadyForSubMesh(FF, cF, IF) {
-         return this.isReady(FF, IF, cF)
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

#### 30. `bundles/preprod.bloxd.io/chunks/js/325.js` (Changed code · before: `L169-L249` → after: `L588-L595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02R588) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02) · [After (L588-L595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/325.js#L588-L595) · [Before (L169-L249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/325.js#L169-L249)

```diff
-       isReady(FF, cF, IF) {
-         const KF = IF && this._storeEffectOnSubMeshes;
-         if (this.isFrozen) {
-           const FF = KF ? IF._drawWrapper : this._drawWrapper;
-           if (FF.effect && FF._wasPreviouslyReady && FF._wasPreviouslyUsingInstances === cF) return !0
-         }
-         const AF = this.vN(),
-           iF = AF.gY(),
-           oF = [],
-           rF = [];
-         let GF = null,
-           zF = this._shaderPath,
-           JF = this._options.uniforms,
-           SF = this._options.uniformBuffers,
-           VF = this._options.samplers;
-         iF.getCaps().multiview && AF.activeCamera && AF.activeCamera.outputRenderTarget && AF.activeCamera.outputRenderTarget.getViewCount() > 1 && (this._multiview = !0, oF.push("#define MULTIVIEW"), -1 !== JF.indexOf("viewProjection") && -1 === JF.indexOf("viewProjectionR") &&  … [truncated]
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

#### 31. `bundles/preprod.bloxd.io/chunks/js/325.js` (Changed code · before: `L251-L252` → after: `L597-L598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02R597) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02) · [After (L597-L598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/325.js#L597-L598) · [Before (L251-L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/325.js#L251-L252)

```diff
-       bindForSubMesh(FF, cF, IF) {
-         this.bind(FF, cF, IF._drawWrapperOverride?.effect, IF)
+       update(bb) {
+         this.updateMipLevel(bb, 0)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/325.js` (Changed code · before: `L254-L401` → after: `L600-L601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02R600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02) · [After (L600-L601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/325.js#L600-L601) · [Before (L254-L401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/325.js#L254-L401)

```diff
-       bind(FF, cF, IF, KF) {
-         const sF = KF && this._storeEffectOnSubMeshes,
-           AF = IF ?? (sF ? KF.effect : this.getEffect());
-         if (!AF) return;
-         const uF = this.vN();
-         this._activeEffect = AF, this.bindOnlyWorldMatrix(FF, IF);
-         const iF = this._options.uniformBuffers;
-         let bF = !1;
-         if (AF && iF && iF.length > 0 && uF.gY().supportsUniformBuffers)
-           for (let rF = 0; rF < iF.length; ++rF) {
-             switch (iF[rF]) {
-               case "Mesh":
-                 cF && (cF.getMeshUniformBuffer().bindToEffect(AF, "Mesh"), cF.transferToEffect(FF));
-                 break;
-               case "Scene":
-                 (0, QF.D)(AF, uF.getSceneUniformBuffer()), uF.finalizeSceneUbo(), bF = !0
- ... (132 more removed lines; see GitHub link above)
+       updateMipLevel(bb, Lb) {
+         this._texture && this._getEngine().updateRawTexture2DArray(this._texture, bb, this._texture.format, this._texture.invertY, null, this._texture.type, Lb)
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/325.js` (Changed code · before: `L403-L447` → after: `L603-L604`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02R603) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02) · [After (L603-L604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/325.js#L603-L604) · [Before (L403-L447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/325.js#L403-L447)

```diff
-       serialize() {
-         const FF = KF.b.Serialize(this);
-         let cF;
-         for (cF in FF.customType = "BABYLON.ShaderMaterial", FF.uniqueId = this.uniqueId, FF.options = this._options, FF.shaderPath = this._shaderPath, FF.storeEffectOnSubMeshes = this._storeEffectOnSubMeshes, FF.stencil = this.stencil.serialize(), FF.textures = {}, this._texture … [truncated]
-         for (cF in FF.textureArrays = {}, this._textureArrays) {
-           FF.textureArrays[cF] = [];
-           const IF = this._textureArrays[cF];
-           for (let KF = 0; KF < IF.length; KF++) FF.textureArrays[cF].push(IF[KF].serialize())
-         }
-         for (cF in FF.ints = {}, this._ints) FF.ints[cF] = this._ints[cF];
-         for (cF in FF.uints = {}, this._uints) FF.uints[cF] = this._uints[cF];
-         for (cF in FF.floats = {}, this._floats) FF.floats[cF] = this._floats[cF];
-         for (cF in FF.floatsArrays = {}, this._floatsArrays) FF.floatsArrays[cF] = this._floatsArrays[cF];
-         for (cF in FF.colors3 = {}, this._colors3) {
-           const IF = this._colors3[cF];
-           FF.colors3[cF] = [IF.r, IF.g, IF.b]
- ... (29 more removed lines; see GitHub link above)
+       static CreateRGBATexture(bb, Lb, Qb, Yb, Hb) {
+         return new Vb(bb, Lb, Qb, Yb, 5, Hb, !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5], arguments.length > 6 && void 0 !== arguments[6] && arguments[6], arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 3, arguments.length > 8 && void 0 !== … [truncated]
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/325.js` (Changed code · before: `L450-L569` → after: `L607-L620`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02R607) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02) · [After (L607-L620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/325.js#L607-L620) · [Before (L450-L569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/325.js#L450-L569)

```diff
- 
-     function SF(FF, cF, IF) {
-       const sF = KF.b.Parse((() => new JF(FF.name, cF, FF.shaderPath, FF.options, FF.storeEffectOnSubMeshes)), FF, cF, IF);
-       let uF;
-       for (uF in FF.stencil && sF.stencil.parse(FF.stencil, cF, IF), FF.textures) sF.setTexture(uF, iF.e.Parse(FF.textures[uF], cF, IF));
-       for (uF in FF.textureArrays) {
-         const KF = FF.textureArrays[uF],
-           AF = [];
-         for (let FF = 0; FF < KF.length; FF++) AF.push(iF.e.Parse(KF[FF], cF, IF));
-         sF.setTextureArray(uF, AF)
-       }
-       for (uF in FF.ints) sF.setInt(uF, FF.ints[uF]);
-       for (uF in FF.uints) sF.setUInt(uF, FF.uints[uF]);
-       for (uF in FF.floats) sF.setFloat(uF, FF.floats[uF]);
-       for (uF in FF.floatsArrays) sF.setFloats(uF, FF.floatsArrays[uF]);
-       for (uF in FF.colors3) {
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

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/326.js` (tjvbl.ddc90569 → c6caxy.bad429cd)

- **File**: `bundles/preprod.bloxd.io/chunks/js/326.js` (56 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea)

#### 1. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/326.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/326.js#L4-L6)

```diff
-   43939: (FF, cF, IF) => {
-     IF.r(cF), IF.d(cF, {
-       default: () => yI
+   44397: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       e: () => Jb
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L8-L74` → after: `L8-L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L8-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/326.js#L8-L15) · [Before (L8-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/326.js#L8-L74)

```diff
-     var KF = IF(83),
-       sF = IF(1294),
-       AF = IF.n(sF);
-     const uF = ["forward", "backward", "left", "right", "jump", "sprint", "crouch", "primary", "secondary", "middle"],
-       iF = 3e3;
- 
-     function bF(FF) {
-       return FF.down && FF.inPlay && !FF.bound
-     }
- 
-     function oF(FF, cF) {
-       let IF = 0,
-         KF = FF.length;
-       for (; IF < KF;) {
-         const sF = IF + KF >> 1;
-         FF[sF].atMs <= cF ? IF = sF + 1 : KF = sF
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

#### 3. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L76-L163` → after: `L17-L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L17-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/326.js#L17-L41) · [Before (L76-L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/326.js#L76-L163)

```diff
-       const IF = kF[FF];
-       if (void 0 !== IF) return IF;
-       const KF = null !== (cF = /^(?:Key|Digit)(.)$/.exec(FF)) && void 0 !== cF ? cF : /^Numpad(.+)$/.exec(FF);
-       return null !== KF ? FF.startsWith("Numpad") ? `Num ${KF[1]}` : KF[1] : FF
-     }
-     const YF = 250,
-       zF = 60;
-     var BF = IF(1490);
-     const JF = 6;
- 
-     function SF(FF) {
-       const cF = Math.max(0, Math.floor(FF / 1e3)),
-         IF = Math.floor(cF / 3600),
-         KF = Math.floor(cF % 3600 / 60),
-         sF = String(cF % 60).padStart(2, "0");
-       return IF > 0 ? `${IF}:${String(KF).padStart(2,"0")}:${sF}` : `${KF}:${sF}`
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

#### 4. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L165-L200` → after: `L43-L55`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L43-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/326.js#L43-L55) · [Before (L165-L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/326.js#L165-L200)

```diff
-       }), []);
-       const xF = (0, KF.useMemo)((() => 0 === fF ? null : function(FF, cF, IF) {
-           const KF = Math.max(1, Math.min(IF, Math.floor(cF.durationMs / YF))),
-             sF = cF.durationMs / KF,
-             AF = new Array(KF).fill(0);
-           for (const uF of FF) cF.contains(uF.atMs) && AF[Math.min(KF - 1, Math.floor(cF.toPosition(uF.atMs) / sF))]++;
-           return {
-             bucketMs: sF,
-             fps: AF.map((FF => 0 === FF ? null : 1e3 * FF / sF))
-           }
-         }(IF, kF, Math.round(fF))), [IF, kF, fF]),
-         aF = cF.lowFps,
-         qF = (0, KF.useMemo)((() => null === xF ? null : (FF, cF, IF, KF) => {
-           ! function(FF, cF, IF, KF, sF, AF) {
-             FF.clearRect(0, 0, IF, KF);
-             const uF = IF / cF.fps.length;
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

#### 5. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L202-L204` → after: `L57-L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR57) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L57-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/326.js#L57-L71) · [Before (L202-L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/326.js#L202-L204)

```diff
-             return {
-               presses: sF,
-               unbound: AF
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

#### 6. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L206-L243` → after: `L73-L75`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L73-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/326.js#L73-L75) · [Before (L206-L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/326.js#L206-L243)

```diff
-           }(sF.keys, kF, Math.max(1, Math.round(fF)));
-           return (cF, IF, KF, sF) => {
-             ! function(FF, cF, IF, KF, sF) {
-               FF.clearRect(0, 0, IF, KF);
-               const AF = IF / cF.presses.length;
-               cF.presses.forEach(((IF, uF) => {
-                 if (0 === IF) return;
-                 const iF = cF.unbound[uF] > 0;
-                 FF.globalAlpha = iF ? 1 : Math.min(1, .35 + .15 * IF), FF.fillStyle = iF ? sF.unbound : sF.presses, FF.fillRect(uF * AF, 0, Math.max(iF ? 2 : 1, AF), KF)
-               })), FF.globalAlpha = 1
-             }(cF, FF, IF, KF, {
-               presses: VF(sF, "--brv-key-press"),
-               unbound: VF(sF, "--brv-key-unbound")
-             })
-           }
-         }), [sF, kF, fF]),
- ... (22 more removed lines; see GitHub link above)
+             if (Qb && (0 !== Sb.x || 0 !== Sb.y || 0 !== Sb.z)) {
+               const Lb = bb._computeLocalCameraSpeed() * (Qb.sensitivity ?? 1);
+               Sb.normalize().scaleInPlace(Lb), bb.N_().useRightHandedSystem && (Sb.z *= -1), bb.getViewMatrix().invertToRef(bb._cameraTransformMatrix), Hb.l.TransformNormalToRef(Sb, bb._cameraTransformMatrix, bb._transformedDirection), bb.cameraDirection.addInPlace(bb._transforme … [truncated]
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L255-L320` → after: `L78-L103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR78) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L78-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/326.js#L78-L103) · [Before (L255-L320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/326.js#L255-L320)

```diff
-         },
-         lF = null === eF || 0 === fF ? null : {
-           px: eF,
-           positionMs: Math.max(0, Math.min(fF, eF)) / fF * CF
-         },
-         HF = null === lF || null === xF ? null : function(FF, cF) {
-           const IF = Math.max(0, Math.min(FF.fps.length - 1, Math.floor(cF / FF.bucketMs))),
-             KF = FF.fps[IF];
-           return null === KF ? null : Math.round(KF)
-         }(xF, lF.positionMs),
-         OF = null !== lF && oF.some((FF => lF.px >= XF(FF.startMs) && lF.px < XF(FF.endMs))),
-         UF = null === lF ? void 0 : AF.find((FF => {
-           var cF;
-           return lF.px >= XF(FF.atMs) - JF && lF.px <= XF(null !== (cF = FF.endMs) && void 0 !== cF ? cF : FF.atMs) + JF
-         })),
-         hF = null === lF ? void 0 : TF.find((FF => lF.px >= XF(FF.startMs) - JF && lF.px <= XF(FF.endMs) + JF));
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

#### 8. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L347-L370` → after: `L106-L241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L106-L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/326.js#L106-L241) · [Before (L347-L370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/326.js#L347-L370)

```diff
-           children: [SF(lF.positionMs), null !== HF && ` \xb7 ${rF.fps(HF)}`, void 0 !== UF && ` \xb7 ${tF(UF,rF)}`, OF && ` \xb7 ${rF.videoGap}`, void 0 !== hF && ` \xb7 ${rF.unboundKeys((mF=hF.keys,mF.map((FF=>{let[cF,IF]=FF;return IF>1?`${QF(cF)} \xd7${IF}`:QF(cF)})).join(", " … [truncated]
-         })]
-       });
-       var mF
-     }
-     var fF = IF(6042),
-       MF = IF(1393),
-       eF = IF(5886),
-       DF = IF(1722),
-       LF = IF(1714),
-       CF = IF(1625),
-       xF = IF(8324),
-       aF = IF(6792),
-       qF = IF(6784);
-     const PF = [.5, 1, 2, 4, 8, 16];
-     var TF = IF(43945);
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

#### 9. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L372-L393` → after: `L243-L261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L243-L261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/326.js#L243-L261) · [Before (L372-L393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/326.js#L372-L393)

```diff
-       }
-       return IF
-     }
-     class XF {
-       constructor(FF) {
-         this.xB = void 0, this.durationMs = void 0, this.positionStarts = void 0, this.xB = dF(FF), this.positionStarts = [];
-         let cF = 0;
-         for (const IF of this.xB) this.positionStarts.push(cF), cF += IF.endMs - IF.startMs;
-         this.durationMs = cF
-       }
-       get startMs() {
-         var FF, cF;
-         return null !== (FF = null === (cF = this.xB[0]) || void 0 === cF ? void 0 : cF.startMs) && void 0 !== FF ? FF : 0
-       }
-       get endMs() {
-         var FF, cF;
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

#### 10. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L395-L409` → after: `L263-L265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L263-L265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/326.js#L263-L265) · [Before (L395-L409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/326.js#L395-L409)

```diff
-         return this.durationMs
-       }
-       toTime(FF) {
-         const cF = Math.max(0, Math.min(this.durationMs, FF));
-         for (let IF = this.xB.length - 1; IF >= 0; IF--)
-           if (cF >= this.positionStarts[IF]) return this.xB[IF].startMs + (cF - this.positionStarts[IF]);
-         return this.startMs
-       }
-       contains(FF) {
-         return this.xB.some((cF => FF >= cF.startMs && FF < cF.endMs))
-       }
-       nextPlayableTime(FF) {
-         for (const cF of this.xB) {
-           if (FF < cF.startMs) return cF.startMs;
-           if (FF < cF.endMs) return FF
+         constructor() {
+           let bb = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
+           this.touchEnabled = bb, this.buttons = (0, Yb.l)(this, Hb, [0, 1, 2]), this.angularSensibility = ((0, Yb.l)(this, Sb), (0, Yb.l)(this, rb, 2e3)), this._pointerInput = (0, Yb.l)(this, fb), this._previousPosition = null, this.onPointerMovedObservable = new Fb.c, this._all … [truncated]
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L411-L478` → after: `L267-L310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L267-L310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/326.js#L267-L310) · [Before (L411-L478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/326.js#L411-L478)

```diff
-         return null
-       }
-     }
- 
-     function yF(FF) {
-       return [...FF].sort(((FF, cF) => FF.startMs - cF.startMs))
-     }
- 
-     function lF(FF, cF) {
-       let IF = 1 / 0,
-         KF = -1 / 0;
-       const sF = FF => {
-         IF = Math.min(IF, FF), KF = Math.max(KF, FF)
-       };
-       for (const AF of [...FF.videoSegments, ...FF.telemetryChunks]) sF(AF.startMs), sF(AF.endMs);
-       for (const AF of FF.domEvents) sF(cF.toEpoch(AF.timestamp));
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

#### 12. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L480-L494` → after: `L312-L313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L312-L313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/326.js#L312-L313) · [Before (L480-L494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/326.js#L480-L494)

```diff
-         this.samples.sort(((FF, cF) => FF.domMs - cF.domMs))
-       }
-       toEpoch(FF) {
-         return FF + this.offsetAtDom(FF)
-       }
-       toDom(FF) {
-         return FF - this.offsetAtDom(FF)
-       }
-       offsetAtDom(FF) {
-         var cF, IF;
-         let KF = 0,
-           sF = this.samples.length - 1;
-         for (; KF < sF;) {
-           const cF = Math.ceil((KF + sF) / 2);
-           this.samples[cF].domMs <= FF ? KF = cF : sF = cF - 1
+         onContextMenu(bb) {
+           bb.preventDefault()
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L496-L522` → after: `L315-L323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L315-L323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/326.js#L315-L323) · [Before (L496-L522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/326.js#L496-L522)

```diff
-         return null !== (cF = null === (IF = this.samples[KF]) || void 0 === IF ? void 0 : IF.offsetMs) && void 0 !== cF ? cF : 0
-       }
-     }
-     const hF = new Set([TF.e.MouseMove, TF.e.MouseInteraction, TF.e.Scroll, TF.e.Input, TF.e.TouchMove, TF.e.Drag]),
-       mF = "bloxd-active",
-       nF = "player_death",
-       ZF = "error",
-       jF = {
-         $exception: "error",
-         [ZF]: "error",
-         death: "death",
-         [nF]: "death"
-       };
- 
-     function NF(FF, cF, IF) {
-       return function(FF, cF) {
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

#### 14. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L524-L532` → after: `L325-L326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR325) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L325-L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/326.js#L325-L326) · [Before (L524-L532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/326.js#L524-L532)

```diff
-         return IF
-       }(function(FF) {
-         const cF = [];
-         for (const IF of FF) {
-           const FF = cF.at(-1);
-           void 0 !== FF && IF.atMs - FF.endMs <= 5e3 ? FF.endMs = IF.atMs : cF.push({
-             startMs: IF.atMs,
-             endMs: IF.atMs
-           })
+         getClassName() {
+           return "FreeCameraMouseInput"
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L534-L594` → after: `L328-L329`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L328-L329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/326.js#L328-L329) · [Before (L534-L594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/326.js#L534-L594)

```diff
-         return cF
-       }(FF), dF([...cF, ...IF])).filter((FF => FF.endMs - FF.startMs >= 1e3))
-     }
- 
-     function wF(FF) {
-       var cF, IF, KF;
-       return FF.type === TF.d.IncrementalSnapshot ? hF.has(null !== (IF = null === (KF = FF.data) || void 0 === KF ? void 0 : KF.source) && void 0 !== IF ? IF : -1) : FF.type === TF.d.Custom && (null === (cF = FF.data) || void 0 === cF ? void 0 : cF.tag) === mF
-     }
-     const EF = {
-         [TF.f.MouseDown]: "mouse",
-         [TF.f.TouchStart]: "touch"
-       },
-       gF = {
-         [TF.f.MouseUp]: "mouse",
-         [TF.f.TouchEnd]: "touch",
-         [TF.f.TouchCancel]: "touch"
- ... (45 more removed lines; see GitHub link above)
+         getSimpleName() {
+           return "mouse"
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L596-L671` → after: `L331-L363`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR331) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L331-L363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/326.js#L331-L363) · [Before (L596-L671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/326.js#L596-L671)

```diff
-         wF(bF) && KF.push({
-           startMs: FF,
-           endMs: FF
-         })
-       }
-       return iF(1 / 0), AF("mouse", 1 / 0), AF("touch", 1 / 0), KF.sort(((FF, cF) => FF.startMs - cF.startMs))
-     }
- 
-     function cc(FF, cF) {
-       const IF = [];
-       for (const uF of FF)
-         if (uF.type === TF.d.Custom) {
-           var KF;
-           const FF = null === (KF = uF.data) || void 0 === KF ? void 0 : KF.tag,
-             sF = void 0 === FF ? void 0 : jF[FF];
-           void 0 !== sF && IF.push({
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

#### 17. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L673-L750` → after: `L365-L379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L365-L379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/326.js#L365-L379) · [Before (L673-L750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/326.js#L673-L750)

```diff
-       }
-       get(FF) {
-         const cF = this.getFresh(FF);
-         return null !== cF ? cF : null === this.source || this.unavailable.has(FF) || this.failedFetches > 0 ? "failed" : "pending"
-       }
-       needs(FF) {
-         return null === this.getFresh(FF) && !this.unavailable.has(FF)
-       }
-       request(FF) {
-         if (null === this.source || this.inFlight || this.failedFetches >= 3 || this.wallNowMs() < this.retryAtWallMs) return;
-         const cF = FF.filter((FF => this.needs(FF)));
-         cF.length > 0 && this.fetch(this.source, cF.slice(0, this.source.maxSequences))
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

#### 18. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L752-L757` → after: `L381-L387`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L381-L387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/326.js#L381-L387) · [Before (L752-L757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/326.js#L752-L757)

```diff
-       }
-       replaceUrls(FF) {
-         this.urls.reset(oc(FF));
-         for (const cF of this.chunks) {
-           const IF = FF.find((FF => FF.startMs === cF.chunk.startMs && FF.endMs === cF.chunk.endMs));
-           void 0 !== IF && (cF.chunk = IF, "failed" === cF.status && (cF.status = "idle"))
+         attachControl(bb) {
+           bb = mb.g.BackCompatCameraNoPreventDefault(arguments), this._wheel = Lb => {
+             if (Lb.type !== wb.c.POINTERWHEEL) return;
+             const Qb = Lb.event,
+               Yb = Qb.deltaMode === Gb.b.DOM_DELTA_LINE ? this._ffMultiplier : 1;
+             this._wheelDeltaX += this.wheelPrecisionX * Yb * Qb.deltaX / this._normalize, this._wheelDeltaY -= this.wheelPrecisionY * Yb * Qb.deltaY / this._normalize, this._wheelDeltaZ += this.wheelPrecisionZ * Yb * Qb.deltaZ / this._normalize, Qb.preventDefault && (bb || Qb.pre … [truncated]
+           }, this._observer = this.camera.N_()._inputManager._addCameraPointerObserver(this._wheel, wb.c.POINTERWHEEL)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L759-L804` → after: `L389-L416`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR389) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L389-L416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/326.js#L389-L416) · [Before (L759-L804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/326.js#L759-L804)

```diff
-       }
-       destroy() {
-         this.destroyed = !0, this.urls.destroy()
-       }
-       getUrl(FF) {
-         var cF;
-         if (void 0 === FF.sequence) return null !== (cF = FF.url) && void 0 !== cF ? cF : null;
-         const IF = this.urls.get(FF.sequence);
-         return "string" === typeof IF ? null : IF.url
-       }
-       startLoad(FF, cF, IF) {
-         FF.status = "loading", FF.attempts++, this.loading++, IF(cF).then((cF => {
-           this.destroyed || (FF.status = "loaded", FF.telemetry = cF, this.merge(), this.onLoaded())
-         })).catch((cF => {
-           this.destroyed || (console.error(`Failed to load replay telemetry for ${FF.chunk.startMs}-${FF.chunk.endMs}.`, cF), FF.status = FF.attempts < 2 ? "idle" : "failed", this.onFailed())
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

#### 20. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L806-L927` → after: `L418-L429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR418) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L418-L429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/326.js#L418-L429) · [Before (L806-L927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/326.js#L806-L927)

```diff
-             of FF.events) "hidden" === AF && null === KF ? KF = sF : "visible" === AF && null !== KF && (IF.push({
-             startMs: KF,
-             endMs: sF
-           }), KF = null);
-           return null !== KF && IF.push({
-             startMs: KF,
-             endMs: cF
-           }), dF(IF)
-         }(FF.telemetry, FF.endMs)))
-       }
-     }
- 
-     function uc(FF) {
-       return {
-         inputRecorded: FF.some((FF => FF.keys.length > 0)),
-         frames: FF.flatMap((FF => FF.frames)),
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

#### 21. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L929-L946` → after: `L431-L442`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR431) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L431-L442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/326.js#L431-L442) · [Before (L929-L946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/326.js#L929-L946)

```diff
-           }
-           return dF(sF).filter((FF => FF.endMs - FF.startMs >= KF))
-         }(this.activity.xB, cF, this.timeline, this.options.inactivityThresholdMs), this.markerList = function(FF) {
-           const {
-             timeline: cF
-           } = FF;
-           return [...cc(FF.domEvents, FF.domClock), ...FF.telemetry.events.filter((FF => {
-             let {
-               event: cF
-             } = FF;
-             return "contextLost" === cF
-           })).map((FF => {
-             let {
-               atMs: cF
-             } = FF;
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

#### 22. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L948-L959` → after: `L444-L450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR444) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L444-L450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/326.js#L444-L450) · [Before (L948-L959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/326.js#L948-L959)

```diff
-           })), ...FF.hidden.map((FF => ({
-             kind: "hidden",
-             atMs: FF.startMs,
-             endMs: FF.endMs
-           }))), ...FF.extraMarkers].filter((FF => FF.atMs >= cF.startMs && FF.atMs <= cF.endMs && (cF.contains(FF.atMs) || cF.contains(FF.atMs - 1)))).sort(((FF, cF) => FF.atMs - cF.atMs))
-         }({
-           domEvents: this.data.domEvents,
-           domClock: this.domClock,
-           telemetry: FF,
-           extraMarkers: this.data.markers,
-           hidden: cF,
-           timeline: this.timeline
+           },
+           metadata: mb
+         }, Xb, Tb), mb && Object.defineProperty(bb, Symbol.metadata, {
+           enumerable: !0,
+           configurable: !0,
+           writable: !0,
+           value: mb
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L961-L977` → after: `L452-L464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L452-L464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/326.js#L452-L464) · [Before (L961-L977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/326.js#L961-L977)

```diff
-       }
-     }
- 
-     function kc(FF) {
-       return cF => FF >= cF.startMs && FF < cF.endMs
-     }
-     class Qc {
-       constructor() {
-         this.addedAt = new Map, this.settleQueued = !1, this.plugin = {
-           handler: (FF, cF, IF) => {
-             let {
-               replayer: KF
-             } = IF;
-             this.record(FF), cF && !this.settleQueued && (this.settleQueued = !0, queueMicrotask((() => {
-               this.settleQueued = !1, this.settle(KF)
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

#### 24. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L979-L1004` → after: `L466-L467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR466) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L466-L467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/326.js#L466-L467) · [Before (L979-L1004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/326.js#L979-L1004)

```diff
-       }
-       settle(FF) {
-         const cF = FF.iframe.contentDocument;
-         if (null === cF || void 0 === cF || !cF.documentElement.classList.contains("rrweb-paused")) return;
-         const IF = FF.getMetaData().startTime + FF.getCurrentTime();
-         ! function(FF, cF, IF, KF) {
-           for (const sF of FF) {
-             const FF = sF.effect,
-               AF = IF.get(cF.getId(FF.target)),
-               uF = void 0 === AF ? 1 / 0 : KF - AF,
-               iF = Math.min(Math.max(uF, Number(sF.currentTime)), Number(FF.getComputedTiming().endTime));
-             Number.isFinite(iF) && (sF.currentTime = iF)
-           }
-         }(cF.getAnimations(), FF.getMirror(), this.addedAt, IF)
-       }
-       record(FF) {
- ... (10 more removed lines; see GitHub link above)
+         getClassName() {
+           return "FreeCameraMouseWheelInput"
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L1006-L1091` → after: `L469-L470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L469-L470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/326.js#L469-L470) · [Before (L1006-L1091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/326.js#L1006-L1091)

```diff
-       }
-     }
-     const Yc = new Set(["src", "href", "xlink:href", "poster", "data", "background", "lowsrc", "dynsrc", "manifest", "icon", "action", "formaction", "ping", "codebase", "archive", "longdesc", "rr_src", "rr_dataurl"]),
-       zc = new Set(["srcset", "imagesrcset"]),
-       Bc = new Set(["to", "from", "by", "values"]),
-       Jc = new Set(["srcdoc", "http-equiv", "attributionsrc"]),
-       Sc = /url\(\s*(?:"([^"]*)"|'([^']*)'|([^"')\s]*))\s*\)|@import\s*(?:"([^"]*)"|'([^']*)')|"\s*((?:[a-z][a-z\d+.-]*:|\/\/)[^"]*)"|'\s*((?:[a-z][a-z\d+.-]*:|\/\/)[^']*)'/gi,
-       Vc = /url\(|@import|image-set|\\|["']\s*(?:[a-z][a-z\d+.-]*:|\/\/)/i,
-       tc = /\\(?:([\da-f]{1,6})\s?|(.))/gis,
-       Rc = /url\(|@import(?!\s*"")|\/\\|\\[/\\]/i,
-       pc = /^(?:[a-z][a-z\d+.-]*:|\/\/|\\\\)/i,
-       fc = /^data:image\/(?!svg)/i,
-       Mc = "about:invalid";
- 
-     function ec(FF, cF) {
-       let {
- ... (70 more removed lines; see GitHub link above)
+         set wheelXMoveRelative(bb) {
+           null === bb && this._wheelXAction !== kb.MoveRelative || (this._wheelXAction = kb.MoveRelative, this._wheelXActionCoordinate = bb)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L1093-L1144` → after: `L472-L473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L472-L473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/326.js#L472-L473) · [Before (L1093-L1144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/326.js#L1093-L1144)

```diff
-         return Yc.has(KF) ? ec(cF, IF) ? cF : null : "_csstext" === KF ? ac(cF, IF) : Vc.test(cF) ? xc(cF, IF) : cF
-       }
-       if (Array.isArray(cF)) return cF.map((FF => qc("", FF, IF)));
-       if (null !== cF && "object" === typeof cF) {
-         const KF = "style" === FF.toLowerCase(),
-           sF = {};
-         for (const [FF, uF] of Object.entries(cF)) sF[FF] = qc(KF ? "" : FF, uF, IF);
-         const {
-           id: AF
-         } = sF;
-         if ("number" === typeof AF && IF.styleTextIds.has(AF))
-           for (const FF of ["textContent", "value"]) {
-             const cF = sF[FF];
-             "string" === typeof cF && (sF[FF] = ac(cF, IF))
-           }
-         return sF
- ... (36 more removed lines; see GitHub link above)
+         get wheelXMoveRelative() {
+           return this._wheelXAction !== kb.MoveRelative ? null : this._wheelXActionCoordinate
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L1146-L1160` → after: `L475-L476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L475-L476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/326.js#L475-L476) · [Before (L1146-L1160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/326.js#L1146-L1160)

```diff
-         of IF) "number" === typeof AF && cF.has(AF) && KF.add(sF);
-       return KF
-     }
-     const dc = {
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

#### 28. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L1162-L1197` → after: `L478-L546`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L478-L546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/326.js#L478-L546) · [Before (L1162-L1197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/326.js#L1162-L1197)

```diff
-       },
-       Xc = {
-         pointer: ["none", "coarse", "fine"],
-         "any-pointer": ["none", "coarse", "fine"],
-         hover: ["none", "hover"],
-         "any-hover": ["none", "hover"]
-       },
-       yc = "(min-width: 0px)",
-       lc = "(not (min-width: 0px))",
-       Hc = /@media\b[^{;]*/gi,
-       Oc = /\(\s*((?:any-)?(?:pointer|hover))\s*(?::\s*([a-z]+)\s*)?\)/gi,
-       Uc = /([{;]\s*)(mask-clip\s*:\s*([^;}]*\btext\b[^;}]*))/gi,
-       hc = new Set(["_cssText", "rule", "replace", "replaceSync"]);
- 
-     function mc(FF) {
-       const cF = FF.attributes,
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

#### 29. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L1199-L1238` → after: `L548-L556`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR548) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L548-L556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/326.js#L548-L556) · [Before (L1199-L1238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/326.js#L1199-L1238)

```diff
-       }
-       return IF
-     }
- 
-     function Zc(FF, cF, IF) {
-       var KF;
-       if ("string" === typeof FF) {
-         if (!cF) return FF;
-         const KF = function(FF) {
-           return FF.replace(Uc, "$1-webkit-mask-clip: $3; $2")
-         }(FF);
-         return null === IF.pointer ? KF : function(FF, cF) {
-           return FF.replace(Hc, (FF => FF.replace(Oc, ((FF, IF, KF) => {
-             const sF = IF.toLowerCase(),
-               AF = dc[cF][sF];
-             if (void 0 === KF) return "none" === AF ? lc : yc;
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

#### 30. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L1240-L1271` → after: `L558-L569`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR558) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L558-L569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/326.js#L558-L569) · [Before (L1240-L1271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/326.js#L1240-L1271)

```diff
-         }(FF, IF),
-         {
-           id: AF
-         } = sF,
-         uF = "number" === typeof AF && IF.styleTextIds.has(AF);
-       let iF = null;
-       for (const [bF, oF] of Object.entries(sF)) {
-         const FF = Zc(oF, hc.has(bF) || uF && ("textContent" === bF || "value" === bF), IF);
-         FF !== oF && (iF ??= {
-           ...sF
-         }, iF[bF] = FF)
-       }
-       return null !== (KF = iF) && void 0 !== KF ? KF : sF
-     }
-     const jc = "brv-styles",
-       Nc = [".brv-video-layer { position: absolute !important; margin: 0 !important; padding: 0 !important; border: 0 !important; }", ".brv-video-layer { overflow: hidden !important; pointer-events: none !important; background: none !important; transform: none !important; }", ".b … [truncated]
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

#### 31. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L1273-L1341` → after: `L571-L581`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR571) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L571-L581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/326.js#L571-L581) · [Before (L1273-L1341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/326.js#L1273-L1341)

```diff
-           }))
-         }(function(FF, cF) {
-           const IF = {
-             hosts: cF,
-             styleTextIds: Tc(FF)
-           };
-           return FF.map((FF => FF.type === TF.d.Meta ? FF : {
-             ...FF,
-             data: qc("data", FF.data, IF)
-           }))
-         }(cF, AF), IF);
-         return new Ec(FF, bF, KF, sF, uF, iF)
-       }
-       constructor(FF, cF, IF, KF, sF, AF) {
-         var uF, iF, bF, oF;
-         this.domClock = IF, this.canvasSelectors = KF, this.videoLayer = sF, this.replayer = void 0, this.pausedAnimations = new Qc, this.firstDomMs = void 0, this.lastDomMs = void 0, this.lastCanvasRectMs = -1 / 0, this.lastDomCheckMs = -1 / 0, this.firstDomMs = null !== (uF = n … [truncated]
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

#### 32. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L1343-L1391` → after: `L583-L593`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR583) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L583-L593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/326.js#L583-L593) · [Before (L1343-L1391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/326.js#L1343-L1391)

```diff
-             return null
-           }(FF, this.canvasSelectors),
-           IF = this.videoLayer.element;
-         null !== cF ? (IF.previousSibling !== cF && cF.after(IF), IF.style.display = "", IF.style.left = `${cF.offsetLeft}px`, IF.style.top = `${cF.offsetTop}px`, IF.style.width = `${cF.offsetWidth}px`, IF.style.height = `${cF.offsetHeight}px`) : IF.style.display = "none"
-       }
-     }
-     const gc = {
-       width: 1280,
-       height: 720
-     };
-     class Wc {
-       constructor(FF, cF) {
-         this.root = FF, this.onViewportChanged = cF, this.element = void 0, this.viewport = null, this.resizeObserver = void 0, this.element = document.createElement("div"), this.element.className = "brv-stage", FF.appendChild(this.element), this.resizeObserver = new ResizeObserv … [truncated]
-           this.fit()
-         })), this.resizeObserver.observe(FF)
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

#### 33. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L1393-L1422` → after: `L595-L687`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L595-L687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/326.js#L595-L687) · [Before (L1393-L1422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/326.js#L1393-L1422)

```diff
-           }(FF)) && void 0 !== cF ? cF : []
-         })))
-       }
-       get(FF) {
-         return this.urls.get(FF)
-       }
-       update(FF, cF, IF) {
-         this.urls.request(function(FF, cF, IF, KF) {
-           return FF.filter((FF => FF.endMs > cF && FF.startMs < cF + IF && KF(FF.sequence))).map((FF => FF.sequence))
-         }(FF, cF, 12e4 * Math.max(1, IF), (FF => this.urls.needs(FF))))
-       }
-       destroy() {
-         this.urls.destroy()
-       }
-     }
-     async function FI(FF, cF, IF) {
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

#### 34. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L1424-L1482` → after: `L689-L713`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR689) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L689-L713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/326.js#L689-L713) · [Before (L1424-L1482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/326.js#L1424-L1482)

```diff
-       })()))), KF.slice(0, sF)
-     }
- 
-     function cI(FF) {
-       const cF = [];
-       let IF = 0;
-       for (const rF of FF) cF.push(IF), IF += rF.byteLength;
-       let KF = 0;
-       const sF = IF => {
-           for (; cF[KF] > IF;) KF--;
-           for (; KF + 1 < cF.length && cF[KF + 1] <= IF;) KF++;
-           return FF[KF][IF - cF[KF]]
-         },
-         AF = FF => sF(FF) * 2 ** 24 + 65536 * sF(FF + 1) + 256 * sF(FF + 2) + sF(FF + 3);
-       let uF = 0,
-         iF = !1,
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

#### 35. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L1484-L1522` → after: `L715-L718`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR715) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L715-L718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/326.js#L715-L718) · [Before (L1484-L1522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/326.js#L1484-L1522)

```diff
-               return IF
-             }(cF, IF), {
-               type: "video/mp4"
-             })
-           }(KF);
-         return null !== sF && KF.length === cF.length && this.remember(sI(FF, cF.length), sF), sF
-       }
-       remember(FF, cF) {
-         this.blobs.delete(FF), this.blobs.set(FF, cF), this.blobs.size > this.capacity && this.blobs.delete(this.blobs.keys().next().value)
-       }
-     }
- 
-     function sI(FF, cF) {
-       return `${FF}/${cF}`
-     }
- 
- ... (23 more removed lines; see GitHub link above)
+             }), this._observer = this.camera.N_()._inputManager._addCameraPointerObserver(this._pointerInput, wb.c.POINTERDOWN | wb.c.POINTERUP | wb.c.POINTERMOVE), this._onLostFocus) {
+             const bb = this.camera.MG().getInputElement();
+             bb && bb.addEventListener("blur", this._onLostFocus)
+           }
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L1524-L1559` → after: `L720-L727`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR720) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L720-L727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/326.js#L720-L727) · [Before (L1524-L1559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/326.js#L1524-L1559)

```diff
-       }
-       return null
-     }
- 
-     function iI(FF, cF) {
-       return (cF - FF.startMs) / 1e3
-     }
- 
-     function bI(FF) {
-       return Math.max(.4, .1 * FF)
-     }
- 
-     function oI(FF) {
-       return Math.max(.0625, Math.min(16, FF))
-     }
-     class rI {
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

#### 37. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L1561-L1589` → after: `L729-L747`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR729) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L729-L747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/326.js#L729-L747) · [Before (L1561-L1589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/326.js#L1561-L1589)

```diff
-       }
-       failedAt(FF) {
-         const cF = uI(this.segments, FF);
-         return null !== cF && this.failed.has(cF.sequence)
-       }
-       replaceSegments(FF, cF) {
-         for (const IF of this.slots.values()) this.release(IF);
-         this.slots.clear(), this.failed.clear(), this.segments = AI(FF), this.segmentUrls.reset(this.segments), this.still = cF
-       }
-       update(FF) {
-         var cF, IF;
-         this.segmentUrls.update(this.segments, FF, this.clock.speed);
-         const KF = uI(this.segments, FF),
-           sF = function(FF, cF) {
-             const IF = FF.find((FF => FF.startMs > cF));
-             return void 0 === IF ? null : IF.startMs - cF <= ("parts" in IF ? 15e3 : 8e3) ? IF : null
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

#### 38. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L1591-L1605` → after: `L749-L750`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR749) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L749-L750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/326.js#L749-L750) · [Before (L1591-L1605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/326.js#L1591-L1605)

```diff
-       }
-       getSyncStats() {
-         const {
-           frames: FF,
-           sumAbsDriftMs: cF,
-           maxAbsDriftMs: IF,
-           withinOneFrame: KF,
-           seeks: sF
-         } = this.stats;
-         return {
-           frames: FF,
-           meanAbsDriftMs: 0 === FF ? 0 : cF / FF,
-           maxAbsDriftMs: IF,
-           withinOneFrame: 0 === FF ? 1 : KF / FF,
-           seeks: sF
+         getClassName() {
+           return "FreeCameraTouchInput"
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L1607-L1614` → after: `L752-L753`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR752) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L752-L753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/326.js#L752-L753) · [Before (L1607-L1614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/326.js#L1607-L1614)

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

#### 40. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L1617-L1622` → after: `L797-L798`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR797) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L797-L798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/326.js#L797-L798) · [Before (L1617-L1622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/326.js#L1617-L1622)

```diff
-       noteClockJump() {
-         this.lastSeekWallMs = this.wallNowMs(), this.lastPresented = null
-       }
-       destroy() {
-         for (const FF of this.slots.values()) this.release(FF);
-         this.slots.clear(), this.segmentUrls.destroy(), this.element.remove()
+       addKeyboard() {
+         return this.add(new Ab), this
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L1624-L1674` → after: `L800-L802`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR800) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L800-L802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/326.js#L800-L802) · [Before (L1624-L1674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/326.js#L1624-L1674)

```diff
-       sync(FF, cF) {
-         const {
-           video: IF
-         } = FF;
-         if (IF.seeking) return;
-         const {
-           playing: KF,
-           speed: sF
-         } = this.clock, AF = KF && sF < 16, uF = function(FF) {
-           let {
-             targetS: cF,
-             currentS: IF,
-             playing: KF,
-             speed: sF,
-             frameDurationS: AF
-           } = FF;
- ... (35 more removed lines; see GitHub link above)
+       addMouse() {
+         let bb = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
+         return this._mouseInput || (this._mouseInput = new Xb(bb), this.add(this._mouseInput)), this
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L1676-L1701` → after: `L804-L805`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR804) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L804-L805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/326.js#L804-L805) · [Before (L1676-L1701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/326.js#L1676-L1701)

```diff
-       getSlot(FF) {
-         const cF = this.slots.get(FF.sequence);
-         if (void 0 !== cF) return cF;
-         const IF = "parts" in FF ? this.blobs.get(FF.sequence, FF.parts) : null,
-           KF = null === IF ? this.segmentUrls.get(FF.sequence) : null;
-         if ("pending" === KF) return null;
-         if ("failed" === KF) return this.failed.has(FF.sequence) || (console.error(`Replay video segment ${FF.sequence} has no URLs to load.`), this.markFailed(FF)), null;
-         const sF = document.createElement("video");
-         sF.className = "brv-video", sF.muted = !0, sF.playsInline = !0, sF.preload = "auto", sF.disablePictureInPicture = !0;
-         const AF = {
-           segment: FF,
-           video: sF,
-           seekStartedWallMs: null,
-           objectUrl: null,
-           abort: new AbortController
-         };
- ... (10 more removed lines; see GitHub link above)
+       removeMouse() {
+         return this._mouseInput && this.remove(this._mouseInput), this
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L1703-L1708` → after: `L807-L808`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR807) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L807-L808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/326.js#L807-L808) · [Before (L1703-L1708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/326.js#L1703-L1708)

```diff
-       loadParts(FF, cF) {
-         this.blobs.load(FF.segment.sequence, cF, FF.abort.signal).then((cF => {
-           if (this.slots.get(FF.segment.sequence) === FF) return null === cF ? (console.error(`Replay video segment ${FF.segment.sequence} has no playable parts.`), void this.markFailed(FF.segment)) : void this.playBlob(FF, cF)
-         }), (cF => {
-           this.slots.get(FF.segment.sequence) === FF && (console.error(`Replay video segment ${FF.segment.sequence} failed to load.`, cF), this.markFailed(FF.segment))
-         }))
+       addMouseWheel() {
+         return this._mouseWheelInput || (this._mouseWheelInput = new ib, this.add(this._mouseWheelInput)), this
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L1710-L1711` → after: `L810-L811`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR810) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L810-L811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/326.js#L810-L811) · [Before (L1710-L1711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/326.js#L1710-L1711)

```diff
-       playBlob(FF, cF) {
-         FF.objectUrl = URL.createObjectURL(cF), FF.video.src = FF.objectUrl
+       removeMouseWheel() {
+         return this._mouseWheelInput && this.remove(this._mouseWheelInput), this
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L1713-L1714` → after: `L813-L814`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR813) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L813-L814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/326.js#L813-L814) · [Before (L1713-L1714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/326.js#L1713-L1714)

```diff
-       markFailed(FF) {
-         this.failed.add(FF.sequence), this.onLoadFailed()
+       addTouch() {
+         return this.add(new ab), this
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L1716-L1720` → after: `L816-L817`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR816) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L816-L817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/326.js#L816-L817) · [Before (L1716-L1720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/326.js#L1716-L1720)

```diff
-       showStill(FF) {
-         const cF = null !== FF && FF.url !== this.failedStillUrl ? FF : null;
-         null !== cF && this.stillImage.getAttribute("src") !== cF.url && (this.stillImage.src = cF.url);
-         const IF = null !== cF && this.stillImage.complete && this.stillImage.naturalWidth > 0;
-         IF !== this.stillShown && (this.stillImage.classList.toggle("brv-still-shown", IF), this.stillShown = IF)
+       clear() {
+         super.clear(), this._mouseInput = null
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L1722` → after: `L819-L822`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR819) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L819-L822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/326.js#L819-L822) · [Before (L1722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/326.js#L1722)

```diff
-       show(FF) {
+     }(lb = zb.prototype).addDeviceOrientation ?? (lb.addDeviceOrientation = (0, xb.e)("FreeCameraInputsManager", "addDeviceOrientation")), (Nb = zb.prototype).addVirtualJoystick ?? (Nb.addVirtualJoystick = (0, xb.e)("FreeCameraInputsManager", "addVirtualJoystick")), (sb = zb.prot … [truncated]
+     var Pb = Qb(44085),
+       gb = Qb(40674);
+     let Jb = (() => {
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L1724-L1748` → after: `L824-L836`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR824) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L824-L836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/326.js#L824-L836) · [Before (L1724-L1748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/326.js#L1724-L1748)

```diff
-         this.shown !== FF && (null === (cF = this.shown) || void 0 === cF || cF.video.classList.remove("brv-video-shown"), null === FF || void 0 === FF || FF.video.classList.add("brv-video-shown"), this.shown = FF)
-       }
-       evictExcept(FF) {
-         for (const [cF, IF] of this.slots) FF.includes(IF.segment) || (this.release(IF), this.slots.delete(cF))
-       }
-       release(FF) {
-         this.shown === FF && (this.shown = null), FF.abort.abort(), FF.video.pause(), FF.video.removeAttribute("src"), FF.video.load(), FF.video.remove(), null !== FF.objectUrl && URL.revokeObjectURL(FF.objectUrl)
-       }
-       watchFrames(FF) {
-         const {
-           video: cF
-         } = FF;
-         if ("function" !== typeof cF.requestVideoFrameCallback) return;
-         const IF = (KF, sF) => {
-           if (!this.slots.has(FF.segment.sequence)) return;
-           const AF = cF.ownerDocument.defaultView,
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

#### 49. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L1750-L1784` → after: `L838-L840`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR838) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L838-L840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/326.js#L838-L840) · [Before (L1750-L1784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/326.js#L1750-L1784)

```diff
-           this.lastPresented = {
-             slot: FF,
-             mediaTimeS: sF.mediaTime,
-             clockMediaTimeS: iF
-           }, cF.requestVideoFrameCallback(IF)
-         };
-         cF.requestVideoFrameCallback(IF)
-       }
-     }
-     const GI = 1 / 30,
-       kI = ["#noa-canvas", "#noa-container"];
-     class QI {
-       constructor(FF, cF) {
-         var IF, KF, sF, AF, uF, iF, bF, oF;
-         let rF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
-         this.timeline = void 0, this.chapters = void 0, this.lowFps = void 0, this.stage = void 0, this.clock = void 0, this.annotations = void 0, this.videoLayer = void 0, this.domLayer = void 0, this.listeners = new Set, this.skipInactive = !0, this.ended = !1, this.frame = 0,  … [truncated]
- ... (19 more removed lines; see GitHub link above)
+           set angularSensibility(bb) {
+             const Lb = this.inputs.attached.mouse;
+             Lb && (Lb.angularSensibility = bb)
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L1786-L2425` → after: `L842-L844`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR842) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L842-L844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/326.js#L842-L844) · [Before (L1786-L2425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/326.js#L1786-L2425)

```diff
-         }), this.urlRefresher = new Kc(null !== (uF = rF.refreshUrls) && void 0 !== uF ? uF : null, (FF => {
-           this.videoLayer.replaceSegments(yF(FF.videoSegments), FF.still), this.videoLayer.noteClockJump(), this.annotations.replaceTelemetryUrls(FF.telemetryChunks)
-         })), this.clock = new HF(this.timeline.startMs, GF), this.stage = new Wc(FF, (() => {
-           var FF;
-           null === (FF = this.domLayer) || void 0 === FF || FF.invalidateCanvasRect()
-         })), this.videoLayer = new rI(yF(cF.videoSegments), cF.still, this.clock, GI, GF, null !== (iF = rF.segmentUrls) && void 0 !== iF ? iF : null, (() => {
-           this.urlRefresher.request()
-         })), this.domLayer = Ec.create(this.stage.element, cF.domEvents, cF.recordedPointer, kF, null !== (bF = rF.canvasSelectors) && void 0 !== bF ? bF : kI, null !== (oF = rF.resourceHosts) && void 0 !== oF ? oF : [], this.videoLayer, (FF => {
-           this.stage.setViewport(FF)
-         })), null === this.domLayer && (this.stage.element.classList.add("brv-stage-video-only"), this.stage.element.appendChild(this.videoLayer.element)), this.syncDom(), this.mG()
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

#### 51. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L2427-L2595` → after: `L846-L848`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR846) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L846-L848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/326.js#L846-L848) · [Before (L2427-L2595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/326.js#L2427-L2595)

```diff
-         })).catch((cF => {
-           console.error("Failed to load studio replay", cF), FF || bF({
-             status: "error",
-             message: (0, xF.n)(cF, uF("studio:replayLoadFailed"))
-           })
-         })), () => {
-           FF = !0
-         }
-       }), [cF, IF, oF]), "loading" === iF.status ? (0, BF.jsx)("div", {
-         className: "StudioReplaysMessage",
-         children: (0, BF.jsx)(DF.b, {})
-       }) : "preparing" === iF.status ? (0, BF.jsxs)("div", {
-         className: "StudioReplaysMessage",
-         children: [(0, BF.jsx)(DF.b, {}), uF("studio:replayPreparing")]
-       }) : "error" === iF.status ? (0, BF.jsxs)("div", {
-         className: "StudioReplaysMessage",
- ... (153 more removed lines; see GitHub link above)
+           set keysUp(bb) {
+             const Lb = this.inputs.attached.keyboard;
+             Lb && (Lb.keysUp = bb)
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L2597-L2650` → after: `L850-L982`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR850) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L850-L982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/326.js#L850-L982) · [Before (L2597-L2650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/326.js#L2597-L2650)

```diff
-         }), [FF]), sF
-       }(sF, uF), [oF, rF] = (0, eF.o)(), GF = (0, xF.L)(oF.get(qI)), kF = (0, xF.K)(oF.get(PI)), QF = oF.get(aI), YF = "loaded" === bF.status ? (0, xF.c)(bF.value.recordings, GF, kF) : [], zF = "loaded" === bF.status ? (0, xF.V)(bF.value.recordings, YF, QF) : [], JF = null !== (c … [truncated]
- 
-       function PF(FF) {
-         FF === SF && FF === JF || (qF.current = null, fF.current = !0, RF(!0), VF(FF), rF((cF => {
-           (0, eF.j)(cF, aI, FF)
-         }), {
-           push: !0
-         }))
-       }
- 
-       function TF(FF) {
-         let cF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-         JF !== SF && (qF.current = JF), rF((IF => {
-           (0, eF.j)(IF, aI, JF), (0, eF.j)(IF, qI, (0, xF.h)(FF)), cF && (0, eF.j)(IF, PI, null)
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

#### 53. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L2652-L2662` → after: `L984-L995`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR984) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L984-L995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/326.js#L984-L995) · [Before (L2652-L2662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/326.js#L2652-L2662)

```diff
-             children: [iF("studio:replaysFilterEndedAt", {
-               minutes: (0, aF.y)(kF.minute, kF.orLonger ? kF.minute : 1 / 0)
-             }), (0, BF.jsx)(CF.b, {
-               name: "xmark"
-             })]
-           }), yF.map((FF => (0, BF.jsx)(LF.T, {
-             active: GF.includes(FF),
-             onClick: () => {
-               ! function(FF) {
-                 TF(GF.includes(FF) ? GF.filter((cF => cF !== FF)) : [...GF, FF])
-               }(FF)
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

#### 54. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L2664-L2687` → after: `L997-L1007`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR997) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L997-L1007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/326.js#L997-L1007) · [Before (L2664-L2687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/326.js#L2664-L2687)

```diff
-             children: iF(TI[FF])
-           }, FF))), XF > 0 && (0, BF.jsx)("span", {
-             className: "StudioReplaysQuota",
-             children: iF("studio:replaysQuota", {
-               count: XF
-             })
-           })]
-         }), (0, BF.jsxs)("div", {
-           className: "StudioReplaysBody",
-           children: [(0, BF.jsxs)("div", {
-             className: "StudioReplaysList",
-             children: [0 === YF.length && (0, BF.jsxs)("div", {
-               className: "StudioReplaysListEmpty",
-               children: [iF("studio:replaysNoMatch"), (0, BF.jsx)(LF.T, {
-                 onClick: () => {
-                   TF([], !0)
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

#### 55. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L2689-L2702` → after: `L1009-L1020`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR1009) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L1009-L1020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/326.js#L1009-L1020) · [Before (L2689-L2702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/326.js#L2689-L2702)

```diff
-             }, FF.recordingId)))]
-           }), null !== JF && (0, BF.jsxs)("div", {
-             ref: pF,
-             className: AF()("StudioReplayViewer", {
-               StudioReplayViewerWaiting: lF
-             }),
-             children: [!lF && (0, BF.jsx)(CI, {
-               gameAnalyticsId: sF,
-               recordingId: JF,
-               userContext: uF,
-               autoPlay: tF
-             }, JF), lF && (0, BF.jsx)(xI, {
-               onPlay: () => {
-                 PF(JF)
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

#### 56. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L2704-L2708` → after: `L1022-L1033`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR1022) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L1022-L1033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/326.js#L1022-L1033) · [Before (L2704-L2708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/326.js#L2704-L2708)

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

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/327.js` (tjvbl.ddc90569 → c6caxy.bad429cd)

- **File**: `bundles/preprod.bloxd.io/chunks/js/327.js` (94 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9)

#### 1. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L5` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/327.js#L4) · [Before (L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/327.js#L5)

```diff
-   43945: (FF, cF, IF) => {
+   44450: (bb, Lb, Qb) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L7-L10` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/327.js#L6) · [Before (L7-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/327.js#L7-L10)

```diff
-       d: () => xu,
-       e: () => au,
-       f: () => qu,
-       j: () => Gb
+       e: () => wb
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L12-L72` → after: `L8-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L8-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/327.js#L8-L17) · [Before (L12-L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/327.js#L12-L72)

```diff
-     var KF, sF = Object.defineProperty,
-       AF = (FF, cF, IF) => ((FF, cF, IF) => cF in FF ? sF(FF, cF, {
-         enumerable: !0,
-         configurable: !0,
-         writable: !0,
-         value: IF
-       }) : FF[cF] = IF)(FF, "symbol" !== typeof cF ? cF + "" : cF, IF),
-       uF = Object.defineProperty,
-       iF = (FF, cF, IF) => ((FF, cF, IF) => cF in FF ? uF(FF, cF, {
-         enumerable: !0,
-         configurable: !0,
-         writable: !0,
-         value: IF
-       }) : FF[cF] = IF)(FF, "symbol" !== typeof cF ? cF + "" : cF, IF),
-       bF = (FF => (FF[FF.Document = 0] = "Document", FF[FF.DocumentType = 1] = "DocumentType", FF[FF.Element = 2] = "Element", FF[FF.Text = 3] = "Text", FF[FF.CDATA = 4] = "CDATA", FF[FF.Comment = 5] = "Comment", FF))(bF || {});
-     const oF = {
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

#### 4. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L74-L154` → after: `L19-L125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L19-L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/327.js#L19-L125) · [Before (L74-L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/327.js#L74-L154)

```diff
-       const AF = null == (KF = YF[FF]) ? void 0 : KF[IF];
-       if (AF) return AF.call(cF);
-       const uF = QF(FF),
-         iF = null == (sF = Object.getOwnPropertyDescriptor(uF, IF)) ? void 0 : sF.get;
-       return iF ? ((YF[FF] || (YF[FF] = {}))[IF] = iF, iF.call(cF)) : cF[IF]
-     }
-     const BF = {};
- 
-     function JF(FF, cF, IF) {
-       const KF = `${FF}.${String(IF)}`;
-       if (BF[KF]) return BF[KF].bind(cF);
-       const sF = QF(FF)[IF];
-       return "function" !== typeof sF ? cF[IF] : (BF[KF] = sF, sF.bind(cF))
-     }
-     let SF = Date.now;
-     /[1-9][0-9]{12}/.test(Date.now().toString()) || (SF = () => (new Date).getTime());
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

#### 5. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L156-L157` → after: `L127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/327.js#L127) · [Before (L156-L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/327.js#L156-L157)

```diff
-         } catch {
-           return () => {}
+           rb ? this._uniformBuffer.update() : this._uniformBuffer.bindUniformBuffer()
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L159-L204` → after: `L129-L130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L129-L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/327.js#L129-L130) · [Before (L159-L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/327.js#L159-L204)

```diff
-       }
-     };
- 
-     function tF(FF) {
-       return FF.nodeType === FF.ELEMENT_NODE
-     }
- 
-     function RF(FF) {
-       const cF = FF && "host" in FF && "mode" in FF && VF.host(FF) || null;
-       return Boolean(cF && "shadowRoot" in cF && VF.shadowRoot(cF) === FF)
-     }
- 
-     function pF(FF) {
-       return "[object ShadowRoot]" === Object.prototype.toString.call(FF)
-     }
- 
- ... (30 more removed lines; see GitHub link above)
+         getClassName() {
+           return "Light"
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L206-L253` → after: `L132-L136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L132-L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/327.js#L132-L136) · [Before (L206-L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/327.js#L206-L253)

```diff
-         return FF.styleSheet.href ? yF(cF, FF.styleSheet.href) : cF
-       } {
-         let IF = FF.cssText;
-         return function(FF) {
-           return "selectorText" in FF
-         }(FF) && FF.selectorText.includes(":") && (IF = function(FF) {
-           const cF = /(\[(?:[\w-]+)[^\\])(:(?:[\w-]+)\])/gm;
-           return FF.replace(cF, "$1\\$2")
-         }(IF)), cF ? yF(IF, cF) : IF
-       }
-     }
-     class eF {
-       constructor() {
-         iF(this, "idNodeMap", new Map), iF(this, "nodeMetaMap", new WeakMap)
-       }
-       getId(FF) {
- ... (32 more removed lines; see GitHub link above)
+         toString(bb) {
+           let Lb = "Name: " + this.name;
+           if (Lb += ", type: " + ["Point", "Directional", "Spot", "Hemispheric", "Clustered"][this.getTypeID()], this.animations)
+             for (let Qb = 0; Qb < this.animations.length; Qb++) Lb += ", animation[0]: " + this.animations[Qb].toString(bb);
+           return Lb
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L255-L375` → after: `L138-L139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L138-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/327.js#L138-L139) · [Before (L255-L375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/327.js#L255-L375)

```diff
-         this.idNodeMap.set(FF, cF)
-       }
-       reset() {
-         this.idNodeMap = new Map, this.nodeMetaMap = new WeakMap
-       }
-     }
- 
-     function DF() {
-       return new eF
-     }
- 
-     function LF(FF) {
-       let {
-         element: cF,
-         maskInputOptions: IF,
-         tagName: KF,
- ... (105 more removed lines; see GitHub link above)
+         _syncParentEnabledState() {
+           super._syncParentEnabledState(), this.nC() || this._resyncMeshes()
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L377-L415` → after: `L141-L255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L141-L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/327.js#L141-L255) · [Before (L377-L415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/327.js#L377-L415)

```diff
-         return sF.push(FF), sF
-       }(FF, cF).join("/* rr_split */")
-     }
-     let mF = 1;
-     const nF = new RegExp("[^a-z0-9-_:]");
- 
-     function ZF() {
-       return mF++
-     }
-     let jF, NF;
-     const wF = /^[^ \t\n\r\u000c]+/,
-       EF = /^[, \t\n\r\u000c]+/;
-     const gF = new WeakMap;
- 
-     function WF(FF, cF) {
-       return cF && "" !== cF.trim() ? Fc(FF, cF) : cF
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

#### 10. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L417-L429` → after: `L257-L275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L257-L275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/327.js#L257-L275) · [Before (L417-L429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/327.js#L417-L429)

```diff
-         const sF = [];
-         for (; KF(EF), !(IF >= cF.length);) {
-           let AF = KF(wF);
-           if ("," === AF.slice(-1)) AF = WF(FF, AF.substring(0, AF.length - 1)), sF.push(AF);
-           else {
-             let KF = "";
-             AF = WF(FF, AF);
-             let uF = !1;
-             for (;;) {
-               const FF = cF.charAt(IF);
-               if ("" === FF) {
-                 sF.push((AF + KF).trim());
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

#### 11. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L431-L434` → after: `L277-L286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L277-L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/327.js#L277-L286) · [Before (L431-L434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/327.js#L431-L434)

```diff
-               if (uF) ")" === FF && (uF = !1);
-               else {
-                 if ("," === FF) {
-                   IF += 1, sF.push((AF + KF).trim());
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

#### 12. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L439-L440` → after: `L290-L293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L290-L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/327.js#L290-L293) · [Before (L439-L440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/327.js#L439-L440)

```diff
-               KF += FF, IF += 1
-             }
+               break;
+             case bb.LIGHTTYPEID_HEMISPHERICLIGHT:
+             case bb.LIGHTTYPEID_RECT_AREALIGHT:
+               Lb = 1
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L443-L555` → after: `L297-L348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L297-L348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/327.js#L297-L348) · [Before (L443-L555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/327.js#L443-L555)

```diff
-         return sF.join(", ")
-       }(FF, KF) : "style" === IF ? yF(KF, Fc(FF)) : "object" === cF && "data" === IF ? WF(FF, KF) : KF : KF
-     }
- 
-     function Ic(FF, cF, IF) {
-       return ["video", "audio"].includes(FF) && "autoplay" === CF(cF)
-     }
- 
-     function Kc(FF, cF, IF) {
-       if (!FF) return !1;
-       if (FF.nodeType !== FF.ELEMENT_NODE) return !!IF && Kc(VF.parentNode(FF), cF, IF);
-       for (let KF = FF.classList.length; KF--;) {
-         const IF = FF.classList[KF];
-         if (cF.test(IF)) return !0
-       }
-       return !!IF && Kc(VF.parentNode(FF), cF, IF)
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

#### 14. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L557-L560` → after: `L350-L361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L350-L361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/327.js#L350-L361) · [Before (L557-L560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/327.js#L557-L560)

```diff
-             if ("link" === BF && AF) {
-               const cF = Array.from(IF.styleSheets).find((cF => cF.href === FF.href));
-               let KF = null;
-               cF && (KF = fF(cF)), KF && (delete JF.rel, delete JF.href, JF._cssText = KF)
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

#### 15. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L562-L564` → after: `L363-L374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L363-L374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/327.js#L363-L374) · [Before (L562-L564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/327.js#L562-L564)

```diff
-             if ("style" === BF && FF.sheet) {
-               let cF = fF(FF.sheet);
-               cF && (FF.childNodes.length > 1 && (cF = hF(cF, FF)), JF._cssText = cF)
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

#### 16. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L566-L576` → after: `L376-L387`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L376-L387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/327.js#L376-L387) · [Before (L566-L576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/327.js#L566-L576)

```diff
-             if (["input", "textarea", "select"].includes(BF)) {
-               const cF = FF.value,
-                 IF = FF.checked;
-               "radio" !== JF.type && "checkbox" !== JF.type && "submit" !== JF.type && "button" !== JF.type && cF ? JF.value = LF({
-                 element: FF,
-                 type: aF(FF),
-                 tagName: BF,
-                 value: cF,
-                 maskInputOptions: uF,
-                 maskInputFn: iF
-               }) : IF && (JF.checked = IF)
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

#### 17. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L578-L596` → after: `L389-L400`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R389) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L389-L400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/327.js#L389-L400) · [Before (L578-L596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/327.js#L578-L596)

```diff
-             "option" === BF && (FF.selected && !uF.select ? JF.selected = !0 : delete JF.selected);
-             "dialog" === BF && FF.open && (JF.rr_open_mode = FF.matches("dialog:modal") ? "modal" : "non-modal");
-             if ("canvas" === BF && GF)
-               if ("2d" === FF.__context)(function(FF) {
-                 const cF = FF.getContext("2d");
-                 if (!cF) return !0;
-                 for (let IF = 0; IF < FF.width; IF += 50)
-                   for (let KF = 0; KF < FF.height; KF += 50) {
-                     const sF = cF.getImageData,
-                       AF = xF in sF ? sF[xF] : sF;
-                     if (new Uint32Array(AF.call(cF, IF, KF, Math.min(50, FF.width - IF), Math.min(50, FF.height - KF)).data.buffer).some((FF => 0 !== FF))) return !1
-                   }
-                 return !0
-               })(FF) || (JF.rr_dataURL = FF.toDataURL(oF.type, oF.quality));
-               else if (!("__context" in FF)) {
-               const cF = FF.toDataURL(oF.type, oF.quality),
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

#### 18. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L598-L613` → after: `L402-L413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R402) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L402-L413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/327.js#L402-L413) · [Before (L598-L613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/327.js#L598-L613)

```diff
-             if ("img" === BF && rF) {
-               jF || (jF = IF.createElement("canvas"), NF = jF.getContext("2d"));
-               const cF = FF,
-                 KF = cF.currentSrc || cF.getAttribute("src") || "<unknown-src>",
-                 sF = cF.crossOrigin,
-                 AF = () => {
-                   cF.removeEventListener("load", AF);
-                   try {
-                     jF.width = cF.naturalWidth, jF.height = cF.naturalHeight, NF.drawImage(cF, 0, 0), JF.rr_dataURL = jF.toDataURL(oF.type, oF.quality)
-                   } catch (FF) {
-                     if ("anonymous" !== cF.crossOrigin) return cF.crossOrigin = "anonymous", void(cF.complete && 0 !== cF.naturalWidth ? AF() : cF.addEventListener("load", AF));
-                     console.warn(`Cannot inline img src=${KF}! Error: ${FF}`)
-                   }
-                   "anonymous" === cF.crossOrigin && (sF ? JF.crossOrigin = sF : cF.removeAttribute("crossorigin"))
-                 };
-               cF.complete && 0 !== cF.naturalWidth ? AF() : cF.addEventListener("load", AF)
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
