# Changed — Bundle Modifications Report (Part 060 / 134)

- **Updated at**: `2026-12-02T03:48 JST`
- **Part**: `60 / 134` (**293** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 059](part-059.md) · [Part 061 →](part-061.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/310.js` (1zrnn8.1a81ae0c → 31brog.767ccb17 · continued)

- **File**: `bundles/bloxd.io/chunks/js/310.js` (84 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d)

#### 61. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L1127-L1141` → after: `L921-L932`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR921) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L921-L932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/310.js#L921-L932) · [Before (L1127-L1141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/310.js#L1127-L1141)

```diff
-           this._uniformBuffer.dispose(), this._drawWrapper.effect && (this._storeEffectOnSubMeshes || this._drawWrapper.effect.dispose(), this._drawWrapper.effect = null), this.metadata = null, this.zW.notifyObservers(this), this.zW.clear(), this._onBindObservable && this._onBind … [truncated]
-         }
-         _disposeMeshResources(ee) {
-           if (!ee) return;
-           const Me = ee.geometry,
-             Pe = ee._internalAbstractMeshDataInfo._materialForRenderPass;
-           if (this._storeEffectOnSubMeshes) {
-             if (ee.aJ && Pe)
-               for (const Be of ee.aJ) {
-                 const ee = Be._drawWrappers;
-                 for (let fe = 0; fe < ee.length; fe++) {
-                   const Ee = ee[fe]?.effect;
-                   if (!Ee) continue;
-                   Pe[fe] === this && (Me?._releaseVertexArrayObject(Ee), Be._removeDrawWrapper(fe, !0, !0))
-                 }
+             },
+             metadata: kr
+           }, br, Sr), (0, pr.h)(null, null, tr, {
+             kind: "field",
+             name: "priority",
+             static: !1,
+             private: !1,
+             access: {
+               has: rr => "priority" in rr,
+               get: rr => rr.priority,
+               set: (rr, Lr) => {
+                 rr.priority = Lr
```

#### 62. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L1143-L1162` → after: `L934-L992`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR934) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L934-L992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/310.js#L934-L992) · [Before (L1143-L1162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/310.js#L1143-L1162)

```diff
-           } else Me?._releaseVertexArrayObject(this._drawWrapper.effect);
-           ee.material !== this || ee.Bge || (ee.material = null)
-         }
-         serialize() {
-           const ee = ie.e.Serialize(this);
-           return ee.stencil = this.stencil.serialize(), ee.uniqueId = this.uniqueId, this._serializePlugins(ee), ee
-         }
-         _serializePlugins(ee) {
-           if (ee.plugins = {}, this.pluginManager)
-             for (const Me of this.pluginManager._plugins) Me.doNotSerialize || (ee.plugins[Me.getClassName()] = Me.serialize())
-         }
-         static ParseAlphaMode(ee, Me) {
-           void 0 !== ee._alphaMode ? Me._alphaMode = Array.isArray(ee._alphaMode) ? [...ee._alphaMode] : [ee._alphaMode] : void 0 !== ee.alphaMode ? Me._alphaMode = Array.isArray(ee.alphaMode) ? [...ee.alphaMode] : [ee.alphaMode] : Me._alphaMode = [2]
-         }
-         static Parse(Me, Pe, Be) {
-           if (Me.customType) {
- ... (4 more removed lines; see GitHub link above)
+             },
+             metadata: kr
+           }, Nr, yr), (0, pr.h)(null, null, Kr, {
+             kind: "field",
+             name: "resolveIncludes",
+             static: !1,
+             private: !1,
+             access: {
+               has: rr => "resolveIncludes" in rr,
+               get: rr => rr.resolveIncludes,
+               set: (rr, Lr) => {
+                 rr.resolveIncludes = Lr
+               }
+             },
+             metadata: kr
+           }, qr, Br), (0, pr.h)(null, null, Cr, {
+ ... (43 more added lines; see GitHub link above)
```

#### 63. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L1164-L1174` → after: `L994-L1001`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR994) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L994-L1001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/310.js#L994-L1001) · [Before (L1164-L1174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/310.js#L1164-L1174)

```diff
-         static _ParsePlugins(ee, Me, Pe, Be) {
-           if (ee.plugins)
-             for (const fe in ee.plugins) {
-               const Ne = ee.plugins[fe];
-               let Qe = Me.pluginManager?.getPlugin(Ne.name);
-               if (!Qe) {
-                 const ee = Ee.f.Instantiate("BABYLON." + fe);
-                 ee && (Qe = new ee(Me))
-               }
-               Qe?.parse(Ne, Pe, Be)
-             }
+       }
+     }
+   },
+   43173: (rr, Lr, tr) => {
+     function pr(rr) {
+       return class extends rr {
+         constructor() {
+           super(...arguments), this.PREPASS = !1, this.PREPASS_COLOR = !1, this.PREPASS_COLOR_INDEX = -1, this.PREPASS_IRRADIANCE_LEGACY = !1, this.PREPASS_IRRADIANCE_LEGACY_INDEX = -1, this.PREPASS_IRRADIANCE = !1, this.PREPASS_IRRADIANCE_INDEX = -1, this.PREPASS_ALBEDO = !1, th … [truncated]
```

#### 64. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L1176-L1557` → after: `L1003-L1007`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR1003) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L1003-L1007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/310.js#L1003-L1007) · [Before (L1176-L1557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/310.js#L1176-L1557)

```diff
-       }, (() => {
-         const Ee = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
-         Me = [(0, fe.L)()], Pe = [(0, fe.L)()], Re = [(0, fe.L)()], ue = [(0, fe.L)()], Ze = [(0, fe.L)()], Se = [(0, fe.L)()], re = [(0, fe.L)()], Ie = [(0, fe.L)("alpha")], De = [(0, fe.L)("backFaceCulling")], be = [(0, fe.L)("textureRepetitionMode")], ve = [(0, fe.L)("textureR … [truncated]
-           kind: "getter",
-           name: "pointsCloud",
-           static: !1,
-           private: !1,
-           access: {
-             has: ee => "pointsCloud" in ee,
-             get: ee => ee.pointsCloud
-           },
-           metadata: Ee
-         }, null, qe), (0, Be.j)(ee, null, Ye, {
-           kind: "getter",
-           name: "fillMode",
-           static: !1,
- ... (366 more removed lines; see GitHub link above)
+       }
+     }
+     tr.d(Lr, {
+       c: () => pr
+     })
```

#### 65. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L1559` → after: `L1009`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR1009) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L1009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/310.js#L1009) · [Before (L1559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/310.js#L1559)

```diff
-   43347: (ee, Me, Pe) => {
+   43050: (rr, Lr, tr) => {
```

#### 66. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L1561` → after: `L1011`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR1011) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L1011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/310.js#L1011) · [Before (L1561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/310.js#L1561)

```diff
-       e: () => fe
+       StandardMaterial: () => pr.f
```

#### 67. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L1563-L1716` → after: `L1013-L1014`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR1013) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L1013-L1014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/310.js#L1013-L1014) · [Before (L1563-L1716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/310.js#L1563-L1716)

```diff
-     var Be = Pe(42912);
-     class fe {
-       static get DiffuseTextureEnabled() {
-         return this._DiffuseTextureEnabled
-       }
-       static set DiffuseTextureEnabled(ee) {
-         this._DiffuseTextureEnabled !== ee && (this._DiffuseTextureEnabled = ee, Be.b.MarkAllMaterialsAsDirty(1))
-       }
-       static get BaseWeightTextureEnabled() {
-         return this._BaseWeightTextureEnabled
-       }
-       static set BaseWeightTextureEnabled(ee) {
-         this._BaseWeightTextureEnabled !== ee && (this._BaseWeightTextureEnabled = ee, Be.b.MarkAllMaterialsAsDirty(1))
-       }
-       static get BaseDiffuseRoughnessTextureEnabled() {
-         return this._BaseDiffuseRoughnessTextureEnabled
- ... (138 more removed lines; see GitHub link above)
+     var pr = tr(43056);
+     (0, pr.c)()
```

#### 68. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L1718` → after: `L1016`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR1016) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L1016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/310.js#L1016) · [Before (L1718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/310.js#L1718)

```diff
-   43331: (ee, Me, Pe) => {
+   43056: (rr, Lr, tr) => {
```

#### 69. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L1720-L1748` → after: `L1018-L1019`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR1018) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L1018-L1019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/310.js#L1018-L1019) · [Before (L1720-L1748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/310.js#L1720-L1748)

```diff
-       B: () => oe,
-       E: () => re,
-       H: () => Ae,
-       I: () => ae,
-       K: () => ie,
-       N: () => ke,
-       R: () => Ye,
-       U: () => Ve,
-       V: () => le,
-       Y: () => Xe,
-       ab: () => Ze,
-       db: () => we,
-       e: () => Je,
-       eb: () => Te,
-       h: () => Ie,
-       hb: () => xe,
- ... (13 more removed lines; see GitHub link above)
+       c: () => Jr,
+       f: () => Dr
```

#### 70. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L1750-L1761` → after: `L1021-L1046`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR1021) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L1021-L1046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/310.js#L1021-L1046) · [Before (L1750-L1761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/310.js#L1750-L1761)

```diff
-     var Be = Pe(41287),
-       fe = Pe(39574),
-       Ee = Pe(43197),
-       Ne = Pe(43338),
-       Qe = Pe(43347);
- 
-     function Fe(ee, Me, Pe) {
-       if (!ee || ee.LOGARITHMICDEPTH || ee.indexOf && ee.indexOf("LOGARITHMICDEPTH") >= 0) {
-         const ee = Pe.activeCamera;
-         1 === ee.mode && Be.d.Error("Logarithmic depth is not compatible with orthographic cameras!", 20), Me.setFloat("logarithmicDepthConstant", 2 / (Math.log(ee.maxZ + 1) / Math.LN2))
-       }
-     }
+     var pr = tr(42778),
+       sr = tr(42784),
+       Kr = tr(42879),
+       Cr = tr(42863),
+       br = tr(39406),
+       kr = tr(42911),
+       Sr = tr(43059),
+       Rr = tr(43063),
+       Nr = tr(42884),
+       yr = tr(43077),
+       qr = tr(43068),
+       Br = tr(43131),
+       ar = tr(43126),
+       er = tr(43135),
+       Zr = tr(43138),
+       vr = tr(43117),
+ ... (10 more added lines; see GitHub link above)
```

#### 71. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L1763-L1927` → after: `L1048-L1054`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR1048) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L1048-L1054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/310.js#L1048-L1054) · [Before (L1763-L1927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/310.js#L1763-L1927)

```diff
-         r: 0,
-         g: 0,
-         b: 0
-       },
-       Ue = {
-         NUM_MORPH_INFLUENCERS: 0,
-         NORMAL: !1,
-         TANGENT: !1,
-         UV: !1,
-         UV2: !1,
-         COLOR: !1
-       };
- 
-     function Ke(ee, Me, Pe) {
-       let Be = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
-       Pe && ee.fogEnabled && (!Me || Me.applyFog) && 0 !== ee.fogMode && (Pe.setFloat4("vFogInfos", ee.fogMode, ee.fogStart, ee.fogEnd, ee.fogDensity), Be ? (ee.fogColor.toLinearSpaceToRef(ge, ee.xd().useExactSrgbConversions), Pe.setColor3("vFogColor", ge)) : Pe.setColor3("vFogCo … [truncated]
- ... (149 more removed lines; see GitHub link above)
+       effect: null,
+       subMesh: null
+     };
+     class Fr extends((0, fr.c)((0, lr.c)(qr.b))) {}
+     class ir extends((0, Rr.f)(Fr)) {
+       constructor(rr) {
+         super(rr), this.DIFFUSE = !1, this.DIFFUSEDIRECTUV = 0, this.BAKED_VERTEX_ANIMATION_TEXTURE = !1, this.AMBIENT = !1, this.AMBIENTDIRECTUV = 0, this.OPACITY = !1, this.OPACITYDIRECTUV = 0, this.OPACITYRGB = !1, this.REFLECTION = !1, this.EMISSIVE = !1, this.EMISSIVEDIRECTU … [truncated]
```

#### 72. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L1930-L2048` → after: `L1057-L1209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR1057) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L1057-L1209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/310.js#L1057-L1209) · [Before (L1930-L2048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/310.js#L1930-L2048)

```diff
- 
-     function Je(ee, Me, Pe) {
-       let Be = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
-       if (!ee.lightsEnabled || Be) return !0;
-       const fe = Me.lightSources,
-         Ee = Math.min(fe.length, Pe);
-       for (let Ne = 0; Ne < Ee; Ne++)
-         if (!fe[Ne].areLightTexturesReady()) return !1;
-       return !0
-     }
- 
-     function Xe(ee, Me, Pe, fe) {
-       let Ee = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 4,
-         Ne = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
-       if (!Pe._areLightsDirty) return Pe._needNormals;
-       const Qe = Ee;
- ... (103 more removed lines; see GitHub link above)
+     class nr extends((0, ur.b)(Br.b)) {}
+     let Dr = (() => {
+         var rr, Lr, Rr, qr, lr, fr, ur, Hr, Er, Fr, Dr, Tr, Jr, Wr, Pr, or, Or, Ar, dr, Ir, Xr, Mr, hr, mr, Gr, Qr, Vr, zr, Ur, rL, LL, tL, pL;
+         let sL, KL, CL, bL, kL, SL, RL, NL, yL, qL, BL, aL, eL, ZL, vL, wL, xL, jL, gL, cL, lL, fL, uL, HL, EL, YL, FL, iL, nL, DL, TL, JL, WL, PL, oL, OL, AL, dL, IL, XL, ML, hL, mL, GL, QL, VL, zL, UL, rt, Lt, tt, pt, st, Kt, Ct, bt, kt, St, Rt, Nt, yt, qt, Bt, et, Zt, vt, wt,  … [truncated]
+           Ht = [],
+           Et = [],
+           Yt = [],
+           Ft = [],
+           it = [],
+           nt = [],
+           Dt = [],
+           Tt = [],
+           Jt = [],
+           Wt = [],
+           Pt = [],
+           ot = [],
+ ... (137 more added lines; see GitHub link above)
```

#### 73. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L2050-L2081` → after: `L1211-L1487`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR1211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L1211-L1487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/310.js#L1211-L1487) · [Before (L2050-L2081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/310.js#L2050-L2081)

```diff
-           return Pe
-         }(ee, Be);
-       !1 !== Ee && (Fe = (0, Ne.g)(Pe, ee, Be)), Be.DEPTHPREPASS !== !Me.getColorWrite() && (Be.DEPTHPREPASS = !Be.DEPTHPREPASS, Fe = !0), Be.INSTANCES !== fe && (Be.INSTANCES = fe, Fe = !0), Be.THIN_INSTANCES !== Qe && (Be.THIN_INSTANCES = Qe, Fe = !0), Fe && Be.markAsUnprocesse … [truncated]
-     }
-     const ye = 40,
-       Le = 64,
-       Ce = new WeakMap,
-       We = new WeakSet;
- 
-     function Ye(ee, Me, Pe, fe) {
-       let Ee = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
-         Ne = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
-         Qe = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6];
-       if (!Me._areAttributesDirty && Me._needNormals === Me._normals && Me._needUVs === Me._uvs) return !1;
-       Me._normals = Me._needNormals, Me._uvs = Me._needUVs, Me.NORMAL = Me._needNormals && ee.isVerticesDataPresent("normal"), Me._needNormals && ee.isVerticesDataPresent("tangent") && (Me.TANGENT = !0);
-       for (let Be = 1; Be <= 6; ++Be) Me["UV" + Be] = !!Me._needUVs && ee.isVerticesDataPresent(`uv${1===Be?"":Be}`);
- ... (16 more removed lines; see GitHub link above)
+           set diffuseTexture(rr) {
+             (0, pr.g)(this, Lr, rr, "f")
+           }
+           get ambientTexture() {
+             return (0, pr.c)(this, Rr, "f")
+           }
+           set ambientTexture(rr) {
+             (0, pr.g)(this, Rr, rr, "f")
+           }
+           get opacityTexture() {
+             return (0, pr.c)(this, qr, "f")
+           }
+           set opacityTexture(rr) {
+             (0, pr.g)(this, qr, rr, "f")
+           }
+           get reflectionTexture() {
+ ... (261 more added lines; see GitHub link above)
```

#### 74. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L2083-L2092` → after: `L1489-L1908`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR1489) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L1489-L1908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/310.js#L1489-L1908) · [Before (L2083-L2092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/310.js#L2083-L2092)

```diff
-             const Ne = !0 === Me.MULTIVIEW,
-               Qe = 2 * Me.BonesPerMesh + (Ne ? 1 : 0);
-             if (Ce.get(ee.skeleton) !== Qe) {
-               Ce.set(ee.skeleton, Qe);
-               const Pe = fe.xd().getCaps().maxVertexUniformVectors;
-               if (Pe && !We.has(ee.skeleton)) {
-                 const fe = 4 * Me.BonesPerMesh,
-                   Ee = Ne ? Le : ye,
-                   Qe = Math.max(Pe - Ee, 0);
-                 (fe > Qe || Ne && 3 * fe > Pe) && (We.add(ee.skeleton), Be.d.Warn(`Skeleton "${ee.skeleton.name}": ${ee.skeleton.bones.length} bones stored as vertex uniforms use ${fe} of ~${Qe} usable uniform vectors${Ne?" (multiview)":""} on a device reporting ${Pe}. This can e … [truncated]
+             if (Cr._areFresnelDirty && (rr.FresnelEnabled ? (this._diffuseFresnelParameters || this._opacityFresnelParameters || this._emissiveFresnelParameters || this._refractionFresnelParameters || this._reflectionFresnelParameters) && (Cr.DIFFUSEFRESNEL = this._diffuseFresnel … [truncated]
+               for (let rr = 0; rr < Lr.lightSources.length; rr++)
+                 if (!Lr.lightSources[rr]._isReady()) return !1;
+             (0, xr.ab)(Lr, Kr, this._useLogarithmicDepth, this.pointsCloud, this.fogEnabled, this.needAlphaTestingForMesh(Lr), Cr, this._applyDecalMapAfterDetailMap, this._useVertexPulling, tr.getRenderingMesh(), this._isVertexOutputInvariant), (0, xr.U)(Kr, br, this, Cr, pr, nul … [truncated]
+             let yr = !1;
+             if (Cr.isDirty) {
+               const pr = Cr._areLightsDisposed;
+               Cr.markAsProcessed();
+               const sr = new er.d;
+               Cr.REFLECTION && sr.addFallback(0, "REFLECTION"), Cr.SPECULAR && sr.addFallback(0, "SPECULAR"), Cr.BUMP && sr.addFallback(0, "BUMP"), Cr.PARALLAX && sr.addFallback(1, "PARALLAX"), Cr.PARALLAX_RHS && sr.addFallback(1, "PARALLAX_RHS"), Cr.PARALLAXOCCLUSION && sr.addFa … [truncated]
+               const Rr = [kr.m.PositionKind];
+               Cr.NORMAL && Rr.push(kr.m.NormalKind), Cr.TANGENT && Rr.push(kr.m.TangentKind);
+               for (let rr = 1; rr <= 6; ++rr) Cr["UV" + rr] && Rr.push(`uv${1===rr?"":rr}`);
+               Cr.VERTEXCOLOR && Rr.push(kr.m.ColorKind), (0, xr.I)(Rr, Lr, Cr, sr), (0, xr.J)(Rr, Cr), (0, xr.M)(Rr, Lr, Cr), (0, xr.F)(Rr, Lr, Cr);
+               let qr = "default";
+               const Br = ["world", "view", "viewProjection", "vEyePosition", "vLightsType", "vAmbientColor", "vDiffuseColor", "vSpecularColor", "vEmissiveColor", "visibility", "vFogInfos", "vFogColor", "pointSize", "vDiffuseInfos", "vAmbientInfos", "vOpacityInfos", "vEmissiveInfo … [truncated]
+ ... (404 more added lines; see GitHub link above)
```

#### 75. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L2094-L2208` → after: `L1910-L2674`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR1910) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L1910-L2674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/310.js#L1910-L2674) · [Before (L2094-L2208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/310.js#L2094-L2208)

```diff
-             }
-           }
-         } else Me.NUM_BONE_INFLUENCERS = 0, Me.BonesPerMesh = 0, void 0 !== Me.BONETEXTURE && (Me.BONETEXTURE = !1)
-       }(ee, Me), Ee && function(ee, Me) {
-         const Pe = ee.morphTargetManager;
-         Pe ? (Me.MORPHTARGETS_UV = Pe.supportsUVs && Me.UV1, Me.MORPHTARGETS_UV2 = Pe.supportsUV2s && Me.UV2, Me.MORPHTARGETS_TANGENT = Pe.supportsTangents && Me.TANGENT, Me.MORPHTARGETS_NORMAL = Pe.supportsNormals && Me.NORMAL, Me.MORPHTARGETS_POSITION = Pe.supportsPositions, Me … [truncated]
-       }(ee, Me), Qe && function(ee, Me) {
-         const Pe = ee.bakedVertexAnimationManager;
-         Me.BAKED_VERTEX_ANIMATION_TEXTURE = !(!Pe || !Pe.isEnabled)
-       }(ee, Me), !0
-     }
- 
-     function Te(ee, Me) {
-       if (ee.activeCamera) {
-         const Pe = Me.MULTIVIEW;
-         Me.MULTIVIEW = null !== ee.activeCamera.outputRenderTarget && ee.activeCamera.outputRenderTarget.getViewCount() > 1, Me.MULTIVIEW != Pe && Me.markAsUnprocessed()
- ... (99 more removed lines; see GitHub link above)
+             },
+             metadata: Lr
+           }, Mp, hp), (0, pr.h)(rr, null, AL, {
+             kind: "accessor",
+             name: "useObjectSpaceNormalMap",
+             static: !1,
+             private: !1,
+             access: {
+               has: rr => "useObjectSpaceNormalMap" in rr,
+               get: rr => rr.useObjectSpaceNormalMap,
+               set: (rr, Lr) => {
+                 rr.useObjectSpaceNormalMap = Lr
+               }
+             },
+             metadata: Lr
+           }, Qp, Vp), (0, pr.h)(rr, null, IL, {
+ ... (749 more added lines; see GitHub link above)
```

#### 76. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L2210-L2260` → after: `L2676-L2677`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR2676) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L2676-L2677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/310.js#L2676-L2677) · [Before (L2210-L2260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/310.js#L2210-L2260)

```diff
-     function ce(ee) {
-       let Me = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
-         Pe = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
-         Be = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
-         fe = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
-         Ee = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
-       ee.addUniform("vReflectionInfos", 2), ee.addUniform("reflectionMatrix", 16), Me && ee.addUniform("vReflectionMicrosurfaceInfos", 3), Pe && (ee.addUniform("vReflectionPosition", 3), ee.addUniform("vReflectionSize", 3)), Be && (ee.addUniform("vReflectionFilteringInfo", 2), ee … [truncated]
-     }
-   },
-   43356: (ee, Me, Pe) => {
-     Pe.d(Me, {
-       e: () => Ee
-     });
-     var Be = Pe(39549),
-       fe = Pe(43297);
-     class Ee extends fe.b {
- ... (35 more removed lines; see GitHub link above)
+     function Jr() {
+       Tr || (Tr = !0, (0, Nr.h)(), (0, Hr.h)("BABYLON.StandardMaterial", Dr), Cr.f.DefaultMaterialFactory = rr => new Dr("default material", rr))
```

#### 77. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L2263-L2269` → after: `L2681`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR2681) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L2681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/310.js#L2681) · [Before (L2263-L2269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/310.js#L2263-L2269)

```diff
-   43371: (ee, Me, Pe) => {
-     Pe.d(Me, {
-       b: () => Ee,
-       c: () => fe
-     });
-     const Be = new WeakMap;
- 
+   43171: (rr, Lr, tr) => {
```

#### 78. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L2271-L2294` → after: `L2683-L2685`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR2683) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L2683-L2685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/310.js#L2683-L2685) · [Before (L2271-L2294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/310.js#L2271-L2294)

```diff
-       const Me = ee.getVertexBuffers();
-       if (!Me) return null;
-       let Pe = Be.get(ee);
-       if (Pe) {
-         let ee = !1;
-         for (const Be in Me)
-           if (!Pe.has(Be)) {
-             ee = !0;
-             break
-           } if (!ee) return Pe
-       } else Pe = new Map, Be.set(ee, Pe);
-       for (const Be in Me) {
-         const ee = Me[Be];
-         if (ee) {
-           const Me = ee.byteOffset,
-             fe = ee.byteStride,
- ... (8 more removed lines; see GitHub link above)
+       return class extends rr {
+         constructor() {
+           super(...arguments), this.MAINUV1 = !1, this.MAINUV2 = !1, this.MAINUV3 = !1, this.MAINUV4 = !1, this.MAINUV5 = !1, this.MAINUV6 = !1, this.UV1 = !1, this.UV2 = !1, this.UV3 = !1, this.UV4 = !1, this.UV5 = !1, this.UV6 = !1
```

#### 79. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L2309-L2390` → after: `L2690-L2691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR2690) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L2690-L2691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/310.js#L2690-L2691) · [Before (L2309-L2390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/310.js#L2309-L2390)

```diff
-       c: () => Qe,
-       f: () => Fe
-     });
-     var Be = Pe(43010),
-       fe = Pe(39549),
-       Ee = Pe(43017);
-     let Ne = (() => {
-       var ee;
-       let Me, Pe, fe = [];
-       return ee = class {
-         static extractMinAndMaxIndexed(ee, Me, Pe, Be, fe, Ee) {
-           for (let Ne = Pe; Ne < Pe + Be; Ne++) {
-             const Pe = 3 * Me[Ne],
-               Be = ee[Pe],
-               Qe = ee[Pe + 1],
-               Fe = ee[Pe + 2];
- ... (66 more removed lines; see GitHub link above)
+       c: () => pr
+     })
```

#### 80. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L2392` → after: `L2693`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR2693) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L2693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/310.js#L2693) · [Before (L2392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/310.js#L2392)

```diff
-   43302: (ee, Me, Pe) => {
+   43160: (rr, Lr, tr) => {
```

#### 81. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L2394` → after: `L2695`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR2695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L2695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/310.js#L2695) · [Before (L2394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/310.js#L2394)

```diff
-       e: () => Ue
+       c: () => pr
```

#### 82. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L2403-L2624` → after: `L2698-L2724`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR2698) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L2698-L2724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/310.js#L2698-L2724) · [Before (L2403-L2624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/310.js#L2403-L2624)

```diff
-       get materialDefines() {
-         const ee = this._mainDrawWrapperOverride ? this._mainDrawWrapperOverride.defines : this._getDrawWrapper()?.defines;
-         return "string" === typeof ee ? null : ee
-       }
-       set materialDefines(ee) {
-         (this._mainDrawWrapperOverride ?? this._getDrawWrapper(void 0, !0)).defines = ee
-       }
-       _getDrawWrapper(ee) {
-         let Me = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-         ee = ee ?? this._engine.currentRenderPassId;
-         let Pe = this._drawWrappers[ee];
-         return !Pe && Me && (this._drawWrappers[ee] = Pe = new Fe.b(this._mesh.oW().xd())), Pe
-       }
-       _removeDrawWrapper(ee) {
-         let Me = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
-         (!(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1]) && this._drawWrappers[ee]?.dispose(Me), this._drawWrappers[ee] = void 0
- ... (206 more removed lines; see GitHub link above)
+       constructor(rr, Lr) {
+         this._webGL = {
+           load: rr,
+           loaded: !1,
+           loadPromise: null
+         }, this._webGPU = {
+           load: Lr,
+           loaded: !1,
+           loadPromise: null
+         }
+       }
+       getLoadCallback(rr) {
+         const Lr = 1 === rr ? this._webGPU : this._webGL;
+         return Lr.loaded ? void 0 : async () => {
+           await this._loadAsync(Lr)
+         }
+ ... (11 more added lines; see GitHub link above)
```

#### 83. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L2637-L2646` → after: `L2727-L2728`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR2727) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L2727-L2728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/310.js#L2727-L2728) · [Before (L2637-L2646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/310.js#L2637-L2646)

```diff
-       static CreateFromIndices(ee, Me, Pe, Be, fe) {
-         let Ee = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
-           Ne = Number.MAX_VALUE,
-           Qe = -Number.MAX_VALUE;
-         const Fe = (fe || Be).VEe();
-         for (let ge = Me; ge < Me + Pe; ge++) {
-           const ee = Fe[ge];
-           ee < Ne && (Ne = ee), ee > Qe && (Qe = ee)
-         }
-         return new Ue(ee, Ne, Qe - Ne + 1, Me, Pe, Be, fe, Ee)
+       _completeLoad(rr, Lr) {
+         rr.loaded = Lr, rr.loadPromise = null
```

#### 84. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L2648` → after: `L2730`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR2730) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L2730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/310.js#L2730) · [Before (L2648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/310.js#L2648)

```diff
-     }(Be = Ue.prototype).projectToRef ?? (Be.projectToRef = (0, ge.g)("SubMesh", "projectToRef"))
+     }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/311.js` (1zrnn8.1a81ae0c → 31brog.767ccb17)

- **File**: `bundles/bloxd.io/chunks/js/311.js` (50 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab)

#### 1. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L4` → after: `L4-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L4-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/311.js#L4-L14) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/311.js#L4)

```diff
-   55261: (ee, Me, Pe) => {
+   43086: (rr, Lr, tr) => {
+     tr.d(Lr, {
+       e: () => pr
+     });
+     class pr {
+       constructor(rr, Lr, tr) {
+         this.bu = rr, this.bv = Lr, this.distance = tr, this.faceId = 0, this.subMeshId = 0, this._internalSubMeshId = 0
+       }
+     }
+   },
+   43100: (rr, Lr, tr) => {
```

#### 2. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L8-L9` → after: `L18-L341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L18-L341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/311.js#L18-L341) · [Before (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/311.js#L8-L9)

```diff
-     class Be {}
-     Be.AUTOSAMPLERSUFFIX = "Sampler", Be.DISABLEUA = "#define DISABLE_UNIFORMITY_ANALYSIS", Be.ALPHA_DISABLE = 0, Be.ALPHA_ADD = 1, Be.ALPHA_COMBINE = 2, Be.ALPHA_SUBTRACT = 3, Be.ALPHA_MULTIPLY = 4, Be.ALPHA_MAXIMIZED = 5, Be.ALPHA_ONEONE = 6, Be.ALPHA_PREMULTIPLIED = 7, Be.ALPH … [truncated]
+     var pr = tr(39296),
+       sr = tr(39282),
+       Kr = tr(39287);
+     class Cr {
+       constructor(rr, Lr, tr) {
+         this.vectors = (0, pr.d)(8, sr.r.Zero), this.center = sr.r.Zero(), this.centerWorld = sr.r.Zero(), this.extendSize = sr.r.Zero(), this.extendSizeWorld = sr.r.Zero(), this.directions = (0, pr.d)(3, sr.r.Zero), this.vectorsWorld = (0, pr.d)(8, sr.r.Zero), this.minimumWorld  … [truncated]
+       }
+       reConstruct(rr, Lr, tr) {
+         const pr = rr.x,
+           Kr = rr.y,
+           Cr = rr.z,
+           br = Lr.x,
+           kr = Lr.y,
+           Sr = Lr.z,
+           Rr = this.vectors;
+         this.minimum.jtr(pr, Kr, Cr), this.maximum.jtr(br, kr, Sr), Rr[0].jtr(pr, Kr, Cr), Rr[1].jtr(br, kr, Sr), Rr[2].jtr(br, Kr, Cr), Rr[3].jtr(pr, kr, Cr), Rr[4].jtr(pr, Kr, Sr), Rr[5].jtr(br, kr, Cr), Rr[6].jtr(pr, kr, Sr), Rr[7].jtr(br, Kr, Sr), Lr.addToRef(rr, this.center) … [truncated]
+ ... (308 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L11` → after: `L343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/311.js#L343) · [Before (L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/311.js#L11)

```diff
-   55237: (ee, Me, Pe) => {
+   43135: (rr, Lr, tr) => {
```

#### 4. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L15-L19` → after: `L347-L405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L347-L405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/311.js#L347-L405) · [Before (L15-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/311.js#L15-L19)

```diff
-     var Be = Pe(43010),
-       fe = Pe(43017),
-       Ee = Pe(39549),
-       Ne = Pe(43268),
-       Qe = Pe(43232);
+     class pr {
+       constructor() {
+         this._defines = {}, this._currentRank = 32, this._maxRank = -1, this._mesh = null
+       }
+       unBindMesh() {
+         this._mesh = null
+       }
+       addFallback(rr, Lr) {
+         this._defines[rr] || (rr < this._currentRank && (this._currentRank = rr), rr > this._maxRank && (this._maxRank = rr), this._defines[rr] = new Array), this._defines[rr].push(Lr)
+       }
+       addCPUSkinningFallback(rr, Lr) {
+         this._mesh = Lr, rr < this._currentRank && (this._currentRank = rr), rr > this._maxRank && (this._maxRank = rr)
+       }
+       get hasMoreFallbacks() {
+         return this._currentRank <= this._maxRank
+       }
+ ... (43 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L22-L24` → after: `L408-L409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR408) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L408-L409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/311.js#L408-L409) · [Before (L22-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/311.js#L22-L24)

```diff
-       let Me, Pe, Fe, ge, Ue = Ne.e,
-         Ke = [];
-       return ee = class extends Ue {
+       let Lr, tr, Kr, Cr, br, kr, Sr, Rr, Nr, yr, Br, ar, er = [];
+       return rr = class {
```

#### 6. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L26` → after: `L411`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR411) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/311.js#L411) · [Before (L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/311.js#L26)

```diff
-           super(...arguments), this._position = (0, Be.m)(this, Ke), this._needProjectionMatrixCompute = !0, this._viewMatrix = Ee.e.Identity(), this._projectionMatrix = Ee.e.Identity()
+           this._func = (0, pr.j)(this, er), this.reset()
```

#### 7. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L28-L29` → after: `L413-L414`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR413) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L413-L414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/311.js#L413-L414) · [Before (L28-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/311.js#L28-L29)

```diff
-         _setPosition(ee) {
-           this._position = ee
+         reset() {
+           this.enabled = !1, this.mask = 255, this.funcRef = 1, this.funcMask = 255, this.func = 519, this.opStencilFail = 7680, this.opDepthFail = 7680, this.opStencilDepthPass = 7681, this.backFunc = 519, this.backOpStencilFail = 7680, this.backOpDepthFail = 7680, this.backOpSt … [truncated]
```

#### 8. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L31-L32` → after: `L416-L417`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR416) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L416-L417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/311.js#L416-L417) · [Before (L31-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/311.js#L31-L32)

```diff
-         get position() {
-           return this._position
+         get func() {
+           return this._func
```

#### 9. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L34-L35` → after: `L419-L420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR419) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L419-L420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/311.js#L419-L420) · [Before (L34-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/311.js#L34-L35)

```diff
-         set position(ee) {
-           this._setPosition(ee)
+         set func(rr) {
+           this._func = rr
```

#### 10. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L37-L38` → after: `L422-L423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR422) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L422-L423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/311.js#L422-L423) · [Before (L37-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/311.js#L37-L38)

```diff
-         _setDirection(ee) {
-           this._direction = ee
+         get backFunc() {
+           return this._backFunc
```

#### 11. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L40-L41` → after: `L425-L426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR425) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L425-L426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/311.js#L425-L426) · [Before (L40-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/311.js#L40-L41)

```diff
-         get direction() {
-           return this._direction
+         set backFunc(rr) {
+           this._backFunc = rr
```

#### 12. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L43-L44` → after: `L428-L429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR428) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L428-L429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/311.js#L428-L429) · [Before (L43-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/311.js#L43-L44)

```diff
-         set direction(ee) {
-           this._setDirection(ee)
+         get funcRef() {
+           return this._funcRef
```

#### 13. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L46-L47` → after: `L431-L432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR431) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L431-L432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/311.js#L431-L432) · [Before (L46-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/311.js#L46-L47)

```diff
-         get shadowMinZ() {
-           return this._shadowMinZ
+         set funcRef(rr) {
+           this._funcRef = rr
```

#### 14. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L49-L50` → after: `L434-L435`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L434-L435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/311.js#L434-L435) · [Before (L49-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/311.js#L49-L50)

```diff
-         set shadowMinZ(ee) {
-           this._shadowMinZ = ee, this.forceProjectionMatrixCompute()
+         get funcMask() {
+           return this._funcMask
```

#### 15. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L52-L53` → after: `L437-L438`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR437) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L437-L438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/311.js#L437-L438) · [Before (L52-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/311.js#L52-L53)

```diff
-         get shadowMaxZ() {
-           return this._shadowMaxZ
+         set funcMask(rr) {
+           this._funcMask = rr
```

#### 16. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L55-L56` → after: `L440-L441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L440-L441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/311.js#L440-L441) · [Before (L55-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/311.js#L55-L56)

```diff
-         set shadowMaxZ(ee) {
-           this._shadowMaxZ = ee, this.forceProjectionMatrixCompute()
+         get opStencilFail() {
+           return this._opStencilFail
```

#### 17. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L58-L59` → after: `L443-L444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L443-L444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/311.js#L443-L444) · [Before (L58-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/311.js#L58-L59)

```diff
-         computeTransformedInformation() {
-           return !(!this.parent || !this.parent.getWorldMatrix) && (this.transformedPosition || (this.transformedPosition = Ee.v.Zero()), Ee.v.TransformCoordinatesToRef(this.position, this.parent.getWorldMatrix(), this.transformedPosition), this.direction && (this.transformedDire … [truncated]
+         set opStencilFail(rr) {
+           this._opStencilFail = rr
```

#### 18. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L61-L62` → after: `L446-L447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR446) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L446-L447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/311.js#L446-L447) · [Before (L61-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/311.js#L61-L62)

```diff
-         getDepthScale() {
-           return 50
+         get opDepthFail() {
+           return this._opDepthFail
```

#### 19. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L64-L65` → after: `L449-L450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR449) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L449-L450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/311.js#L449-L450) · [Before (L64-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/311.js#L64-L65)

```diff
-         getShadowDirection(ee) {
-           return this.transformedDirection ? this.transformedDirection : this.direction
+         set opDepthFail(rr) {
+           this._opDepthFail = rr
```

#### 20. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L67-L68` → after: `L452-L453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L452-L453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/311.js#L452-L453) · [Before (L67-L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/311.js#L67-L68)

```diff
-         getAbsolutePosition() {
-           return this.transformedPosition ? this.transformedPosition : this.position
+         get opStencilDepthPass() {
+           return this._opStencilDepthPass
```

#### 21. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L70-L71` → after: `L455-L456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR455) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L455-L456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/311.js#L455-L456) · [Before (L70-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/311.js#L70-L71)

```diff
-         setDirectionToTarget(ee) {
-           return this.direction = Ee.v.Normalize(ee.subtract(this.position)), this.direction
+         set opStencilDepthPass(rr) {
+           this._opStencilDepthPass = rr
```

#### 22. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L73-L77` → after: `L458-L459`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L458-L459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/311.js#L458-L459) · [Before (L73-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/311.js#L73-L77)

```diff
-         getRotation() {
-           this.direction.normalize();
-           const ee = Ee.v.Cross(this.direction, Qe.d.Y),
-             Me = Ee.v.Cross(ee, this.direction);
-           return Ee.v.RotationFromAxis(ee, Me, this.direction)
+         get backOpStencilFail() {
+           return this._backOpStencilFail
```

#### 23. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L79-L80` → after: `L461-L465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR461) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L461-L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/311.js#L461-L465) · [Before (L79-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/311.js#L79-L80)

```diff
-         needCube() {
-           return !1
+         set backOpStencilFail(rr) {
+           this._backOpStencilFail = rr
+         }
+         get backOpDepthFail() {
+           return this._backOpDepthFail
```

#### 24. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L82-L83` → after: `L467-L468`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L467-L468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/311.js#L467-L468) · [Before (L82-L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/311.js#L82-L83)

```diff
-         needProjectionMatrixCompute() {
-           return this._needProjectionMatrixCompute
+         set backOpDepthFail(rr) {
+           this._backOpDepthFail = rr
```

#### 25. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L85-L86` → after: `L470-L471`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR470) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L470-L471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/311.js#L470-L471) · [Before (L85-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/311.js#L85-L86)

```diff
-         forceProjectionMatrixCompute() {
-           this._needProjectionMatrixCompute = !0
+         get backOpStencilDepthPass() {
+           return this._backOpStencilDepthPass
```

#### 26. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L88-L89` → after: `L473-L474`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L473-L474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/311.js#L473-L474) · [Before (L88-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/311.js#L88-L89)

```diff
-         _initCache() {
-           super._initCache(), this._cache.position = Ee.v.Zero()
+         set backOpStencilDepthPass(rr) {
+           this._backOpStencilDepthPass = rr
```

#### 27. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L91-L92` → after: `L476-L477`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR476) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L476-L477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/311.js#L476-L477) · [Before (L91-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/311.js#L91-L92)

```diff
-         _isSynchronized() {
-           return !!this._cache.position.equals(this.position)
+         get mask() {
+           return this._mask
```

#### 28. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L94-L95` → after: `L479-L480`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR479) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L479-L480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/311.js#L479-L480) · [Before (L94-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/311.js#L94-L95)

```diff
-         computeWorldMatrix(ee) {
-           return !ee && this.isSynchronized() ? (this._currentRenderId = this.oW().getRenderId(), this._worldMatrix) : (this._updateCache(), this._cache.position.tV(this.position), this._worldMatrix || (this._worldMatrix = Ee.e.Identity()), Ee.e.TranslationToRef(this.position.x,  … [truncated]
+         set mask(rr) {
+           this._mask = rr
```

#### 29. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L97-L98` → after: `L482-L483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L482-L483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/311.js#L482-L483) · [Before (L97-L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/311.js#L97-L98)

```diff
-         getDepthMinZ(ee) {
-           return void 0 !== this.shadowMinZ ? this.shadowMinZ : ee?.minZ || 0
+         get enabled() {
+           return this._enabled
```

#### 30. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L100-L101` → after: `L485-L486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR485) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L485-L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/311.js#L485-L486) · [Before (L100-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/311.js#L100-L101)

```diff
-         getDepthMaxZ(ee) {
-           return void 0 !== this.shadowMaxZ ? this.shadowMaxZ : ee?.maxZ || 1e4
+         set enabled(rr) {
+           this._enabled = rr
```

#### 31. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L103-L104` → after: `L488-L489`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR488) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L488-L489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/311.js#L488-L489) · [Before (L103-L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/311.js#L103-L104)

```diff
-         setShadowProjectionMatrix(ee, Me, Pe) {
-           return this.customProjectionMatrixBuilder ? this.customProjectionMatrixBuilder(Me, Pe, ee) : this._setDefaultShadowProjectionMatrix(ee, Me, Pe), this
+         getClassName() {
+           return "MaterialStencilState"
```

#### 32. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L106-L107` → after: `L491-L492`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR491) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L491-L492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/311.js#L491-L492) · [Before (L106-L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/311.js#L106-L107)

```diff
-         _syncParentEnabledState() {
-           super._syncParentEnabledState(), this.parent && this.parent.getWorldMatrix || (this.transformedPosition = null, this.transformedDirection = null)
+         copyTo(rr) {
+           qr.e.Clone((() => rr), this)
```

#### 33. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L109-L114` → after: `L494-L495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR494) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L494-L495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/311.js#L494-L495) · [Before (L109-L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/311.js#L109-L114)

```diff
-         getViewMatrix(ee) {
-           const Me = Ee.o.qd[0];
-           let Pe = this.position;
-           this.computeTransformedInformation() && (Pe = this.transformedPosition), Ee.v.NormalizeToRef(this.getShadowDirection(ee), Me), 1 === Math.abs(Ee.v.Dot(Me, Ee.v.Up())) && (Me.z = 1e-13);
-           const Be = Ee.o.qd[1];
-           return Pe.addToRef(Me, Be), Ee.e.LookAtLHToRef(Pe, Be, Ee.v.Up(), this._viewMatrix), this._viewMatrix
+         serialize() {
+           return qr.e.Serialize(this)
```

#### 34. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L116-L117` → after: `L497-L498`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L497-L498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/311.js#L497-L498) · [Before (L116-L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/311.js#L116-L117)

```diff
-         getProjectionMatrix(ee, Me) {
-           return this.setShadowProjectionMatrix(this._projectionMatrix, ee ?? this._viewMatrix, Me ?? []), this._projectionMatrix
+         parse(rr, Lr, tr) {
+           qr.e.Parse((() => this), rr, Lr, tr)
```

#### 35. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L120-L121` → after: `L501-L582`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L501-L582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/311.js#L501-L582) · [Before (L120-L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/311.js#L120-L121)

```diff
-         const Ee = "function" === typeof Symbol && Symbol.metadata ? Object.create(Ue[Symbol.metadata] ?? null) : void 0;
-         Me = [(0, fe.H)()], Pe = [(0, fe.H)()], Fe = [(0, fe.L)()], ge = [(0, fe.L)()], (0, Be.j)(ee, null, Me, {
+         const qr = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
+         Lr = [(0, sr.T)()], tr = [(0, sr.T)()], Kr = [(0, sr.T)()], Cr = [(0, sr.T)()], br = [(0, sr.T)()], kr = [(0, sr.T)()], Sr = [(0, sr.T)()], Rr = [(0, sr.T)()], Nr = [(0, sr.T)()], yr = [(0, sr.T)()], Br = [(0, sr.T)()], ar = [(0, sr.T)()], (0, pr.h)(rr, null, Lr, {
+           kind: "getter",
+           name: "func",
+           static: !1,
+           private: !1,
+           access: {
+             has: rr => "func" in rr,
+             get: rr => rr.func
+           },
+           metadata: qr
+         }, null, er), (0, pr.h)(rr, null, tr, {
+           kind: "getter",
+           name: "backFunc",
+           static: !1,
+           private: !1,
+ ... (66 more added lines; see GitHub link above)
```

#### 36. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L123` → after: `L584`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR584) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/311.js#L584) · [Before (L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/311.js#L123)

```diff
-           name: "position",
+           name: "backOpDepthFail",
```

#### 37. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L127-L128` → after: `L588-L589`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR588) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L588-L589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/311.js#L588-L589) · [Before (L127-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/311.js#L127-L128)

```diff
-             has: ee => "position" in ee,
-             get: ee => ee.position
+             has: rr => "backOpDepthFail" in rr,
+             get: rr => rr.backOpDepthFail
```

#### 38. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L131` → after: `L592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/311.js#L592) · [Before (L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/311.js#L131)

```diff
-         }, null, Ke), (0, Be.j)(ee, null, Pe, {
+         }, null, er), (0, pr.h)(rr, null, yr, {
```

#### 39. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L133` → after: `L594`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR594) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/311.js#L594) · [Before (L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/311.js#L133)

```diff
-           name: "direction",
+           name: "backOpStencilDepthPass",
```

#### 40. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L137-L138` → after: `L598-L599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR598) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L598-L599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/311.js#L598-L599) · [Before (L137-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/311.js#L137-L138)

```diff
-             has: ee => "direction" in ee,
-             get: ee => ee.direction
+             has: rr => "backOpStencilDepthPass" in rr,
+             get: rr => rr.backOpStencilDepthPass
```

#### 41. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L141` → after: `L602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/311.js#L602) · [Before (L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/311.js#L141)

```diff
-         }, null, Ke), (0, Be.j)(ee, null, Fe, {
+         }, null, er), (0, pr.h)(rr, null, Br, {
```

#### 42. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L143` → after: `L604`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/311.js#L604) · [Before (L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/311.js#L143)

```diff
-           name: "shadowMinZ",
+           name: "mask",
```

#### 43. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L147-L148` → after: `L608-L609`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L608-L609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/311.js#L608-L609) · [Before (L147-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/311.js#L147-L148)

```diff
-             has: ee => "shadowMinZ" in ee,
-             get: ee => ee.shadowMinZ
+             has: rr => "mask" in rr,
+             get: rr => rr.mask
```

#### 44. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L151` → after: `L612`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR612) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/311.js#L612) · [Before (L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/311.js#L151)

```diff
-         }, null, Ke), (0, Be.j)(ee, null, ge, {
+         }, null, er), (0, pr.h)(rr, null, ar, {
```

#### 45. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L153` → after: `L614`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/311.js#L614) · [Before (L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/311.js#L153)

```diff
-           name: "shadowMaxZ",
+           name: "enabled",
```

#### 46. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L157-L158` → after: `L618-L619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR618) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L618-L619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/311.js#L618-L619) · [Before (L157-L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/311.js#L157-L158)

```diff
-             has: ee => "shadowMaxZ" in ee,
-             get: ee => ee.shadowMaxZ
+             has: rr => "enabled" in rr,
+             get: rr => rr.enabled
```

#### 47. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L168-L283` → after: `L629-L688`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR629) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L629-L688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/311.js#L629-L688) · [Before (L168-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/311.js#L168-L283)

```diff
-     })()
-   },
-   55256: (ee, Me, Pe) => {
-     Pe.d(Me, {
-       e: () => fe
-     });
-     var Be = Pe(43489);
-     class fe extends Be.d {
-       constructor(ee, Me, Pe, fe, Ee) {
-         let Ne = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
-           Qe = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
-           Fe = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 3,
-           ge = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : 0,
-           Ue = arguments.length > 9 ? arguments[9] : void 0,
-           Ke = arguments.length > 10 ? arguments[10] : void 0,
-           ke = arguments.length > 11 ? arguments[11] : void 0,
- ... (100 more removed lines; see GitHub link above)
+     })();
+     var ar = tr(43108),
+       er = tr(42690),
+       Zr = tr(42666);
+     let vr = (() => {
+       var rr;
+       let Lr, tr, Zr, vr, wr, xr, jr, gr, cr, lr, fr, ur, Hr, Er, Yr, Fr, ir, nr, Dr, Tr, Jr, Wr, Pr, or, Or, Ar, dr, Ir, Xr, Mr = [],
+         hr = [],
+         mr = [],
+         Gr = [],
+         Qr = [],
+         Vr = [],
+         zr = [],
+         Ur = [],
+         rL = [],
+         LL = [],
+ ... (44 more added lines; see GitHub link above)
```

#### 48. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L285-L332` → after: `L690-L691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR690) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L690-L691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/311.js#L690-L691) · [Before (L285-L332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/311.js#L285-L332)

```diff
-       }
-       getClassName() {
-         return "LinesMesh"
-       }
-       get material() {
-         return this._internalAbstractMeshDataInfo._material
-       }
-       set material(ee) {
-         const Me = this.material;
-         if (Me === ee) return;
-         const Pe = Me && this._ownsMaterial;
-         this._ownsMaterial = !1, this._setInternalMaterial(ee), Pe && Me?.dispose()
-       }
-       _setInternalMaterial(ee) {
-         this._setMaterial(ee), this.material && (this.material.fillMode = ge.b.LineListDrawMode, this.material.disableLighting = !0)
-       }
- ... (32 more removed lines; see GitHub link above)
+         set useVertexPulling(Lr) {
+           this._useVertexPulling !== Lr && (this._useVertexPulling = Lr, this.Zsr(rr.MiscDirtyFlag))
```

#### 49. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L334-L340` → after: `L693-L694`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR693) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L693-L694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/311.js#L693-L694) · [Before (L334-L340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/311.js#L334-L340)

```diff
-         return new ke(ee, this.oW(), Me, this, Pe)
-       }
-       createInstance(ee) {
-         const Me = new ie(ee, this);
-         if (this.VY) {
-           Me.VY = {};
-           for (const ee in this.VY) Me.VY[ee] = this.VY[ee]
+         get _supportGlowLayer() {
+           return !1
```

#### 50. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L342-L365` → after: `L696-L2648`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR696) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L696-L2648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/311.js#L696-L2648) · [Before (L342-L365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/311.js#L342-L365)

```diff
-         return Me
-       }
-       serialize(ee) {
-         super.serialize(ee), ee.color = this.color.GEe(), ee.alpha = this.alpha
-       }
-       static Parse(ee, Me) {
-         const Pe = new ke(ee.name, Me);
-         return Pe.color = Ee.b.FromArray(ee.color), Pe.alpha = ee.alpha, Pe
-       }
-     }
-     ke.ForceGLSL = !1;
-     class ie extends Fe.d {
-       constructor(ee, Me) {
-         super(ee, Me), this.intersectionThreshold = Me.intersectionThreshold
-       }
-       getClassName() {
- ... (8 more removed lines; see GitHub link above)
+         set _glowModeEnabled(rr) {}
+         get shaderLanguage() {
+           return this._shaderLanguage
+         }
+         get canRenderToMRT() {
+           return !1
+         }
+         set alpha(Lr) {
+           if (this._alpha === Lr) return;
+           const tr = this._alpha;
+           this._alpha = Lr, 1 !== tr && 1 !== Lr || this.Zsr(rr.MiscDirtyFlag + rr.PrePassDirtyFlag)
+         }
+         get alpha() {
+           return this._alpha
+         }
+         set backFaceCulling(Lr) {
+ ... (1937 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/312.js` (1zrnn8.1a81ae0c → 31brog.767ccb17)

- **File**: `bundles/bloxd.io/chunks/js/312.js` (21 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986)

#### 1. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L4` → after: `L4-L247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L4-L247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/312.js#L4-L247) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/312.js#L4)

```diff
-   43480: (ee, Me, Pe) => {
+   54882: (rr, Lr, tr) => {
+     tr.d(Lr, {
+       d: () => pr
+     });
+     class pr {}
+     pr.AUTOSAMPLERSUFFIX = "Sampler", pr.DISABLEUA = "#define DISABLE_UNIFORMITY_ANALYSIS", pr.ALPHA_DISABLE = 0, pr.ALPHA_ADD = 1, pr.ALPHA_COMBINE = 2, pr.ALPHA_SUBTRACT = 3, pr.ALPHA_MULTIPLY = 4, pr.ALPHA_MAXIMIZED = 5, pr.ALPHA_ONEONE = 6, pr.ALPHA_PREMULTIPLIED = 7, pr.ALPH … [truncated]
+   },
+   54862: (rr, Lr, tr) => {
+     tr.d(Lr, {
+       e: () => kr
+     });
+     var pr = tr(42778),
+       sr = tr(42784),
+       Kr = tr(39282),
+       Cr = tr(43042),
+       br = tr(42997);
+ ... (228 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L7-L11` → after: `L250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/312.js#L250) · [Before (L7-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/312.js#L7-L11)

```diff
-       d: () => re,
-       g: () => Ze,
-       h: () => Se,
-       j: () => ue,
-       l: () => Re
+       f: () => ar
```

#### 3. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L13-L42` → after: `L252-L272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L252-L272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/312.js#L252-L272) · [Before (L13-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/312.js#L13-L42)

```diff
-     var Be = Pe(43032),
-       fe = Pe(43100),
-       Ee = Pe(39549),
-       Ne = Pe(43146),
-       Qe = Pe(43489),
-       Fe = Pe(43360),
-       ge = Pe(43062),
-       Ue = Pe(43356),
-       Ke = Pe(39574),
-       ke = Pe(43338),
-       ie = Pe(43331),
-       de = Pe(43371),
-       me = Pe(39593);
-     const Oe = {
-       effect: null,
-       subMesh: null
- ... (14 more removed lines; see GitHub link above)
+     var pr, sr, Kr = tr(39406),
+       Cr = tr(42911),
+       br = tr(43186),
+       kr = tr(43242),
+       Sr = tr(43077),
+       Rr = tr(43248),
+       Nr = tr(42666);
+     class yr extends br.c {
+       _isShaderMaterial(rr) {
+         return !!rr && "ShaderMaterial" === rr.getClassName()
+       }
+       constructor(rr) {
+         let Lr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
+           pr = arguments.length > 5 ? arguments[5] : void 0,
+           sr = arguments.length > 6 ? arguments[6] : void 0,
+           br = arguments.length > 7 ? arguments[7] : void 0;
+ ... (5 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L44-L45` → after: `L274-L283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L274-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/312.js#L274-L283) · [Before (L44-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/312.js#L44-L45)

```diff
-           useClipPlane: !1,
-           ...Be
+           useClipPlane: null,
+           shaderLanguage: 0
+         };
+         if (this.useVertexAlpha ? kr.defines.push("#define VERTEXALPHA") : kr.needAlphaBlending = !1, this.useVertexColor ? (kr.defines.push("#define VERTEXCOLOR"), kr.attributes.push(Cr.m.ColorKind)) : (kr.uniforms.push("color"), this._color4 = new Kr.f), br) this.material = br;
+         else {
+           this.rM().zB().isWebGPU && !yr.ForceGLSL && (this._shaderLanguage = 1), kr.shaderLanguage = this._shaderLanguage, kr.extraInitializationsAsync = async () => {
+             1 === this._shaderLanguage ? await Promise.all([tr.e(678).then((() => tr(55816))), tr.e(684).then((() => tr(55819)))]) : await Promise.all([tr.e(660).then((() => tr(55823))), tr.e(666).then((() => tr(55826)))])
+           };
+           const rr = new Rr.s("colorShader", this.rM(), "color", kr, !1);
+           rr.doNotSerialize = !0, this._ownsMaterial = !0, this._setInternalMaterial(rr)
```

#### 5. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L61-L67` → after: `L287`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/312.js#L287) · [Before (L61-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/312.js#L61-L67)

```diff
-         return "ShaderMaterial"
-       }
-       needAlphaBlending() {
-         return this.alpha < 1 || this._options.needAlphaBlending
-       }
-       needAlphaTesting() {
-         return this._options.needAlphaTesting
+         return "LinesMesh"
```

#### 6. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L69-L70` → after: `L289-L290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L289-L290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/312.js#L289-L290) · [Before (L69-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/312.js#L69-L70)

```diff
-       _checkUniform(ee) {
-         -1 === this._options.uniforms.indexOf(ee) && this._options.uniforms.push(ee)
+       get material() {
+         return this._internalAbstractMeshDataInfo._material
```

#### 7. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L72-L73` → after: `L292-L296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L292-L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/312.js#L292-L296) · [Before (L72-L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/312.js#L72-L73)

```diff
-       setTexture(ee, Me) {
-         return -1 === this._options.samplers.indexOf(ee) && this._options.samplers.push(ee), this._textures[ee] = Me, this
+       set material(rr) {
+         const Lr = this.material;
+         if (Lr === rr) return;
+         const tr = Lr && this._ownsMaterial;
+         this._ownsMaterial = !1, this._setInternalMaterial(rr), tr && Lr?.dispose()
```

#### 8. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L75-L76` → after: `L298-L299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L298-L299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/312.js#L298-L299) · [Before (L75-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/312.js#L75-L76)

```diff
-       setInternalTexture(ee, Me) {
-         return -1 === this._options.samplers.indexOf(ee) && this._options.samplers.push(ee), this._internalTextures[ee] = Me, this
+       _setInternalMaterial(rr) {
+         this._setMaterial(rr), this.material && (this.material.fillMode = Sr.c.LineListDrawMode, this.material.disableLighting = !0)
```

#### 9. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L78-L127` → after: `L301-L302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L301-L302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/312.js#L301-L302) · [Before (L78-L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/312.js#L78-L127)

```diff
-       removeTexture(ee) {
-         delete this._textures[ee]
-       }
-       setTextureArray(ee, Me) {
-         return -1 === this._options.samplers.indexOf(ee) && this._options.samplers.push(ee), this._checkUniform(ee), this._textureArrays[ee] = Me, this
-       }
-       setExternalTexture(ee, Me) {
-         return -1 === this._options.externalTextures.indexOf(ee) && this._options.externalTextures.push(ee), this._externalTextures[ee] = Me, this
-       }
-       setFloat(ee, Me) {
-         return this._checkUniform(ee), this._floats[ee] = Me, this
-       }
-       setInt(ee, Me) {
-         return this._checkUniform(ee), this._ints[ee] = Me, this
-       }
-       setUInt(ee, Me) {
- ... (34 more removed lines; see GitHub link above)
+       get checkCollisions() {
+         return !1
```

#### 10. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L129-L133` → after: `L304-L314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L304-L314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/312.js#L304-L314) · [Before (L129-L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/312.js#L129-L133)

```diff
-       setMatrices(ee, Me) {
-         this._checkUniform(ee);
-         const Pe = new Float32Array(16 * Me.length);
-         for (let Be = 0; Be < Me.length; Be++) {
-           Me[Be].copyToArray(Pe, 16 * Be)
+       set checkCollisions(rr) {}
+       _bind(rr, Lr) {
+         if (!this._geometry) return this;
+         const tr = this.isUnIndexed ? null : this._geometry.getIndexBuffer();
+         if (!this._userInstancedBuffersStorage || this.hasThinInstances ? this._geometry._bind(Lr, tr) : this._geometry._bind(Lr, tr, this._userInstancedBuffersStorage.vertexBuffers, this._userInstancedBuffersStorage.vertexArrayObjects), !this.useVertexColor && this._isShaderMate … [truncated]
+           const {
+             r: rr,
+             g: Lr,
+             b: tr
+           } = this.color;
+           this._color4.set(rr, Lr, tr, this.alpha), this.material.setColor4("color", this._color4)
```

#### 11. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L135-L147` → after: `L316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/312.js#L316) · [Before (L135-L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/312.js#L135-L147)

```diff
-         return this._matrixArrays[ee] = Pe, this
-       }
-       setMatrix3x3(ee, Me) {
-         return this._checkUniform(ee), this._matrices3x3[ee] = Me, this
-       }
-       setMatrix2x2(ee, Me) {
-         return this._checkUniform(ee), this._matrices2x2[ee] = Me, this
-       }
-       setArray2(ee, Me) {
-         return this._checkUniform(ee), this._vectors2Arrays[ee] = Me, this
-       }
-       setArray3(ee, Me) {
-         return this._checkUniform(ee), this._vectors3Arrays[ee] = Me, this
+         return this
```

#### 12. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L149-L150` → after: `L318-L321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R318) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L318-L321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/312.js#L318-L321) · [Before (L149-L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/312.js#L149-L150)

```diff
-       setArray4(ee, Me) {
-         return this._checkUniform(ee), this._vectors4Arrays[ee] = Me, this
+       _draw(rr, Lr, tr) {
+         if (!this._geometry || !this._geometry.getVertexBuffers() || !this._unIndexed && !this._geometry.getIndexBuffer()) return this;
+         const pr = this.rM().zB();
+         return this._unIndexed ? pr.drawArraysType(Sr.c.LineListDrawMode, rr.verticesStart, rr.verticesCount, tr) : pr.drawElementsType(Sr.c.LineListDrawMode, rr.indexStart, rr.indexCount, tr), this
```

#### 13. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L152-L243` → after: `L323-L325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L323-L325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/312.js#L323-L325) · [Before (L152-L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/312.js#L152-L243)

```diff
-       setUniformBuffer(ee, Me) {
-         return -1 === this._options.uniformBuffers.indexOf(ee) && this._options.uniformBuffers.push(ee), this._uniformBuffers[ee] = Me, this
-       }
-       setTextureSampler(ee, Me) {
-         return -1 === this._options.samplerObjects.indexOf(ee) && this._options.samplerObjects.push(ee), this._textureSamplers[ee] = Me, this
-       }
-       setStorageBuffer(ee, Me) {
-         return -1 === this._options.storageBuffers.indexOf(ee) && this._options.storageBuffers.push(ee), this._storageBuffers[ee] = Me, this
-       }
-       setDefine(ee, Me) {
-         const Pe = ee.trimEnd() + " ",
-           Be = this.options.defines.findIndex((Me => Me === ee || Me.startsWith(Pe)));
-         return Be >= 0 && this.options.defines.splice(Be, 1), ("boolean" !== typeof Me || Me) && this.options.defines.push(Pe + Me), this
-       }
-       isReadyForSubMesh(ee, Me, Pe) {
-         return this.isReady(ee, Pe, Me)
- ... (76 more removed lines; see GitHub link above)
+       dispose(rr) {
+         let Lr = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+         (arguments.length > 2 ? arguments[2] : void 0) || (this._ownsMaterial || Lr) && this.material?.dispose(!1, !1, !0), super.dispose(rr)
```

#### 14. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L245-L331` → after: `L327-L332`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L327-L332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/312.js#L327-L332) · [Before (L245-L331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/312.js#L245-L331)

```diff
-       bindOnlyWorldMatrix(ee, Me) {
-         const Pe = Me ?? this.getEffect();
-         if (!Pe) return;
-         const Be = this._options.uniforms; - 1 !== Be.indexOf("world") && Pe.setMatrix("world", ee);
-         const fe = this.oW(); - 1 !== Be.indexOf("worldView") && (ee.multiplyToRef(fe.getViewMatrix(), this._cachedWorldViewMatrix), Pe.setMatrix("worldView", this._cachedWorldViewMatrix)), -1 !== Be.indexOf("worldViewProjection") && (ee.multiplyToRef(fe.getTransformMatrix(), thi … [truncated]
-       }
-       bindForSubMesh(ee, Me, Pe) {
-         this.bind(ee, Me, Pe._drawWrapperOverride?.effect, Pe)
-       }
-       bind(ee, Me, Pe, Be) {
-         const fe = Be && this._storeEffectOnSubMeshes,
-           Ee = Pe ?? (fe ? Be.effect : this.getEffect());
-         if (!Ee) return;
-         const Ne = this.oW();
-         this._activeEffect = Ee, this.bindOnlyWorldMatrix(ee, Pe);
-         const Qe = this._options.uniformBuffers;
- ... (71 more removed lines; see GitHub link above)
+       clone(rr) {
+         let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
+           tr = arguments.length > 2 ? arguments[2] : void 0;
+         if (Lr && void 0 === Lr._addToSceneRootNodes) {
+           const tr = Lr;
+           return tr.source = this, new yr(rr, this.rM(), tr.parent, tr.source, tr.doNotCloneChildren)
```

#### 15. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L333` → after: `L334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R334) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/312.js#L334) · [Before (L333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/312.js#L333)

```diff
-         return ee
+         return new yr(rr, this.rM(), Lr, this, tr)
```

#### 16. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L335-L345` → after: `L336-L340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L336-L340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/312.js#L336-L340) · [Before (L335-L345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/312.js#L335-L345)

```diff
-       hasTexture(ee) {
-         if (super.hasTexture(ee)) return !0;
-         for (const Pe in this._textures)
-           if (this._textures[Pe] === ee) return !0;
-         const Me = ee.getInternalTexture();
-         for (const Pe in this._internalTextures)
-           if (this._internalTextures[Pe] === Me) return !0;
-         for (const Pe in this._textureArrays) {
-           const Me = this._textureArrays[Pe];
-           for (let Pe = 0; Pe < Me.length; Pe++)
-             if (Me[Pe] === ee) return !0
+       createInstance(rr) {
+         const Lr = new qr(rr, this);
+         if (this.xG) {
+           Lr.xG = {};
+           for (const rr in this.xG) Lr.xG[rr] = this.xG[rr]
```

#### 17. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L391-L401` → after: `L344-L345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L344-L345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/312.js#L344-L345) · [Before (L391-L401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/312.js#L391-L401)

```diff
-       dispose(ee, Me, Pe) {
-         if (Me) {
-           let ee;
-           for (ee in this._textures) this._textures[ee].dispose();
-           for (ee in this._internalTextures) this._internalTextures[ee].dispose();
-           for (ee in this._textureArrays) {
-             const Me = this._textureArrays[ee];
-             for (let ee = 0; ee < Me.length; ee++) Me[ee].dispose()
-           }
-         }
-         this._textures = {}, this._internalTextures = {}, super.dispose(ee, Me, Pe)
+       serialize(rr) {
+         super.serialize(rr), rr.color = this.color.VKr(), rr.alpha = this.alpha
```

#### 18. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L403-L447` → after: `L347-L349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L347-L349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/312.js#L347-L349) · [Before (L403-L447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/312.js#L403-L447)

```diff
-       serialize() {
-         const ee = Be.e.Serialize(this);
-         let Me;
-         for (Me in ee.customType = "BABYLON.ShaderMaterial", ee.uniqueId = this.uniqueId, ee.options = this._options, ee.shaderPath = this._shaderPath, ee.storeEffectOnSubMeshes = this._storeEffectOnSubMeshes, ee.stencil = this.stencil.serialize(), ee.textures = {}, this._texture … [truncated]
-         for (Me in ee.textureArrays = {}, this._textureArrays) {
-           ee.textureArrays[Me] = [];
-           const Pe = this._textureArrays[Me];
-           for (let Be = 0; Be < Pe.length; Be++) ee.textureArrays[Me].push(Pe[Be].serialize())
-         }
-         for (Me in ee.ints = {}, this._ints) ee.ints[Me] = this._ints[Me];
-         for (Me in ee.uints = {}, this._uints) ee.uints[Me] = this._uints[Me];
-         for (Me in ee.floats = {}, this._floats) ee.floats[Me] = this._floats[Me];
-         for (Me in ee.floatsArrays = {}, this._floatsArrays) ee.floatsArrays[Me] = this._floatsArrays[Me];
-         for (Me in ee.colors3 = {}, this._colors3) {
-           const Pe = this._colors3[Me];
-           ee.colors3[Me] = [Pe.r, Pe.g, Pe.b]
- ... (29 more removed lines; see GitHub link above)
+       static Parse(rr, Lr) {
+         const tr = new yr(rr.name, Lr);
+         return tr.color = Kr.d.FromArray(rr.color), tr.alpha = rr.alpha, tr
```

#### 19. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L450-L471` → after: `L352-L355`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L352-L355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/312.js#L352-L355) · [Before (L450-L471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/312.js#L450-L471)

```diff
- 
-     function ue(ee, Me, Pe) {
-       const fe = Be.e.Parse((() => new Re(ee.name, Me, ee.shaderPath, ee.options, ee.storeEffectOnSubMeshes)), ee, Me, Pe);
-       let Ne;
-       for (Ne in ee.stencil && fe.stencil.parse(ee.stencil, Me, Pe), ee.textures) fe.setTexture(Ne, Qe.d.Parse(ee.textures[Ne], Me, Pe));
-       for (Ne in ee.textureArrays) {
-         const Be = ee.textureArrays[Ne],
-           Ee = [];
-         for (let ee = 0; ee < Be.length; ee++) Ee.push(Qe.d.Parse(Be[ee], Me, Pe));
-         fe.setTextureArray(Ne, Ee)
-       }
-       for (Ne in ee.ints) fe.setInt(Ne, ee.ints[Ne]);
-       for (Ne in ee.uints) fe.setUInt(Ne, ee.uints[Ne]);
-       for (Ne in ee.floats) fe.setFloat(Ne, ee.floats[Ne]);
-       for (Ne in ee.floatsArrays) fe.setFloats(Ne, ee.floatsArrays[Ne]);
-       for (Ne in ee.colors3) {
- ... (6 more removed lines; see GitHub link above)
+     yr.ForceGLSL = !1;
+     class qr extends kr.c {
+       constructor(rr, Lr) {
+         super(rr, Lr), this.intersectionThreshold = Lr.intersectionThreshold
```

#### 20. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L473-L521` → after: `L357-L358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R357) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L357-L358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/312.js#L357-L358) · [Before (L473-L521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/312.js#L473-L521)

```diff
-       for (Ne in ee.colors3Arrays) {
-         const Me = ee.colors3Arrays[Ne].reduce(((ee, Me, Pe) => (Pe % 3 === 0 ? ee.push([Me]) : ee[ee.length - 1].push(Me), ee)), []).map((ee => ({
-           r: ee[0],
-           g: ee[1],
-           b: ee[2]
-         })));
-         fe.setColor3Array(Ne, Me)
-       }
-       for (Ne in ee.colors4) {
-         const Me = ee.colors4[Ne];
-         fe.setColor4(Ne, {
-           r: Me[0],
-           g: Me[1],
-           b: Me[2],
-           a: Me[3]
-         })
- ... (33 more removed lines; see GitHub link above)
+       getClassName() {
+         return "InstancedLinesMesh"
```

#### 21. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L568-L569` → after: `L364-L365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R364) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L364-L365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/312.js#L364-L365) · [Before (L568-L569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/312.js#L568-L569)

```diff
-       Ie || (Ie = !0, Re.Parse = ue, Re.ParseFromFileAsync = Ze, Re.ParseFromSnippetAsync = Se, Re.CreateFromSnippetAsync = re, (0, me.h)("BABYLON.ShaderMaterial", Re))
-     }
+       Br || (Br = !0, br.c._LinesMeshParser = (rr, Lr) => yr.Parse(rr, Lr))
+     }(pr = yr.prototype).enableEdgesRendering ?? (pr.enableEdgesRendering = (0, Nr.h)("LinesMesh", "enableEdgesRendering")), (sr = qr.prototype).enableEdgesRendering ?? (sr.enableEdgesRendering = (0, Nr.h)("InstancedLinesMesh", "enableEdgesRendering"))
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/313.js` (1zrnn8.1a81ae0c → 31brog.767ccb17)

- **File**: `bundles/bloxd.io/chunks/js/313.js` (71 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333)

#### 1. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L4-L6` → after: `L4-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L4-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/313.js#L4-L11) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/313.js#L4-L6)

```diff
-   43502: (ee, Me, Pe) => {
-     Pe.r(Me), Pe.d(Me, {
-       default: () => wP
+   43248: (rr, Lr, tr) => {
+     tr.d(Lr, {
+       e: () => cr,
+       f: () => jr,
+       j: () => wr,
+       k: () => xr,
+       o: () => vr,
+       s: () => Zr
```

#### 2. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L8-L38` → after: `L13-L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L13-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/313.js#L13-L25) · [Before (L8-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/313.js#L8-L38)

```diff
-     var Be = Pe(59),
-       fe = Pe(1251),
-       Ee = Pe.n(fe);
-     const Ne = ["forward", "backward", "left", "right", "jump", "sprint", "crouch", "primary", "secondary", "middle"],
-       Qe = 3e3;
- 
-     function Fe(ee) {
-       return ee.down && ee.inPlay && !ee.bound
-     }
- 
-     function ge(ee, Me) {
-       let Pe = 0,
-         Be = ee.length;
-       for (; Pe < Be;) {
-         const fe = Pe + Be >> 1;
-         ee[fe].atMs <= Me ? Pe = fe + 1 : Be = fe
- ... (15 more removed lines; see GitHub link above)
+     var pr = tr(42797),
+       sr = tr(42863),
+       Kr = tr(39282),
+       Cr = tr(42911),
+       br = tr(43254),
+       kr = tr(43135),
+       Sr = tr(42813),
+       Rr = tr(43131),
+       Nr = tr(39303),
+       yr = tr(43117),
+       qr = tr(43108),
+       Br = tr(43152),
+       ar = tr(39332);
```

#### 3. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L40-L71` → after: `L27-L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L27-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/313.js#L27-L28) · [Before (L40-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/313.js#L40-L71)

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
- ... (16 more removed lines; see GitHub link above)
+       effect: null,
+       subMesh: null
```

#### 4. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L73-L369` → after: `L30-L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L30-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/313.js#L30-L44) · [Before (L73-L369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/313.js#L73-L369)

```diff
- 
-     function ie(ee) {
-       var Me;
-       const Pe = ke[ee];
-       if (void 0 !== Pe) return Pe;
-       const Be = null !== (Me = /^(?:Key|Digit)(.)$/.exec(ee)) && void 0 !== Me ? Me : /^Numpad(.+)$/.exec(ee);
-       return null !== Be ? ee.startsWith("Numpad") ? `Num ${Be[1]}` : Be[1] : ee
-     }
-     const de = 250,
-       me = 60;
-     var Oe = Pe(1456);
-     const Re = 6;
- 
-     function ue(ee) {
-       const Me = Math.max(0, Math.floor(ee / 1e3)),
-         Pe = Math.floor(Me / 3600),
- ... (281 more removed lines; see GitHub link above)
+     class Zr extends Rr.b {
+       constructor(rr, Lr, tr) {
+         let pr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
+         super(rr, Lr, !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4]), this._textures = {}, this._internalTextures = {}, this._textureArrays = {}, this._externalTextures = {}, this._floats = {}, this._ints = {}, this._uints = {}, this._floatsArrays = {}, this. … [truncated]
+           needAlphaBlending: !1,
+           needAlphaTesting: !1,
+           attributes: ["position", "normal", "uv"],
+           uniforms: ["worldViewProjection"],
+           uniformBuffers: [],
+           samplers: [],
+           externalTextures: [],
+           samplerObjects: [],
+           storageBuffers: [],
+           defines: [],
+           useClipPlane: !1,
```

#### 5. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L371-L380` → after: `L46`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R46) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/313.js#L46) · [Before (L371-L380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/313.js#L371-L380)

```diff
-         })
-       }
-       return Pe
-     }
-     class Ve {
-       constructor(ee) {
-         this.OO = void 0, this.durationMs = void 0, this.positionStarts = void 0, this.OO = Ge(ee), this.positionStarts = [];
-         let Me = 0;
-         for (const Pe of this.OO) this.positionStarts.push(Me), Me += Pe.endMs - Pe.startMs;
-         this.durationMs = Me
+         }
```

#### 6. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L382-L384` → after: `L48-L49`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L48-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/313.js#L48-L49) · [Before (L382-L384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/313.js#L382-L384)

```diff
-       get startMs() {
-         var ee, Me;
-         return null !== (ee = null === (Me = this.OO[0]) || void 0 === Me ? void 0 : Me.startMs) && void 0 !== ee ? ee : 0
+       get shaderPath() {
+         return this._shaderPath
```

#### 7. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L386-L388` → after: `L51-L52`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R51) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L51-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/313.js#L51-L52) · [Before (L386-L388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/313.js#L386-L388)

```diff
-       get endMs() {
-         var ee, Me;
-         return null !== (ee = null === (Me = this.OO.at(-1)) || void 0 === Me ? void 0 : Me.endMs) && void 0 !== ee ? ee : 0
+       set shaderPath(rr) {
+         this._shaderPath = rr
```

#### 8. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L390-L395` → after: `L54-L55`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R54) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L54-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/313.js#L54-L55) · [Before (L390-L395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/313.js#L390-L395)

```diff
-       toPosition(ee) {
-         for (let Me = 0; Me < this.OO.length; Me++) {
-           const Pe = this.OO[Me];
-           if (ee < Pe.endMs) return this.positionStarts[Me] + Math.max(0, ee - Pe.startMs)
-         }
-         return this.durationMs
+       get options() {
+         return this._options
```

#### 9. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L397-L401` → after: `L57-L58`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R57) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L57-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/313.js#L57-L58) · [Before (L397-L401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/313.js#L397-L401)

```diff
-       toTime(ee) {
-         const Me = Math.max(0, Math.min(this.durationMs, ee));
-         for (let Pe = this.OO.length - 1; Pe >= 0; Pe--)
-           if (Me >= this.positionStarts[Pe]) return this.OO[Pe].startMs + (Me - this.positionStarts[Pe]);
-         return this.startMs
+       get isMultiview() {
+         return this._multiview
```

#### 10. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L403-L404` → after: `L60-L61`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L60-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/313.js#L60-L61) · [Before (L403-L404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/313.js#L403-L404)

```diff
-       contains(ee) {
-         return this.OO.some((Me => ee >= Me.startMs && ee < Me.endMs))
+       getClassName() {
+         return "ShaderMaterial"
```

#### 11. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L406-L432` → after: `L63-L64`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R63) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L63-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/313.js#L63-L64) · [Before (L406-L432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/313.js#L406-L432)

```diff
-       nextPlayableTime(ee) {
-         for (const Me of this.OO) {
-           if (ee < Me.startMs) return Me.startMs;
-           if (ee < Me.endMs) return ee
-         }
-         return null
-       }
-     }
- 
-     function ye(ee) {
-       return [...ee].sort(((ee, Me) => ee.startMs - Me.startMs))
-     }
- 
-     function Le(ee, Me) {
-       let Pe = 1 / 0,
-         Be = -1 / 0;
- ... (11 more removed lines; see GitHub link above)
+       needAlphaBlending() {
+         return this.alpha < 1 || this._options.needAlphaBlending
```

#### 12. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L434-L437` → after: `L66-L67`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R66) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L66-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/313.js#L66-L67) · [Before (L434-L437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/313.js#L434-L437)

```diff
-     }
-     class Ce {
-       constructor(ee, Me) {
-         this.wallNowMs = Me, this.anchorTimeMs = void 0, this.anchorWallMs = void 0, this.playingState = !1, this.speedState = 1, this.anchorTimeMs = ee, this.anchorWallMs = Me()
+       needAlphaTesting() {
+         return this._options.needAlphaTesting
```

#### 13. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L439-L440` → after: `L69-L70`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R69) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L69-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/313.js#L69-L70) · [Before (L439-L440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/313.js#L439-L440)

```diff
-       get playing() {
-         return this.playingState
+       _checkUniform(rr) {
+         -1 === this._options.uniforms.indexOf(rr) && this._options.uniforms.push(rr)
```

#### 14. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L442-L443` → after: `L72-L73`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R72) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L72-L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/313.js#L72-L73) · [Before (L442-L443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/313.js#L442-L443)

```diff
-       get speed() {
-         return this.speedState
+       setTexture(rr, Lr) {
+         return -1 === this._options.samplers.indexOf(rr) && this._options.samplers.push(rr), this._textures[rr] = Lr, this
```

#### 15. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L445-L446` → after: `L75-L76`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R75) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L75-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/313.js#L75-L76) · [Before (L445-L446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/313.js#L445-L446)

```diff
-       timeMs() {
-         return this.timeAtWall(this.wallNowMs())
+       setInternalTexture(rr, Lr) {
+         return -1 === this._options.samplers.indexOf(rr) && this._options.samplers.push(rr), this._internalTextures[rr] = Lr, this
```

#### 16. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L448-L449` → after: `L78-L79`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R78) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L78-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/313.js#L78-L79) · [Before (L448-L449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/313.js#L448-L449)

```diff
-       timeAtWall(ee) {
-         return this.playingState ? this.anchorTimeMs + (ee - this.anchorWallMs) * this.speedState : this.anchorTimeMs
+       removeTexture(rr) {
+         delete this._textures[rr]
```

#### 17. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L451-L452` → after: `L81-L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R81) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L81-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/313.js#L81-L82) · [Before (L451-L452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/313.js#L451-L452)

```diff
-       play() {
-         this.reanchor(), this.playingState = !0
+       setTextureArray(rr, Lr) {
+         return -1 === this._options.samplers.indexOf(rr) && this._options.samplers.push(rr), this._checkUniform(rr), this._textureArrays[rr] = Lr, this
```

#### 18. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L454-L455` → after: `L84-L85`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R84) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L84-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/313.js#L84-L85) · [Before (L454-L455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/313.js#L454-L455)

```diff
-       pause() {
-         this.reanchor(), this.playingState = !1
+       setExternalTexture(rr, Lr) {
+         return -1 === this._options.externalTextures.indexOf(rr) && this._options.externalTextures.push(rr), this._externalTextures[rr] = Lr, this
```

#### 19. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L457-L458` → after: `L87-L88`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R87) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L87-L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/313.js#L87-L88) · [Before (L457-L458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/313.js#L457-L458)

```diff
-       seek(ee) {
-         this.anchorTimeMs = ee, this.anchorWallMs = this.wallNowMs()
+       setFloat(rr, Lr) {
+         return this._checkUniform(rr), this._floats[rr] = Lr, this
```

#### 20. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L460-L461` → after: `L90-L91`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R90) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L90-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/313.js#L90-L91) · [Before (L460-L461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/313.js#L460-L461)

```diff
-       setSpeed(ee) {
-         this.reanchor(), this.speedState = ee
+       setInt(rr, Lr) {
+         return this._checkUniform(rr), this._ints[rr] = Lr, this
```

#### 21. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L463-L465` → after: `L93-L94`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R93) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L93-L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/313.js#L93-L94) · [Before (L463-L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/313.js#L463-L465)

```diff
-       reanchor() {
-         const ee = this.wallNowMs();
-         this.anchorTimeMs = this.timeAtWall(ee), this.anchorWallMs = ee
+       setUInt(rr, Lr) {
+         return this._checkUniform(rr), this._uints[rr] = Lr, this
```

#### 22. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L467-L480` → after: `L96-L97`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R96) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L96-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/313.js#L96-L97) · [Before (L467-L480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/313.js#L467-L480)

```diff
-     }
-     const We = "bloxd-clock";
-     class Ye {
-       constructor(ee) {
-         this.samples = void 0, this.samples = [];
-         for (const Pe of ee) {
-           var Me;
-           const ee = Pe.data;
-           Pe.type === le.c.Custom && (null === ee || void 0 === ee ? void 0 : ee.tag) === We && "number" === typeof(null === (Me = ee.payload) || void 0 === Me ? void 0 : Me.epochMs) && this.samples.push({
-             domMs: Pe.timestamp,
-             offsetMs: ee.payload.epochMs - Pe.timestamp
-           })
-         }
-         this.samples.sort(((ee, Me) => ee.domMs - Me.domMs))
+       setFloats(rr, Lr) {
+         return this._checkUniform(rr), this._floatsArrays[rr] = Lr, this
```

#### 23. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L482-L483` → after: `L99-L100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R99) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L99-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/313.js#L99-L100) · [Before (L482-L483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/313.js#L482-L483)

```diff
-       toEpoch(ee) {
-         return ee + this.offsetAtDom(ee)
+       setColor3(rr, Lr) {
+         return this._checkUniform(rr), this._colors3[rr] = Lr, this
```

#### 24. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L485-L486` → after: `L102-L103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L102-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/313.js#L102-L103) · [Before (L485-L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/313.js#L485-L486)

```diff
-       toDom(ee) {
-         return ee - this.offsetAtDom(ee)
+       setColor3Array(rr, Lr) {
+         return this._checkUniform(rr), this._colors3Arrays[rr] = Lr.reduce(((rr, Lr) => (rr.push(Lr.r, Lr.g, Lr.b), rr)), []), this
```

#### 25. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L488-L496` → after: `L105-L106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L105-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/313.js#L105-L106) · [Before (L488-L496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/313.js#L488-L496)

```diff
-       offsetAtDom(ee) {
-         var Me, Pe;
-         let Be = 0,
-           fe = this.samples.length - 1;
-         for (; Be < fe;) {
-           const Me = Math.ceil((Be + fe) / 2);
-           this.samples[Me].domMs <= ee ? Be = Me : fe = Me - 1
-         }
-         return null !== (Me = null === (Pe = this.samples[Be]) || void 0 === Pe ? void 0 : Pe.offsetMs) && void 0 !== Me ? Me : 0
+       setColor4(rr, Lr) {
+         return this._checkUniform(rr), this._colors4[rr] = Lr, this
```

#### 26. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L498-L560` → after: `L108-L109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L108-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/313.js#L108-L109) · [Before (L498-L560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/313.js#L498-L560)

```diff
-     }
-     const Te = new Set([le.d.MouseMove, le.d.MouseInteraction, le.d.Scroll, le.d.Input, le.d.TouchMove, le.d.Drag]),
-       xe = "bloxd-active",
-       He = "player_death",
-       qe = "error",
-       ze = {
-         $exception: "error",
-         [qe]: "error",
-         death: "death",
-         [He]: "death"
-       };
- 
-     function pe(ee, Me, Pe) {
-       return function(ee, Me) {
-         const Pe = [];
-         for (const Be of ee) {
- ... (47 more removed lines; see GitHub link above)
+       setColor4Array(rr, Lr) {
+         return this._checkUniform(rr), this._colors4Arrays[rr] = Lr.reduce(((rr, Lr) => (rr.push(Lr.r, Lr.g, Lr.b, Lr.a), rr)), []), this
```

#### 27. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L562-L569` → after: `L111-L112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L111-L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/313.js#L111-L112) · [Before (L562-L569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/313.js#L562-L569)

```diff
-       return Pe
-     }
-     const se = 3e6;
-     class he {
-       constructor(ee, Me) {
-         let Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now,
-           Be = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : se;
-         this.fetchUrls = ee, this.onUrls = Me, this.wallNowMs = Pe, this.refreshableAfterMs = Be, this.lastRefreshWallMs = -1 / 0, this.urlsFetchedAtWallMs = void 0, this.inFlight = !1, this.timer = null, this.destroyed = !1, this.urlsFetchedAtWallMs = Pe()
+       setVector2(rr, Lr) {
+         return this._checkUniform(rr), this._vectors2[rr] = Lr, this
```

#### 28. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L571-L572` → after: `L114-L115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L114-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/313.js#L114-L115) · [Before (L571-L572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/313.js#L571-L572)

```diff
-       get refreshing() {
-         return this.inFlight
+       setVector3(rr, Lr) {
+         return this._checkUniform(rr), this._vectors3[rr] = Lr, this
```

#### 29. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L574-L580` → after: `L117-L118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L117-L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/313.js#L117-L118) · [Before (L574-L580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/313.js#L574-L580)

```diff
-       request() {
-         if (null === this.fetchUrls || this.destroyed || null !== this.timer || this.inFlight) return;
-         if (this.wallNowMs() - this.urlsFetchedAtWallMs < this.refreshableAfterMs) return;
-         const ee = this.lastRefreshWallMs + 6e4 - this.wallNowMs();
-         ee > 0 ? this.timer = setTimeout((() => {
-           this.timer = null, this.request()
-         }), ee) : this.start(this.fetchUrls)
+       setVector4(rr, Lr) {
+         return this._checkUniform(rr), this._vectors4[rr] = Lr, this
```

#### 30. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L582-L583` → after: `L120-L121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L120-L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/313.js#L120-L121) · [Before (L582-L583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/313.js#L582-L583)

```diff
-       destroy() {
-         this.destroyed = !0, null !== this.timer && clearTimeout(this.timer)
+       setQuaternion(rr, Lr) {
+         return this._checkUniform(rr), this._quaternions[rr] = Lr, this
```

#### 31. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L585-L596` → after: `L123-L124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L123-L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/313.js#L123-L124) · [Before (L585-L596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/313.js#L585-L596)

```diff
-       start(ee) {
-         this.inFlight = !0;
-         const Me = this.wallNowMs();
-         this.lastRefreshWallMs = Me;
-         let Pe = !1;
-         ee().then((ee => {
-           this.destroyed || (this.urlsFetchedAtWallMs = Me, this.onUrls(ee))
-         })).catch((ee => {
-           console.error("Failed to refresh the replay's URLs.", ee), Pe = !0
-         })).finally((() => {
-           this.inFlight = !1, Pe && this.request()
-         }))
+       setQuaternionArray(rr, Lr) {
+         return this._checkUniform(rr), this._quaternionsArrays[rr] = Lr.reduce(((rr, Lr) => (Lr.toArray(rr, rr.length), rr)), []), this
```

#### 32. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L598-L603` → after: `L126-L127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L126-L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/313.js#L126-L127) · [Before (L598-L603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/313.js#L598-L603)

```diff
-     }
-     class te {
-       constructor(ee, Me) {
-         let Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now,
-           Be = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : se;
-         this.source = ee, this.description = Me, this.wallNowMs = Pe, this.refreshableAfterMs = Be, this.entries = new Map, this.unavailable = new Set, this.inFlight = !1, this.failedFetches = 0, this.retryAtWallMs = -1 / 0, this.destroyed = !1
+       setMatrix(rr, Lr) {
+         return this._checkUniform(rr), this._matrices[rr] = Lr, this
```

#### 33. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L605-L611` → after: `L129-L135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L129-L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/313.js#L129-L135) · [Before (L605-L611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/313.js#L605-L611)

```diff
-       reset(ee) {
-         this.entries.clear(), this.unavailable.clear(), this.failedFetches = 0, this.retryAtWallMs = -1 / 0;
-         const Me = this.wallNowMs();
-         for (const Pe of ee) this.entries.set(Pe.sequence, {
-           urls: Pe,
-           fetchedAtWallMs: Me
-         })
+       setMatrices(rr, Lr) {
+         this._checkUniform(rr);
+         const tr = new Float32Array(16 * Lr.length);
+         for (let pr = 0; pr < Lr.length; pr++) {
+           Lr[pr].copyToArray(tr, 16 * pr)
+         }
+         return this._matrixArrays[rr] = tr, this
```

#### 34. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L613-L615` → after: `L137-L138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L137-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/313.js#L137-L138) · [Before (L613-L615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/313.js#L613-L615)

```diff
-       get(ee) {
-         const Me = this.getFresh(ee);
-         return null !== Me ? Me : null === this.source || this.unavailable.has(ee) || this.failedFetches > 0 ? "failed" : "pending"
+       setMatrix3x3(rr, Lr) {
+         return this._checkUniform(rr), this._matrices3x3[rr] = Lr, this
```

#### 35. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L617-L618` → after: `L140-L141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L140-L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/313.js#L140-L141) · [Before (L617-L618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/313.js#L617-L618)

```diff
-       needs(ee) {
-         return null === this.getFresh(ee) && !this.unavailable.has(ee)
+       setMatrix2x2(rr, Lr) {
+         return this._checkUniform(rr), this._matrices2x2[rr] = Lr, this
```

#### 36. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L620-L623` → after: `L143-L144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L143-L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/313.js#L143-L144) · [Before (L620-L623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/313.js#L620-L623)

```diff
-       request(ee) {
-         if (null === this.source || this.inFlight || this.failedFetches >= 3 || this.wallNowMs() < this.retryAtWallMs) return;
-         const Me = ee.filter((ee => this.needs(ee)));
-         Me.length > 0 && this.fetch(this.source, Me.slice(0, this.source.maxSequences))
+       setArray2(rr, Lr) {
+         return this._checkUniform(rr), this._vectors2Arrays[rr] = Lr, this
```

#### 37. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L625-L626` → after: `L146-L147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L146-L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/313.js#L146-L147) · [Before (L625-L626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/313.js#L625-L626)

```diff
-       destroy() {
-         this.destroyed = !0
+       setArray3(rr, Lr) {
+         return this._checkUniform(rr), this._vectors3Arrays[rr] = Lr, this
```

#### 38. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L628-L630` → after: `L149-L150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L149-L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/313.js#L149-L150) · [Before (L628-L630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/313.js#L628-L630)

```diff
-       getFresh(ee) {
-         const Me = this.entries.get(ee);
-         return void 0 === Me ? null : null === this.source || this.wallNowMs() - Me.fetchedAtWallMs < this.refreshableAfterMs ? Me.urls : null
+       setArray4(rr, Lr) {
+         return this._checkUniform(rr), this._vectors4Arrays[rr] = Lr, this
```

#### 39. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L632-L648` → after: `L152-L153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L152-L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/313.js#L152-L153) · [Before (L632-L648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/313.js#L632-L648)

```diff
-       fetch(ee, Me) {
-         this.inFlight = !0;
-         const Pe = this.wallNowMs();
-         ee.load(Me).then((ee => {
-           if (this.destroyed) return;
-           this.failedFetches = 0;
-           const Be = new Set;
-           for (const Me of ee) this.entries.set(Me.sequence, {
-             urls: Me,
-             fetchedAtWallMs: Pe
-           }), Be.add(Me.sequence);
-           for (const Pe of Me) Be.has(Pe) || (console.warn(`Replay sequence ${Pe} has no ${this.description}.`), this.unavailable.add(Pe))
-         })).catch((ee => {
-           console.error(`Failed to fetch the replay's ${this.description}.`, ee), this.failedFetches++, this.retryAtWallMs = this.wallNowMs() + 6e4
-         })).finally((() => {
-           this.inFlight = !1
- ... (1 more removed lines; see GitHub link above)
+       setUniformBuffer(rr, Lr) {
+         return -1 === this._options.uniformBuffers.indexOf(rr) && this._options.uniformBuffers.push(rr), this._uniformBuffers[rr] = Lr, this
```

#### 40. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L650-L661` → after: `L155-L156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L155-L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/313.js#L155-L156) · [Before (L650-L661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/313.js#L650-L661)

```diff
-     }
-     class eM {
-       constructor(ee, Me, Pe, Be) {
-         let fe = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
-           Ee = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : Date.now,
-           Ne = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : se;
-         this.load = Me, this.onLoaded = Pe, this.onFailed = Be, this.chunks = void 0, this.urls = void 0, this.loading = 0, this.merged = MM([]), this.hidden = [], this.destroyed = !1, this.chunks = [...ee].sort(((ee, Me) => ee.startMs - Me.startMs)).map((ee => ({
-           chunk: ee,
-           status: "idle",
-           attempts: 0,
-           telemetry: null
-         }))), this.urls = new te(fe, "telemetry URLs", Ee, Ne), this.urls.reset(BM(ee))
+       setTextureSampler(rr, Lr) {
+         return -1 === this._options.samplerObjects.indexOf(rr) && this._options.samplerObjects.push(rr), this._textureSamplers[rr] = Lr, this
```

#### 41. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L663-L664` → after: `L158-L159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L158-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/313.js#L158-L159) · [Before (L663-L664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/313.js#L663-L664)

```diff
-       get telemetry() {
-         return this.merged
+       setStorageBuffer(rr, Lr) {
+         return -1 === this._options.storageBuffers.indexOf(rr) && this._options.storageBuffers.push(rr), this._storageBuffers[rr] = Lr, this
```

#### 42. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L666-L667` → after: `L161-L164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L161-L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/313.js#L161-L164) · [Before (L666-L667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/313.js#L666-L667)

```diff
-       get hiddenRanges() {
-         return this.hidden
+       setDefine(rr, Lr) {
+         const tr = rr.trimEnd() + " ",
+           pr = this.options.defines.findIndex((Lr => Lr === rr || Lr.startsWith(tr)));
+         return pr >= 0 && this.options.defines.splice(pr, 1), ("boolean" !== typeof Lr || Lr) && this.options.defines.push(tr + Lr), this
```

#### 43. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L669-L670` → after: `L166-L167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L166-L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/313.js#L166-L167) · [Before (L669-L670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/313.js#L669-L670)

```diff
-       get loadedCount() {
-         return this.chunks.filter((ee => "loaded" === ee.status)).length
+       isReadyForSubMesh(rr, Lr, tr) {
+         return this.isReady(rr, tr, Lr)
```

#### 44. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L672-L689` → after: `L169-L173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L169-L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/313.js#L169-L173) · [Before (L672-L689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/313.js#L672-L689)

```diff
-       update(ee, Me, Pe) {
-         if (null === this.load || this.destroyed) return;
-         const Be = Me.toPosition(ee),
-           fe = Me.toTime(Be - 1e4),
-           Ee = Me.toTime(Be + 6e4 * Math.max(1, Pe)),
-           Ne = Me.toTime(Be + 12e4 * Math.max(1, Pe)),
-           Qe = this.chunks.filter((ee => "idle" === ee.status && ee.chunk.endMs >= fe && ee.chunk.startMs <= Ne)).sort(((Me, Pe) => fM(ee, Me.chunk) - fM(ee, Pe.chunk)));
-         this.urls.request(Qe.flatMap((ee => {
-           var Me;
-           let {
-             chunk: Pe
-           } = ee;
-           return null !== (Me = Pe.sequence) && void 0 !== Me ? Me : []
-         })));
-         for (const Fe of Qe) {
-           if (this.loading >= 3) return;
- ... (2 more removed lines; see GitHub link above)
+       isReady(rr, Lr, tr) {
+         const pr = tr && this._storeEffectOnSubMeshes;
+         if (this.isFrozen) {
+           const rr = pr ? tr._drawWrapper : this._drawWrapper;
+           if (rr.effect && rr._wasPreviouslyReady && rr._wasPreviouslyUsingInstances === Lr) return !0
```

#### 45. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L691-L696` → after: `L175-L187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L175-L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/313.js#L175-L187) · [Before (L691-L696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/313.js#L691-L696)

```diff
-       }
-       replaceUrls(ee) {
-         this.urls.reset(BM(ee));
-         for (const Me of this.chunks) {
-           const Pe = ee.find((ee => ee.startMs === Me.chunk.startMs && ee.endMs === Me.chunk.endMs));
-           void 0 !== Pe && (Me.chunk = Pe, "failed" === Me.status && (Me.status = "idle"))
+         const Kr = this.rM(),
+           br = Kr.zB(),
+           Sr = [],
+           Rr = [];
+         let Nr = null,
+           ar = this._shaderPath,
+           Zr = this._options.uniforms,
+           vr = this._options.uniformBuffers,
+           wr = this._options.samplers;
+         br.getCaps().multiview && Kr.activeCamera && Kr.activeCamera.outputRenderTarget && Kr.activeCamera.outputRenderTarget.getViewCount() > 1 && (this._multiview = !0, Sr.push("#define MULTIVIEW"), -1 !== Zr.indexOf("viewProjection") && -1 === Zr.indexOf("viewProjectionR") &&  … [truncated]
+         for (let sr = 0; sr < this._options.defines.length; sr++) {
+           const rr = 0 === this._options.defines[sr].indexOf("#define") ? this._options.defines[sr] : `#define ${this._options.defines[sr]}`;
+           Sr.push(rr)
```

#### 46. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L698-L730` → after: `L189-L207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L189-L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/313.js#L189-L207) · [Before (L698-L730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/313.js#L698-L730)

```diff
-       }
-       destroy() {
-         this.destroyed = !0, this.urls.destroy()
-       }
-       getUrl(ee) {
-         var Me;
-         if (void 0 === ee.sequence) return null !== (Me = ee.url) && void 0 !== Me ? Me : null;
-         const Pe = this.urls.get(ee.sequence);
-         return "string" === typeof Pe ? null : Pe.url
-       }
-       startLoad(ee, Me, Pe) {
-         ee.status = "loading", ee.attempts++, this.loading++, Pe(Me).then((Me => {
-           this.destroyed || (ee.status = "loaded", ee.telemetry = Me, this.merge(), this.onLoaded())
-         })).catch((Me => {
-           this.destroyed || (console.error(`Failed to load replay telemetry for ${ee.chunk.startMs}-${ee.chunk.endMs}.`, Me), ee.status = ee.attempts < 2 ? "idle" : "failed", this.onFailed())
-         })).finally((() => {
- ... (17 more removed lines; see GitHub link above)
+         for (let sr = 0; sr < this._options.attributes.length; sr++) Rr.push(this._options.attributes[sr]);
+         if (rr && rr.isVerticesDataPresent(Cr.m.ColorKind) && (-1 === Rr.indexOf(Cr.m.ColorKind) && Rr.push(Cr.m.ColorKind), Sr.push("#define VERTEXCOLOR")), Lr && (Sr.push("#define INSTANCES"), (0, qr.qb)(Rr, this._materialHelperNeedsPreviousMatrices), rr?.hasThinInstances && (S … [truncated]
+           Rr.push(Cr.m.MatricesIndicesKind), Rr.push(Cr.m.MatricesWeightsKind), rr.numBoneInfluencers > 4 && (Rr.push(Cr.m.MatricesIndicesExtraKind), Rr.push(Cr.m.MatricesWeightsExtraKind));
+           const Lr = rr.skeleton;
+           Sr.push("#define NUM_BONE_INFLUENCERS " + rr.numBoneInfluencers), Nr = new kr.d, Nr.addCPUSkinningFallback(0, rr), Lr.isUsingTextureForMatrices ? (Sr.push("#define BONETEXTURE"), -1 === Zr.indexOf("boneTextureInfo") && Zr.push("boneTextureInfo"), -1 === this._options.sa … [truncated]
+         } else Sr.push("#define NUM_BONE_INFLUENCERS 0");
+         let xr = 0;
+         const jr = rr ? rr.morphTargetManager : null;
+         if (jr) {
+           const Lr = -1 !== Sr.indexOf("#define UV1"),
+             tr = -1 !== Sr.indexOf("#define UV2"),
+             pr = -1 !== Sr.indexOf("#define TANGENT"),
+             sr = -1 !== Sr.indexOf("#define NORMAL"),
+             Kr = -1 !== Sr.indexOf("#define VERTEXCOLOR");
+           xr = (0, qr.P)(jr, Sr, Rr, rr, !0, sr, pr, Lr, tr, Kr), jr.isUsingTextureForTargets && (-1 === Zr.indexOf("morphTargetTextureIndices") && Zr.push("morphTargetTextureIndices"), -1 === this._options.samplers.indexOf("morphTargets") && this._options.samplers.push("morphTar … [truncated]
+         } else Sr.push("#define NUM_MORPH_INFLUENCERS 0");
+ ... (3 more added lines; see GitHub link above)
```

#### 47. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L732-L856` → after: `L209-L269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L209-L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/313.js#L209-L269) · [Before (L732-L856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/313.js#L732-L856)

```diff
-         const Pe = ee.map((ee => function(ee, Me) {
-           const Pe = ee.actions.at(-1);
-           if (void 0 === Pe || 0 === Pe.bits) return ee;
-           return {
-             ...ee,
-             actions: [...ee.actions, {
-               atMs: Me,
-               bits: 0
-             }]
-           }
-         }(MM(ee.telemetry), ee.endMs)));
-         this.merged = MM(Pe), this.hidden = Pe.flatMap(((Me, Pe) => function(ee, Me) {
-           const Pe = [];
-           let Be = null;
-           for (const {
-               atMs: fe,
- ... (109 more removed lines; see GitHub link above)
+         for (const sr in this._textures)
+           if (!this._textures[sr].isReady()) return !1;
+         for (const sr in this._internalTextures)
+           if (!this._internalTextures[sr].isReady) return !1;
+         rr && this.needAlphaTestingForMesh(rr) && Sr.push("#define ALPHATEST"), !1 !== this._options.useClipPlane && ((0, yr.d)(Zr), (0, yr.j)(this, Kr, Sr)), Kr.fogEnabled && rr?.applyFog && Kr.fogMode !== sr.f.FOGMODE_NONE && (Sr.push("#define FOG"), -1 === Zr.indexOf("view") & … [truncated]
+         const gr = tr ? tr.getRenderingMesh() : rr;
+         if (gr && this.useVertexPulling) {
+           const rr = gr.geometry;
+           rr && (this._vertexPullingMetadata = (0, Br.d)(rr), this._vertexPullingMetadata && this._vertexPullingMetadata.forEach(((rr, Lr) => {
+             Zr.push(`vp_${Lr}_info`)
+           }))), Sr.push("#define USE_VERTEX_PULLING");
+           const Lr = gr.geometry?.getIndexBuffer();
+           Lr && !gr.isUnIndexed && (Sr.push("#define VERTEX_PULLING_USE_INDEX_BUFFER"), Lr.is32Bits && Sr.push("#define VERTEX_PULLING_INDEX_BUFFER_32BITS"))
+         }
+         this.customShaderNameResolve && (Zr = Zr.slice(), vr = vr.slice(), wr = wr.slice(), ar = this.customShaderNameResolve(this.name, Zr, vr, wr, Sr, Rr));
+         const cr = pr ? tr._getDrawWrapper(void 0, !0) : this._drawWrapper,
+ ... (45 more added lines; see GitHub link above)
```

#### 48. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L859-L905` → after: `L272-L303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R272) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L272-L303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/313.js#L272-L303) · [Before (L859-L905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/313.js#L859-L905)

```diff
-           return Ge(fe).filter((ee => ee.endMs - ee.startMs >= Be))
-         }(this.activityTimes, Me, this.timeline, this.options.inactivityThresholdMs), this.markerList = function(ee) {
-           const {
-             timeline: Me
-           } = ee;
-           return [...je(ee.domEvents, ee.domClock), ...ee.telemetry.events.filter((ee => {
-             let {
-               event: Me
-             } = ee;
-             return "contextLost" === Me
-           })).map((ee => {
-             let {
-               atMs: Me
-             } = ee;
-             return {
-               kind: "graphicsCrash",
- ... (31 more removed lines; see GitHub link above)
+         const Sr = Lr && sr ? this._mustRebind(Cr, Kr, pr, Lr.visibility) : Cr.getCachedMaterial() !== this;
+         if (Kr && Sr) {
+           let rr;
+           for (rr in kr || -1 === this._options.uniforms.indexOf("view") || Kr.setMatrix("view", Cr.getViewMatrix()), kr || -1 === this._options.uniforms.indexOf("projection") || Kr.setMatrix("projection", Cr.getProjectionMatrix()), kr || -1 === this._options.uniforms.indexOf("vi … [truncated]
+           for (rr in this._internalTextures) Kr._bindTexture(rr, this._internalTextures[rr]);
+           for (rr in this._textureArrays) Kr.setTextureArray(rr, this._textureArrays[rr]);
+           for (rr in this._ints) Kr.setInt(rr, this._ints[rr]);
+           for (rr in this._uints) Kr.setUInt(rr, this._uints[rr]);
+           for (rr in this._floats) Kr.setFloat(rr, this._floats[rr]);
+           for (rr in this._floatsArrays) Kr.setArray(rr, this._floatsArrays[rr]);
+           for (rr in this._colors3) Kr.setColor3(rr, this._colors3[rr]);
+           for (rr in this._colors3Arrays) Kr.setArray3(rr, this._colors3Arrays[rr]);
+           for (rr in this._colors4) {
+             const Lr = this._colors4[rr];
+             Kr.setFloat4(rr, Lr.r, Lr.g, Lr.b, Lr.a)
+           }
+ ... (16 more added lines; see GitHub link above)
```

#### 49. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L908-L919` → after: `L316-L321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L316-L321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/313.js#L316-L321) · [Before (L908-L919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/313.js#L908-L919)

```diff
-       }
-       settle(ee) {
-         const Me = ee.iframe.contentDocument;
-         if (null === Me || void 0 === Me || !Me.documentElement.classList.contains("rrweb-paused")) return;
-         const Pe = ee.getMetaData().startTime + ee.getCurrentTime();
-         ! function(ee, Me, Pe, Be) {
-           for (const fe of ee) {
-             const ee = fe.effect,
-               Ee = Pe.get(Me.getId(ee.target)),
-               Ne = void 0 === Ee ? 1 / 0 : Be - Ee,
-               Qe = Math.min(Math.max(Ne, Number(fe.currentTime)), Number(ee.getComputedTiming().endTime));
-             Number.isFinite(Qe) && (fe.currentTime = Qe)
+         if (Kr && Lr && (Sr || !this.isFrozen)) {
+           (0, qr.s)(Lr, Kr), Lr.morphTargetManager && Lr.morphTargetManager.isUsingTextureForTargets && Lr.morphTargetManager._bind(Kr);
+           const rr = Lr.bakedVertexAnimationManager;
+           if (rr && rr.isEnabled) {
+             const rr = sr ? pr._drawWrapper : this._drawWrapper;
+             Lr.bakedVertexAnimationManager?.bind(Kr, !!rr._wasPreviouslyUsingInstances)
```

#### 50. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L935-L1020` → after: `L324-L331`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L324-L331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/313.js#L324-L331) · [Before (L935-L1020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/313.js#L935-L1020)

```diff
-       }
-     }
-     const FM = new Set(["src", "href", "xlink:href", "poster", "data", "background", "lowsrc", "dynsrc", "manifest", "icon", "action", "formaction", "ping", "codebase", "archive", "longdesc", "rr_src", "rr_dataurl"]),
-       gM = new Set(["srcset", "imagesrcset"]),
-       UM = new Set(["to", "from", "by", "values"]),
-       KM = new Set(["srcdoc", "http-equiv", "attributionsrc"]),
-       kM = /url\(\s*(?:"([^"]*)"|'([^']*)'|([^"')\s]*))\s*\)|@import\s*(?:"([^"]*)"|'([^']*)')|"\s*((?:[a-z][a-z\d+.-]*:|\/\/)[^"]*)"|'\s*((?:[a-z][a-z\d+.-]*:|\/\/)[^']*)'/gi,
-       iM = /url\(|@import|image-set|\\|["']\s*(?:[a-z][a-z\d+.-]*:|\/\/)/i,
-       dM = /\\(?:([\da-f]{1,6})\s?|(.))/gis,
-       mM = /url\(|@import(?!\s*"")|\/\\|\\[/\\]/i,
-       OM = /^(?:[a-z][a-z\d+.-]*:|\/\/|\\\\)/i,
-       RM = /^data:image\/(?!svg)/i,
-       uM = "about:invalid";
- 
-     function ZM(ee, Me) {
-       let {
- ... (70 more removed lines; see GitHub link above)
+         this._afterBind(Lr, Kr, pr)
+       }
+       getActiveTextures() {
+         const rr = super.getActiveTextures();
+         for (const Lr in this._textures) rr.push(this._textures[Lr]);
+         for (const Lr in this._textureArrays) {
+           const tr = this._textureArrays[Lr];
+           for (let Lr = 0; Lr < tr.length; Lr++) rr.push(tr[Lr])
```

#### 51. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L1039-L1089` → after: `L335-L345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R335) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L335-L345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/313.js#L335-L345) · [Before (L1039-L1089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/313.js#L1039-L1089)

```diff
-       return Me
-     }
- 
-     function nM(ee, Me) {
-       const Pe = (ee, Be) => {
-         if (null === ee || "object" !== typeof ee) return;
-         const fe = ee;
-         if (Me(fe, Be), Array.isArray(fe.childNodes))
-           for (const Me of fe.childNodes) Pe(Me, fe.id)
-       };
-       for (const Be of ee) {
-         const ee = Be.data;
-         if (Be.type === le.c.FullSnapshot) Pe(null === ee || void 0 === ee ? void 0 : ee.node, null);
-         else if (Be.type === le.c.IncrementalSnapshot && Array.isArray(null === ee || void 0 === ee ? void 0 : ee.adds))
-           for (const Me of ee.adds) Pe(null === Me || void 0 === Me ? void 0 : Me.node, null === Me || void 0 === Me ? void 0 : Me.parentId)
-       }
- ... (35 more removed lines; see GitHub link above)
+       hasTexture(rr) {
+         if (super.hasTexture(rr)) return !0;
+         for (const tr in this._textures)
+           if (this._textures[tr] === rr) return !0;
+         const Lr = rr.getInternalTexture();
+         for (const tr in this._internalTextures)
+           if (this._internalTextures[tr] === Lr) return !0;
+         for (const tr in this._textureArrays) {
+           const Lr = this._textureArrays[tr];
+           for (let tr = 0; tr < Lr.length; tr++)
+             if (Lr[tr] === rr) return !0
```

#### 52. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L1091-L1334` → after: `L347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/313.js#L347) · [Before (L1091-L1334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/313.js#L1091-L1334)

```diff
-       },
-       oM = {
-         pointer: ["none", "coarse", "fine"],
-         "any-pointer": ["none", "coarse", "fine"],
-         hover: ["none", "hover"],
-         "any-hover": ["none", "hover"]
-       },
-       wM = "(min-width: 0px)",
-       JM = "(not (min-width: 0px))",
-       XM = /@media\b[^{;]*/gi,
-       lM = /\(\s*((?:any-)?(?:pointer|hover))\s*(?::\s*([a-z]+)\s*)?\)/gi,
-       GM = /([{;]\s*)(mask-clip\s*:\s*([^;}]*\btext\b[^;}]*))/gi,
-       VM = new Set(["_cssText", "rule", "replace", "replaceSync"]);
- 
-     function yM(ee) {
-       const Me = ee.attributes,
- ... (228 more removed lines; see GitHub link above)
+         return !1
```

#### 53. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L1336-L1351` → after: `L349-L359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R349) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L349-L359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/313.js#L349-L359) · [Before (L1336-L1351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/313.js#L1336-L1351)

```diff
-     }
-     async function pM(ee, Me, Pe) {
-       const Be = [];
-       let fe = ee.length,
-         Ee = 0;
-       return await Promise.all(Array.from({
-         length: Math.min(3, ee.length)
-       }, (() => (async () => {
-         for (; Ee < fe;) {
-           const Qe = Ee++;
-           try {
-             Be[Qe] = await Me(ee[Qe], Pe)
-           } catch (Ne) {
-             if (Pe.aborted) throw Ne;
-             console.warn(`Replay video part ${Qe} failed to load; playing the parts before it.`, Ne), fe = Math.min(fe, Qe)
-           }
+       clone(rr) {
+         const Lr = pr.e.Clone((() => new Zr(rr, this.rM(), this._shaderPath, this._options, this._storeEffectOnSubMeshes)), this);
+         Lr.name = rr, Lr.id = rr, "object" === typeof Lr._shaderPath && (Lr._shaderPath = {
+           ...Lr._shaderPath
+         }), this._options = {
+           ...this._options
+         };
+         const tr = Object.keys(this._options);
+         for (const pr of tr) {
+           const rr = this._options[pr];
+           Array.isArray(rr) && (this._options[pr] = rr.slice(0))
```

#### 54. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L1353-L1421` → after: `L361-L389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L361-L389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/313.js#L361-L389) · [Before (L1353-L1421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/313.js#L1353-L1421)

```diff
-       })()))), Be.slice(0, fe)
-     }
- 
-     function cM(ee) {
-       const Me = [];
-       let Pe = 0;
-       for (const Ue of ee) Me.push(Pe), Pe += Ue.byteLength;
-       let Be = 0;
-       const fe = Pe => {
-           for (; Me[Be] > Pe;) Be--;
-           for (; Be + 1 < Me.length && Me[Be + 1] <= Pe;) Be++;
-           return ee[Be][Pe - Me[Be]]
-         },
-         Ee = ee => fe(ee) * 2 ** 24 + 65536 * fe(ee + 1) + 256 * fe(ee + 2) + fe(ee + 3);
-       let Ne = 0,
-         Qe = !1,
- ... (53 more removed lines; see GitHub link above)
+         this.stencil.copyTo(Lr.stencil);
+         for (const pr in this._textures) Lr.setTexture(pr, this._textures[pr]);
+         for (const pr in this._internalTextures) Lr.setInternalTexture(pr, this._internalTextures[pr]);
+         for (const pr in this._textureArrays) Lr.setTextureArray(pr, this._textureArrays[pr]);
+         for (const pr in this._externalTextures) Lr.setExternalTexture(pr, this._externalTextures[pr]);
+         for (const pr in this._ints) Lr.setInt(pr, this._ints[pr]);
+         for (const pr in this._uints) Lr.setUInt(pr, this._uints[pr]);
+         for (const pr in this._floats) Lr.setFloat(pr, this._floats[pr]);
+         for (const pr in this._floatsArrays) Lr.setFloats(pr, this._floatsArrays[pr]);
+         for (const pr in this._colors3) Lr.setColor3(pr, this._colors3[pr]);
+         for (const pr in this._colors3Arrays) Lr._colors3Arrays[pr] = this._colors3Arrays[pr];
+         for (const pr in this._colors4) Lr.setColor4(pr, this._colors4[pr]);
+         for (const pr in this._colors4Arrays) Lr._colors4Arrays[pr] = this._colors4Arrays[pr];
+         for (const pr in this._vectors2) Lr.setVector2(pr, this._vectors2[pr]);
+         for (const pr in this._vectors3) Lr.setVector3(pr, this._vectors3[pr]);
+         for (const pr in this._vectors4) Lr.setVector4(pr, this._vectors4[pr]);
+ ... (13 more added lines; see GitHub link above)
```

#### 55. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L1423-L1451` → after: `L391-L399`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L391-L399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/313.js#L391-L399) · [Before (L1423-L1451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/313.js#L1423-L1451)

```diff
-     }
- 
-     function hM(ee, Me) {
-       return `${ee}/${Me}`
-     }
- 
-     function tM(ee) {
-       const Me = function(ee) {
-         return ee.map(((Me, Pe) => {
-           const Be = ee[Pe + 1];
-           return void 0 === Be ? Me.endMs : Math.min(Me.endMs, Be.startMs)
-         }))
-       }(ee);
-       return ee.map(((ee, Pe) => ({
-         ...ee,
-         endMs: Me[Pe]
- ... (13 more removed lines; see GitHub link above)
+       dispose(rr, Lr, tr) {
+         if (Lr) {
+           let rr;
+           for (rr in this._textures) this._textures[rr].dispose();
+           for (rr in this._internalTextures) this._internalTextures[rr].dispose();
+           for (rr in this._textureArrays) {
+             const Lr = this._textureArrays[rr];
+             for (let rr = 0; rr < Lr.length; rr++) Lr[rr].dispose()
+           }
```

#### 56. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L1453-L1488` → after: `L401-L410`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R401) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L401-L410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/313.js#L401-L410) · [Before (L1453-L1488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/313.js#L1453-L1488)

```diff
-       }
-       return null
-     }
- 
-     function MP(ee, Me) {
-       return (Me - ee.startMs) / 1e3
-     }
- 
-     function PP(ee) {
-       return Math.max(.4, .1 * ee)
-     }
- 
-     function BP(ee) {
-       return Math.max(.0625, Math.min(16, ee))
-     }
-     class fP {
- ... (20 more removed lines; see GitHub link above)
+         this._textures = {}, this._internalTextures = {}, super.dispose(rr, Lr, tr)
+       }
+       serialize() {
+         const rr = pr.e.Serialize(this);
+         let Lr;
+         for (Lr in rr.customType = "BABYLON.ShaderMaterial", rr.uniqueId = this.uniqueId, rr.options = this._options, rr.shaderPath = this._shaderPath, rr.storeEffectOnSubMeshes = this._storeEffectOnSubMeshes, rr.stencil = this.stencil.serialize(), rr.textures = {}, this._texture … [truncated]
+         for (Lr in rr.textureArrays = {}, this._textureArrays) {
+           rr.textureArrays[Lr] = [];
+           const tr = this._textureArrays[Lr];
+           for (let pr = 0; pr < tr.length; pr++) rr.textureArrays[Lr].push(tr[pr].serialize())
```

#### 57. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L1490-L1518` → after: `L412-L418`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R412) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L412-L418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/313.js#L412-L418) · [Before (L1490-L1518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/313.js#L1490-L1518)

```diff
-       }
-       failedAt(ee) {
-         const Me = eP(this.segments, ee);
-         return null !== Me && this.failed.has(Me.sequence)
-       }
-       replaceSegments(ee, Me) {
-         for (const Pe of this.slots.values()) this.release(Pe);
-         this.slots.clear(), this.failed.clear(), this.segments = tM(ee), this.segmentUrls.reset(this.segments), this.still = Me
-       }
-       update(ee) {
-         var Me, Pe;
-         this.segmentUrls.update(this.segments, ee, this.clock.speed);
-         const Be = eP(this.segments, ee),
-           fe = function(ee, Me) {
-             const Pe = ee.find((ee => ee.startMs > Me));
-             return void 0 === Pe ? null : Pe.startMs - Me <= ("parts" in Pe ? 15e3 : 8e3) ? Pe : null
- ... (13 more removed lines; see GitHub link above)
+         for (Lr in rr.ints = {}, this._ints) rr.ints[Lr] = this._ints[Lr];
+         for (Lr in rr.uints = {}, this._uints) rr.uints[Lr] = this._uints[Lr];
+         for (Lr in rr.floats = {}, this._floats) rr.floats[Lr] = this._floats[Lr];
+         for (Lr in rr.floatsArrays = {}, this._floatsArrays) rr.floatsArrays[Lr] = this._floatsArrays[Lr];
+         for (Lr in rr.colors3 = {}, this._colors3) {
+           const tr = this._colors3[Lr];
+           rr.colors3[Lr] = [tr.r, tr.g, tr.b]
```

#### 58. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L1520-L1534` → after: `L420-L423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R420) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L420-L423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/313.js#L420-L423) · [Before (L1520-L1534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/313.js#L1520-L1534)

```diff
-       }
-       getSyncStats() {
-         const {
-           frames: ee,
-           sumAbsDriftMs: Me,
-           maxAbsDriftMs: Pe,
-           withinOneFrame: Be,
-           seeks: fe
-         } = this.stats;
-         return {
-           frames: ee,
-           meanAbsDriftMs: 0 === ee ? 0 : Me / ee,
-           maxAbsDriftMs: Pe,
-           withinOneFrame: 0 === ee ? 1 : Be / ee,
-           seeks: fe
+         for (Lr in rr.colors3Arrays = {}, this._colors3Arrays) rr.colors3Arrays[Lr] = this._colors3Arrays[Lr];
+         for (Lr in rr.colors4 = {}, this._colors4) {
+           const tr = this._colors4[Lr];
+           rr.colors4[Lr] = [tr.r, tr.g, tr.b, tr.a]
```

#### 59. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L1536-L1543` → after: `L425-L428`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R425) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L425-L428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/313.js#L425-L428) · [Before (L1536-L1543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/313.js#L1536-L1543)

```diff
-       }
-       resetSyncStats() {
-         this.stats = {
-           frames: 0,
-           sumAbsDriftMs: 0,
-           maxAbsDriftMs: 0,
-           withinOneFrame: 0,
-           seeks: 0
+         for (Lr in rr.colors4Arrays = {}, this._colors4Arrays) rr.colors4Arrays[Lr] = this._colors4Arrays[Lr];
+         for (Lr in rr.vectors2 = {}, this._vectors2) {
+           const tr = this._vectors2[Lr];
+           rr.vectors2[Lr] = [tr.x, tr.y]
```

#### 60. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L1545-L1743` → after: `L430-L432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R430) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L430-L432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/313.js#L430-L432) · [Before (L1545-L1743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/313.js#L1545-L1743)

```diff
-       }
-       noteClockJump() {
-         this.lastSeekWallMs = this.wallNowMs(), this.lastPresented = null
-       }
-       destroy() {
-         for (const ee of this.slots.values()) this.release(ee);
-         this.slots.clear(), this.segmentUrls.destroy(), this.element.remove()
-       }
-       sync(ee, Me) {
-         const {
-           video: Pe
-         } = ee;
-         if (Pe.seeking) return;
-         const {
-           playing: Be,
-           speed: fe
- ... (183 more removed lines; see GitHub link above)
+         for (Lr in rr.vectors3 = {}, this._vectors3) {
+           const tr = this._vectors3[Lr];
+           rr.vectors3[Lr] = [tr.x, tr.y, tr.z]
```

#### 61. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L1745-L1756` → after: `L434-L436`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L434-L436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/313.js#L434-L436) · [Before (L1745-L1756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/313.js#L1745-L1756)

```diff
-       }
-       getState() {
-         const ee = this.clock.timeMs();
-         return {
-           positionMs: this.timeline.toPosition(ee),
-           durationMs: this.timeline.durationMs,
-           playing: this.clock.playing,
-           speed: this.clock.speed,
-           skipInactive: this.skipInactive,
-           ended: this.ended,
-           notice: this.getNotice(ee),
-           telemetryChunksLoaded: this.annotations.telemetryChunksLoaded
+         for (Lr in rr.vectors4 = {}, this._vectors4) {
+           const tr = this._vectors4[Lr];
+           rr.vectors4[Lr] = [tr.x, tr.y, tr.z, tr.w]
```

#### 62. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L1759-L1813` → after: `L449-L471`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R449) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L449-L471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/313.js#L449-L471) · [Before (L1759-L1813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/313.js#L1759-L1813)

```diff
-       getPositionMs() {
-         return this.timeline.toPosition(this.clock.timeMs())
-       }
-       getSyncStats() {
-         return this.videoLayer.getSyncStats()
-       }
-       resetSyncStats() {
-         this.videoLayer.resetSyncStats()
-       }
-       play() {
-         this.ended && this.seekToTime(this.timeline.startMs), this.clock.play(), this.syncDom(), this.emit()
-       }
-       pause() {
-         this.clock.pause(), this.syncDom(), this.emit()
-       }
-       togglePlay() {
- ... (39 more removed lines; see GitHub link above)
+     }
+ 
+     function vr(rr, Lr, tr) {
+       const sr = pr.e.Parse((() => new Zr(rr.name, Lr, rr.shaderPath, rr.options, rr.storeEffectOnSubMeshes)), rr, Lr, tr);
+       let Cr;
+       for (Cr in rr.stencil && sr.stencil.parse(rr.stencil, Lr, tr), rr.textures) sr.setTexture(Cr, br.f.Parse(rr.textures[Cr], Lr, tr));
+       for (Cr in rr.textureArrays) {
+         const pr = rr.textureArrays[Cr],
+           Kr = [];
+         for (let rr = 0; rr < pr.length; rr++) Kr.push(br.f.Parse(pr[rr], Lr, tr));
+         sr.setTextureArray(Cr, Kr)
+       }
+       for (Cr in rr.ints) sr.setInt(Cr, rr.ints[Cr]);
+       for (Cr in rr.uints) sr.setUInt(Cr, rr.uints[Cr]);
+       for (Cr in rr.floats) sr.setFloat(Cr, rr.floats[Cr]);
+       for (Cr in rr.floatsArrays) sr.setFloats(Cr, rr.floatsArrays[Cr]);
+ ... (7 more added lines; see GitHub link above)
```

#### 63. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L1815-L1816` → after: `L473-L488`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L473-L488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/313.js#L473-L488) · [Before (L1815-L1816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/313.js#L1815-L1816)

```diff
-       seekToTime(ee) {
-         this.ended = !1, this.clock.seek(Math.max(this.timeline.startMs, Math.min(this.timeline.endMs, ee))), this.videoLayer.noteClockJump(), this.syncDom(), this.emit()
+       for (Cr in rr.colors3Arrays) {
+         const Lr = rr.colors3Arrays[Cr].reduce(((rr, Lr, tr) => (tr % 3 === 0 ? rr.push([Lr]) : rr[rr.length - 1].push(Lr), rr)), []).map((rr => ({
+           r: rr[0],
+           g: rr[1],
+           b: rr[2]
+         })));
+         sr.setColor3Array(Cr, Lr)
+       }
+       for (Cr in rr.colors4) {
+         const Lr = rr.colors4[Cr];
+         sr.setColor4(Cr, {
+           r: Lr[0],
+           g: Lr[1],
+           b: Lr[2],
+           a: Lr[3]
+         })
```

#### 64. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L1818-L1820` → after: `L490-L497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R490) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L490-L497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/313.js#L490-L497) · [Before (L1818-L1820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/313.js#L1818-L1820)

```diff
-       syncDom() {
-         var ee;
-         null === (ee = this.domLayer) || void 0 === ee || ee.sync(this.clock.timeMs(), this.clock.playing)
+       for (Cr in rr.colors4Arrays) {
+         const Lr = rr.colors4Arrays[Cr].reduce(((rr, Lr, tr) => (tr % 4 === 0 ? rr.push([Lr]) : rr[rr.length - 1].push(Lr), rr)), []).map((rr => ({
+           r: rr[0],
+           g: rr[1],
+           b: rr[2],
+           a: rr[3]
+         })));
+         sr.setColor4Array(Cr, Lr)
```

#### 65. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L1822-L1823` → after: `L499-L504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R499) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L499-L504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/313.js#L499-L504) · [Before (L1822-L1823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/313.js#L1822-L1823)

```diff
-       emit() {
-         this.emitState(this.getState())
+       for (Cr in rr.vectors2) {
+         const Lr = rr.vectors2[Cr];
+         sr.setVector2(Cr, {
+           x: Lr[0],
+           y: Lr[1]
+         })
```

#### 66. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L1825-L1827` → after: `L506-L512`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R506) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L506-L512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/313.js#L506-L512) · [Before (L1825-L1827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/313.js#L1825-L1827)

```diff
-       emitState(ee) {
-         this.lastState = ee;
-         for (const Me of this.listeners) Me(ee)
+       for (Cr in rr.vectors3) {
+         const Lr = rr.vectors3[Cr];
+         sr.setVector3(Cr, {
+           x: Lr[0],
+           y: Lr[1],
+           z: Lr[2]
+         })
```

#### 67. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L1829-L2011` → after: `L514-L520`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R514) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L514-L520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/313.js#L514-L520) · [Before (L1829-L2011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/313.js#L1829-L2011)

```diff
-     }
-     const FP = 2500,
-       gP = 5;
- 
-     function UP(ee) {
-       let {
-         label: Me,
-         Gg: Pe,
-         wide: Be = !1
-       } = ee;
-       return (0, Oe.jsx)("span", {
-         className: `brv-key${Pe?" brv-key-held":""}${Be?" brv-key-wide":""}`,
-         children: Me
-       })
-     }
-     const KP = [{
- ... (167 more removed lines; see GitHub link above)
+       for (Cr in rr.vectors4) {
+         const Lr = rr.vectors4[Cr];
+         sr.setVector4(Cr, {
+           x: Lr[0],
+           y: Lr[1],
+           z: Lr[2],
+           w: Lr[3]
```

#### 68. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L2013-L2034` → after: `L522-L533`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L522-L533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/313.js#L522-L533) · [Before (L2013-L2034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/313.js#L2013-L2034)

```diff
-       })
-     }
-     const OP = {
-       play: "M7 4v16l13-8z",
-       pause: "M6 4h4v16H6zm8 0h4v16h-4z",
-       fullscreen: "M4 4h6v2H6v4H4zm10 0h6v6h-2V6h-4zM4 14h2v4h4v2H4zm14 0h2v6h-6v-2h4z"
-     };
- 
-     function RP(ee) {
-       let {
-         label: Me,
-         onClick: Pe,
-         children: Be
-       } = ee;
-       return (0, Oe.jsx)("button", {
-         type: "button",
- ... (6 more removed lines; see GitHub link above)
+       }
+       for (Cr in rr.quaternions) sr.setQuaternion(Cr, Kr.e.FromArray(rr.quaternions[Cr]));
+       for (Cr in rr.matrices) sr.setMatrix(Cr, Kr.c.FromArray(rr.matrices[Cr]));
+       const kr = sr;
+       for (Cr in rr.matrixArray) kr._matrixArrays[Cr] = new Float32Array(rr.matrixArray[Cr]);
+       for (Cr in rr.matrices3x3) sr.setMatrix3x3(Cr, rr.matrices3x3[Cr]);
+       for (Cr in rr.matrices2x2) sr.setMatrix2x2(Cr, rr.matrices2x2[Cr]);
+       for (Cr in rr.vectors2Arrays) sr.setArray2(Cr, rr.vectors2Arrays[Cr]);
+       for (Cr in rr.vectors3Arrays) sr.setArray3(Cr, rr.vectors3Arrays[Cr]);
+       for (Cr in rr.vectors4Arrays) sr.setArray4(Cr, rr.vectors4Arrays[Cr]);
+       for (Cr in rr.quaternionsArrays) sr.setArray4(Cr, rr.quaternionsArrays[Cr]);
+       return sr
```

#### 69. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L2036-L2040` → after: `L535-L545`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R535) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L535-L545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/313.js#L535-L545) · [Before (L2036-L2040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/313.js#L2036-L2040)

```diff
- 
-     function uP(ee) {
-       if (!document.fullscreenEnabled) return;
-       (document.fullscreenElement === ee ? document.exitFullscreen() : ee.requestFullscreen()).catch((ee => {
-         console.warn("Couldn't toggle fullscreen.", ee)
+     async function wr(rr, Lr, tr) {
+       let pr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "";
+       return await new Promise(((sr, Kr) => {
+         const Cr = new Sr.e;
+         Cr.addEventListener("readystatechange", (() => {
+           if (4 == Cr.readyState)
+             if (200 == Cr.status) {
+               const Lr = vr(JSON.parse(Cr.responseText), tr || Nr.c.LastCreatedScene, pr);
+               rr && (Lr.name = rr), sr(Lr)
+             } else Kr("Unable to load the ShaderMaterial")
+         })), Cr.open("GET", Lr), Cr.send()
```

#### 70. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L2043-L2492` → after: `L548-L561`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R548) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L548-L561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/313.js#L548-L561) · [Before (L2043-L2492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/313.js#L2043-L2492)

```diff
- 
-     function ZP(ee) {
-       let {
-         data: Me,
-         className: Pe,
-         autoPlay: fe = !1,
-         options: Ee,
-         labels: Ne = dP,
-         onController: Qe
-       } = ee;
-       const Fe = (0, Be.useRef)(null),
-         ge = (0, Be.useRef)(null),
-         Ue = (0, Be.useRef)(Ee);
-       Ue.current = Ee;
-       const Ke = (0, Be.useRef)(fe);
-       Ke.current = fe;
- ... (434 more removed lines; see GitHub link above)
+     async function xr(rr, Lr) {
+       let tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
+       const pr = this?.SnippetUrl ?? Zr.SnippetUrl;
+       return await new Promise(((sr, Kr) => {
+         const Cr = new Sr.e;
+         Cr.addEventListener("readystatechange", (() => {
+           if (4 == Cr.readyState)
+             if (200 == Cr.status) {
+               const pr = JSON.parse(JSON.parse(Cr.responseText).jsonPayload),
+                 Kr = vr(JSON.parse(pr.shaderMaterial), Lr || Nr.c.LastCreatedScene, tr);
+               Kr.snippetId = rr, sr(Kr)
+             } else Kr("Unable to load the snippet " + rr)
+         })), Cr.open("GET", pr + "/" + rr.replace(/#/g, "/")), Cr.send()
+       }))
```

#### 71. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L2495-L2636` → after: `L567-L568`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R567) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L567-L568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/313.js#L567-L568) · [Before (L2495-L2636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/313.js#L2495-L2636)

```diff
-     function JP(ee) {
-       var Me, Pe;
-       let {
-         gameAnalyticsId: fe,
-         userContext: Ne
-       } = ee;
-       const {
-         t: Qe
-       } = (0, be.A)(), Fe = function(ee, Me) {
-         const {
-           t: Pe
-         } = (0, be.A)(), [fe, Ee] = (0, Be.useState)({
-           status: "loading"
-         });
-         return (0, Be.useEffect)((() => {
-           let Be = !1;
- ... (126 more removed lines; see GitHub link above)
+     function cr() {
+       gr || (gr = !0, Zr.Parse = vr, Zr.ParseFromFileAsync = wr, Zr.ParseFromSnippetAsync = xr, Zr.CreateFromSnippetAsync = jr, (0, ar.h)("BABYLON.ShaderMaterial", Zr))
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/314.js` (1zrnn8.1a81ae0c → 31brog.767ccb17)

- **File**: `bundles/bloxd.io/chunks/js/314.js` (143 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65)

#### 1. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L5-L9` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/314.js#L4-L6) · [Before (L5-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/314.js#L5-L9)

```diff
-   43504: (ee, Me, Pe) => {
-     Pe.d(Me, {
-       c: () => oN,
-       d: () => wN,
-       h: () => gF
+   43261: (rr, Lr, tr) => {
+     tr.r(Lr), tr.d(Lr, {
+       default: () => it
```

#### 2. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L11-L39` → after: `L8-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L8-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/314.js#L8-L12) · [Before (L11-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/314.js#L11-L39)

```diff
-     var Be, fe = Object.defineProperty,
-       Ee = (ee, Me, Pe) => ((ee, Me, Pe) => Me in ee ? fe(ee, Me, {
-         enumerable: !0,
-         configurable: !0,
-         writable: !0,
-         value: Pe
-       }) : ee[Me] = Pe)(ee, "symbol" !== typeof Me ? Me + "" : Me, Pe),
-       Ne = Object.defineProperty,
-       Qe = (ee, Me, Pe) => ((ee, Me, Pe) => Me in ee ? Ne(ee, Me, {
-         enumerable: !0,
-         configurable: !0,
-         writable: !0,
-         value: Pe
-       }) : ee[Me] = Pe)(ee, "symbol" !== typeof Me ? Me + "" : Me, Pe),
-       Fe = (ee => (ee[ee.Document = 0] = "Document", ee[ee.DocumentType = 1] = "DocumentType", ee[ee.Element = 2] = "Element", ee[ee.Text = 3] = "Text", ee[ee.CDATA = 4] = "CDATA", ee[ee.Comment = 5] = "Comment", ee))(Fe || {});
-     const ge = {
- ... (13 more removed lines; see GitHub link above)
+     var pr = tr(72),
+       sr = tr(1218),
+       Kr = tr.n(sr);
+     const Cr = ["forward", "backward", "left", "right", "jump", "sprint", "crouch", "primary", "secondary", "middle"],
+       br = 3e3;
```

#### 3. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L42-L66` → after: `L15-L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L15-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/314.js#L15-L23) · [Before (L42-L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/314.js#L42-L66)

```diff
-       if (Ke[ee]) return Ke[ee];
-       const Me = globalThis[ee],
-         Pe = Me.prototype,
-         Be = ee in ge ? ge[ee] : void 0,
-         fe = Boolean(Be && Be.every((ee => {
-           var Me, Be;
-           return Boolean(null == (Be = null == (Me = Object.getOwnPropertyDescriptor(Pe, ee)) ? void 0 : Me.get) ? void 0 : Be.toString().includes("[native code]"))
-         }))),
-         Ee = ee in Ue ? Ue[ee] : void 0,
-         Ne = Boolean(Ee && Ee.every((ee => {
-           var Me;
-           return "function" === typeof Pe[ee] && (null == (Me = Pe[ee]) ? void 0 : Me.toString().includes("[native code]"))
-         })));
-       if (fe && Ne && !globalThis.Zone) return Ke[ee] = Me.prototype, Me.prototype;
-       try {
-         const Be = document.createElement("iframe");
- ... (9 more removed lines; see GitHub link above)
+       return rr.down && rr.inPlay && !rr.bound
+     }
+ 
+     function Sr(rr, Lr) {
+       let tr = 0,
+         pr = rr.length;
+       for (; tr < pr;) {
+         const sr = tr + pr >> 1;
+         rr[sr].atMs <= Lr ? tr = sr + 1 : pr = sr
```

#### 4. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L71-L77` → after: `L28-L33`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R28) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L28-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/314.js#L28-L33) · [Before (L71-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/314.js#L71-L77)

```diff
-     function me(ee, Me, Pe) {
-       var Be, fe;
-       const Ee = null == (Be = de[ee]) ? void 0 : Be[Pe];
-       if (Ee) return Ee.call(Me);
-       const Ne = ie(ee),
-         Qe = null == (fe = Object.getOwnPropertyDescriptor(Ne, Pe)) ? void 0 : fe.get;
-       return Qe ? ((de[ee] || (de[ee] = {}))[Pe] = Qe, Qe.call(Me)) : Me[Pe]
+     function Rr(rr) {
+       let {
+         code: Lr,
+         unbound: tr
+       } = rr;
+       return `${Lr}:${tr}`
```

#### 5. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L81-L85` → after: `L36-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L36-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/314.js#L36-L37) · [Before (L81-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/314.js#L81-L85)

```diff
-     function Re(ee, Me, Pe) {
-       const Be = `${ee}.${String(Pe)}`;
-       if (Oe[Be]) return Oe[Be].bind(Me);
-       const fe = ie(ee)[Pe];
-       return "function" !== typeof fe ? Me[Pe] : (Oe[Be] = fe, fe.bind(Me))
+     function Nr(rr, Lr) {
+       return Lr[1] - rr[1] || (rr[0] < Lr[0] ? -1 : 1)
```

#### 6. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L90-L158` → after: `L40-L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R40) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L40-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/314.js#L40-L71) · [Before (L90-L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/314.js#L90-L158)

```diff
-       ownerDocument: function(ee) {
-         return me("Node", ee, "ownerDocument")
-       },
-       childNodes: function(ee) {
-         return me("Node", ee, "childNodes")
-       },
-       parentNode: function(ee) {
-         return me("Node", ee, "parentNode")
-       },
-       parentElement: function(ee) {
-         return me("Node", ee, "parentElement")
-       },
-       textContent: function(ee) {
-         return me("Node", ee, "textContent")
-       },
-       firstChild: function(ee) {
- ... (53 more removed lines; see GitHub link above)
+       Mouse1: "Left click",
+       Mouse2: "Middle click",
+       Mouse3: "Right click",
+       Mouse4: "Back button",
+       Mouse5: "Forward button",
+       Space: "Space",
+       Escape: "Esc",
+       ShiftLeft: "Shift",
+       ShiftRight: "Right Shift",
+       ControlLeft: "Ctrl",
+       ControlRight: "Right Ctrl",
+       AltLeft: "Alt",
+       AltRight: "Right Alt",
+       MetaLeft: "Meta",
+       MetaRight: "Right Meta",
+       ArrowUp: "\u2191",
+ ... (16 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L162` → after: `L75-L79`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R75) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L75-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/314.js#L75-L79) · [Before (L162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/314.js#L162)

```diff
-       return ee.nodeType === ee.ELEMENT_NODE
+       var Lr;
+       const tr = yr[rr];
+       if (void 0 !== tr) return tr;
+       const pr = null !== (Lr = /^(?:Key|Digit)(.)$/.exec(rr)) && void 0 !== Lr ? Lr : /^Numpad(.+)$/.exec(rr);
+       return null !== pr ? rr.startsWith("Numpad") ? `Num ${pr[1]}` : pr[1] : rr
```

#### 8. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L166-L167` → after: `L87-L106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R87) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L87-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/314.js#L87-L106) · [Before (L166-L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/314.js#L166-L167)

```diff
-       const Me = ee && "host" in ee && "mode" in ee && Ze.host(ee) || null;
-       return Boolean(Me && "shadowRoot" in Me && Ze.shadowRoot(Me) === ee)
+       const Lr = Math.max(0, Math.floor(rr / 1e3)),
+         tr = Math.floor(Lr / 3600),
+         pr = Math.floor(Lr % 3600 / 60),
+         sr = String(Lr % 60).padStart(2, "0");
+       return tr > 0 ? `${tr}:${String(pr).padStart(2,"0")}:${sr}` : `${pr}:${sr}`
+     }
+ 
+     function wr(rr, Lr) {
+       return getComputedStyle(rr).getPropertyValue(Lr).trim()
+     }
+ 
+     function xr(rr, Lr) {
+       switch (rr.kind) {
+         case "note":
+           return rr.label;
+         case "hidden":
+ ... (4 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L171` → after: `L110-L127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L110-L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/314.js#L110-L127) · [Before (L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/314.js#L171)

```diff
-       return "[object ShadowRoot]" === Object.prototype.toString.call(ee)
+       let {
+         draw: Lr,
+         className: tr
+       } = rr;
+       const sr = (0, pr.useRef)(null);
+       return (0, pr.useEffect)((() => {
+         const rr = sr.current,
+           tr = rr.getContext("2d");
+         if (null === Lr || null === tr) return;
+         const {
+           clientWidth: pr,
+           clientHeight: Kr
+         } = rr, Cr = window.devicePixelRatio;
+         rr.width = Math.round(pr * Cr), rr.height = Math.round(Kr * Cr), tr.setTransform(Cr, 0, 0, Cr, 0, 0), Lr(tr, pr, Kr, rr)
+       }), [Lr]), (0, er.jsx)("canvas", {
+         ref: sr,
+ ... (2 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L175-L184` → after: `L131-L349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L131-L349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/314.js#L131-L349) · [Before (L175-L184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/314.js#L175-L184)

```diff
-       try {
-         const Pe = ee.rules || ee.cssRules;
-         if (!Pe) return null;
-         let Be = ee.href;
-         !Be && ee.ownerNode && (Be = ee.ownerNode.baseURI);
-         const fe = Array.from(Pe, (ee => be(ee, Be))).join("");
-         return (Me = fe).includes(" background-clip: text;") && !Me.includes(" -webkit-background-clip: text;") && (Me = Me.replace(/\sbackground-clip:\s*text;/g, " -webkit-background-clip: text; background-clip: text;")), Me
-       } catch (Pe) {
-         return null
-       }
+       let {
+         controller: Lr,
+         frames: tr,
+         input: sr,
+         markers: Kr,
+         inactiveRanges: Cr,
+         videoGaps: Sr,
+         labels: Rr
+       } = rr;
+       const {
+         timeline: yr
+       } = Lr, gr = (0, pr.useRef)(null), [cr, lr] = (0, pr.useState)(0), [fr, ur] = (0, pr.useState)(null), Hr = (0, pr.useRef)(null), Er = Math.max(1, yr.durationMs);
+       ! function(rr, Lr, tr) {
+         (0, pr.useEffect)((() => {
+           let pr = 0,
+             sr = NaN;
+ ... (203 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L188-L213` → after: `L364-L371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R364) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L364-L371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/314.js#L364-L371) · [Before (L188-L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/314.js#L188-L213)

```diff
-     function be(ee, Me) {
-       if (function(ee) {
-           return "styleSheet" in ee
-         }(ee)) {
-         let Me;
-         try {
-           Me = De(ee.styleSheet) || function(ee) {
-             const {
-               cssText: Me
-             } = ee;
-             if (Me.split('"').length < 3) return Me;
-             const Pe = ["@import", `url(${JSON.stringify(ee.href)})`];
-             return "" === ee.layerName ? Pe.push("layer") : ee.layerName && Pe.push(`layer(${ee.layerName})`), ee.supportsText && Pe.push(`supports(${ee.supportsText})`), ee.media.length && Pe.push(ee.media.mediaText), Pe.join(" ") + ";"
-           }(ee)
-         } catch (Pe) {
-           Me = ee.cssText
- ... (10 more removed lines; see GitHub link above)
+     function Tr(rr) {
+       const Lr = rr.filter((rr => rr.endMs > rr.startMs)).sort(((rr, Lr) => rr.startMs - Lr.startMs)),
+         tr = [];
+       for (const pr of Lr) {
+         const rr = tr.at(-1);
+         void 0 !== rr && pr.startMs <= rr.endMs ? rr.endMs = Math.max(rr.endMs, pr.endMs) : tr.push({
+           ...pr
+         })
```

#### 12. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L217-L229` → after: `L376-L380`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L376-L380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/314.js#L376-L380) · [Before (L217-L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/314.js#L217-L229)

```diff
-       constructor() {
-         Qe(this, "idNodeMap", new Map), Qe(this, "nodeMetaMap", new WeakMap)
-       }
-       getId(ee) {
-         var Me;
-         if (!ee) return -1;
-         return (null == (Me = this.getMeta(ee)) ? void 0 : Me.id) ?? -1
-       }
-       EEe(ee) {
-         return this.idNodeMap.get(ee) || null
-       }
-       getIds() {
-         return Array.from(this.idNodeMap.keys())
+       constructor(rr) {
+         this.Ye = void 0, this.durationMs = void 0, this.positionStarts = void 0, this.Ye = Tr(rr), this.positionStarts = [];
+         let Lr = 0;
+         for (const tr of this.Ye) this.positionStarts.push(Lr), Lr += tr.endMs - tr.startMs;
+         this.durationMs = Lr
```

#### 13. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L231-L232` → after: `L382-L384`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R382) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L382-L384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/314.js#L382-L384) · [Before (L231-L232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/314.js#L231-L232)

```diff
-       getMeta(ee) {
-         return this.nodeMetaMap.get(ee) || null
+       get startMs() {
+         var rr, Lr;
+         return null !== (rr = null === (Lr = this.Ye[0]) || void 0 === Lr ? void 0 : Lr.startMs) && void 0 !== rr ? rr : 0
```

#### 14. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L234-L236` → after: `L386-L388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R386) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L386-L388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/314.js#L386-L388) · [Before (L234-L236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/314.js#L234-L236)

```diff
-       removeNodeFromMap(ee) {
-         const Me = this.getId(ee);
-         this.idNodeMap.delete(Me), ee.childNodes && ee.childNodes.forEach((ee => this.removeNodeFromMap(ee)))
+       get endMs() {
+         var rr, Lr;
+         return null !== (rr = null === (Lr = this.Ye.at(-1)) || void 0 === Lr ? void 0 : Lr.endMs) && void 0 !== rr ? rr : 0
```

#### 15. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L238-L239` → after: `L390-L395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R390) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L390-L395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/314.js#L390-L395) · [Before (L238-L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/314.js#L238-L239)

```diff
-       has(ee) {
-         return this.idNodeMap.has(ee)
+       toPosition(rr) {
+         for (let Lr = 0; Lr < this.Ye.length; Lr++) {
+           const tr = this.Ye[Lr];
+           if (rr < tr.endMs) return this.positionStarts[Lr] + Math.max(0, rr - tr.startMs)
+         }
+         return this.durationMs
```

#### 16. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L241-L242` → after: `L397-L401`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L397-L401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/314.js#L397-L401) · [Before (L241-L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/314.js#L241-L242)

```diff
-       hasNode(ee) {
-         return this.nodeMetaMap.has(ee)
+       toTime(rr) {
+         const Lr = Math.max(0, Math.min(this.durationMs, rr));
+         for (let tr = this.Ye.length - 1; tr >= 0; tr--)
+           if (Lr >= this.positionStarts[tr]) return this.Ye[tr].startMs + (Lr - this.positionStarts[tr]);
+         return this.startMs
```

#### 17. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L244-L246` → after: `L403-L404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R403) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L403-L404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/314.js#L403-L404) · [Before (L244-L246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/314.js#L244-L246)

```diff
-       add(ee, Me) {
-         const Pe = Me.id;
-         this.idNodeMap.set(Pe, ee), this.nodeMetaMap.set(ee, Me)
+       contains(rr) {
+         return this.Ye.some((Lr => rr >= Lr.startMs && rr < Lr.endMs))
```

#### 18. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L248-L252` → after: `L406-L409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R406) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L406-L409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/314.js#L406-L409) · [Before (L248-L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/314.js#L248-L252)

```diff
-       replace(ee, Me) {
-         const Pe = this.EEe(ee);
-         if (Pe) {
-           const ee = this.nodeMetaMap.get(Pe);
-           ee && this.nodeMetaMap.set(Me, ee)
+       nextPlayableTime(rr) {
+         for (const Lr of this.Ye) {
+           if (rr < Lr.startMs) return Lr.startMs;
+           if (rr < Lr.endMs) return rr
```

#### 19. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L254-L257` → after: `L411`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R411) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/314.js#L411) · [Before (L254-L257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/314.js#L254-L257)

```diff
-         this.idNodeMap.set(ee, Me)
-       }
-       reset() {
-         this.idNodeMap = new Map, this.nodeMetaMap = new WeakMap
+         return null
```

#### 20. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L284-L285` → after: `L416`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R416) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/314.js#L416) · [Before (L284-L285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/314.js#L284-L285)

```diff
-       const Me = ee.type;
-       return ee.hasAttribute("data-rr-is-password") ? "password" : Me ? ae(Me) : null
+       return [...rr].sort(((rr, Lr) => rr.startMs - Lr.startMs))
```

#### 21. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L289-L293` → after: `L420-L432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R420) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L420-L432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/314.js#L420-L432) · [Before (L289-L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/314.js#L289-L293)

```diff
-       let Pe;
-       try {
-         Pe = new URL(ee, Me ?? window.location.href)
-       } catch (fe) {
-         return null
+       let tr = 1 / 0,
+         pr = -1 / 0;
+       const sr = rr => {
+         tr = Math.min(tr, rr), pr = Math.max(pr, rr)
+       };
+       for (const Kr of [...rr.videoSegments, ...rr.telemetryChunks]) sr(Kr.startMs), sr(Kr.endMs);
+       for (const Kr of rr.domEvents) sr(Lr.toEpoch(Kr.timestamp));
+       return tr < pr ? {
+         startMs: tr,
+         endMs: pr
+       } : {
+         startMs: 0,
+         endMs: 0
```

#### 22. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L298-L318` → after: `L435-L466`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R435) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L435-L466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/314.js#L435-L466) · [Before (L298-L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/314.js#L298-L318)

```diff
-     const Xe = /url\((?:(')([^']*)'|(")(.*?)"|([^)]*))\)/gm,
-       le = /^(?:[a-z+]+:)?\/\//i,
-       Ge = /^www\..*/i,
-       Ve = /^(data:)([^,]*),(.*)/i;
- 
-     function ye(ee, Me) {
-       return (ee || "").replace(Xe, ((ee, Pe, Be, fe, Ee, Ne) => {
-         const Qe = Be || Ee || Ne,
-           Fe = Pe || fe || "";
-         if (!Qe) return ee;
-         if (le.test(Qe) || Ge.test(Qe)) return `url(${Fe}${Qe}${Fe})`;
-         if (Ve.test(Qe)) return `url(${Fe}${Qe}${Fe})`;
-         if ("/" === Qe[0]) return `url(${Fe}${function(ee){let Me="";return Me=ee.indexOf("//")>-1?ee.split("/").slice(0,3).join("/"):ee.split("/")[0],Me=Me.split("?")[0],Me}(Me)+Qe}${Fe})`;
-         const ge = Qe.split("#")[0],
-           Ue = Qe.substring(ge.length),
-           Ke = Me.split("#")[0].split("/"),
- ... (5 more removed lines; see GitHub link above)
+     class or {
+       constructor(rr, Lr) {
+         this.wallNowMs = Lr, this.anchorTimeMs = void 0, this.anchorWallMs = void 0, this.playingState = !1, this.speedState = 1, this.anchorTimeMs = rr, this.anchorWallMs = Lr()
+       }
+       get playing() {
+         return this.playingState
+       }
+       get speed() {
+         return this.speedState
+       }
+       timeMs() {
+         return this.timeAtWall(this.wallNowMs())
+       }
+       timeAtWall(rr) {
+         return this.playingState ? this.anchorTimeMs + (rr - this.anchorWallMs) * this.speedState : this.anchorTimeMs
+       }
+ ... (16 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L320-L325` → after: `L468-L497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R468) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L468-L497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/314.js#L468-L497) · [Before (L320-L325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/314.js#L320-L325)

```diff
-     const Le = "(?:/\\*[^*]*\\*/)|[\\s;]",
-       Ce = new RegExp(`${Le}|\\b(0)px?`, "g"),
-       We = new RegExp(Le, "g");
- 
-     function Ye(ee) {
-       return arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? ee.replace(We, "") : ee.replace(Ce, "$1")
+     const Or = "bloxd-clock";
+     class Ar {
+       constructor(rr) {
+         this.samples = void 0, this.samples = [];
+         for (const tr of rr) {
+           var Lr;
+           const rr = tr.data;
+           tr.type === Dr.b.Custom && (null === rr || void 0 === rr ? void 0 : rr.tag) === Or && "number" === typeof(null === (Lr = rr.payload) || void 0 === Lr ? void 0 : Lr.epochMs) && this.samples.push({
+             domMs: tr.timestamp,
+             offsetMs: rr.payload.epochMs - tr.timestamp
+           })
+         }
+         this.samples.sort(((rr, Lr) => rr.domMs - Lr.domMs))
+       }
+       toEpoch(rr) {
+         return rr + this.offsetAtDom(rr)
+ ... (14 more added lines; see GitHub link above)
```

#### 24. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L328` → after: `L510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R510) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/314.js#L510) · [Before (L328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/314.js#L328)

```diff
-     function Te(ee, Me) {
+     function mr(rr, Lr, tr) {
```

#### 25. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L330-L374` → after: `L512-L532`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R512) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L512-L532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/314.js#L512-L532) · [Before (L330-L374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/314.js#L330-L374)

```diff
-         let Pe = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
-         const Be = Array.from(Me.childNodes),
-           fe = [];
-         let Ee = 0;
-         if (Be.length > 1 && ee && "string" === typeof ee) {
-           let Me = Ye(ee, Pe);
-           const Ne = Me.length / ee.length;
-           for (let Qe = 1; Qe < Be.length; Qe++)
-             if (Be[Qe].textContent && "string" === typeof Be[Qe].textContent) {
-               const Fe = Ye(Be[Qe].textContent, Pe),
-                 ge = 100;
-               let Ue = 3;
-               for (; Ue < Fe.length && (Fe[Ue].match(/[a-zA-Z0-9]/) || -1 !== Fe.indexOf(Fe.substring(0, Ue), 1)); Ue++);
-               for (; Ue < Fe.length; Ue++) {
-                 let Ke = Fe.substring(0, Ue),
-                   ke = Me.split(Ke),
- ... (29 more removed lines; see GitHub link above)
+         const tr = [];
+         for (const pr of rr) {
+           let rr = pr.startMs;
+           for (const sr of Lr) sr.endMs <= rr || sr.startMs >= pr.endMs || (sr.startMs > rr && tr.push({
+             startMs: rr,
+             endMs: sr.startMs
+           }), rr = Math.max(rr, sr.endMs));
+           rr < pr.endMs && tr.push({
+             startMs: rr,
+             endMs: pr.endMs
+           })
+         }
+         return tr
+       }(function(rr) {
+         const Lr = [];
+         for (const tr of rr) {
+ ... (5 more added lines; see GitHub link above)
```

#### 26. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L376-L377` → after: `L534-L535`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R534) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L534-L535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/314.js#L534-L535) · [Before (L376-L377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/314.js#L376-L377)

```diff
-         return fe.push(ee), fe
-       }(ee, Me).join("/* rr_split */")
+         return Lr
+       }(rr), Tr([...Lr, ...tr])).filter((rr => rr.endMs - rr.startMs >= 1e3))
```

#### 27. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L382-L383` → after: `L538-L540`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R538) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L538-L540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/314.js#L538-L540) · [Before (L382-L383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/314.js#L382-L383)

```diff
-     function qe() {
-       return xe++
+     function Gr(rr) {
+       var Lr, tr, pr;
+       return rr.type === Dr.b.IncrementalSnapshot ? dr.has(null !== (tr = null === (pr = rr.data) || void 0 === pr ? void 0 : pr.source) && void 0 !== tr ? tr : -1) : rr.type === Dr.b.Custom && (null === (Lr = rr.data) || void 0 === Lr ? void 0 : Lr.tag) === Ir
```

#### 28. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L391` → after: `L544-L562`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R544) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L544-L562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/314.js#L544-L562) · [Before (L391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/314.js#L391)

```diff
-       return Me && "" !== Me.trim() ? eM(ee, Me) : Me
+       const tr = [];
+       for (const Cr of rr)
+         if (Cr.type === Dr.b.Custom) {
+           var pr;
+           const rr = null === (pr = Cr.data) || void 0 === pr ? void 0 : pr.tag,
+             sr = void 0 === rr ? void 0 : hr[rr];
+           void 0 !== sr && tr.push({
+             kind: sr,
+             atMs: Lr.toEpoch(Cr.timestamp)
+           })
+         } else if (Cr.type === Dr.b.Plugin) {
+         var sr, Kr;
+         const rr = Cr.data;
+         "rrweb/console@1" !== (null === rr || void 0 === rr ? void 0 : rr.plugin) || "error" !== (null === (sr = rr.payload) || void 0 === sr ? void 0 : sr.level) && "assert" !== (null === (Kr = rr.payload) || void 0 === Kr ? void 0 : Kr.level) || tr.push({
+           kind: "error",
+           atMs: Lr.toEpoch(Cr.timestamp)
+ ... (3 more added lines; see GitHub link above)
```

#### 29. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L393-L395` → after: `L564-L597`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R564) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L564-L597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/314.js#L564-L597) · [Before (L393-L395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/314.js#L393-L395)

```diff
- 
-     function te(ee) {
-       return Boolean("svg" === ee.tagName || ee.ownerSVGElement)
+     const Vr = 3e6;
+     class zr {
+       constructor(rr, Lr) {
+         let tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now,
+           pr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Vr;
+         this.fetchUrls = rr, this.onUrls = Lr, this.wallNowMs = tr, this.refreshableAfterMs = pr, this.lastRefreshWallMs = -1 / 0, this.urlsFetchedAtWallMs = void 0, this.inFlight = !1, this.timer = null, this.destroyed = !1, this.urlsFetchedAtWallMs = tr()
+       }
+       get refreshing() {
+         return this.inFlight
+       }
+       request() {
+         if (null === this.fetchUrls || this.destroyed || null !== this.timer || this.inFlight) return;
+         if (this.wallNowMs() - this.urlsFetchedAtWallMs < this.refreshableAfterMs) return;
+         const rr = this.lastRefreshWallMs + 6e4 - this.wallNowMs();
+         rr > 0 ? this.timer = setTimeout((() => {
+           this.timer = null, this.request()
+ ... (18 more added lines; see GitHub link above)
```

#### 30. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L397-L403` → after: `L599-L649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L599-L649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/314.js#L599-L649) · [Before (L397-L403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/314.js#L397-L403)

```diff
- 
-     function eM(ee, Me) {
-       let Pe = se.get(ee);
-       if (Pe || (Pe = ee.createElement("a"), se.set(ee, Pe)), Me) {
-         if (Me.startsWith("blob:") || Me.startsWith("data:")) return Me
-       } else Me = "";
-       return Pe.setAttribute("href", Me), Pe.href
+     class Ur {
+       constructor(rr, Lr) {
+         let tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now,
+           pr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Vr;
+         this.source = rr, this.description = Lr, this.wallNowMs = tr, this.refreshableAfterMs = pr, this.entries = new Map, this.unavailable = new Set, this.inFlight = !1, this.failedFetches = 0, this.retryAtWallMs = -1 / 0, this.destroyed = !1
+       }
+       reset(rr) {
+         this.entries.clear(), this.unavailable.clear(), this.failedFetches = 0, this.retryAtWallMs = -1 / 0;
+         const Lr = this.wallNowMs();
+         for (const tr of rr) this.entries.set(tr.sequence, {
+           urls: tr,
+           fetchedAtWallMs: Lr
+         })
+       }
+       get(rr) {
+         const Lr = this.getFresh(rr);
+ ... (35 more added lines; see GitHub link above)
```

#### 31. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L405-L414` → after: `L651-L696`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R651) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L651-L696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/314.js#L651-L696) · [Before (L405-L414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/314.js#L405-L414)

```diff
- 
-     function MM(ee, Me, Pe, Be) {
-       return Be ? "src" === Pe || "href" === Pe && ("use" !== Me || "#" !== Be[0]) || "xlink:href" === Pe && "#" !== Be[0] || "background" === Pe && ["table", "td", "th"].includes(Me) ? he(ee, Be) : "srcset" === Pe ? function(ee, Me) {
-         if ("" === Me.trim()) return Me;
-         let Pe = 0;
- 
-         function Be(ee) {
-           let Be;
-           const fe = ee.exec(Me.substring(Pe));
-           return fe ? (Be = fe[0], Pe += Be.length, Be) : ""
+     class rL {
+       constructor(rr, Lr, tr, pr) {
+         let sr = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
+           Kr = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : Date.now,
+           Cr = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : Vr;
+         this.load = Lr, this.onLoaded = tr, this.onFailed = pr, this.chunks = void 0, this.urls = void 0, this.loading = 0, this.merged = LL([]), this.hidden = [], this.destroyed = !1, this.chunks = [...rr].sort(((rr, Lr) => rr.startMs - Lr.startMs)).map((rr => ({
+           chunk: rr,
+           status: "idle",
+           attempts: 0,
+           telemetry: null
+         }))), this.urls = new Ur(sr, "telemetry URLs", Kr, Cr), this.urls.reset(pL(rr))
+       }
+       get telemetry() {
+         return this.merged
+       }
+       get hiddenRanges() {
+ ... (30 more added lines; see GitHub link above)
```

#### 32. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L417-L439` → after: `L719-L724`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R719) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L719-L724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/314.js#L719-L724) · [Before (L417-L439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/314.js#L417-L439)

```diff
-         for (; Be(je), !(Pe >= Me.length);) {
-           let Ee = Be(ce);
-           if ("," === Ee.slice(-1)) Ee = he(ee, Ee.substring(0, Ee.length - 1)), fe.push(Ee);
-           else {
-             let Be = "";
-             Ee = he(ee, Ee);
-             let Ne = !1;
-             for (;;) {
-               const ee = Me.charAt(Pe);
-               if ("" === ee) {
-                 fe.push((Ee + Be).trim());
-                 break
-               }
-               if (Ne) ")" === ee && (Ne = !1);
-               else {
-                 if ("," === ee) {
- ... (7 more removed lines; see GitHub link above)
+         let Lr = !1;
+         for (const pr of this.chunks) {
+           const tr = rr.at(-1);
+           if (null === pr.telemetry) {
+             Lr = !1;
+             continue
```

#### 33. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L442-L443` → after: `L732-L759`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R732) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L732-L759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/314.js#L732-L759) · [Before (L442-L443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/314.js#L442-L443)

```diff
-         return fe.join(", ")
-       }(ee, Be) : "style" === Pe ? ye(Be, eM(ee)) : "object" === Me && "data" === Pe ? he(ee, Be) : Be : Be
+         const tr = rr.map((rr => function(rr, Lr) {
+           const tr = rr.actions.at(-1);
+           if (void 0 === tr || 0 === tr.bits) return rr;
+           return {
+             ...rr,
+             actions: [...rr.actions, {
+               atMs: Lr,
+               bits: 0
+             }]
+           }
+         }(LL(rr.telemetry), rr.endMs)));
+         this.merged = LL(tr), this.hidden = tr.flatMap(((Lr, tr) => function(rr, Lr) {
+           const tr = [];
+           let pr = null;
+           for (const {
+               atMs: sr,
+ ... (12 more added lines; see GitHub link above)
```

#### 34. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L446-L447` → after: `L762-L770`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R762) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L762-L770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/314.js#L762-L770) · [Before (L446-L447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/314.js#L446-L447)

```diff
-     function PM(ee, Me, Pe) {
-       return ["video", "audio"].includes(ee) && "autoplay" === ae(Me)
+     function LL(rr) {
+       return {
+         inputRecorded: rr.some((rr => rr.keys.length > 0)),
+         frames: rr.flatMap((rr => rr.frames)),
+         states: rr.flatMap((rr => rr.states)),
+         events: rr.flatMap((rr => rr.events)),
+         actions: rr.flatMap((rr => rr.actions)),
+         keys: rr.flatMap((rr => rr.keys))
+       }
```

#### 35. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L450-L455` → after: `L773-L782`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R773) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L773-L782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/314.js#L773-L782) · [Before (L450-L455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/314.js#L450-L455)

```diff
-     function BM(ee, Me, Pe) {
-       if (!ee) return !1;
-       if (ee.nodeType !== ee.ELEMENT_NODE) return !!Pe && BM(Ze.parentNode(ee), Me, Pe);
-       for (let Be = ee.classList.length; Be--;) {
-         const Pe = ee.classList[Be];
-         if (Me.test(Pe)) return !0
+     function tL(rr, Lr) {
+       const {
+         actions: tr
+       } = rr;
+       return !rr.inputRecorded || tr.length > 0 && tr[0].atMs <= Lr.startMs + 1 ? rr : {
+         ...rr,
+         actions: [{
+           atMs: Lr.startMs,
+           bits: 0
+         }, ...tr]
```

#### 36. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L460-L479` → after: `L786-L796`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R786) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L786-L796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/314.js#L786-L796) · [Before (L460-L479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/314.js#L460-L479)

```diff
-     function fM(ee, Me, Pe, Be) {
-       let fe;
-       if (Se(ee)) {
-         if (fe = ee, !Ze.childNodes(fe).length) return !1
-       } else {
-         if (null === Ze.parentElement(ee)) return !1;
-         fe = Ze.parentElement(ee)
-       }
-       try {
-         if ("string" === typeof Me) {
-           if (Be) {
-             if (fe.closest(`.${Me}`)) return !0
-           } else if (fe.classList.contains(Me)) return !0
-         } else if (BM(fe, Me, Be)) return !0;
-         if (Pe)
-           if (Be) {
- ... (4 more removed lines; see GitHub link above)
+     function pL(rr) {
+       return rr.flatMap((rr => {
+         let {
+           sequence: Lr,
+           url: tr
+         } = rr;
+         return void 0 === Lr || void 0 === tr ? [] : [{
+           sequence: Lr,
+           url: tr
+         }]
+       }))
```

#### 37. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L483-L643` → after: `L800-L856`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R800) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L800-L856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/314.js#L800-L856) · [Before (L483-L643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/314.js#L483-L643)

```diff
-       const {
-         doc: Pe,
-         mirror: Be,
-         blockClass: fe,
-         blockSelector: Ee,
-         needsMask: Ne,
-         inlineStylesheet: Qe,
-         maskInputOptions: ge = {},
-         maskTextFn: Ue,
-         maskInputFn: Ke,
-         dataURLOptions: ke = {},
-         inlineImages: ie,
-         recordCanvas: de,
-         keepIframeSrcFn: me,
-         newlyAddedElement: Oe = !1,
-         cssCaptured: Re = !1
- ... (145 more removed lines; see GitHub link above)
+       return rr < Lr.startMs ? Lr.startMs - rr : rr > Lr.endMs ? 2 * (rr - Lr.endMs) : 0
+     }
+     class KL {
+       constructor(rr, Lr, tr, pr) {
+         this.data = rr, this.domClock = Lr, this.timeline = tr, this.options = pr, this.telemetry = void 0, this.activityTimes = void 0, this.markerList = [], this.inactiveRangeList = [], this.videoGapRanges = [], this.activityTimes = function(rr, Lr) {
+           return rr.filter(Gr).map((rr => Lr.toEpoch(rr.timestamp)))
+         }(rr.domEvents, Lr), this.telemetry = new rL(rr.telemetryChunks, pr.loadTelemetryChunk, (() => {
+           this.rebuild()
+         }), pr.onTelemetryFailed, pr.telemetryUrls), this.rebuild()
+       }
+       get markers() {
+         return this.markerList
+       }
+       get inactiveRanges() {
+         return this.inactiveRangeList
+       }
+ ... (41 more added lines; see GitHub link above)
```

#### 38. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L645-L671` → after: `L858-L872`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R858) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L858-L872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/314.js#L858-L872) · [Before (L645-L671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/314.js#L645-L671)

```diff
-           }(ee, {
-             doc: Pe,
-             blockClass: fe,
-             blockSelector: Ee,
-             inlineStylesheet: Qe,
-             maskInputOptions: ge,
-             maskInputFn: Ke,
-             dataURLOptions: ke,
-             inlineImages: ie,
-             recordCanvas: de,
-             keepIframeSrcFn: me,
-             newlyAddedElement: Oe,
-             rootId: ue
-           });
-         case ee.TEXT_NODE:
-           return function(ee, Me) {
- ... (11 more removed lines; see GitHub link above)
+           }
+           return Tr(sr).filter((rr => rr.endMs - rr.startMs >= pr))
+         }(this.activityTimes, Lr, this.timeline, this.options.inactivityThresholdMs), this.markerList = function(rr) {
+           const {
+             timeline: Lr
+           } = rr;
+           return [...Qr(rr.domEvents, rr.domClock), ...rr.telemetry.events.filter((rr => {
+             let {
+               event: Lr
+             } = rr;
+             return "contextLost" === Lr
+           })).map((rr => {
+             let {
+               atMs: Lr
+             } = rr;
```

#### 39. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L673-L693` → after: `L874-L889`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R874) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L874-L889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/314.js#L874-L889) · [Before (L673-L693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/314.js#L673-L693)

```diff
-               type: Fe.Text,
-               textContent: ge || "",
-               rootId: fe
-             }
-           }(ee, {
-             doc: Pe,
-             needsMask: Ne,
-             maskTextFn: Ue,
-             rootId: ue,
-             cssCaptured: Re
-           });
-         case ee.CDATA_SECTION_NODE:
-           return {
-             type: Fe.CDATA, textContent: "", rootId: ue
-           };
-         case ee.COMMENT_NODE:
- ... (5 more removed lines; see GitHub link above)
+               kind: "graphicsCrash",
+               atMs: Lr
+             }
+           })), ...rr.hidden.map((rr => ({
+             kind: "hidden",
+             atMs: rr.startMs,
+             endMs: rr.endMs
+           }))), ...rr.extraMarkers].filter((rr => rr.atMs >= Lr.startMs && rr.atMs <= Lr.endMs && (Lr.contains(rr.atMs) || Lr.contains(rr.atMs - 1)))).sort(((rr, Lr) => rr.atMs - Lr.atMs))
+         }({
+           domEvents: this.data.domEvents,
+           domClock: this.domClock,
+           telemetry: rr,
+           extraMarkers: this.data.markers,
+           hidden: Lr,
+           timeline: this.timeline
+         })
```

#### 40. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L698` → after: `L894`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R894) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/314.js#L894) · [Before (L698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/314.js#L698)

```diff
-       return void 0 === ee || null === ee ? "" : ee.toLowerCase()
+       return Lr => rr >= Lr.startMs && rr < Lr.endMs
```

#### 41. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L700-L714` → after: `L896-L935`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R896) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L896-L935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/314.js#L896-L935) · [Before (L700-L714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/314.js#L700-L714)

```diff
- 
-     function QM(ee) {
-       return !0 === ee || "all" === ee ? {
-         script: !0,
-         comment: !0,
-         headFavicon: !0,
-         headWhitespace: !0,
-         headMetaSocial: !0,
-         headMetaRobots: !0,
-         headMetaHttpEquiv: !0,
-         headMetaVerification: !0,
-         headMetaAuthorship: "all" === ee,
-         headMetaDescKeywords: "all" === ee,
-         headTitleMutations: "all" === ee
-       } : ee || {}
+     class bL {
+       constructor() {
+         this.addedAt = new Map, this.settleQueued = !1, this.plugin = {
+           handler: (rr, Lr, tr) => {
+             let {
+               replayer: pr
+             } = tr;
+             this.record(rr), Lr && !this.settleQueued && (this.settleQueued = !0, queueMicrotask((() => {
+               this.settleQueued = !1, this.settle(pr)
+             })))
+           }
+         }
+       }
+       settle(rr) {
+         const Lr = rr.iframe.contentDocument;
+         if (null === Lr || void 0 === Lr || !Lr.documentElement.classList.contains("rrweb-paused")) return;
+ ... (24 more added lines; see GitHub link above)
```

#### 42. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L744-L768` → after: `L951-L955`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R951) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L951-L955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/314.js#L951-L955) · [Before (L744-L768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/314.js#L744-L768)

```diff
-         needsMask: we
-       } = Me, {
-         preserveWhiteSpace: Xe = !0
-       } = Me;
-       if (!we) {
-         we = fM(ee, Ne, Qe, void 0 === we)
-       }
-       const le = EM(ee, {
-         doc: Pe,
-         mirror: Be,
-         blockClass: fe,
-         blockSelector: Ee,
-         needsMask: we,
-         inlineStylesheet: Ue,
-         maskInputOptions: Ke,
-         maskTextFn: ke,
- ... (9 more removed lines; see GitHub link above)
+         hosts: tr
+       } = Lr, pr = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
+       const sr = rr.trim();
+       if (/[\\\u0000-\u001f]/.test(sr)) return !1;
+       if (!eL.test(sr)) return !0;
```

#### 43. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L770-L783` → after: `L957-L959`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R957) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L957-L959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/314.js#L957-L959) · [Before (L770-L783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/314.js#L770-L783)

```diff
-       Ge = Be.hasNode(ee) ? Be.getId(ee) : function(ee, Me) {
-         if (Me.comment && ee.type === Fe.Comment) return !0;
-         if (ee.type === Fe.Element) {
-           if (Me.script && ("script" === ee.tagName || "link" === ee.tagName && ("preload" === ee.attributes.rel && "script" === ee.attributes.as || "modulepreload" === ee.attributes.rel) || "link" === ee.tagName && "prefetch" === ee.attributes.rel && "string" === typeof ee.attri … [truncated]
-           if (Me.headFavicon && ("link" === ee.tagName && "shortcut icon" === ee.attributes.rel || "meta" === ee.tagName && (NM(ee.attributes.name).match(/^msapplication-tile(image|color)$/) || "application-name" === NM(ee.attributes.name) || "icon" === NM(ee.attributes.rel) || " … [truncated]
-           if ("meta" === ee.tagName) {
-             if (Me.headMetaDescKeywords && NM(ee.attributes.name).match(/^description|keywords$/)) return !0;
-             if (Me.headMetaSocial && (NM(ee.attributes.property).match(/^(og|twitter|fb):/) || NM(ee.attributes.name).match(/^(og|twitter):/) || "pinterest" === NM(ee.attributes.name))) return !0;
-             if (Me.headMetaRobots && ("robots" === NM(ee.attributes.name) || "googlebot" === NM(ee.attributes.name) || "bingbot" === NM(ee.attributes.name))) return !0;
-             if (Me.headMetaHttpEquiv && void 0 !== ee.attributes["http-equiv"]) return !0;
-             if (Me.headMetaAuthorship && ("author" === NM(ee.attributes.name) || "generator" === NM(ee.attributes.name) || "framework" === NM(ee.attributes.name) || "publisher" === NM(ee.attributes.name) || "progid" === NM(ee.attributes.name) || NM(ee.attributes.property).match(/ … [truncated]
-             if (Me.headMetaVerification && ("google-site-verification" === NM(ee.attributes.name) || "yandex-verification" === NM(ee.attributes.name) || "csrf-token" === NM(ee.attributes.name) || "p:domain_verify" === NM(ee.attributes.name) || "verify-v1" === NM(ee.attributes.nam … [truncated]
-           }
-         }
+       try {
+         Kr = new URL(sr.startsWith("//") ? `https:${sr}` : sr)
+       } catch {
```

#### 44. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L840-L934` → after: `L962`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R962) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/314.js#L962) · [Before (L840-L934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/314.js#L840-L934)

```diff
-       const Le = Ze.parentNode(ee);
-       return Le && re(Le) && Ie(Le) && (Ve.isShadow = !0), Ve.type === Fe.Element && "iframe" === Ve.tagName && function(ee, Me, Pe) {
-         const Be = ee.contentWindow;
-         if (!Be) return;
-         let fe, Ee = !1;
-         try {
-           fe = Be.document.readyState
-         } catch (Qe) {
-           return
-         }
-         if ("complete" !== fe) {
-           const Be = setTimeout((() => {
-             Ee || (Me(), Ee = !0)
-           }), Pe);
-           return void ee.addEventListener("load", (() => {
-             clearTimeout(Be), Ee = !0, Me()
- ... (79 more removed lines; see GitHub link above)
+       return "data:" === Kr.protocol ? pr ? "text/css" !== sr.slice(5).split(/[,;]/)[0].trim().toLowerCase() : ZL.test(sr) : "blob:" === Kr.protocol || ("http:" === Kr.protocol || "https:" === Kr.protocol) && tr.some((rr => Kr.hostname === rr || Kr.hostname.endsWith(`.${rr}`)))
```

#### 45. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L960-L961` → after: `L965-L971`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R965) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L965-L971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/314.js#L965-L971) · [Before (L960-L961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/314.js#L960-L961)

```diff
-     function kM(ee) {
-       return ee && ee.__esModule && Object.prototype.hasOwnProperty.call(ee, "default") ? ee.default : ee
+     function xL(rr, Lr) {
+       return rr.replace(yL, (function(rr) {
+         for (var tr = arguments.length, pr = new Array(tr > 1 ? tr - 1 : 0), sr = 1; sr < tr; sr++) pr[sr - 1] = arguments[sr];
+         if (wL(pr.slice(0, 7).find((rr => "string" === typeof rr)), Lr, !0)) return rr;
+         const Kr = rr.slice(0, 4).toLowerCase();
+         return "url(" === Kr ? `url("${vL}")` : "@imp" === Kr ? `@import "${vL}"` : `"${vL}"`
+       }))
```

#### 46. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L965-L983` → after: `L975`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R975) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/314.js#L975) · [Before (L965-L983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/314.js#L965-L983)

```diff
-       if (ee.__esModule) return ee;
-       var Me = ee.default;
-       if ("function" == typeof Me) {
-         var Pe = function ee() {
-           return this instanceof ee ? Reflect.construct(Me, arguments, this.constructor) : Me.apply(this, arguments)
-         };
-         Pe.prototype = Me.prototype
-       } else Pe = {};
-       return Object.defineProperty(Pe, "__esModule", {
-         value: !0
-       }), Object.keys(ee).forEach((function(Me) {
-         var Be = Object.getOwnPropertyDescriptor(ee, Me);
-         Object.defineProperty(Pe, Me, Be.get ? Be : {
-           enumerable: !0,
-           get: function() {
-             return ee[Me]
- ... (3 more removed lines; see GitHub link above)
+       return aL.test(rr.replace(yL, '""'))
```

#### 47. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L989-L1023` → after: `L978-L991`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R978) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L978-L991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/314.js#L978-L991) · [Before (L989-L1023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/314.js#L989-L1023)

```diff
-     function OM() {
-       if (dM) return mM.exports;
-       dM = 1;
-       var ee = String,
-         Me = function() {
-           return {
-             isColorSupported: !1,
-             reset: ee,
-             bold: ee,
-             dim: ee,
-             italic: ee,
-             underline: ee,
-             inverse: ee,
-             hidden: ee,
-             strikethrough: ee,
-             black: ee,
- ... (19 more removed lines; see GitHub link above)
+     function gL(rr) {
+       let Lr = "between";
+       for (let tr = 0; tr < rr.length; tr++) {
+         const pr = rr[tr];
+         if ("/" === pr && "*" === rr[tr + 1]) {
+           if (tr = rr.indexOf("*/", tr + 2), -1 === tr) return "open";
+           tr++, Lr = "between"
+         } else if ('"' === pr || "'" === pr) {
+           for (tr++; tr < rr.length && rr[tr] !== pr && !/[\n\r\f]/.test(rr[tr]); tr++) "\\" === rr[tr] && tr++;
+           if (tr >= rr.length) return "open";
+           Lr = "token"
+         } else "\\" === pr ? (tr++, Lr = "token") : ";" === pr || "{" === pr || "}" === pr ? Lr = "between" : /\s/.test(pr) || (Lr = "token")
+       }
+       return Lr
```

#### 48. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L1033-L1076` → after: `L994-L1001`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R994) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L994-L1001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/314.js#L994-L1001) · [Before (L1033-L1076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/314.js#L1033-L1076)

```diff
-     function SM() {
-       if (ZM) return uM;
-       ZM = 1;
-       let ee = OM(),
-         Me = RM;
-       class Pe extends Error {
-         constructor(ee, Me, Be, fe, Ee, Ne) {
-           super(ee), this.name = "CssSyntaxError", this.reason = ee, Ee && (this.file = Ee), fe && (this.source = fe), Ne && (this.plugin = Ne), "undefined" !== typeof Me && "undefined" !== typeof Be && ("number" === typeof Me ? (this.line = Me, this.column = Be) : (this.line = M … [truncated]
-         }
-         setMessage() {
-           this.message = this.plugin ? this.plugin + ": " : "", this.message += this.file ? this.file : "<css input>", "undefined" !== typeof this.line && (this.message += ":" + this.line + ":" + this.column), this.message += ": " + this.reason
-         }
-         showSourceCode(Pe) {
-           if (!this.source) return "";
-           let Be = this.source;
-           null == Pe && (Pe = ee.isColorSupported), Me && Pe && (Be = Me(Be));
- ... (28 more removed lines; see GitHub link above)
+     function cL(rr, Lr) {
+       const tr = xL(rr, Lr);
+       if (jL(tr) || "open" === gL(tr)) return "";
+       if (!tr.includes("\\")) return tr;
+       const pr = function(rr) {
+         return rr.replace(BL, ((rr, Lr, tr) => void 0 !== Lr ? String.fromCodePoint(Math.min(parseInt(Lr, 16), 1114111)) : null !== tr && void 0 !== tr ? tr : ""))
+       }(tr);
+       return xL(pr, Lr) !== pr || jL(pr) ? "" : tr
```

#### 49. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L1080-L1081` → after: `L1004-L1006`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R1004) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L1004-L1006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/314.js#L1004-L1006) · [Before (L1080-L1081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/314.js#L1080-L1081)

```diff
-     function DP() {
-       return rM || (rM = 1, IP.isClean = Symbol("isClean"), IP.my = Symbol("my")), IP
+     function lL(rr, Lr) {
+       const tr = qL.test(rr) ? cL(rr, Lr) : rr;
+       return tr.split("/* rr_split */").every((rr => "between" === gL(rr))) ? tr : ""
```

#### 50. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L1084-L1152` → after: `L1009-L1020`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R1009) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L1009-L1020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/314.js#L1009-L1020) · [Before (L1084-L1152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/314.js#L1084-L1152)

```diff
-     function bP() {
-       if (DM) return IM;
-       DM = 1;
-       const ee = {
-         after: "\n",
-         beforeClose: "\n",
-         beforeComment: "\n",
-         beforeDecl: "\n",
-         beforeOpen: " ",
-         beforeRule: "\n",
-         colon: ": ",
-         commentLeft: " ",
-         commentRight: " ",
-         emptyBody: "",
-         indent: "    ",
-         semicolon: !1
- ... (53 more removed lines; see GitHub link above)
+     function fL(rr, Lr, tr) {
+       if ("string" === typeof Lr) {
+         const pr = rr.toLowerCase();
+         if (NL.has(pr)) return null;
+         if (SL.has(pr)) return function(rr, Lr) {
+           return rr.split(",").every((rr => {
+             const tr = rr.trim().split(/\s+/)[0];
+             return void 0 === tr || "" === tr || wL(tr, Lr)
+           }))
+         }(Lr, tr) ? Lr : null;
+         if (RL.has(pr)) {
+           return Lr.split(";").every((rr => wL(rr, tr))) ? fL("", Lr, tr) : null
```

#### 51. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L1154-L1170` → after: `L1022-L1035`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R1022) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L1022-L1035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/314.js#L1022-L1035) · [Before (L1154-L1170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/314.js#L1154-L1170)

```diff
-         raw(Me, Pe, Be) {
-           let fe;
-           if (Be || (Be = Pe), Pe && (fe = Me.raws[Pe], "undefined" !== typeof fe)) return fe;
-           let Ee = Me.parent;
-           if ("before" === Be) {
-             if (!Ee || "root" === Ee.type && Ee.first === Me) return "";
-             if (Ee && "document" === Ee.type) return ""
-           }
-           if (!Ee) return ee[Be];
-           let Ne = Me.root();
-           if (Ne.rawCache || (Ne.rawCache = {}), "undefined" !== typeof Ne.rawCache[Be]) return Ne.rawCache[Be];
-           if ("before" === Be || "after" === Be) return this.beforeAfter(Me, Be);
-           {
-             let ee = "raw" + ((Qe = Be)[0].toUpperCase() + Qe.slice(1));
-             this[ee] ? fe = this[ee](Ne, Me) : Ne.walk((ee => {
-               if (fe = ee.raws[Pe], "undefined" !== typeof fe) return !1
- ... (1 more removed lines; see GitHub link above)
+         return kL.has(pr) ? wL(Lr, tr) ? Lr : null : "_csstext" === pr ? lL(Lr, tr) : qL.test(Lr) ? cL(Lr, tr) : Lr
+       }
+       if (Array.isArray(Lr)) return Lr.map((rr => fL("", rr, tr)));
+       if (null !== Lr && "object" === typeof Lr) {
+         const pr = "style" === rr.toLowerCase(),
+           sr = {};
+         for (const [rr, Cr] of Object.entries(Lr)) sr[rr] = fL(pr ? "" : rr, Cr, tr);
+         const {
+           id: Kr
+         } = sr;
+         if ("number" === typeof Kr && tr.styleTextIds.has(Kr))
+           for (const rr of ["textContent", "value"]) {
+             const Lr = sr[rr];
+             "string" === typeof Lr && (sr[rr] = lL(Lr, tr))
```

#### 52. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L1172-L1248` → after: `L1037`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R1037) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L1037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/314.js#L1037) · [Before (L1172-L1248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/314.js#L1172-L1248)

```diff
-           var Qe;
-           return "undefined" === typeof fe && (fe = ee[Be]), Ne.rawCache[Be] = fe, fe
-         }
-         rawBeforeClose(ee) {
-           let Me;
-           return ee.walk((ee => {
-             if (ee.nodes && ee.nodes.length > 0 && "undefined" !== typeof ee.raws.after) return Me = ee.raws.after, Me.includes("\n") && (Me = Me.replace(/[^\n]+$/, "")), !1
-           })), Me && (Me = Me.replace(/\S/g, "")), Me
-         }
-         rawBeforeComment(ee, Me) {
-           let Pe;
-           return ee.walkComments((ee => {
-             if ("undefined" !== typeof ee.raws.before) return Pe = ee.raws.before, Pe.includes("\n") && (Pe = Pe.replace(/[^\n]+$/, "")), !1
-           })), "undefined" === typeof Pe ? Pe = this.raw(Me, null, "beforeDecl") : Pe && (Pe = Pe.replace(/\S/g, "")), Pe
-         }
-         rawBeforeDecl(ee, Me) {
- ... (61 more removed lines; see GitHub link above)
+         return sr
```

#### 53. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L1250` → after: `L1039`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R1039) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L1039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/314.js#L1039) · [Before (L1250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/314.js#L1250)

```diff
-       return IM = Me, Me.default = Me, IM
+       return Lr
```

#### 54. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L1253-L1259` → after: `L1042-L1053`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R1042) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L1042-L1053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/314.js#L1042-L1053) · [Before (L1253-L1259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/314.js#L1253-L1259)

```diff
-     function vP() {
-       if (vM) return bM;
-       vM = 1;
-       let ee = bP();
- 
-       function Me(Me, Pe) {
-         new ee(Pe).stringify(Me)
+     function uL(rr, Lr) {
+       const tr = (rr, pr) => {
+         if (null === rr || "object" !== typeof rr) return;
+         const sr = rr;
+         if (Lr(sr, pr), Array.isArray(sr.childNodes))
+           for (const Lr of sr.childNodes) tr(Lr, sr.id)
+       };
+       for (const pr of rr) {
+         const rr = pr.data;
+         if (pr.type === Dr.b.FullSnapshot) tr(null === rr || void 0 === rr ? void 0 : rr.node, null);
+         else if (pr.type === Dr.b.IncrementalSnapshot && Array.isArray(null === rr || void 0 === rr ? void 0 : rr.adds))
+           for (const Lr of rr.adds) tr(null === Lr || void 0 === Lr ? void 0 : Lr.node, null === Lr || void 0 === Lr ? void 0 : Lr.parentId)
```

#### 55. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L1264-L1480` → after: `L1057-L1073`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R1057) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L1057-L1073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/314.js#L1057-L1073) · [Before (L1264-L1480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/314.js#L1264-L1480)

```diff
-     function nP() {
-       if (AM) return nM;
-       AM = 1;
-       let {
-         isClean: ee,
-         my: Me
-       } = DP(), Pe = SM(), Be = bP(), fe = vP();
- 
-       function Ee(ee, Me) {
-         let Pe = new ee.constructor;
-         for (let Be in ee) {
-           if (!Object.prototype.hasOwnProperty.call(ee, Be)) continue;
-           if ("proxyCache" === Be) continue;
-           let fe = ee[Be],
-             Ne = typeof fe;
-           "parent" === Be && "object" === Ne ? Me && (Pe[Be] = Me) : "source" === Be ? Pe[Be] = fe : Array.isArray(fe) ? Pe[Be] = fe.map((ee => Ee(ee, Pe))) : ("object" === Ne && null !== fe && (fe = Ee(fe)), Pe[Be] = fe)
- ... (201 more removed lines; see GitHub link above)
+     function HL(rr) {
+       const Lr = new Set,
+         tr = [];
+       uL(rr, ((rr, pr) => {
+         let {
+           id: sr,
+           tagName: Kr
+         } = rr;
+         "number" === typeof sr && ("string" === typeof Kr && "style" === Kr.toLowerCase() && Lr.add(sr), tr.push({
+           id: sr,
+           parentId: pr
+         }))
+       }));
+       const pr = new Set;
+       for (const {
+           id: sr,
+ ... (1 more added lines; see GitHub link above)
```

#### 56. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L1482-L1483` → after: `L1075-L1076`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R1075) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L1075-L1076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/314.js#L1075-L1076) · [Before (L1482-L1483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/314.js#L1482-L1483)

```diff
-       }
-       return nM = Ne, Ne.default = Ne, nM
+         of tr) "number" === typeof Kr && Lr.has(Kr) && pr.add(sr);
+       return pr
```

#### 57. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L1485-L1498` → after: `L1078-L1089`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R1078) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L1078-L1089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/314.js#L1078-L1089) · [Before (L1485-L1498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/314.js#L1485-L1498)

```diff
- 
-     function AP() {
-       if (oM) return aM;
-       oM = 1;
-       let ee = nP();
-       class Me extends ee {
-         constructor(ee) {
-           ee && "undefined" !== typeof ee.value && "string" !== typeof ee.value && (ee = {
-             ...ee,
-             value: String(ee.value)
-           }), super(ee), this.type = "decl"
-         }
-         get variable() {
-           return this.prop.startsWith("--") || "$" === this.prop[0]
+     const EL = {
+         coarse: {
+           pointer: "coarse",
+           "any-pointer": "coarse",
+           hover: "none",
+           "any-hover": "none"
+         },
+         fine: {
+           pointer: "fine",
+           "any-pointer": "fine",
+           hover: "hover",
+           "any-hover": "hover"
```

#### 58. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L1500-L1501` → after: `L1091-L1109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R1091) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L1091-L1109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/314.js#L1091-L1109) · [Before (L1500-L1501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/314.js#L1500-L1501)

```diff
-       }
-       return aM = Me, Me.default = Me, aM
+       },
+       YL = {
+         pointer: ["none", "coarse", "fine"],
+         "any-pointer": ["none", "coarse", "fine"],
+         hover: ["none", "hover"],
+         "any-hover": ["none", "hover"]
+       },
+       FL = "(min-width: 0px)",
+       iL = "(not (min-width: 0px))",
+       nL = /@media\b[^{;]*/gi,
+       DL = /\(\s*((?:any-)?(?:pointer|hover))\s*(?::\s*([a-z]+)\s*)?\)/gi,
+       TL = /([{;]\s*)(mask-clip\s*:\s*([^;}]*\btext\b[^;}]*))/gi,
+       JL = new Set(["_cssText", "rule", "replace", "replaceSync"]);
+ 
+     function WL(rr) {
+       const Lr = rr.attributes,
+ ... (3 more added lines; see GitHub link above)
```

#### 59. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L1504-L1520` → after: `L1112-L1126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R1112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L1112-L1126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/314.js#L1112-L1126) · [Before (L1504-L1520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/314.js#L1504-L1520)

```diff
-     function aP() {
-       if (JM) return wM;
-       JM = 1;
-       return wM = {
-         nanoid: function() {
-           let ee = "",
-             Me = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 21;
-           for (; Me--;) ee += "useandom-26T198340PX75pxJACKVERYMINDBUSHWOLF_GQZbfghjklqvwyzrict" [64 * Math.random() | 0];
-           return ee
-         },
-         customAlphabet: function(ee) {
-           let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 21;
-           return function() {
-             let Pe = "",
-               Be = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Me;
-             for (; Be--;) Pe += ee[Math.random() * ee.length | 0];
- ... (1 more removed lines; see GitHub link above)
+     function PL(rr) {
+       const Lr = new Map;
+       uL(rr, (rr => {
+         const tr = WL(rr);
+         null !== tr && Lr.set(rr.id, tr)
+       }));
+       const tr = new Map;
+       for (const sr of rr) {
+         const rr = sr.data;
+         if (sr.type === Dr.b.IncrementalSnapshot && (null === rr || void 0 === rr ? void 0 : rr.source) === Dr.d.Mutation)
+           for (const sr of null !== (pr = rr.attributes) && void 0 !== pr ? pr : []) {
+             var pr;
+             const rr = sr.attributes._cssText,
+               Kr = Lr.get(sr.id);
+             "string" !== typeof rr || void 0 === Kr || tr.has(Kr) || tr.set(Kr, rr)
```

#### 60. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L1522-L1523` → after: `L1128-L1129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R1128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L1128-L1129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/314.js#L1128-L1129) · [Before (L1522-L1523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/314.js#L1522-L1523)

```diff
-         }
-       }, wM
+       }
+       return tr
```

#### 61. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L1526-L1603` → after: `L1132-L1155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R1132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L1132-L1155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/314.js#L1132-L1155) · [Before (L1526-L1603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/314.js#L1526-L1603)

```diff
-     function oP() {
-       if (lM) return XM;
-       lM = 1;
-       let {
-         SourceMapConsumer: ee,
-         SourceMapGenerator: Me
-       } = RM, {
-         existsSync: Pe,
-         readFileSync: Be
-       } = RM, {
-         dirname: fe,
-         join: Ee
-       } = RM;
-       class Ne {
-         constructor(ee, Me) {
-           if (!1 === Me.map) return;
- ... (62 more removed lines; see GitHub link above)
+     function oL(rr, Lr, tr) {
+       var pr;
+       if ("string" === typeof rr) {
+         if (!Lr) return rr;
+         const pr = function(rr) {
+           return rr.replace(TL, "$1-webkit-mask-clip: $3; $2")
+         }(rr);
+         return null === tr.pointer ? pr : function(rr, Lr) {
+           return rr.replace(nL, (rr => rr.replace(DL, ((rr, tr, pr) => {
+             const sr = tr.toLowerCase(),
+               Kr = EL[Lr][sr];
+             if (void 0 === pr) return "none" === Kr ? iL : FL;
+             const Cr = pr.toLowerCase();
+             return YL[sr].includes(Cr) ? Cr === Kr ? FL : iL : rr
+           }))))
+         }(pr, tr.pointer)
+ ... (8 more added lines; see GitHub link above)
```

#### 62. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L1605-L1632` → after: `L1157-L1166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R1157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L1157-L1166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/314.js#L1157-L1166) · [Before (L1605-L1632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/314.js#L1605-L1632)

```diff
-       return XM = Ne, Ne.default = Ne, XM
-     }
- 
-     function wP() {
-       if (VM) return GM;
-       VM = 1;
-       let {
-         SourceMapConsumer: ee,
-         SourceMapGenerator: Me
-       } = RM, {
-         fileURLToPath: Pe,
-         pathToFileURL: Be
-       } = RM, {
-         isAbsolute: fe,
-         resolve: Ee
-       } = RM, {
- ... (12 more removed lines; see GitHub link above)
+       if (null === rr || "object" !== typeof rr) return rr;
+       const sr = function(rr, Lr) {
+           const tr = rr.attributes,
+             pr = WL(rr),
+             sr = null !== pr && void 0 === (null === tr || void 0 === tr ? void 0 : tr._cssText) ? Lr.sheets.get(pr) : void 0;
+           return void 0 === sr ? rr : {
+             ...rr,
+             attributes: {
+               ...tr,
+               _cssText: sr
```

#### 63. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L1635-L1743` → after: `L1169-L1179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R1169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L1169-L1179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/314.js#L1169-L1179) · [Before (L1635-L1743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/314.js#L1635-L1743)

```diff
-           this.file || (this.id = "<input css " + Ne(6) + ">"), this.map && (this.map.file = this.from)
-         }
-         error(ee, Me, Pe) {
-           let fe, Ee, Ne, Qe = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
-           if (Me && "object" === typeof Me) {
-             let ee = Me,
-               Be = Pe;
-             if ("number" === typeof ee.offset) {
-               let Be = this.fromOffset(ee.offset);
-               Me = Be.line, Pe = Be.col
-             } else Me = ee.line, Pe = ee.column;
-             if ("number" === typeof Be.offset) {
-               let ee = this.fromOffset(Be.offset);
-               Ee = ee.line, Ne = ee.col
-             } else Ee = Be.line, Ne = Be.column
-           } else if (!Pe) {
- ... (93 more removed lines; see GitHub link above)
+         }(rr, tr),
+         {
+           id: Kr
+         } = sr,
+         Cr = "number" === typeof Kr && tr.styleTextIds.has(Kr);
+       let br = null;
+       for (const [kr, Sr] of Object.entries(sr)) {
+         const rr = oL(Sr, JL.has(kr) || Cr && ("textContent" === kr || "value" === kr), tr);
+         rr !== Sr && (br ??= {
+           ...sr
+         }, br[kr] = rr)
```

#### 64. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L1745` → after: `L1181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R1181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L1181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/314.js#L1181) · [Before (L1745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/314.js#L1745)

```diff
-       return GM = ie, ie.default = ie, Qe && Qe.registerInput && Qe.registerInput(ie), GM
+       return null !== (pr = br) && void 0 !== pr ? pr : sr
```

#### 65. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L1747-L1842` → after: `L1183-L1200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R1183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L1183-L1200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/314.js#L1183-L1200) · [Before (L1747-L1842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/314.js#L1747-L1842)

```diff
- 
-     function JP() {
-       if (LM) return yM;
-       LM = 1;
-       let {
-         SourceMapConsumer: ee,
-         SourceMapGenerator: Me
-       } = RM, {
-         dirname: Pe,
-         relative: Be,
-         resolve: fe,
-         sep: Ee
-       } = RM, {
-         pathToFileURL: Ne
-       } = RM, Qe = wP(), Fe = Boolean(ee && Me), ge = Boolean(Pe && fe && Be && Ee);
-       return yM = class {
- ... (80 more removed lines; see GitHub link above)
+     const OL = "brv-styles",
+       AL = [".brv-video-layer { position: absolute !important; margin: 0 !important; padding: 0 !important; border: 0 !important; }", ".brv-video-layer { overflow: hidden !important; pointer-events: none !important; background: none !important; transform: none !important; }", ".b … [truncated]
+       dL = `\n.brv-player {\n\t--brv-bg: #22283b;\n\t--brv-panel: #2b3249;\n\t--brv-text: #f2f2f2;\n\t--brv-muted: #a4a4a4;\n\t--brv-accent: #ffb914;\n\t--brv-track: #3c4b68;\n\t--brv-fps: #1dd06d;\n\t--brv-low-fps: #e34f4f;\n\t--brv-inactive: rgba(164, 164, 164, 0.18);\n\t--brv- … [truncated]
+     class IL {
+       static create(rr, Lr, tr, pr, sr, Kr, Cr, br) {
+         if (!Lr.some((rr => rr.type === Dr.b.FullSnapshot))) return null;
+         const kr = function(rr, Lr) {
+           const tr = {
+             sheets: PL(rr),
+             styleTextIds: HL(rr),
+             pointer: Lr
+           };
+           return rr.map((rr => {
+             if (rr.type !== Dr.b.FullSnapshot && rr.type !== Dr.b.IncrementalSnapshot) return rr;
+             const Lr = oL(rr.data, !1, tr);
+             return Lr === rr.data ? rr : {
+ ... (2 more added lines; see GitHub link above)
```

#### 66. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L1845-L1896` → after: `L1203-L1270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R1203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L1203-L1270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/314.js#L1203-L1270) · [Before (L1845-L1896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/314.js#L1845-L1896)

```diff
-         }
-         isAnnotation() {
-           return !!this.isInline() || ("undefined" !== typeof this.mapOpts.annotation ? this.mapOpts.annotation : !this.previous().length || this.previous().some((ee => ee.annotation)))
-         }
-         isInline() {
-           if ("undefined" !== typeof this.mapOpts.inline) return this.mapOpts.inline;
-           let ee = this.mapOpts.annotation;
-           return ("undefined" === typeof ee || !0 === ee) && (!this.previous().length || this.previous().some((ee => ee.inline)))
-         }
-         isMap() {
-           return "undefined" !== typeof this.opts.map ? !!this.opts.map : this.previous().length > 0
-         }
-         isSourcesContent() {
-           return "undefined" !== typeof this.mapOpts.sourcesContent ? this.mapOpts.sourcesContent : !this.previous().length || this.previous().some((ee => ee.withContent()))
-         }
-         outputFile() {
- ... (36 more removed lines; see GitHub link above)
+         }(function(rr, Lr) {
+           const tr = {
+             hosts: Lr,
+             styleTextIds: HL(rr)
+           };
+           return rr.map((rr => rr.type === Dr.b.Meta ? rr : {
+             ...rr,
+             data: fL("data", rr.data, tr)
+           }))
+         }(Lr, Kr), tr);
+         return new IL(rr, kr, pr, sr, Cr, br)
+       }
+       constructor(rr, Lr, tr, pr, sr, Kr) {
+         var Cr, br, kr, Sr;
+         this.domClock = tr, this.canvasSelectors = pr, this.videoLayer = sr, this.replayer = void 0, this.pausedAnimations = new bL, this.firstDomMs = void 0, this.lastDomMs = void 0, this.lastCanvasRectMs = -1 / 0, this.lastDomCheckMs = -1 / 0, this.firstDomMs = null !== (Cr = n … [truncated]
+           root: rr,
+ ... (52 more added lines; see GitHub link above)
```

#### 67. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L1898-L1925` → after: `L1272-L1275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R1272) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L1272-L1275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/314.js#L1272-L1275) · [Before (L1898-L1925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/314.js#L1898-L1925)

```diff
-           }));
-           else if (this.css) {
-             let ee = this.opts.from ? this.toUrl(this.path(this.opts.from)) : "<no source>";
-             this.map.setSourceContent(ee, this.css)
-           }
-         }
-         sourcePath(ee) {
-           return this.mapOpts.from ? this.toUrl(this.mapOpts.from) : this.usesFileUrls ? this.toFileUrl(ee.source.input.from) : this.toUrl(this.path(ee.source.input.from))
-         }
-         toBase64(ee) {
-           return Buffer ? Buffer.from(ee).toString("base64") : window.btoa(unescape(encodeURIComponent(ee)))
-         }
-         toFileUrl(ee) {
-           let Me = this.memoizedFileURLs.get(ee);
-           if (Me) return Me;
-           if (Ne) {
- ... (12 more removed lines; see GitHub link above)
+             return null
+           }(rr, this.canvasSelectors),
+           tr = this.videoLayer.element;
+         null !== Lr ? (tr.previousSibling !== Lr && Lr.after(tr), tr.style.display = "", tr.style.left = `${Lr.offsetLeft}px`, tr.style.top = `${Lr.offsetTop}px`, tr.style.width = `${Lr.offsetWidth}px`, tr.style.height = `${Lr.offsetHeight}px`) : tr.style.display = "none"
```

#### 68. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L1928-L1936` → after: `L1278-L1302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R1278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L1278-L1302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/314.js#L1278-L1302) · [Before (L1928-L1936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/314.js#L1928-L1936)

```diff
- 
-     function XP() {
-       if (WM) return CM;
-       WM = 1;
-       let ee = nP();
-       class Me extends ee {
-         constructor(ee) {
-           super(ee), this.type = "comment"
-         }
+     const XL = {
+       width: 1280,
+       height: 720
+     };
+     class ML {
+       constructor(rr, Lr) {
+         this.root = rr, this.onViewportChanged = Lr, this.element = void 0, this.viewport = null, this.resizeObserver = void 0, this.element = document.createElement("div"), this.element.className = "brv-stage", rr.appendChild(this.element), this.resizeObserver = new ResizeObserv … [truncated]
+           this.fit()
+         })), this.resizeObserver.observe(rr)
+       }
+       setViewport(rr) {
+         var Lr;
+         null === rr || rr.width <= 0 || rr.height <= 0 || rr.width === (null === (Lr = this.viewport) || void 0 === Lr ? void 0 : Lr.width) && rr.height === this.viewport.height || (this.viewport = rr, this.element.style.width = `${rr.width}px`, this.element.style.height = `${rr. … [truncated]
+       }
+       destroy() {
+         this.resizeObserver.disconnect(), this.element.remove()
+ ... (9 more added lines; see GitHub link above)
```

#### 69. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L1940-L1953` → after: `L1305-L1309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R1305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L1305-L1309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/314.js#L1305-L1309) · [Before (L1940-L1953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/314.js#L1940-L1953)

```diff
- 
-     function lP() {
-       if (TM) return YM;
-       TM = 1;
-       let ee, Me, Pe, Be, {
-           isClean: fe,
-           my: Ee
-         } = DP(),
-         Ne = AP(),
-         Qe = XP(),
-         Fe = nP();
- 
-       function ge(ee) {
-         return ee.map((ee => (ee.nodes && (ee.nodes = ge(ee.nodes)), delete ee.source, ee)))
+     class hL {
+       constructor(rr) {
+         let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now,
+           tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Vr;
+         this.urls = void 0, this.urls = new Ur(rr, "video URLs", Lr, tr)
```

#### 70. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L1955-L2119` → after: `L1311-L1334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R1311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L1311-L1334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/314.js#L1311-L1334) · [Before (L1955-L2119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/314.js#L1955-L2119)

```diff
- 
-       function Ue(ee) {
-         if (ee[fe] = !1, ee.proxyOf.nodes)
-           for (let Me of ee.proxyOf.nodes) Ue(Me)
-       }
-       class Ke extends Fe {
-         append() {
-           for (var ee = arguments.length, Me = new Array(ee), Pe = 0; Pe < ee; Pe++) Me[Pe] = arguments[Pe];
-           for (let Be of Me) {
-             let ee = this.normalize(Be, this.last);
-             for (let Me of ee) this.proxyOf.nodes.push(Me)
-           }
-           return this.markDirty(), this
-         }
-         cleanRaws(ee) {
-           if (super.cleanRaws(ee), this.nodes)
- ... (149 more removed lines; see GitHub link above)
+       reset(rr) {
+         this.urls.reset(rr.flatMap((rr => {
+           var Lr;
+           return null !== (Lr = function(rr) {
+             return "url" in rr ? null === rr.url ? null : {
+               sequence: rr.sequence,
+               url: rr.url
+             } : void 0 === rr.partUrls ? null : {
+               sequence: rr.sequence,
+               partUrls: rr.partUrls
+             }
+           }(rr)) && void 0 !== Lr ? Lr : []
+         })))
+       }
+       get(rr) {
+         return this.urls.get(rr)
+ ... (8 more added lines; see GitHub link above)
```

#### 71. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L2135-L2149` → after: `L1337-L1351`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R1337) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L1337-L1351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/314.js#L1337-L1351) · [Before (L2135-L2149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/314.js#L2135-L2149)

```diff
- 
-     function GP() {
-       if (HM) return xM;
-       HM = 1;
-       let ee, Me, Pe = lP();
-       class Be extends Pe {
-         constructor(ee) {
-           super({
-             type: "document",
-             ...ee
-           }), this.nodes || (this.nodes = [])
-         }
-         toResult() {
-           let Pe = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
-           return new ee(new Me, this, Pe).stringify()
+     async function mL(rr, Lr, tr) {
+       const pr = [];
+       let sr = rr.length,
+         Kr = 0;
+       return await Promise.all(Array.from({
+         length: Math.min(3, rr.length)
+       }, (() => (async () => {
+         for (; Kr < sr;) {
+           const br = Kr++;
+           try {
+             pr[br] = await Lr(rr[br], tr)
+           } catch (Cr) {
+             if (tr.aborted) throw Cr;
+             console.warn(`Replay video part ${br} failed to load; playing the parts before it.`, Cr), sr = Math.min(sr, br)
+           }
```

#### 72. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L2151-L2156` → after: `L1353`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R1353) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L1353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/314.js#L1353) · [Before (L2151-L2156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/314.js#L2151-L2156)

```diff
-       }
-       return Be.registerLazyResult = Me => {
-         ee = Me
-       }, Be.registerProcessor = ee => {
-         Me = ee
-       }, xM = Be, Be.default = Be, xM
+       })()))), pr.slice(0, sr)
```

#### 73. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L2159-L2164` → after: `L1356-L1421`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R1356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L1356-L1421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/314.js#L1356-L1421) · [Before (L2159-L2164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/314.js#L2159-L2164)

```diff
-     function VP() {
-       if (zM) return qM;
-       zM = 1;
-       let ee = {};
-       return qM = function(Me) {
-         ee[Me] || (ee[Me] = !0, "undefined" !== typeof console && console.warn && console.warn(Me))
+     function GL(rr) {
+       const Lr = [];
+       let tr = 0;
+       for (const Rr of rr) Lr.push(tr), tr += Rr.byteLength;
+       let pr = 0;
+       const sr = tr => {
+           for (; Lr[pr] > tr;) pr--;
+           for (; pr + 1 < Lr.length && Lr[pr + 1] <= tr;) pr++;
+           return rr[pr][tr - Lr[pr]]
+         },
+         Kr = rr => sr(rr) * 2 ** 24 + 65536 * sr(rr + 1) + 256 * sr(rr + 2) + sr(rr + 3);
+       let Cr = 0,
+         br = !1,
+         kr = !1,
+         Sr = 0;
+       for (; Cr + 8 <= tr;) {
+ ... (50 more added lines; see GitHub link above)
```

#### 74. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L2168-L2188` → after: `L1425-L1426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R1425) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L1425-L1426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/314.js#L1425-L1426) · [Before (L2168-L2188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/314.js#L2168-L2188)

```diff
-     function yP() {
-       if (cM) return pM;
-       cM = 1;
-       class ee {
-         constructor(ee) {
-           let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
-           if (this.type = "warning", this.text = ee, Me.node && Me.node.source) {
-             let ee = Me.node.rangeBy(Me);
-             this.line = ee.start.line, this.column = ee.start.column, this.endLine = ee.end.line, this.endColumn = ee.end.column
-           }
-           for (let Pe in Me) this[Pe] = Me[Pe]
-         }
-         toString() {
-           return this.node ? this.node.error(this.text, {
-             index: this.index,
-             plugin: this.plugin,
- ... (5 more removed lines; see GitHub link above)
+     function zL(rr, Lr) {
+       return `${rr}/${Lr}`
```

#### 75. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L2191-L2215` → after: `L1429-L1439`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R1429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L1429-L1439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/314.js#L1429-L1439) · [Before (L2191-L2215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/314.js#L2191-L2215)

```diff
-     function LP() {
-       if (sM) return jM;
-       sM = 1;
-       let ee = yP();
-       class Me {
-         constructor(ee, Me, Pe) {
-           this.processor = ee, this.messages = [], this.root = Me, this.opts = Pe, this.css = void 0, this.map = void 0
-         }
-         toString() {
-           return this.css
-         }
-         warn(Me) {
-           let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
-           Pe.plugin || this.lastPlugin && this.lastPlugin.postcssPlugin && (Pe.plugin = this.lastPlugin.postcssPlugin);
-           let Be = new ee(Me, Pe);
-           return this.messages.push(Be), Be
- ... (9 more removed lines; see GitHub link above)
+     function UL(rr) {
+       const Lr = function(rr) {
+         return rr.map(((Lr, tr) => {
+           const pr = rr[tr + 1];
+           return void 0 === pr ? Lr.endMs : Math.min(Lr.endMs, pr.startMs)
+         }))
+       }(rr);
+       return rr.map(((rr, tr) => ({
+         ...rr,
+         endMs: Lr[tr]
+       }))).filter((rr => rr.endMs > rr.startMs))
```

#### 76. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L2218-L2230` → after: `L1442-L1451`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R1442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L1442-L1451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/314.js#L1442-L1451) · [Before (L2218-L2230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/314.js#L2218-L2230)

```diff
-     function CP() {
-       if (MP) return eP;
-       MP = 1;
-       let ee = lP();
-       class Me extends ee {
-         constructor(ee) {
-           super(ee), this.type = "atrule"
-         }
-         append() {
-           return this.proxyOf.nodes || (this.nodes = []), super.append(...arguments)
-         }
-         prepend() {
-           return this.proxyOf.nodes || (this.nodes = []), super.prepend(...arguments)
+     function rt(rr, Lr) {
+       let tr = 0,
+         pr = rr.length - 1;
+       for (; tr <= pr;) {
+         const sr = tr + pr >> 1,
+           Kr = rr[sr];
+         if (Lr < Kr.startMs) pr = sr - 1;
+         else {
+           if (!(Lr >= Kr.endMs)) return Kr;
+           tr = sr + 1
```

#### 77. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L2233` → after: `L1454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R1454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L1454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/314.js#L1454) · [Before (L2233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/314.js#L2233)

```diff
-       return eP = Me, Me.default = Me, ee.registerAtRule(Me), eP
+       return null
```

#### 78. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L2236-L2265` → after: `L1457-L1458`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R1457) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L1457-L1458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/314.js#L1457-L1458) · [Before (L2236-L2265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/314.js#L2236-L2265)

```diff
-     function WP() {
-       if (BP) return PP;
-       BP = 1;
-       let ee, Me, Pe = lP();
-       class Be extends Pe {
-         constructor(ee) {
-           super(ee), this.type = "root", this.nodes || (this.nodes = [])
-         }
-         normalize(ee, Me, Pe) {
-           let Be = super.normalize(ee);
-           if (Me)
-             if ("prepend" === Pe) this.nodes.length > 1 ? Me.raws.before = this.nodes[1].raws.before : delete Me.raws.before;
-             else if (this.first !== Me)
-             for (let fe of Be) fe.raws.before = Me.raws.before;
-           return Be
-         }
- ... (14 more removed lines; see GitHub link above)
+     function Lt(rr, Lr) {
+       return (Lr - rr.startMs) / 1e3
```

#### 79. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L2268-L2286` → after: `L1461-L1462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R1461) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L1461-L1462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/314.js#L1461-L1462) · [Before (L2268-L2286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/314.js#L2268-L2286)

```diff
-     function YP() {
-       if (EP) return fP;
-       EP = 1;
-       let ee = {
-         comma: Me => ee.split(Me, [","], !0),
-         space: Me => ee.split(Me, [" ", "\n", "\t"]),
-         split(ee, Me, Pe) {
-           let Be = [],
-             fe = "",
-             Ee = !1,
-             Ne = 0,
-             Qe = !1,
-             Fe = "",
-             ge = !1;
-           for (let Ue of ee) ge ? ge = !1 : "\\" === Ue ? ge = !0 : Qe ? Ue === Fe && (Qe = !1) : '"' === Ue || "'" === Ue ? (Qe = !0, Fe = Ue) : "(" === Ue ? Ne += 1 : ")" === Ue ? Ne > 0 && (Ne -= 1) : 0 === Ne && Me.includes(Ue) && (Ee = !0), Ee ? ("" !== fe && Be.push(fe.trim … [truncated]
-           return (Pe || "" !== fe) && Be.push(fe.trim()), Be
- ... (3 more removed lines; see GitHub link above)
+     function tt(rr) {
+       return Math.max(.4, .1 * rr)
```

#### 80. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L2289-L2296` → after: `L1465-L1488`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R1465) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L1465-L1488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/314.js#L1465-L1488) · [Before (L2289-L2296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/314.js#L2289-L2296)

```diff
-     function TP() {
-       if (QP) return NP;
-       QP = 1;
-       let ee = lP(),
-         Me = YP();
-       class Pe extends ee {
-         constructor(ee) {
-           super(ee), this.type = "rule", this.nodes || (this.nodes = [])
+     function pt(rr) {
+       return Math.max(.0625, Math.min(16, rr))
+     }
+     class st {
+       constructor(rr, Lr, tr, pr, sr, Kr, Cr) {
+         this.still = Lr, this.clock = tr, this.frameDurationS = pr, this.wallNowMs = sr, this.onLoadFailed = Cr, this.element = void 0, this.slots = new Map, this.shown = null, this.seekLatencyS = .15, this.lastSeekWallMs = -1 / 0, this.lastPresented = null, this.stats = {
+           frames: 0,
+           sumAbsDriftMs: 0,
+           maxAbsDriftMs: 0,
+           withinOneFrame: 0,
+           seeks: 0
+         }, this.failed = new Set, this.segments = void 0, this.segmentUrls = void 0, this.blobs = new VL, this.stillImage = void 0, this.stillShown = !1, this.failedStillUrl = null, this.segments = UL(rr), this.segmentUrls = new hL(Kr), this.segmentUrls.reset(this.segments), this … [truncated]
+           console.warn("Replay still failed to load."), this.failedStillUrl = this.stillImage.getAttribute("src"), this.stillImage.removeAttribute("src"), this.onLoadFailed()
+         })), this.element.appendChild(this.stillImage)
+       }
+       get visible() {
+ ... (8 more added lines; see GitHub link above)
```

#### 81. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L2298-L2299` → after: `L1490-L1518`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R1490) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L1490-L1518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/314.js#L1490-L1518) · [Before (L2298-L2299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/314.js#L2298-L2299)

```diff
-         get selectors() {
-           return Me.comma(this.selector)
+       }
+       failedAt(rr) {
+         const Lr = rt(this.segments, rr);
+         return null !== Lr && this.failed.has(Lr.sequence)
+       }
+       replaceSegments(rr, Lr) {
+         for (const tr of this.slots.values()) this.release(tr);
+         this.slots.clear(), this.failed.clear(), this.segments = UL(rr), this.segmentUrls.reset(this.segments), this.still = Lr
+       }
+       update(rr) {
+         var Lr, tr;
+         this.segmentUrls.update(this.segments, rr, this.clock.speed);
+         const pr = rt(this.segments, rr),
+           sr = function(rr, Lr) {
+             const tr = rr.find((rr => rr.startMs > Lr));
+             return void 0 === tr ? null : tr.startMs - Lr <= ("parts" in tr ? 15e3 : 8e3) ? tr : null
+ ... (13 more added lines; see GitHub link above)
```

#### 82. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L2301-L2304` → after: `L1520-L1534`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R1520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L1520-L1534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/314.js#L1520-L1534) · [Before (L2301-L2304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/314.js#L2301-L2304)

```diff
-         set selectors(ee) {
-           let Me = this.selector ? this.selector.match(/,\s*/) : null,
-             Pe = Me ? Me[0] : "," + this.raw("between", "beforeOpen");
-           this.selector = ee.join(Pe)
+       }
+       getSyncStats() {
+         const {
+           frames: rr,
+           sumAbsDriftMs: Lr,
+           maxAbsDriftMs: tr,
+           withinOneFrame: pr,
+           seeks: sr
+         } = this.stats;
+         return {
+           frames: rr,
+           meanAbsDriftMs: 0 === rr ? 0 : Lr / rr,
+           maxAbsDriftMs: tr,
+           withinOneFrame: 0 === rr ? 1 : pr / rr,
+           seeks: sr
```

#### 83. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L2307-L2456` → after: `L1537-L1543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R1537) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L1537-L1543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/314.js#L1537-L1543) · [Before (L2307-L2456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/314.js#L2307-L2456)

```diff
-       return NP = Pe, Pe.default = Pe, ee.registerRule(Pe), NP
-     }
- 
-     function xP() {
-       if (gP) return FP;
-       gP = 1;
-       let ee = AP(),
-         Me = function() {
-           if (tM) return hM;
-           tM = 1;
-           const ee = "'".charCodeAt(0),
-             Me = '"'.charCodeAt(0),
-             Pe = "\\".charCodeAt(0),
-             Be = "/".charCodeAt(0),
-             fe = "\n".charCodeAt(0),
-             Ee = " ".charCodeAt(0),
- ... (134 more removed lines; see GitHub link above)
+       resetSyncStats() {
+         this.stats = {
+           frames: 0,
+           sumAbsDriftMs: 0,
+           maxAbsDriftMs: 0,
+           withinOneFrame: 0,
+           seeks: 0
```

#### 84. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L2458-L2599` → after: `L1545-L1584`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R1545) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L1545-L1584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/314.js#L1545-L1584) · [Before (L2458-L2599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/314.js#L2458-L2599)

```diff
-         atrule(ee) {
-           let Me, Pe, fe, Ee = new Be;
-           Ee.name = ee[1].slice(1), "" === Ee.name && this.unnamedAtrule(Ee, ee), this.init(Ee, ee[2]);
-           let Ne = !1,
-             Qe = !1,
-             Fe = [],
-             ge = [];
-           for (; !this.tokenizer.endOfFile();) {
-             if (Me = (ee = this.tokenizer.nextToken())[0], "(" === Me || "[" === Me ? ge.push("(" === Me ? ")" : "]") : "{" === Me && ge.length > 0 ? ge.push("}") : Me === ge[ge.length - 1] && ge.pop(), 0 === ge.length) {
-               if (";" === Me) {
-                 Ee.source.end = this.pI(ee[2]), Ee.source.end.offset++, this.semicolon = !0;
-                 break
-               }
-               if ("{" === Me) {
-                 Qe = !0;
-                 break
- ... (126 more removed lines; see GitHub link above)
+       }
+       noteClockJump() {
+         this.lastSeekWallMs = this.wallNowMs(), this.lastPresented = null
+       }
+       destroy() {
+         for (const rr of this.slots.values()) this.release(rr);
+         this.slots.clear(), this.segmentUrls.destroy(), this.element.remove()
+       }
+       sync(rr, Lr) {
+         const {
+           video: tr
+         } = rr;
+         if (tr.seeking) return;
+         const {
+           playing: pr,
+           speed: sr
+ ... (24 more added lines; see GitHub link above)
```

#### 85. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L2601-L2681` → after: `L1586-L1587`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R1586) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L1586-L1587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/314.js#L1586-L1587) · [Before (L2601-L2681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/314.js#L2601-L2681)

```diff
-             column: Me.col,
-             line: Me.line,
-             offset: ee
-           }
-         }
-         init(ee, Me) {
-           this.current.push(ee), ee.source = {
-             input: this.input,
-             start: this.pI(Me)
-           }, ee.raws.before = this.spaces, this.spaces = "", "comment" !== ee.type && (this.semicolon = !1)
-         }
-         other(ee) {
-           let Me = !1,
-             Pe = null,
-             Be = !1,
-             fe = null,
- ... (65 more removed lines; see GitHub link above)
+             kind: "rate",
+             playbackRate: pt(Math.max(.5 * sr, Math.min(1.5 * sr, br)))
```

#### 86. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L2683-L2741` → after: `L1589-L1637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R1589) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L1589-L1637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/314.js#L1589-L1637) · [Before (L2683-L2741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/314.js#L2683-L2741)

```diff
-           ee[Me] = Ue
-         }
-         rule(ee) {
-           ee.pop();
-           let Me = new Ee;
-           this.init(Me, ee[0][2]), Me.raws.between = this.spacesAndCommentsFromEnd(ee), this.raw(Me, "selector", ee), this.current = Me
-         }
-         spacesAndCommentsFromEnd(ee) {
-           let Me, Pe = "";
-           for (; ee.length && (Me = ee[ee.length - 1][0], "space" === Me || "comment" === Me);) Pe = ee.pop()[1] + Pe;
-           return Pe
-         }
-         spacesAndCommentsFromStart(ee) {
-           let Me, Pe = "";
-           for (; ee.length && (Me = ee[0][0], "space" === Me || "comment" === Me);) Pe += ee.shift()[1];
-           return Pe
- ... (43 more removed lines; see GitHub link above)
+         }({
+           targetS: Lr,
+           currentS: tr.currentTime,
+           playing: Kr,
+           speed: sr,
+           frameDurationS: this.frameDurationS
+         });
+         if ("seek" === Cr.kind) {
+           const Lr = this.seekLatencyS * sr,
+             br = pr ? Kr ? Math.min(Lr, tt(sr) / 2) : Lr : 0;
+           rr.seekStartedWallMs = this.wallNowMs(), this.stats.seeks++, Kr && (this.lastSeekWallMs = this.wallNowMs(), this.lastPresented = null), tr.currentTime = Math.max(0, Cr.mediaTimeS + br)
+         } else "rate" === Cr.kind && Math.abs(tr.playbackRate - Cr.playbackRate) > .001 && (tr.playbackRate = Cr.playbackRate);
+         Kr && tr.paused && tr.currentTime < tr.duration ? (tr.playbackRate = pt(sr), tr.play().catch((rr => {
+           console.warn("Replay video refused to play.", rr)
+         }))) : Kr || tr.paused || tr.pause()
+       }
+ ... (33 more added lines; see GitHub link above)
```

#### 87. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L2743-L2760` → after: `L1639-L1640`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R1639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L1639-L1640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/314.js#L1639-L1640) · [Before (L2743-L2760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/314.js#L2743-L2760)

```diff
-     }
- 
-     function HP() {
-       if (KP) return UP;
-       KP = 1;
-       let ee = lP(),
-         Me = xP(),
-         Pe = wP();
- 
-       function Be(ee, Be) {
-         let fe = new Pe(ee, Be),
-           Ee = new Me(fe);
-         try {
-           Ee.parse()
-         } catch (Ne) {
-           throw Ne
- ... (2 more removed lines; see GitHub link above)
+       playBlob(rr, Lr) {
+         rr.objectUrl = URL.createObjectURL(Lr), rr.video.src = rr.objectUrl
```

#### 88. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L2762-L2805` → after: `L1642-L1643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R1642) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L1642-L1643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/314.js#L1642-L1643) · [Before (L2762-L2805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/314.js#L2762-L2805)

```diff
-       return UP = Be, Be.default = Be, ee.registerParse(Be), UP
-     }
- 
-     function qP() {
-       if (iP) return kP;
-       iP = 1;
-       let {
-         isClean: ee,
-         my: Me
-       } = DP(), Pe = JP(), Be = vP(), fe = lP(), Ee = GP(), Ne = (VP(), LP()), Qe = HP(), Fe = WP();
-       const ge = {
-           atrule: "AtRule",
-           comment: "Comment",
-           decl: "Declaration",
-           document: "Document",
-           root: "Root",
- ... (28 more removed lines; see GitHub link above)
+       markFailed(rr) {
+         this.failed.add(rr.sequence), this.onLoadFailed()
```

#### 89. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L2807-L2811` → after: `L1645-L1649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R1645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L1645-L1649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/314.js#L1645-L1649) · [Before (L2807-L2811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/314.js#L2807-L2811)

```diff
- 
-       function ie(ee) {
-         let Me = !1,
-           Pe = ge[ee.type];
-         return "decl" === ee.type ? Me = ee.prop.toLowerCase() : "atrule" === ee.type && (Me = ee.name.toLowerCase()), Me && ee.append ? [Pe, Pe + "-" + Me, 0, Pe + "Exit", Pe + "Exit-" + Me] : Me ? [Pe, Pe + "-" + Me, Pe + "Exit", Pe + "Exit-" + Me] : ee.append ? [Pe, 0, Pe + "E … [truncated]
+       showStill(rr) {
+         const Lr = null !== rr && rr.url !== this.failedStillUrl ? rr : null;
+         null !== Lr && this.stillImage.getAttribute("src") !== Lr.url && (this.stillImage.src = Lr.url);
+         const tr = null !== Lr && this.stillImage.complete && this.stillImage.naturalWidth > 0;
+         tr !== this.stillShown && (this.stillImage.classList.toggle("brv-still-shown", tr), this.stillShown = tr)
```

#### 90. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L2813-L2823` → after: `L1651-L1653`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R1651) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L1651-L1653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/314.js#L1651-L1653) · [Before (L2813-L2823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/314.js#L2813-L2823)

```diff
- 
-       function de(ee) {
-         let Me;
-         return Me = "document" === ee.type ? ["Document", 0, "DocumentExit"] : "root" === ee.type ? ["Root", 0, "RootExit"] : ie(ee), {
-           eventIndex: 0,
-           events: Me,
-           iterator: 0,
-           node: ee,
-           visitorIndex: 0,
-           visitors: []
-         }
+       show(rr) {
+         var Lr;
+         this.shown !== rr && (null === (Lr = this.shown) || void 0 === Lr || Lr.video.classList.remove("brv-video-shown"), null === rr || void 0 === rr || rr.video.classList.add("brv-video-shown"), this.shown = rr)
```

#### 91. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L2825-L3060` → after: `L1655-L1656`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R1655) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L1655-L1656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/314.js#L1655-L1656) · [Before (L2825-L3060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/314.js#L2825-L3060)

```diff
- 
-       function me(Me) {
-         return Me[ee] = !1, Me.nodes && Me.nodes.forEach((ee => me(ee))), Me
-       }
-       let Oe = {};
-       class Re {
-         constructor(ee, Pe, Be) {
-           let Ee;
-           if (this.stringified = !1, this.processed = !1, "object" !== typeof Pe || null === Pe || "root" !== Pe.type && "document" !== Pe.type)
-             if (Pe instanceof Re || Pe instanceof Ne) Ee = me(Pe.root), Pe.map && ("undefined" === typeof Be.map && (Be.map = {}), Be.map.inline || (Be.map.inline = !1), Be.map.prev = Pe.map);
-             else {
-               let ee = Qe;
-               Be.syntax && (ee = Be.syntax.parse), Be.parser && (ee = Be.parser), ee.parse && (ee = ee.parse);
-               try {
-                 Ee = ee(Pe, Be)
-               } catch (Fe) {
- ... (220 more removed lines; see GitHub link above)
+       evictExcept(rr) {
+         for (const [Lr, tr] of this.slots) rr.includes(tr.segment) || (this.release(tr), this.slots.delete(Lr))
```

#### 92. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L3062-L3173` → after: `L1658-L1685`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R1658) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L1658-L1685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/314.js#L1658-L1685) · [Before (L3062-L3173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/314.js#L3062-L3173)

```diff
-       return Re.registerPostcss = ee => {
-         Oe = ee
-       }, kP = Re, Re.default = Re, Fe.registerLazyResult(Re), Ee.registerLazyResult(Re), kP
-     }
- 
-     function zP() {
-       if (RP) return OP;
-       RP = 1;
-       let ee = function() {
-           if (mP) return dP;
-           mP = 1;
-           let ee = JP(),
-             Me = vP(),
-             Pe = (VP(), HP());
-           const Be = LP();
-           class fe {
- ... (96 more removed lines; see GitHub link above)
+       release(rr) {
+         this.shown === rr && (this.shown = null), rr.abort.abort(), rr.video.pause(), rr.video.removeAttribute("src"), rr.video.load(), rr.video.remove(), null !== rr.objectUrl && URL.revokeObjectURL(rr.objectUrl)
+       }
+       watchFrames(rr) {
+         const {
+           video: Lr
+         } = rr;
+         if ("function" !== typeof Lr.requestVideoFrameCallback) return;
+         const tr = (pr, sr) => {
+           if (!this.slots.has(rr.segment.sequence)) return;
+           const Kr = Lr.ownerDocument.defaultView,
+             Cr = null === Kr ? 0 : Kr.performance.timeOrigin - performance.timeOrigin,
+             br = Lt(rr.segment, this.clock.timeAtWall(sr.expectedDisplayTime + Cr)),
+             kr = this.lastPresented,
+             Sr = this.wallNowMs() - this.lastSeekWallMs > 1e3;
+           if (null !== kr && kr.slot === rr && Sr && this.clock.playing && sr.mediaTime > kr.mediaTimeS) {
+ ... (12 more added lines; see GitHub link above)
```

#### 93. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L3177-L3246` → after: `L1688-L1724`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R1688) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L1688-L1724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/314.js#L1688-L1724) · [Before (L3177-L3246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/314.js#L3177-L3246)

```diff
-     const pP = kM(function() {
-       if (rP) return SP;
-       rP = 1;
-       let ee = SM(),
-         Me = AP(),
-         Pe = qP(),
-         Be = lP(),
-         fe = zP(),
-         Ee = vP(),
-         Ne = function() {
-           if (ZP) return uP;
-           ZP = 1;
-           let ee = AP(),
-             Me = oP(),
-             Pe = XP(),
-             Be = CP(),
- ... (54 more removed lines; see GitHub link above)
+     const Kt = 1 / 30,
+       Ct = ["#noa-canvas", "#noa-container"];
+     class bt {
+       constructor(rr, Lr) {
+         var tr, pr, sr, Kr, Cr, br, kr, Sr;
+         let Rr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
+         this.timeline = void 0, this.chapters = void 0, this.lowFps = void 0, this.stage = void 0, this.clock = void 0, this.annotations = void 0, this.videoLayer = void 0, this.domLayer = void 0, this.listeners = new Set, this.skipInactive = !0, this.ended = !1, this.frame = 0,  … [truncated]
+           this.frame = requestAnimationFrame(this.ON);
+           const rr = performance.now();
+           this.applySkips();
+           const Lr = this.clock.timeMs();
+           this.annotations.update(Lr, this.clock.speed), this.videoLayer.update(Lr), null === this.domLayer ? this.stage.setViewport(this.videoLayer.getVideoSizeAt(Lr)) : this.domLayer.update(Lr, this.clock.playing, rr);
+           const tr = this.getState();
+           (null === this.lastState || function(rr, Lr) {
+             return Object.keys(rr).some((tr => "positionMs" === tr ? Math.floor(rr.positionMs / 1e3) !== Math.floor(Lr.positionMs / 1e3) : rr[tr] !== Lr[tr]))
+           }(tr, this.lastState)) && this.emitState(tr)
+ ... (21 more added lines; see GitHub link above)
```

#### 94. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L3248-L3327` → after: `L1726-L1727`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R1726) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L1726-L1727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/314.js#L1726-L1727) · [Before (L3248-L3327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/314.js#L3248-L3327)

```diff
-       return ue.plugin = function(ee, Me) {
-         let Pe, Be = !1;
- 
-         function Ee() {
-           console && console.warn && !Be && (Be = !0, console.warn(ee + ": postcss.plugin was deprecated. Migration guide:\nhttps://evilmartians.com/chronicles/postcss-8-plugin-migration"), {
-             NODE_ENV: "production",
-             PUBLIC_URL: "",
-             WDS_SOCKET_HOST: void 0,
-             WDS_SOCKET_PATH: void 0,
-             WDS_SOCKET_PORT: void 0,
-             FAST_REFRESH: !0,
-             REACT_APP_DEV_URLS: "false"
-           }.LANG && {
-             NODE_ENV: "production",
-             PUBLIC_URL: "",
-             WDS_SOCKET_HOST: void 0,
- ... (64 more removed lines; see GitHub link above)
+       get markers() {
+         return this.annotations.markers
```

#### 95. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L3329-L3334` → after: `L1729-L1730`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R1729) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L1729-L1730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/314.js#L1729-L1730) · [Before (L3329-L3334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/314.js#L3329-L3334)

```diff
-       return null == Me || Me.stylesWithHoverClass.set(ee, Be), Be
-     }
- 
-     function sP() {
-       return {
-         stylesWithHoverClass: new Map
+       get inactiveRanges() {
+         return this.annotations.inactiveRanges
```

#### 96. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L3336-L3384` → after: `L1732-L1743`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R1732) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L1732-L1743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/314.js#L1732-L1743) · [Before (L3336-L3384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/314.js#L3336-L3384)

```diff
-     }
-     const hP = "rrweb-snapshot.createSandboxedIframe() requires root to be connected to a document before creating a sandboxed iframe.",
-       tP = new WeakSet;
- 
-     function eB(ee) {
-       if (ee.UNSAFE_allowUnprotectedRebuild) return;
-       const Me = ee.doc.defaultView;
-       if (Me && (!tP.has(ee.doc) || ! function(ee) {
-           if (!ee || "IFRAME" !== ee.tagName) return !1;
-           if (!("sandbox" in ee)) return !1;
-           const Me = Array.from(ee.sandbox);
-           return 1 === Me.length && "allow-same-origin" === Me[0]
-         }(Me.frameElement))) throw new Error("rrweb-snapshot.rebuild() cannot rebuild into an unprotected browser document. Use rebuildIntoSandboxedIframe() or set UNSAFE_allowUnprotectedRebuild: true only when you accept the script-execution risk.")
-     }
- 
-     function MB(ee, Me, Pe, Be) {
- ... (33 more removed lines; see GitHub link above)
+       get videoGaps() {
+         return this.annotations.videoGaps
+       }
+       get frames() {
+         return this.annotations.frames
+       }
+       get input() {
+         return this.annotations.input
+       }
+       subscribe(rr) {
+         return this.listeners.add(rr), rr(this.getState()), () => {
+           this.listeners.delete(rr)
```

#### 97. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L3386-L3468` → after: `L1745-L1756`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R1745) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L1745-L1756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/314.js#L1745-L1756) · [Before (L3386-L3468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/314.js#L3386-L3468)

```diff
-       }(ee, Pe, Ee, Ne) : (Ee && (Pe = jP(Pe, Ne)), Me.appendChild(fe.createTextNode(Pe)))
-     }
- 
-     function PB(ee, Me) {
-       var Pe;
-       const {
-         doc: Be,
-         hackCss: fe,
-         cache: Ee
-       } = Me;
-       switch (ee.type) {
-         case Fe.Document:
-           return Be.implementation.createDocument(null, "", null);
-         case Fe.DocumentType:
-           return Be.implementation.createDocumentType(ee.name || "html", ee.publicId, ee.systemId);
-         case Fe.Element: {
- ... (67 more removed lines; see GitHub link above)
+       }
+       getState() {
+         const rr = this.clock.timeMs();
+         return {
+           positionMs: this.timeline.toPosition(rr),
+           durationMs: this.timeline.durationMs,
+           playing: this.clock.playing,
+           speed: this.clock.speed,
+           skipInactive: this.skipInactive,
+           ended: this.ended,
+           notice: this.getNotice(rr),
+           telemetryChunksLoaded: this.annotations.telemetryChunksLoaded
```

#### 98. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L3479-L3493` → after: `L1759-L1760`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R1759) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L1759-L1760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/314.js#L1759-L1760) · [Before (L3479-L3493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/314.js#L3479-L3493)

```diff
-     }
- 
-     function BB(ee, Me) {
-       const {
-         doc: Pe,
-         mirror: Be,
-         skipChild: fe = !1,
-         hackCss: Ee = !0,
-         afterAppend: Ne,
-         cache: Qe
-       } = Me;
-       if (Be.has(ee.id)) {
-         const Me = Be.EEe(ee.id),
-           Pe = Be.getMeta(Me);
-         if (Ue = ee, (ge = Pe) && Ue && ge.type === Ue.type && (ge.type === Fe.Document ? ge.compatMode === Ue.compatMode : ge.type === Fe.DocumentType ? ge.name === Ue.name && ge.publicId === Ue.publicId && ge.systemId === Ue.systemId : ge.type === Fe.Comment || ge.type === Fe.T … [truncated]
+       getPositionMs() {
+         return this.timeline.toPosition(this.clock.timeMs())
```

#### 99. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L3495-L3578` → after: `L1762-L1763`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R1762) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L1762-L1763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/314.js#L1762-L1763) · [Before (L3495-L3578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/314.js#L3495-L3578)

```diff
-       var ge, Ue;
-       let Ke = PB(ee, {
-         doc: Pe,
-         hackCss: Ee,
-         cache: Qe
-       });
-       if (!Ke) return null;
-       if (ee.rootId && Be.EEe(ee.rootId) !== Pe && Be.replace(ee.rootId, Pe), ee.type === Fe.Document && (Pe.close(), Pe.open(), "BackCompat" === ee.compatMode && ee.childNodes && ee.childNodes[0].type !== Fe.DocumentType && (ee.childNodes[0].type === Fe.Element && "xmlns" in ee. … [truncated]
-         for (const ke of ee.childNodes) {
-           const Me = BB(ke, {
-             doc: Pe,
-             mirror: Be,
-             skipChild: !1,
-             hackCss: Ee,
-             afterAppend: Ne,
-             cache: Qe
- ... (68 more removed lines; see GitHub link above)
+       getSyncStats() {
+         return this.videoLayer.getSyncStats()
```

#### 100. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L3580-L3583` → after: `L1765-L1766`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R1765) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L1765-L1766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/314.js#L1765-L1766) · [Before (L3580-L3583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/314.js#L3580-L3583)

```diff
-       getId(ee) {
-         var Me;
-         if (!ee) return -1;
-         return (null == (Me = this.getMeta(ee)) ? void 0 : Me.id) ?? -1
+       resetSyncStats() {
+         this.videoLayer.resetSyncStats()
```

#### 101. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L3585-L3586` → after: `L1768-L1769`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R1768) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L1768-L1769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/314.js#L1768-L1769) · [Before (L3585-L3586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/314.js#L3585-L3586)

```diff
-       EEe(ee) {
-         return this.idNodeMap.get(ee) || null
+       play() {
+         this.ended && this.seekToTime(this.timeline.startMs), this.clock.play(), this.syncDom(), this.emit()
```

#### 102. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L3588-L3589` → after: `L1771-L1772`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R1771) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L1771-L1772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/314.js#L1771-L1772) · [Before (L3588-L3589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/314.js#L3588-L3589)

```diff
-       getIds() {
-         return Array.from(this.idNodeMap.keys())
+       pause() {
+         this.clock.pause(), this.syncDom(), this.emit()
```

#### 103. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L3591-L3592` → after: `L1774-L1775`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R1774) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L1774-L1775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/314.js#L1774-L1775) · [Before (L3591-L3592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/314.js#L3591-L3592)

```diff
-       getMeta(ee) {
-         return this.nodeMetaMap.get(ee) || null
+       togglePlay() {
+         this.clock.playing ? this.pause() : this.play()
```

#### 104. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L3594-L3596` → after: `L1777-L1778`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R1777) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L1777-L1778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/314.js#L1777-L1778) · [Before (L3594-L3596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/314.js#L3594-L3596)

```diff
-       removeNodeFromMap(ee) {
-         const Me = this.getId(ee);
-         this.idNodeMap.delete(Me), ee.childNodes && ee.childNodes.forEach((ee => this.removeNodeFromMap(ee)))
+       seekToPosition(rr) {
+         this.seekToTime(this.timeline.toTime(rr))
```

#### 105. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L3598-L3599` → after: `L1780-L1781`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R1780) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L1780-L1781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/314.js#L1780-L1781) · [Before (L3598-L3599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/314.js#L3598-L3599)

```diff
-       has(ee) {
-         return this.idNodeMap.has(ee)
+       seekBy(rr) {
+         this.seekToPosition(this.timeline.toPosition(this.clock.timeMs()) + rr)
```

#### 106. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L3601-L3602` → after: `L1783-L1784`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R1783) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L1783-L1784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/314.js#L1783-L1784) · [Before (L3601-L3602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/314.js#L3601-L3602)

```diff
-       hasNode(ee) {
-         return this.nodeMetaMap.has(ee)
+       stepFrame(rr) {
+         this.clock.pause(), this.seekBy(rr * Kt * 1e3)
```

#### 107. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L3604-L3606` → after: `L1786-L1788`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R1786) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L1786-L1788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/314.js#L1786-L1788) · [Before (L3604-L3606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/314.js#L3604-L3606)

```diff
-       add(ee, Me) {
-         const Pe = Me.id;
-         this.idNodeMap.set(Pe, ee), this.nodeMetaMap.set(ee, Me)
+       setSpeed(rr) {
+         var Lr;
+         this.clock.setSpeed(rr), null === (Lr = this.domLayer) || void 0 === Lr || Lr.setSpeed(rr), this.emit()
```

#### 108. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L3608-L3614` → after: `L1790-L1791`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R1790) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L1790-L1791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/314.js#L1790-L1791) · [Before (L3608-L3614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/314.js#L3608-L3614)

```diff
-       replace(ee, Me) {
-         const Pe = this.EEe(ee);
-         if (Pe) {
-           const ee = this.nodeMetaMap.get(Pe);
-           ee && this.nodeMetaMap.set(Me, ee)
-         }
-         this.idNodeMap.set(ee, Me)
+       setSkipInactive(rr) {
+         this.skipInactive = rr, this.emit()
```

#### 109. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L3616-L3617` → after: `L1793-L1796`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R1793) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L1793-L1796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/314.js#L1793-L1796) · [Before (L3616-L3617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/314.js#L3616-L3617)

```diff
-       reset() {
-         this.idNodeMap = new Map, this.nodeMetaMap = new WeakMap
+       goToChapter(rr) {
+         const Lr = this.clock.timeMs(),
+           tr = 1 === rr ? this.chapters.find((rr => rr.startMs > Lr + 500)) : this.chapters.findLast((rr => rr.startMs < Lr - 2e3));
+         void 0 !== tr && this.seekToTime(tr.startMs)
```

#### 110. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L3619-L3620` → after: `L1798-L1832`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R1798) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L1798-L1832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/314.js#L1798-L1832) · [Before (L3619-L3620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/314.js#L3619-L3620)

```diff
-     };
- 
+       destroy() {
+         var rr;
+         cancelAnimationFrame(this.frame), this.urlRefresher.destroy(), this.annotations.destroy(), null === (rr = this.domLayer) || void 0 === rr || rr.destroy(), this.videoLayer.destroy(), this.stage.destroy(), this.listeners.clear()
+       }
+       getNotice(rr) {
+         return this.annotations.isHiddenAt(rr) ? "tabHidden" : this.videoLayer.failedAt(rr) && !this.urlRefresher.refreshing ? "videoFailed" : null !== this.domLayer || this.videoLayer.visible ? this.annotations.isVideoGapAt(rr) ? "videoGap" : null : "nothingToShow"
+       }
+       applySkips() {
+         var rr;
+         if (!this.clock.playing) return;
+         const Lr = this.clock.timeMs(),
+           tr = this.timeline.nextPlayableTime(Lr);
+         if (null === tr) return this.clock.pause(), this.clock.seek(this.timeline.endMs), this.ended = !0, this.syncDom(), void this.emit();
+         const pr = this.skipInactive ? this.annotations.inactiveRanges.find((rr => tr >= rr.startMs && tr < rr.endMs - 500)) : void 0,
+           sr = null !== (rr = null === pr || void 0 === pr ? void 0 : pr.endMs) && void 0 !== rr ? rr : tr;
+         sr !== Lr && this.seekToTime(sr)
+ ... (19 more added lines; see GitHub link above)
```

#### 111. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L3622` → after: `L1834-L1842`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R1834) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L1834-L1842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/314.js#L1834-L1842) · [Before (L3622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/314.js#L3622)

```diff
-       return ee && ee.__esModule && Object.prototype.hasOwnProperty.call(ee, "default") ? ee.default : ee
+       let {
+         label: Lr,
+         QS: tr,
+         wide: pr = !1
+       } = rr;
+       return (0, er.jsx)("span", {
+         className: `brv-key${tr?" brv-key-held":""}${pr?" brv-key-wide":""}`,
+         children: Lr
+       })
```

#### 112. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L3626-L3630` → after: `L1856-L1902`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R1856) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L1856-L1902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/314.js#L1856-L1902) · [Before (L3626-L3630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/314.js#L3626-L3630)

```diff
-       if (ee.__esModule) return ee;
-       var Me = ee.default;
-       if ("function" == typeof Me) {
-         var Pe = function ee() {
-           return this instanceof ee ? Reflect.construct(Me, arguments, this.constructor) : Me.apply(this, arguments)
+       const [Lr, tr] = (0, pr.useState)({
+         bits: 0,
+         presses: []
+       });
+       return (0, pr.useEffect)((() => {
+         let Lr = 0,
+           pr = "";
+         const sr = () => {
+           Lr = requestAnimationFrame(sr);
+           const Kr = rr.timeline.toTime(rr.getPositionMs()),
+             {
+               actions: Cr,
+               keys: br
+             } = rr.input,
+             yr = function(rr, Lr) {
+               const tr = Sr(rr, Lr);
+ ... (31 more added lines; see GitHub link above)
```

#### 113. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L3632-L3644` → after: `L1904-L1982`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R1904) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L1904-L1982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/314.js#L1904-L1982) · [Before (L3632-L3644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/314.js#L3632-L3644)

```diff
-         Pe.prototype = Me.prototype
-       } else Pe = {};
-       return Object.defineProperty(Pe, "__esModule", {
-         value: !0
-       }), Object.keys(ee).forEach((function(Me) {
-         var Be = Object.getOwnPropertyDescriptor(ee, Me);
-         Object.defineProperty(Pe, Me, Be.get ? Be : {
-           enumerable: !0,
-           get: function() {
-             return ee[Me]
-           }
-         })
-       })), Pe
+         return sr(), () => {
+           cancelAnimationFrame(Lr)
+         }
+       }), [rr]), Lr
+     }
+ 
+     function qt(rr) {
+       let {
+         controller: Lr,
+         labels: tr
+       } = rr;
+       const {
+         bits: pr,
+         presses: sr
+       } = yt(Lr), Kr = rr => function(rr, Lr) {
+         return 0 !== (rr & 1 << Cr.indexOf(Lr))
+ ... (63 more added lines; see GitHub link above)
```

#### 114. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L3646-L3647` → after: `L1984-L2000`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R1984) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L1984-L2000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/314.js#L1984-L2000) · [Before (L3646-L3647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/314.js#L3646-L3647)

```diff
-     var kB, iB = {
-       exports: {}
+     const Bt = {
+       play: "Play (space)",
+       pause: "Pause (space)",
+       speed: "Playback speed",
+       skipInactive: "Skip idle",
+       fullscreen: "Fullscreen (F)",
+       tabHidden: "They switched to another tab.",
+       videoFailed: "The video couldn't load.",
+       nothingToShow: "Nothing was recorded here.",
+       videoGap: "The game's video wasn't recorded here.",
+       error: "Error",
+       graphicsCrash: "The game's graphics crashed",
+       death: "Died",
+       fps: rr => `${rr} FPS`,
+       keys: "Keys",
+       unboundKey: rr => `${rr} does nothing here`,
+ ... (1 more added lines; see GitHub link above)
```

#### 115. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L3650-L3684` → after: `L2003-L2013`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R2003) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L2003-L2013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/314.js#L2003-L2013) · [Before (L3650-L3684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/314.js#L3650-L3684)

```diff
-     function dB() {
-       if (kB) return iB.exports;
-       kB = 1;
-       var ee = String,
-         Me = function() {
-           return {
-             isColorSupported: !1,
-             reset: ee,
-             bold: ee,
-             dim: ee,
-             italic: ee,
-             underline: ee,
-             inverse: ee,
-             hidden: ee,
-             strikethrough: ee,
-             black: ee,
- ... (19 more removed lines; see GitHub link above)
+     function et(rr) {
+       let {
+         path: Lr
+       } = rr;
+       return (0, er.jsx)("svg", {
+         viewBox: "0 0 24 24",
+         "aria-hidden": !0,
+         children: (0, er.jsx)("path", {
+           d: Lr
+         })
+       })
```

#### 116. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L3686-L3692` → after: `L2015-L2019`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R2015) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L2015-L2019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/314.js#L2015-L2019) · [Before (L3686-L3692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/314.js#L3686-L3692)

```diff
-     const mB = KB(Object.freeze(Object.defineProperty({
-       __proto__: null,
-       default: {}
-     }, Symbol.toStringTag, {
-       value: "Module"
-     })));
-     var OB, RB;
+     const Zt = {
+       play: "M7 4v16l13-8z",
+       pause: "M6 4h4v16H6zm8 0h4v16h-4z",
+       fullscreen: "M4 4h6v2H6v4H4zm10 0h6v6h-2V6h-4zM4 14h2v4h4v2H4zm14 0h2v6h-6v-2h4z"
+     };
```

#### 117. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L3694-L3737` → after: `L2021-L2034`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R2021) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L2021-L2034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/314.js#L2021-L2034) · [Before (L3694-L3737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/314.js#L3694-L3737)

```diff
-     function uB() {
-       if (RB) return OB;
-       RB = 1;
-       let ee = dB(),
-         Me = mB;
-       class Pe extends Error {
-         constructor(ee, Me, Be, fe, Ee, Ne) {
-           super(ee), this.name = "CssSyntaxError", this.reason = ee, Ee && (this.file = Ee), fe && (this.source = fe), Ne && (this.plugin = Ne), "undefined" !== typeof Me && "undefined" !== typeof Be && ("number" === typeof Me ? (this.line = Me, this.column = Be) : (this.line = M … [truncated]
-         }
-         setMessage() {
-           this.message = this.plugin ? this.plugin + ": " : "", this.message += this.file ? this.file : "<css input>", "undefined" !== typeof this.line && (this.message += ":" + this.line + ":" + this.column), this.message += ": " + this.reason
-         }
-         showSourceCode(Pe) {
-           if (!this.source) return "";
-           let Be = this.source;
-           null == Pe && (Pe = ee.isColorSupported), Me && Pe && (Be = Me(Be));
- ... (28 more removed lines; see GitHub link above)
+     function vt(rr) {
+       let {
+         label: Lr,
+         onClick: tr,
+         children: pr
+       } = rr;
+       return (0, er.jsx)("button", {
+         type: "button",
+         className: "brv-button",
+         title: Lr,
+         "aria-label": Lr,
+         onClick: tr,
+         children: pr
+       })
```

#### 118. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L3741-L3742` → after: `L2037-L2041`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R2037) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L2037-L2041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/314.js#L2037-L2041) · [Before (L3741-L3742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/314.js#L3741-L3742)

```diff
-     function If() {
-       return ZB || (ZB = 1, rf.isClean = Symbol("isClean"), rf.my = Symbol("my")), rf
+     function wt(rr) {
+       if (!document.fullscreenEnabled) return;
+       (document.fullscreenElement === rr ? document.exitFullscreen() : rr.requestFullscreen()).catch((rr => {
+         console.warn("Couldn't toggle fullscreen.", rr)
+       }))
```

#### 119. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L3745-L3760` → after: `L2044-L2062`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R2044) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L2044-L2062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/314.js#L2044-L2062) · [Before (L3745-L3760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/314.js#L3745-L3760)

```diff
-     function Df() {
-       if (rB) return SB;
-       rB = 1;
-       const ee = {
-         after: "\n",
-         beforeClose: "\n",
-         beforeComment: "\n",
-         beforeDecl: "\n",
-         beforeOpen: " ",
-         beforeRule: "\n",
-         colon: ": ",
-         commentLeft: " ",
-         commentRight: " ",
-         emptyBody: "",
-         indent: "    ",
-         semicolon: !1
+     function xt(rr) {
+       let {
+         data: Lr,
+         className: tr,
+         autoPlay: sr = !1,
+         options: Kr,
+         labels: Cr = Bt,
+         onController: br
+       } = rr;
+       const kr = (0, pr.useRef)(null),
+         Sr = (0, pr.useRef)(null),
+         Rr = (0, pr.useRef)(Kr);
+       Rr.current = Kr;
+       const Nr = (0, pr.useRef)(sr);
+       Nr.current = sr;
+       const yr = (0, pr.useRef)(br);
+ ... (3 more added lines; see GitHub link above)
```

#### 120. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L3762-L3832` → after: `L2064-L2075`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R2064) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L2064-L2075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/314.js#L2064-L2075) · [Before (L3762-L3832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/314.js#L3762-L3832)

```diff
-       class Me {
-         constructor(ee) {
-           this.builder = ee
-         }
-         atrule(ee, Me) {
-           let Pe = "@" + ee.name,
-             Be = ee.params ? this.rawValue(ee, "params") : "";
-           if ("undefined" !== typeof ee.raws.afterName ? Pe += ee.raws.afterName : Be && (Pe += " "), ee.nodes) this.block(ee, Pe + Be);
-           else {
-             let fe = (ee.raws.between || "") + (Me ? ";" : "");
-             this.builder(Pe + Be + fe, ee)
-           }
-         }
-         beforeAfter(ee, Me) {
-           let Pe;
-           Pe = "decl" === ee.type ? this.raw(ee, null, "beforeDecl") : "comment" === ee.type ? this.raw(ee, null, "beforeComment") : "before" === Me ? this.raw(ee, null, "beforeRule") : this.raw(ee, null, "beforeClose");
- ... (55 more removed lines; see GitHub link above)
+       (0, pr.useEffect)((() => {
+         var rr;
+         ! function(rr) {
+           if (null !== rr.getElementById(OL)) return;
+           const Lr = rr.createElement("style");
+           Lr.id = OL, Lr.textContent = dL, rr.head.appendChild(Lr)
+         }(document);
+         const tr = new bt(kr.current, Lr, Rr.current),
+           pr = tr.subscribe(Zr);
+         return Br(tr), null === (rr = yr.current) || void 0 === rr || rr.call(yr, tr), Nr.current && tr.play(), Sr.current.focus({
+           preventScroll: !0
+         }), () => {
```

#### 121. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L3834-L3885` → after: `L2077-L2150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R2077) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L2077-L2150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/314.js#L2077-L2150) · [Before (L3834-L3885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/314.js#L3834-L3885)

```diff
-           return "undefined" === typeof fe && (fe = ee[Be]), Ne.rawCache[Be] = fe, fe
-         }
-         rawBeforeClose(ee) {
-           let Me;
-           return ee.walk((ee => {
-             if (ee.nodes && ee.nodes.length > 0 && "undefined" !== typeof ee.raws.after) return Me = ee.raws.after, Me.includes("\n") && (Me = Me.replace(/[^\n]+$/, "")), !1
-           })), Me && (Me = Me.replace(/\S/g, "")), Me
-         }
-         rawBeforeComment(ee, Me) {
-           let Pe;
-           return ee.walkComments((ee => {
-             if ("undefined" !== typeof ee.raws.before) return Pe = ee.raws.before, Pe.includes("\n") && (Pe = Pe.replace(/[^\n]+$/, "")), !1
-           })), "undefined" === typeof Pe ? Pe = this.raw(Me, null, "beforeDecl") : Pe && (Pe = Pe.replace(/\S/g, "")), Pe
-         }
-         rawBeforeDecl(ee, Me) {
-           let Pe;
- ... (36 more removed lines; see GitHub link above)
+           pr(), tr.destroy(), null === (rr = yr.current) || void 0 === rr || rr.call(yr, null)
+         }
+       }), [Lr]);
+       const cr = null !== qr && qr.input.inputRecorded,
+         lr = null === qr || null === ar ? void 0 : qr.chapters.findLast((rr => qr.timeline.toPosition(rr.startMs) <= ar.positionMs));
+       return (0, er.jsxs)("div", {
+         ref: Sr,
+         className: void 0 === tr ? "brv-player" : `brv-player ${tr}`,
+         tabIndex: 0,
+         onKeyDown: rr => {
+           if (rr.target instanceof HTMLSelectElement) return;
+           if (" " === rr.key && rr.target !== rr.currentTarget && rr.target instanceof HTMLButtonElement) return;
+           const Lr = function(rr) {
+             let {
+               key: Lr,
+               shiftKey: tr,
+ ... (58 more added lines; see GitHub link above)
```

#### 122. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L3887-L3922` → after: `L2152-L2276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R2152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L2152-L2276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/314.js#L2152-L2276) · [Before (L3887-L3922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/314.js#L3887-L3922)

```diff
-           })), Me
-         }
-         rawSemicolon(ee) {
-           let Me;
-           return ee.walk((ee => {
-             if (ee.nodes && ee.nodes.length && "decl" === ee.last.type && (Me = ee.raws.semicolon, "undefined" !== typeof Me)) return !1
-           })), Me
-         }
-         rawValue(ee, Me) {
-           let Pe = ee[Me],
-             Be = ee.raws[Me];
-           return Be && Be.value === Pe ? Be.raw : Pe
-         }
-         root(ee) {
-           this.body(ee), ee.raws.after && this.builder(ee.raws.after)
-         }
- ... (20 more removed lines; see GitHub link above)
+           }(rr);
+           null !== Lr && null !== qr && null !== ar && (rr.preventDefault(), function(rr, Lr, tr, pr) {
+             switch (Lr.type) {
+               case "togglePlay":
+                 rr.togglePlay();
+                 break;
+               case "seekBy":
+                 rr.seekBy(Lr.deltaMs);
+                 break;
+               case "stepFrame":
+                 rr.stepFrame(Lr.direction);
+                 break;
+               case "setSpeed":
+                 rr.setSpeed(Lr.speed);
+                 break;
+               case "chapter":
+ ... (109 more added lines; see GitHub link above)
```

#### 123. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L3925-L3927` → after: `L2281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R2281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L2281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/314.js#L2281) · [Before (L3925-L3927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/314.js#L3925-L3927)

```diff
-     function vf() {
-       if (vB) return bB;
-       vB = 1;
+     function ct(rr) {
```

#### 124. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L3929-L4093` → after: `L2283-L2315`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R2283) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L2283-L2315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/314.js#L2283-L2315) · [Before (L3929-L4093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/314.js#L3929-L4093)

```diff
-         isClean: ee,
-         my: Me
-       } = If(), Pe = uB(), Be = Df(), fe = bf();
- 
-       function Ee(ee, Me) {
-         let Pe = new ee.constructor;
-         for (let Be in ee) {
-           if (!Object.prototype.hasOwnProperty.call(ee, Be)) continue;
-           if ("proxyCache" === Be) continue;
-           let fe = ee[Be],
-             Ne = typeof fe;
-           "parent" === Be && "object" === Ne ? Me && (Pe[Be] = Me) : "source" === Be ? Pe[Be] = fe : Array.isArray(fe) ? Pe[Be] = fe.map((ee => Ee(ee, Pe))) : ("object" === Ne && null !== fe && (fe = Ee(fe)), Pe[Be] = fe)
-         }
-         return Pe
-       }
-       class Ne {
- ... (149 more removed lines; see GitHub link above)
+         gameAnalyticsId: Lr,
+         recordingId: tr,
+         userContext: sr,
+         autoPlay: Kr
+       } = rr;
+       const {
+         t: Cr
+       } = (0, lr.z)(), [br, kr] = (0, pr.useState)({
+         status: "loading"
+       }), [Sr, Rr] = (0, pr.useState)(0), Nr = (0, pr.useMemo)((() => function(rr) {
+         return {
+           play: rr("studio:replayPlay"),
+           pause: rr("studio:replayPause"),
+           speed: rr("studio:replaySpeed"),
+           skipInactive: rr("studio:replaySkipIdle"),
+           fullscreen: rr("studio:replayFullscreen"),
+ ... (17 more added lines; see GitHub link above)
```

#### 125. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L4095-L4098` → after: `L2317-L2327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R2317) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L2317-L2327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/314.js#L2317-L2327) · [Before (L4095-L4098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/314.js#L4095-L4098)

```diff
-         root() {
-           let ee = this;
-           for (; ee.parent && "document" !== ee.parent.type;) ee = ee.parent;
-           return ee
+       }(Cr)), [Cr]), yr = (0, pr.useMemo)((() => ({
+         resourceHosts: gt,
+         loadTelemetryChunk: Yr.D,
+         refreshUrls: async () => (0, Yr.u)(await jt.d.getReplay(sr, Lr, tr)),
+         segmentUrls: {
+           load: async rr => (await jt.d.getReplaySegmentUrls(sr, Lr, tr, rr, [])).videoSegments,
+           maxSequences: ir.d
+         },
+         telemetryUrls: {
+           load: async rr => (await jt.d.getReplaySegmentUrls(sr, Lr, tr, [], rr)).telemetrySegments,
+           maxSequences: ir.i
```

#### 126. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L4100-L4118` → after: `L2329-L2354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R2329) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L2329-L2354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/314.js#L2329-L2354) · [Before (L4100-L4118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/314.js#L4100-L4118)

```diff
-         toJSON(ee, Me) {
-           let Pe = {},
-             Be = null == Me;
-           Me = Me || new Map;
-           let fe = 0;
-           for (let Ee in this) {
-             if (!Object.prototype.hasOwnProperty.call(this, Ee)) continue;
-             if ("parent" === Ee || "proxyCache" === Ee) continue;
-             let ee = this[Ee];
-             if (Array.isArray(ee)) Pe[Ee] = ee.map((ee => "object" === typeof ee && ee.toJSON ? ee.toJSON(null, Me) : ee));
-             else if ("object" === typeof ee && ee.toJSON) Pe[Ee] = ee.toJSON(null, Me);
-             else if ("source" === Ee) {
-               let Be = Me.get(ee.input);
-               null == Be && (Be = fe, Me.set(ee.input, fe), fe++), Pe[Ee] = {
-                 end: ee.end,
-                 inputId: Be,
- ... (3 more removed lines; see GitHub link above)
+       })), [Lr, tr]);
+       return (0, pr.useEffect)((() => {
+         let rr = !1;
+         return kr({
+           status: "loading"
+         }), (0, Yr.F)({
+           getReplay: () => jt.d.getReplay(sr, Lr, tr),
+           loadDomEvents: Yr.A,
+           onPreparing: () => {
+             kr({
+               status: "preparing"
+             })
+           },
+           wait: rr => new Promise((Lr => {
+             setTimeout(Lr, rr)
+           })),
+ ... (10 more added lines; see GitHub link above)
```

#### 127. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L4120-L4144` → after: `L2356-L2384`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R2356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L2356-L2384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/314.js#L2356-L2384) · [Before (L4120-L4144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/314.js#L4120-L4144)

```diff
-           return Be && (Pe.inputs = [...Me.keys()].map((ee => ee.toJSON()))), Pe
-         }
-         toProxy() {
-           return this.proxyCache || (this.proxyCache = new Proxy(this, this.getProxyProcessor())), this.proxyCache
-         }
-         toString() {
-           let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : fe;
-           ee.stringify && (ee = ee.stringify);
-           let Me = "";
-           return ee(this, (ee => {
-             Me += ee
-           })), Me
-         }
-         warn(ee, Me, Pe) {
-           let Be = {
-             node: this
- ... (9 more removed lines; see GitHub link above)
+         })).catch((Lr => {
+           console.error("Failed to load studio replay", Lr), rr || kr({
+             status: "error",
+             message: (0, Yr.o)(Lr, Cr("studio:replayLoadFailed"))
+           })
+         })), () => {
+           rr = !0
+         }
+       }), [Lr, tr, Sr]), "loading" === br.status ? (0, er.jsx)("div", {
+         className: "StudioReplaysMessage",
+         children: (0, er.jsx)(ur.e, {})
+       }) : "preparing" === br.status ? (0, er.jsxs)("div", {
+         className: "StudioReplaysMessage",
+         children: [(0, er.jsx)(ur.e, {}), Cr("studio:replayPreparing")]
+       }) : "error" === br.status ? (0, er.jsxs)("div", {
+         className: "StudioReplaysMessage",
+ ... (13 more added lines; see GitHub link above)
```
