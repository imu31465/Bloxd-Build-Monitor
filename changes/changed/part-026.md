# Changed — Bundle Modifications Report (Part 026 / 085)

- **Updated at**: `2026-12-09T00:35 JST`
- **Part**: `26 / 85` (**311** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 025](part-025.md) · [Part 027 →](part-027.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/329.js` (c6caxy.bad429cd → i61msn.7a9e44af · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/329.js` (89 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbe)

#### 17. `bundles/preprod.bloxd.io/chunks/js/329.js` (Changed code · before: `L69-L70` → after: `L84-L85`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbeR84) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbe) · [After (L84-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/329.js#L84-L85) · [Before (L69-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/329.js#L69-L70)

```diff
-         set cameraColorGradingTexture(bb) {
-           this._imageProcessingConfiguration.colorGradingTexture = bb
+         get excludeWithLayerMask() {
+           return this._excludeWithLayerMask
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/329.js` (Changed code · before: `L72-L73` → after: `L87-L88`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbeR87) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbe) · [After (L87-L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/329.js#L87-L88) · [Before (L72-L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/329.js#L72-L73)

```diff
-         get cameraColorCurves() {
-           return this._imageProcessingConfiguration.colorCurves
+         set excludeWithLayerMask(PP) {
+           this._excludeWithLayerMask = PP, this._resyncMeshes()
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/329.js` (Changed code · before: `L75-L76` → after: `L90-L91`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbeR90) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbe) · [After (L90-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/329.js#L90-L91) · [Before (L75-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/329.js#L75-L76)

```diff
-         set cameraColorCurves(bb) {
-           this._imageProcessingConfiguration.colorCurves = bb
+         get includeOnlyWithLayerMask() {
+           return this._includeOnlyWithLayerMask
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/329.js` (Changed code · before: `L78-L91` → after: `L93-L94`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbeR93) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbe) · [After (L93-L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/329.js#L93-L94) · [Before (L78-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/329.js#L78-L91)

```diff
-       }
-     }
-   },
-   44465: (bb, Lb, Qb) => {
-     Qb.d(Lb, {
-       c: () => Hb,
-       g: () => Vb
-     });
-     var Yb = Qb(44473);
- 
-     function Vb(bb) {
-       return class extends bb {
-         constructor() {
-           super(...arguments), this.IMAGEPROCESSING = !1, this.WHITEBALANCE = !1, this.VIGNETTE = !1, this.VIGNETTEBLENDMODEMULTIPLY = !1, this.VIGNETTEBLENDMODEOPAQUE = !1, this.TONEMAPPING = 0, this.CONTRAST = !1, this.COLORCURVES = !1, this.COLORGRADING = !1, this.COLORGRADING … [truncated]
+         set includeOnlyWithLayerMask(PP) {
+           this._includeOnlyWithLayerMask = PP, this._resyncMeshes()
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/329.js` (Changed code · before: `L93-L134` → after: `L96-L97`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbeR96) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbe) · [After (L96-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/329.js#L96-L97) · [Before (L93-L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/329.js#L93-L134)

```diff
-       }
-     }
-     class Hb extends Yb.d {
-       constructor() {
-         super(), this.IMAGEPROCESSING = !1, this.WHITEBALANCE = !1, this.VIGNETTE = !1, this.VIGNETTEBLENDMODEMULTIPLY = !1, this.VIGNETTEBLENDMODEOPAQUE = !1, this.TONEMAPPING = 0, this.CONTRAST = !1, this.COLORCURVES = !1, this.COLORGRADING = !1, this.COLORGRADING3D = !1, this. … [truncated]
-       }
-     }
-   },
-   44554: (bb, Lb, Qb) => {
-     Qb.d(Lb, {
-       b: () => Fb
-     });
-     var Yb = Qb(44185),
-       Vb = Qb(44475),
-       Hb = Qb(44189),
-       Sb = Qb(44538),
- ... (26 more removed lines; see GitHub link above)
+         get lightmapMode() {
+           return this._lightmapMode
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/329.js` (Changed code · before: `L136-L137` → after: `L99-L100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbeR99) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbe) · [After (L99-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/329.js#L99-L100) · [Before (L136-L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/329.js#L136-L137)

```diff
-         set texture(bb) {
-           (0, Yb.g)(this, Lb, bb, "f")
+         set lightmapMode(PP) {
+           this._lightmapMode !== PP && (this._lightmapMode = PP, this._markMeshesAsLightDirty())
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/329.js` (Changed code · before: `L139-L140` → after: `L102-L103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbeR102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbe) · [After (L102-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/329.js#L102-L103) · [Before (L139-L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/329.js#L139-L140)

```diff
-         get normalBlendMethod() {
-           return (0, Yb.e)(this, Qb, "f")
+         getViewMatrix(PP) {
+           return null
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/329.js` (Changed code · before: `L142-L143` → after: `L105-L106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbeR105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbe) · [After (L105-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/329.js#L105-L106) · [Before (L142-L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/329.js#L142-L143)

```diff
-         set normalBlendMethod(bb) {
-           (0, Yb.g)(this, Qb, bb, "f")
+         getProjectionMatrix(PP, JP) {
+           return null
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/329.js` (Changed code · before: `L145-L146` → after: `L108-L109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbeR108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbe) · [After (L108-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/329.js#L108-L109) · [Before (L145-L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/329.js#L145-L146)

```diff
-         get isEnabled() {
-           return (0, Yb.e)(this, rb, "f")
+         constructor(RP, fP, sP) {
+           super(RP, fP, !1), this.diffuse = ((0, AP.l)(this, aP), (0, AP.l)(this, YP, new SP.c(1, 1, 1))), this.specular = ((0, AP.l)(this, iP), (0, AP.l)(this, WP, new SP.c(1, 1, 1))), this.falloffType = ((0, AP.l)(this, mP), (0, AP.l)(this, OP, PP.FALLOFF_DEFAULT)), this.intens … [truncated]
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/329.js` (Changed code · before: `L148-L149` → after: `L111-L112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbeR111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbe) · [After (L111-L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/329.js#L111-L112) · [Before (L148-L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/329.js#L148-L149)

```diff
-         set isEnabled(bb) {
-           (0, Yb.g)(this, rb, bb, "f")
+         transferTexturesToEffect(PP, JP) {
+           return this
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/329.js` (Changed code · before: `L151-L152` → after: `L114-L127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbeR114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbe) · [After (L114-L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/329.js#L114-L127) · [Before (L151-L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/329.js#L151-L152)

```diff
-         _markAllSubMeshesAsTexturesDirty() {
-           this._enable(this._isEnabled), this._internalMarkAllSubMeshesAsTexturesDirty()
+         _bindLight(PP, JP, RP, AP) {
+           let fP = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4];
+           const sP = PP.toString();
+           let GP = !1;
+           if (this._uniformBuffer.bindToEffect(RP, "Light" + sP), this._renderId !== JP.getRenderId() || this._lastUseSpecular !== AP || !this._uniformBuffer.useUbo) {
+             this._renderId = JP.getRenderId(), this._lastUseSpecular = AP;
+             const PP = this.getScaledIntensity();
+             this.transferToEffect(RP, sP), this.diffuse.scaleToRef(PP, SP.i.Color3[0]), this._uniformBuffer.updateColor4("vLightDiffuse", SP.i.Color3[0], this.range, sP), AP && (this.specular.scaleToRef(PP, SP.i.Color3[1]), this._uniformBuffer.updateColor4("vLightSpecular", SP.i. … [truncated]
+           }
+           if (this.transferTexturesToEffect(RP, sP), JP.shadowsEnabled && this.shadowEnabled && fP) {
+             const PP = this.getShadowGenerator(JP.activeCamera) ?? this.getShadowGenerator();
+             PP && (PP.bindShadowLight(sP, RP), GP = !0)
+           }
+           GP ? this._uniformBuffer.update() : this._uniformBuffer.bindUniformBuffer()
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/329.js` (Changed code · before: `L154-L155` → after: `L129-L130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbeR129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbe) · [After (L129-L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/329.js#L129-L130) · [Before (L154-L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/329.js#L154-L155)

```diff
-         isCompatible() {
-           return !0
+         getClassName() {
+           return "Light"
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/329.js` (Changed code · before: `L157-L159` → after: `L132-L136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbeR132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbe) · [After (L132-L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/329.js#L132-L136) · [Before (L157-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/329.js#L157-L159)

```diff
-         constructor(bb) {
-           let Hb = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
-           super(bb, "DetailMap", 140, new Ab, Hb), this._texture = null, Lb.set(this, (0, Yb.l)(this, ab, void 0)), this.diffuseBlendLevel = ((0, Yb.l)(this, lb), (0, Yb.l)(this, Nb, 1)), this.roughnessBlendLevel = ((0, Yb.l)(this, sb), (0, Yb.l)(this, xb, 1)), this.bumpLevel = ( … [truncated]
+         toString(PP) {
+           let JP = "Name: " + this.name;
+           if (JP += ", type: " + ["Point", "Directional", "Spot", "Hemispheric", "Clustered"][this.getTypeID()], this.animations)
+             for (let RP = 0; RP < this.animations.length; RP++) JP += ", animation[0]: " + this.animations[RP].toString(PP);
+           return JP
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/329.js` (Changed code · before: `L161-L162` → after: `L138-L139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbeR138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbe) · [After (L138-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/329.js#L138-L139) · [Before (L161-L162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/329.js#L161-L162)

```diff
-         isReadyForSubMesh(bb, Lb, Qb) {
-           return !this._isEnabled || !(bb._areTexturesDirty && Lb.texturesEnabled && Qb.getCaps().standardDerivatives && this._texture && Sb.c.DetailTextureEnabled && !this._texture.isReady())
+         _syncParentEnabledState() {
+           super._syncParentEnabledState(), this.qm() || this._resyncMeshes()
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/329.js` (Changed code · before: `L164-L169` → after: `L141-L142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbeR141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbe) · [After (L141-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/329.js#L141-L142) · [Before (L164-L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/329.js#L164-L169)

```diff
-         prepareDefines(bb, Lb) {
-           if (this._isEnabled) {
-             bb.DETAIL_NORMALBLENDMETHOD = this._normalBlendMethod;
-             const Qb = Lb.MG();
-             bb._areTexturesDirty && (Qb.getCaps().standardDerivatives && this._texture && Sb.c.DetailTextureEnabled && this._isEnabled ? ((0, mb.db)(this._texture, bb, "DETAIL"), bb.DETAIL_NORMALBLENDMETHOD = this._normalBlendMethod) : bb.DETAIL = !1)
-           } else bb.DETAIL = !1
+         lD(PP) {
+           super.lD(PP), this._resyncMeshes()
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/329.js` (Changed code · before: `L171-L174` → after: `L144-L146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbeR144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbe) · [After (L144-L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/329.js#L144-L146) · [Before (L171-L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/329.js#L171-L174)

```diff
-         bindForSubMesh(bb, Lb) {
-           if (!this._isEnabled) return;
-           const Qb = this._material.isFrozen;
-           bb.useUbo && Qb && bb.isSync || this._texture && Sb.c.DetailTextureEnabled && (bb.updateFloat4("vDetailInfos", this._texture.coordinatesIndex, this.diffuseBlendLevel, this.bumpLevel, this.roughnessBlendLevel), (0, mb.B)(this._texture, bb, "detail")), Lb.texturesEnabled  … [truncated]
+         getShadowGenerator() {
+           let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
+           return null === this._shadowGenerators ? null : this._shadowGenerators.get(PP) ?? null
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/329.js` (Changed code · before: `L176-L177` → after: `L148-L149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbeR148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbe) · [After (L148-L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/329.js#L148-L149) · [Before (L176-L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/329.js#L176-L177)

```diff
-         hasTexture(bb) {
-           return this._texture === bb
+         getShadowGenerators() {
+           return this._shadowGenerators
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/329.js` (Changed code · before: `L179-L180` → after: `L151-L152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbeR151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbe) · [After (L151-L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/329.js#L151-L152) · [Before (L179-L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/329.js#L179-L180)

```diff
-         getActiveTextures(bb) {
-           this._texture && bb.push(this._texture)
+         getAbsolutePosition() {
+           return sP.s.Zero()
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/329.js` (Changed code · before: `L182-L183` → after: `L154-L155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbeR154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbe) · [After (L154-L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/329.js#L154-L155) · [Before (L182-L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/329.js#L182-L183)

```diff
-         getAnimatables(bb) {
-           this._texture && this._texture.animations && this._texture.animations.length > 0 && bb.push(this._texture)
+         canAffectMesh(PP) {
+           return !PP || !(this.includedOnlyMeshes && this.includedOnlyMeshes.length > 0 && -1 === this.includedOnlyMeshes.indexOf(PP)) && (!(this.excludedMeshes && this.excludedMeshes.length > 0 && -1 !== this.excludedMeshes.indexOf(PP)) && ((0 === this.includeOnlyWithLayerMask | … [truncated]
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/329.js` (Changed code · before: `L186` → after: `L158-L295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbeR158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbe) · [After (L158-L295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/329.js#L158-L295) · [Before (L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/329.js#L186)

```diff
-           bb && this._texture?.dispose()
+           let JP = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+           if (this._shadowGenerators) {
+             const PP = this._shadowGenerators.values();
+             for (let JP = PP.next(); !0 !== JP.done; JP = PP.next()) {
+               JP.value.dispose()
+             }
+             this._shadowGenerators = null
+           }
+           if (this.YM().stopAnimation(this), this._parentContainer) {
+             const PP = this._parentContainer.lights.indexOf(this);
+             PP > -1 && this._parentContainer.lights.splice(PP, 1), this._parentContainer = null
+           }
+           for (const RP of this.YM().meshes) RP._removeLightSource(this, !0);
+           this._uniformBuffer.dispose(), this.YM().removeLight(this), super.dispose(PP, JP)
+         }
+         getTypeID() {
+ ... (122 more added lines; see GitHub link above)
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/329.js` (Changed code · before: `L188-L189` → after: `L297-L299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbeR297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbe) · [After (L297-L299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/329.js#L297-L299) · [Before (L188-L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/329.js#L188-L189)

```diff
-         getClassName() {
-           return "DetailMapConfiguration"
+         _reorderLightsInScene() {
+           const PP = this.YM();
+           0 != this._renderPriority && (PP.requireLightSorting = !0), this.YM().sortLightsByPriority()
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/329.js` (Changed code · before: `L191-L192` → after: `L301-L302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbeR301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbe) · [After (L301-L302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/329.js#L301-L302) · [Before (L191-L192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/329.js#L191-L192)

```diff
-         getSamplers(bb) {
-           bb.push("detailSampler")
+         areLightTexturesReady() {
+           return !0
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/329.js` (Changed code · before: `L194-L205` → after: `L304-L305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbeR304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbe) · [After (L304-L305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/329.js#L304-L305) · [Before (L194-L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/329.js#L194-L205)

```diff
-         getUniforms() {
-           return {
-             ubo: [{
-               name: "vDetailInfos",
-               size: 4,
-               type: "vec4"
-             }, {
-               name: "detailMatrix",
-               size: 16,
-               type: "mat4"
-             }]
-           }
+         _isReady() {
+           return !0
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/329.js` (Changed code · before: `L207` → after: `L307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbeR307) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbe) · [After (L307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/329.js#L307) · [Before (L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/329.js#L207)

```diff
-       }, Lb = new WeakMap, Qb = new WeakMap, rb = new WeakMap, (() => {
+       }, JP = new WeakMap, (() => {
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/329.js` (Changed code · before: `L209` → after: `L309-L339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbeR309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbe) · [After (L309-L339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/329.js#L309-L339) · [Before (L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/329.js#L209)

```diff
-         Fb = [(0, Hb.x)("detailTexture"), (0, Hb.d)("_markAllSubMeshesAsTexturesDirty")], wb = [(0, Hb.E)()], Xb = [(0, Hb.E)()], Gb = [(0, Hb.E)()], Tb = [(0, Hb.E)(), (0, Hb.d)("_markAllSubMeshesAsTexturesDirty")], kb = [(0, Hb.E)(), (0, Hb.d)("_markAllSubMeshesAsTexturesDirty" … [truncated]
+         RP = [(0, fP.k)()], jP = [(0, fP.k)()], vP = [(0, fP.F)()], yP = [(0, fP.F)()], zP = [(0, fP.F)()], pP = [(0, fP.F)()], xP = [(0, fP.F)()], LP = [(0, fP.F)()], HP = [(0, fP.d)("_reorderLightsInScene")], ZP = [(0, fP.F)("shadowEnabled")], nP = [(0, fP.F)("excludeWithLayerM … [truncated]
+           kind: "getter",
+           name: "range",
+           static: !1,
+           private: !1,
+           access: {
+             has: PP => "range" in PP,
+             get: PP => PP.range
+           },
+           metadata: JP
+         }, null, aP), (0, AP.j)(PP, null, pP, {
+           kind: "getter",
+           name: "intensityMode",
+           static: !1,
+           private: !1,
+           access: {
+ ... (15 more added lines; see GitHub link above)
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/329.js` (Changed code · before: `L211` → after: `L341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbeR341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbe) · [After (L341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/329.js#L341) · [Before (L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/329.js#L211)

```diff
-           name: "texture",
+           name: "renderPriority",
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/329.js` (Changed code · before: `L215-L216` → after: `L345-L346`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbeR345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbe) · [After (L345-L346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/329.js#L345-L346) · [Before (L215-L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/329.js#L215-L216)

```diff
-             has: bb => "texture" in bb,
-             get: bb => bb.texture,
+             has: PP => "renderPriority" in PP,
+             get: PP => PP.renderPriority,
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/329.js` (Changed code · before: `L218` → after: `L348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbeR348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbe) · [After (L348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/329.js#L348) · [Before (L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/329.js#L218)

```diff
-               bb.texture = Lb
+               PP.renderPriority = JP
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/329.js` (Changed code · before: `L222-L224` → after: `L352-L354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbeR352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbe) · [After (L352-L354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/329.js#L352-L354) · [Before (L222-L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/329.js#L222-L224)

```diff
-         }, ab, lb), (0, Yb.i)(bb, null, Tb, {
-           kind: "accessor",
-           name: "normalBlendMethod",
+         }, FP, kP), (0, AP.j)(null, null, RP, {
+           kind: "field",
+           name: "diffuse",
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/329.js` (Changed code · before: `L228-L229` → after: `L358-L359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbeR358) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbe) · [After (L358-L359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/329.js#L358-L359) · [Before (L228-L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/329.js#L228-L229)

```diff
-             has: bb => "normalBlendMethod" in bb,
-             get: bb => bb.normalBlendMethod,
+             has: PP => "diffuse" in PP,
+             get: PP => PP.diffuse,
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/329.js` (Changed code · before: `L231` → after: `L361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbeR361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbe) · [After (L361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/329.js#L361) · [Before (L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/329.js#L231)

```diff
-               bb.normalBlendMethod = Lb
+               PP.diffuse = JP
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/329.js` (Changed code · before: `L235-L237` → after: `L365-L419`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbeR365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbe) · [After (L365-L419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/329.js#L365-L419) · [Before (L235-L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/329.js#L235-L237)

```diff
-         }, Jb, eb), (0, Yb.i)(bb, null, kb, {
-           kind: "accessor",
-           name: "isEnabled",
+         }, YP, iP), (0, AP.j)(null, null, jP, {
+           kind: "field",
+           name: "specular",
+           static: !1,
+           private: !1,
+           access: {
+             has: PP => "specular" in PP,
+             get: PP => PP.specular,
+             set: (PP, JP) => {
+               PP.specular = JP
+             }
+           },
+           metadata: JP
+         }, WP, mP), (0, AP.j)(null, null, vP, {
+           kind: "field",
+           name: "falloffType",
+ ... (39 more added lines; see GitHub link above)
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/329.js` (Changed code · before: `L241-L242` → after: `L423-L424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbeR423) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbe) · [After (L423-L424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/329.js#L423-L424) · [Before (L241-L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/329.js#L241-L242)

```diff
-             has: bb => "isEnabled" in bb,
-             get: bb => bb.isEnabled,
+             has: PP => "_shadowEnabled" in PP,
+             get: PP => PP._shadowEnabled,
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/329.js` (Changed code · before: `L244` → after: `L426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbeR426) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbe) · [After (L426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/329.js#L426) · [Before (L244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/329.js#L244)

```diff
-               bb.isEnabled = Lb
+               PP._shadowEnabled = JP
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/329.js` (Changed code · before: `L248` → after: `L430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbeR430) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbe) · [After (L430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/329.js#L430) · [Before (L248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/329.js#L248)

```diff
-         }, Kb, pb), (0, Yb.i)(null, null, wb, {
+         }, qP, eP), (0, AP.j)(null, null, nP, {
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/329.js` (Changed code · before: `L250` → after: `L432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbeR432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbe) · [After (L432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/329.js#L432) · [Before (L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/329.js#L250)

```diff
-           name: "diffuseBlendLevel",
+           name: "_excludeWithLayerMask",
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/329.js` (Changed code · before: `L254-L255` → after: `L436-L437`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbeR436) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbe) · [After (L436-L437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/329.js#L436-L437) · [Before (L254-L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/329.js#L254-L255)

```diff
-             has: bb => "diffuseBlendLevel" in bb,
-             get: bb => bb.diffuseBlendLevel,
+             has: PP => "_excludeWithLayerMask" in PP,
+             get: PP => PP._excludeWithLayerMask,
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/329.js` (Changed code · before: `L257` → after: `L439`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbeR439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbe) · [After (L439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/329.js#L439) · [Before (L257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/329.js#L257)

```diff
-               bb.diffuseBlendLevel = Lb
+               PP._excludeWithLayerMask = JP
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/329.js` (Changed code · before: `L261` → after: `L443`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbeR443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbe) · [After (L443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/329.js#L443) · [Before (L261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/329.js#L261)

```diff
-         }, Nb, sb), (0, Yb.i)(null, null, Xb, {
+         }, dP, KP), (0, AP.j)(null, null, DP, {
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/329.js` (Changed code · before: `L263` → after: `L445`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbeR445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbe) · [After (L445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/329.js#L445) · [Before (L263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/329.js#L263)

```diff
-           name: "roughnessBlendLevel",
+           name: "_includeOnlyWithLayerMask",
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/329.js` (Changed code · before: `L267-L268` → after: `L449-L450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbeR449) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbe) · [After (L449-L450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/329.js#L449-L450) · [Before (L267-L268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/329.js#L267-L268)

```diff
-             has: bb => "roughnessBlendLevel" in bb,
-             get: bb => bb.roughnessBlendLevel,
+             has: PP => "_includeOnlyWithLayerMask" in PP,
+             get: PP => PP._includeOnlyWithLayerMask,
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/329.js` (Changed code · before: `L270` → after: `L452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbeR452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbe) · [After (L452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/329.js#L452) · [Before (L270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/329.js#L270)

```diff
-               bb.roughnessBlendLevel = Lb
+               PP._includeOnlyWithLayerMask = JP
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/329.js` (Changed code · before: `L274` → after: `L456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbeR456) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbe) · [After (L456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/329.js#L456) · [Before (L274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/329.js#L274)

```diff
-         }, xb, zb), (0, Yb.i)(null, null, Gb, {
+         }, BP, QP), (0, AP.j)(null, null, TP, {
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/329.js` (Changed code · before: `L276` → after: `L458`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbeR458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbe) · [After (L458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/329.js#L458) · [Before (L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/329.js#L276)

```diff
-           name: "bumpLevel",
+           name: "_lightmapMode",
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/329.js` (Changed code · before: `L280-L281` → after: `L462-L463`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbeR462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbe) · [After (L462-L463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/329.js#L462-L463) · [Before (L280-L281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/329.js#L280-L281)

```diff
-             has: bb => "bumpLevel" in bb,
-             get: bb => bb.bumpLevel,
+             has: PP => "_lightmapMode" in PP,
+             get: PP => PP._lightmapMode,
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/329.js` (Changed code · before: `L283` → after: `L465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbeR465) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbe) · [After (L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/329.js#L465) · [Before (L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/329.js#L283)

```diff
-               bb.bumpLevel = Lb
+               PP._lightmapMode = JP
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/329.js` (Changed code · before: `L293` → after: `L475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbeR475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbe) · [After (L475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/329.js#L475) · [Before (L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/329.js#L293)

```diff
-       })(), bb
+       })(), PP.FALLOFF_DEFAULT = IP.b.FALLOFF_DEFAULT, PP.FALLOFF_PHYSICAL = IP.b.FALLOFF_PHYSICAL, PP.FALLOFF_GLTF = IP.b.FALLOFF_GLTF, PP.FALLOFF_STANDARD = IP.b.FALLOFF_STANDARD, PP.LIGHTMAP_DEFAULT = IP.b.LIGHTMAP_DEFAULT, PP.LIGHTMAP_SPECULAR = IP.b.LIGHTMAP_SPECULAR, PP.LIG … [truncated]
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/329.js` (Changed code · before: `L296` → after: `L478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbeR478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbe) · [After (L478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/329.js#L478) · [Before (L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/329.js#L296)

```diff
-   44473: (bb, Lb, Qb) => {
+   44769: (PP, JP, RP) => {
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/329.js` (Changed code · before: `L298` → after: `L480`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbeR480) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbe) · [After (L480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/329.js#L480) · [Before (L298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/329.js#L298)

```diff
-       d: () => Yb
+       e: () => gP
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/329.js` (Changed code · before: `L301-L343` → after: `L490-L491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbeR490) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbe) · [After (L490-L491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/329.js#L490-L491) · [Before (L301-L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/329.js#L301-L343)

```diff
-       constructor(bb) {
-         if (this.VERTEXOUTPUT_INVARIANT = !1, this._keys = [], this._isDirty = !0, this._areLightsDirty = !0, this._areLightsDisposed = !1, this._areAttributesDirty = !0, this._areTexturesDirty = !0, this._areFresnelDirty = !0, this._areMiscDirty = !0, this._arePrePassDirty = !0, … [truncated]
-           for (const Lb in bb) Object.prototype.hasOwnProperty.call(bb, Lb) && this._setDefaultValue(Lb)
-       }
-       get isDirty() {
-         return this._isDirty
-       }
-       markAsProcessed() {
-         this._isDirty = !1, this._areAttributesDirty = !1, this._areTexturesDirty = !1, this._areFresnelDirty = !1, this._areLightsDirty = !1, this._areLightsDisposed = !1, this._areMiscDirty = !1, this._arePrePassDirty = !1, this._areImageProcessingDirty = !1
-       }
-       markAsUnprocessed() {
-         this._isDirty = !0
-       }
-       markAllAsDirty() {
-         this._areTexturesDirty = !0, this._areAttributesDirty = !0, this._areLightsDirty = !0, this._areFresnelDirty = !0, this._areMiscDirty = !0, this._arePrePassDirty = !0, this._areImageProcessingDirty = !0, this._isDirty = !0
-       }
- ... (27 more removed lines; see GitHub link above)
+       constructor() {
+         this._doNotSerialize = !1, this._isDisposed = !1, this._sceneRootNodesIndex = -1, this._isEnabled = !0, this._isParentEnabled = !0, this._isReady = !0, this._onEnabledStateChangedObservable = new SP.b, this._onEffectiveEnabledStateChangedObservable = null, this._onClonedO … [truncated]
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/329.js` (Changed code · before: `L345-L349` → after: `L493-L508`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbeR493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbe) · [After (L493-L508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/329.js#L493-L508) · [Before (L345-L349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/329.js#L345-L349)

```diff
-       isEqual(bb) {
-         if (this._keys.length !== bb._keys.length) return !1;
-         for (let Lb = 0; Lb < this._keys.length; Lb++) {
-           const Qb = this._keys[Lb];
-           if (this[Qb] !== bb[Qb]) return !1
+     }
+     let gP = (() => {
+       var PP;
+       let JP, RP, gP, jP, vP, yP = [],
+         zP = [],
+         pP = [],
+         xP = [],
+         LP = [],
+         HP = [],
+         ZP = [],
+         nP = [],
+         DP = [],
+         TP = [];
+       return PP = class {
+         static AddNodeConstructor(PP, JP) {
+           this._NodeConstructors[PP] = JP
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/329.js` (Changed code · before: `L351-L357` → after: `L510-L512`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbeR510) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbe) · [After (L510-L512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/329.js#L510-L512) · [Before (L351-L357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/329.js#L351-L357)

```diff
-         return !0
-       }
-       cloneTo(bb) {
-         this._keys.length !== bb._keys.length && (bb._keys = this._keys.slice(0));
-         for (let Lb = 0; Lb < this._keys.length; Lb++) {
-           const Qb = this._keys[Lb];
-           bb[Qb] = this[Qb]
+         static Construct(PP, JP, RP, AP) {
+           const fP = this._NodeConstructors[PP];
+           return fP ? fP(JP, RP, AP) : null
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/329.js` (Changed code · before: `L359-L374` → after: `L514-L515`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbeR514) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbe) · [After (L514-L515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/329.js#L514-L515) · [Before (L359-L374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/329.js#L359-L374)

```diff
-       }
-       reset() {
-         for (const bb of this._keys) this._setDefaultValue(bb)
-       }
-       _setDefaultValue(bb) {
-         const Lb = this._externalProperties?.[bb]?.type ?? typeof this[bb],
-           Qb = this._externalProperties?.[bb]?.default;
-         switch (Lb) {
-           case "number":
-             this[bb] = Qb ?? 0;
-             break;
-           case "string":
-             this[bb] = Qb ?? "";
-             break;
-           default:
-             this[bb] = Qb ?? !1
+         set accessibilityTag(PP) {
+           this._accessibilityTag = PP, this.onAccessibilityTagChangedObservable.notifyObservers(PP)
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/329.js` (Changed code · before: `L376-L389` → after: `L517-L518`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbeR517) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbe) · [After (L517-L518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/329.js#L517-L518) · [Before (L376-L389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/329.js#L376-L389)

```diff
-       }
-       toString() {
-         let bb = "";
-         for (let Lb = 0; Lb < this._keys.length; Lb++) {
-           const Qb = this._keys[Lb],
-             Yb = this[Qb];
-           switch (typeof Yb) {
-             case "number":
-             case "string":
-               bb += "#define " + Qb + " " + Yb + "\n";
-               break;
-             default:
-               Yb && (bb += "#define " + Qb + "\n")
-           }
+         get accessibilityTag() {
+           return this._accessibilityTag
```

#### 71. `bundles/preprod.bloxd.io/chunks/js/329.js` (Changed code · before: `L391-L522` → after: `L520-L521`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbeR520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbe) · [After (L520-L521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/329.js#L520-L521) · [Before (L391-L522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/329.js#L391-L522)

```diff
-         return bb
-       }
-     }
-   },
-   44576: (bb, Lb, Qb) => {
-     Qb.d(Lb, {
-       e: () => rb,
-       g: () => Sb,
-       j: () => Hb
-     });
-     var Yb, Vb = Qb(40628);
- 
-     function Hb(bb, Lb) {
-       let Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 16777215;
-       const Yb = Lb(bb);
-       if (!Number.isInteger(Yb) || Yb < 0 || Yb > Qb) throw new Error(`Invalid geometry object ID ${Yb} for mesh "${bb.name}". Object IDs must be integers between 0 and 0x${Qb.toString(16).toUpperCase()}.`);
- ... (116 more removed lines; see GitHub link above)
+         get doNotSerialize() {
+           return !!this._nodeDataStorage._doNotSerialize || !!this._parentNode && this._parentNode.doNotSerialize
```

#### 72. `bundles/preprod.bloxd.io/chunks/js/329.js` (Changed code · before: `L524-L710` → after: `L523-L533`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbeR523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbe) · [After (L523-L533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/329.js#L523-L533) · [Before (L524-L710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/329.js#L524-L710)

```diff
-       }
-     }
-     rb.GeometryTextureDescriptions = [{
-       type: 0,
-       name: "IrradianceLegacy",
-       clearType: 0,
-       define: "PREPASS_IRRADIANCE_LEGACY",
-       defineIndex: "PREPASS_IRRADIANCE_LEGACY_INDEX"
-     }, {
-       type: 1,
-       name: "WorldPosition",
-       clearType: 0,
-       define: "PREPASS_POSITION",
-       defineIndex: "PREPASS_POSITION_INDEX"
-     }, {
-       type: 2,
- ... (171 more removed lines; see GitHub link above)
+         set doNotSerialize(PP) {
+           this._nodeDataStorage._doNotSerialize = PP
+         }
+         qm() {
+           return this._nodeDataStorage._isDisposed
+         }
+         set parent(PP) {
+           if (this._parentNode === PP) return;
+           const JP = this._parentNode;
+           if (this._parentNode && void 0 !== this._parentNode._children && null !== this._parentNode._children) {
+             const JP = this._parentNode._children.indexOf(this); - 1 !== JP && this._parentNode._children.splice(JP, 1), PP || this._nodeDataStorage._isDisposed || this._addToSceneRootNodes()
```

#### 73. `bundles/preprod.bloxd.io/chunks/js/329.js` (Changed code · before: `L712-L715` → after: `L535-L562`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbeR535) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbe) · [After (L535-L562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/329.js#L535-L562) · [Before (L712-L715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/329.js#L712-L715)

```diff
-           case 2: {
-             const bb = Lb;
-             for (const Lb of this._plugins) Lb.dispose(bb.forceDisposeTextures);
-             break
+           this._parentNode = PP, this._isDirty = !0, this._parentNode && (void 0 !== this._parentNode._children && null !== this._parentNode._children || (this._parentNode._children = new Array), this._parentNode._children.push(this), JP || this._removeFromSceneRootNodes()), this … [truncated]
+         }
+         get parent() {
+           return this._parentNode
+         }
+         get inheritVisibility() {
+           return this._nodeDataStorage._inheritVisibility
+         }
+         set inheritVisibility(PP) {
+           this._nodeDataStorage._inheritVisibility = PP
+         }
+         get isVisible() {
+           return !(this.inheritVisibility && this._parentNode && !this._parentNode.isVisible) && this._nodeDataStorage._isVisible
+         }
+         set isVisible(PP) {
+           this._nodeDataStorage._isVisible = PP
+ ... (12 more added lines; see GitHub link above)
```

#### 74. `bundles/preprod.bloxd.io/chunks/js/329.js` (Changed code · before: `L717-L724` → after: `L564-L667`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbeR564) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbe) · [After (L564-L667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/329.js#L564-L667) · [Before (L717-L724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/329.js#L717-L724)

```diff
-           case 4:
-             Lb.defineNames = this._defineNamesFromPlugins;
-             break;
-           case 128: {
-             const bb = Lb;
-             for (const Lb of this._activePlugins) bb.fallbackRank = Lb.addFallbacks(bb.defines, bb.fallbacks, bb.fallbackRank), Lb.getAttributes(bb.attributes, this._scene, bb.mesh);
-             this._uniformList.length > 0 && bb.uniforms.push(...this._uniformList), this._samplerList.length > 0 && bb.samplers.push(...this._samplerList), this._uboList.length > 0 && bb.uniformBuffersNames.push(...this._uboList), bb.customCode = this._injectCustomCode(bb, bb.cus … [truncated]
-             break
+         }
+         get animationPropertiesOverride() {
+           return this._animationPropertiesOverride ? this._animationPropertiesOverride : this._scene.animationPropertiesOverride
+         }
+         set animationPropertiesOverride(PP) {
+           this._animationPropertiesOverride = PP
+         }
+         getClassName() {
+           return "Node"
+         }
+         set onDispose(PP) {
+           this._onDisposeObserver && this.PU.remove(this._onDisposeObserver), this._onDisposeObserver = this.PU.add(PP)
+         }
+         get onEnabledStateChangedObservable() {
+           return this._nodeDataStorage._onEnabledStateChangedObservable
+         }
+ ... (88 more added lines; see GitHub link above)
```

#### 75. `bundles/preprod.bloxd.io/chunks/js/329.js` (Changed code · before: `L726-L758` → after: `L669-L676`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbeR669) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbe) · [After (L669-L676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/329.js#L669-L676) · [Before (L726-L758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/329.js#L726-L758)

```diff
-           case 8: {
-             const bb = Lb;
-             this._uboDeclaration = "", this._vertexDeclaration = "", this._fragmentDeclaration = "", this._uniformList = [], this._samplerList = [], this._uboList = [];
-             const Qb = 1 === this._material.shaderLanguage;
-             for (const Lb of this._plugins) {
-               const Yb = Lb.getUniforms(this._material.shaderLanguage);
-               if (Yb) {
-                 if (Yb.ubo)
-                   for (const Lb of Yb.ubo) {
-                     if (Lb.size && Lb.type) {
-                       const Yb = Lb.arraySize ?? 0;
-                       if (bb.ubo.addUniform(Lb.name, Lb.size, Yb), Qb) {
-                         let bb;
-                         switch (Lb.type) {
-                           case "mat4":
-                             bb = "mat4x4f";
- ... (17 more removed lines; see GitHub link above)
+         }
+         lD(PP) {
+           if (this._nodeDataStorage._isEnabled === PP) return;
+           const JP = this._hasEffectiveEnabledStateObservers(),
+             RP = JP ? this.isEnabled() : null;
+           if (this._nodeDataStorage._isEnabled = PP, this._syncParentEnabledState(), this._nodeDataStorage._onEnabledStateChangedObservable.notifyObservers(PP), JP) {
+             const PP = this.isEnabled();
+             PP !== RP && this._nodeDataStorage._onEffectiveEnabledStateChangedObservable.notifyObservers(PP)
```

#### 76. `bundles/preprod.bloxd.io/chunks/js/329.js` (Changed code · before: `L761-L792` → after: `L679-L688`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbeR679) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbe) · [After (L679-L688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/329.js#L679-L688) · [Before (L761-L792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/329.js#L761-L792)

```diff
-       }
-       _collectPointNames(bb, Lb) {
-         if (Lb)
-           for (const Qb in Lb) this._codeInjectionPoints[bb] || (this._codeInjectionPoints[bb] = {}), this._codeInjectionPoints[bb][Qb] = !0
-       }
-       _injectCustomCode(bb, Lb) {
-         return (Qb, Yb) => {
-           Lb && (Yb = Lb(Qb, Yb)), this._uboDeclaration && (Yb = Yb.replace("#define ADDITIONAL_UBO_DECLARATION", this._uboDeclaration)), this._vertexDeclaration && (Yb = Yb.replace("#define ADDITIONAL_VERTEX_DECLARATION", this._vertexDeclaration)), this._fragmentDeclaration && ( … [truncated]
-           const Vb = this._codeInjectionPoints?.[Qb];
-           if (!Vb) return Yb;
-           let fb = null;
-           for (let Lb in Vb) {
-             let Vb = "";
-             for (const Yb of this._activePlugins) {
-               const rb = this._material.shaderLanguage;
-               let mb = Yb.getCustomCode(Qb, rb)?.[Lb];
- ... (16 more removed lines; see GitHub link above)
+         isDescendantOf(PP) {
+           return !!this.parent && (this.parent === PP || this.parent.isDescendantOf(PP))
+         }
+         _getDescendants(PP) {
+           let JP = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
+             RP = arguments.length > 2 ? arguments[2] : void 0;
+           if (this._children)
+             for (let AP = 0; AP < this._children.length; AP++) {
+               const fP = this._children[AP];
+               RP && !RP(fP) || PP.push(fP), JP || fP._getDescendants(PP, !1, RP)
```

#### 77. `bundles/preprod.bloxd.io/chunks/js/329.js` (Changed code · before: `L819-L992` → after: `L691-L693`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbeR691) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbe) · [After (L691-L693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/329.js#L691-L693) · [Before (L819-L992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/329.js#L819-L992)

```diff
-       }
-     }
-     fb._MaterialPluginClassToMainDefine = {}, fb._MaterialPluginCounter = 0;
- 
-     function mb(bb, Lb) {
-       return bb.replace(/\$(\d+)/g, ((bb, Qb) => {
-         const Yb = Number(Qb);
-         return Yb < Lb.length ? Lb[Yb] : ""
-       }))
-     }
-     var Ab = Qb(44202),
-       Fb = Qb(40674);
-     let wb = (() => {
-         var bb;
-         let Lb, Qb, Hb, Sb, rb = [],
-           mb = [],
- ... (158 more removed lines; see GitHub link above)
+         getDescendants(PP, JP) {
+           const RP = [];
+           return this._getDescendants(RP, PP, JP), RP
```

#### 78. `bundles/preprod.bloxd.io/chunks/js/329.js` (Changed code · before: `L994-L1001` → after: `L695-L697`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbeR695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbe) · [After (L695-L697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/329.js#L695-L697) · [Before (L994-L1001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/329.js#L994-L1001)

```diff
-       }
-     }
-   },
-   44590: (bb, Lb, Qb) => {
-     function Yb(bb) {
-       return class extends bb {
-         constructor() {
-           super(...arguments), this.PREPASS = !1, this.PREPASS_COLOR = !1, this.PREPASS_COLOR_INDEX = -1, this.PREPASS_IRRADIANCE_LEGACY = !1, this.PREPASS_IRRADIANCE_LEGACY_INDEX = -1, this.PREPASS_IRRADIANCE = !1, this.PREPASS_IRRADIANCE_INDEX = -1, this.PREPASS_ALBEDO = !1, th … [truncated]
+         getChildMeshes(PP, JP) {
+           const RP = [];
+           return this._getDescendants(RP, PP, (PP => (!JP || JP(PP)) && void 0 !== PP.cullingStrategy)), RP
```

#### 79. `bundles/preprod.bloxd.io/chunks/js/329.js` (Changed code · before: `L1003-L1413` → after: `L699-L709`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbeR699) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbe) · [After (L699-L709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/329.js#L699-L709) · [Before (L1003-L1413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/329.js#L1003-L1413)

```diff
-       }
-     }
-     Qb.d(Lb, {
-       c: () => Yb
-     })
-   },
-   44453: (bb, Lb, Qb) => {
-     Qb.d(Lb, {
-       StandardMaterial: () => Yb.e
-     });
-     var Yb = Qb(44458);
-     (0, Yb.b)()
-   },
-   44458: (bb, Lb, Qb) => {
-     Qb.d(Lb, {
-       b: () => Ob,
- ... (395 more removed lines; see GitHub link above)
+         getChildren(PP) {
+           let JP = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
+           return this.getDescendants(JP, PP)
+         }
+         _setReady(PP) {
+           PP !== this._nodeDataStorage._isReady && (PP ? (this.onReady && this.onReady(this), this._nodeDataStorage._isReady = !0) : this._nodeDataStorage._isReady = !1)
+         }
+         getAnimationByName(PP) {
+           for (let JP = 0; JP < this.animations.length; JP++) {
+             const RP = this.animations[JP];
+             if (RP.name === PP) return RP
```

#### 80. `bundles/preprod.bloxd.io/chunks/js/329.js` (Changed code · before: `L1415-L1416` → after: `L711-L716`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbeR711) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbe) · [After (L711-L716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/329.js#L711-L716) · [Before (L1415-L1416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/329.js#L1415-L1416)

```diff
-           needAlphaBlending() {
-             return this._hasTransparencyMode ? this._transparencyModeIsBlend : !this._disableAlphaBlending && (this.alpha < 1 || null != this._opacityTexture || this._shouldUseAlphaFromDiffuseTexture() || this._opacityFresnelParameters && this._opacityFresnelParameters.isEnabled)
+           return null
+         }
+         createAnimationRange(JP, RP, AP) {
+           if (!this._ranges[JP]) {
+             this._ranges[JP] = PP._AnimationRangeFactory(JP, RP, AP);
+             for (let PP = 0, fP = this.animations.length; PP < fP; PP++) this.animations[PP] && this.animations[PP].createRange(JP, RP, AP)
```

#### 81. `bundles/preprod.bloxd.io/chunks/js/329.js` (Changed code · before: `L1418-L1419` → after: `L718-L734`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbeR718) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbe) · [After (L718-L734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/329.js#L718-L734) · [Before (L1418-L1419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/329.js#L1418-L1419)

```diff
-           needAlphaTesting() {
-             return this._hasTransparencyMode ? this._transparencyModeIsTest : this._hasAlphaChannel() && (null == this._transparencyMode || this._transparencyMode === wb.c.MATERIAL_ALPHATEST)
+         }
+         deleteAnimationRange(PP) {
+           let JP = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
+           for (let RP = 0, AP = this.animations.length; RP < AP; RP++) this.animations[RP] && this.animations[RP].deleteRange(PP, JP);
+           this._ranges[PP] = null
+         }
+         getAnimationRange(PP) {
+           return this._ranges[PP] || null
+         }
+         clone(JP, RP, AP) {
+           const fP = wP.d.Clone((() => new PP(JP, this.YM())), this);
+           if (RP && (fP.parent = RP), !AP) {
+             const PP = this.getDescendants(!0);
+             for (let RP = 0; RP < PP.length; RP++) {
+               const AP = PP[RP];
+               AP.clone(JP + "." + AP.name, fP)
+ ... (1 more added lines; see GitHub link above)
```

#### 82. `bundles/preprod.bloxd.io/chunks/js/329.js` (Changed code · before: `L1421-L1422` → after: `L736-L754`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbeR736) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbe) · [After (L736-L754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/329.js#L736-L754) · [Before (L1421-L1422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/329.js#L1421-L1422)

```diff
-           _shouldUseAlphaFromDiffuseTexture() {
-             return null != this._diffuseTexture && this._diffuseTexture.hasAlpha && this._useAlphaFromDiffuseTexture && this._transparencyMode !== wb.c.MATERIAL_OPAQUE
+           return fP
+         }
+         getAnimationRanges() {
+           const PP = [];
+           let JP;
+           for (JP in this._ranges) PP.push(this._ranges[JP]);
+           return PP
+         }
+         beginAnimation(PP, JP, RP, AP) {
+           const fP = this.getAnimationRange(PP);
+           return fP ? this._scene.beginAnimation(this, fP.from, fP.to, JP, RP, AP) : null
+         }
+         serializeAnimationRanges() {
+           const PP = [];
+           for (const JP in this._ranges) {
+             const RP = this._ranges[JP];
+ ... (3 more added lines; see GitHub link above)
```

#### 83. `bundles/preprod.bloxd.io/chunks/js/329.js` (Changed code · before: `L1424-L1425` → after: `L756-L797`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbeR756) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbe) · [After (L756-L797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/329.js#L756-L797) · [Before (L1424-L1425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/329.js#L1424-L1425)

```diff
-           _hasAlphaChannel() {
-             return null != this._diffuseTexture && this._diffuseTexture.hasAlpha || null != this._opacityTexture
+           return PP
+         }
+         computeWorldMatrix(PP) {
+           return this._worldMatrix || (this._worldMatrix = fP.d.Identity()), this._worldMatrix
+         }
+         dispose(PP) {
+           let JP = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+           if (this._nodeDataStorage._isDisposed = !0, !PP) {
+             const RP = this.getDescendants(!0);
+             for (const AP of RP) AP.dispose(PP, JP)
+           }
+           this.parent ? this.parent = null : this._removeFromSceneRootNodes(), this.PU.notifyObservers(this), this.PU.clear(), this.onEnabledStateChangedObservable.clear(), this._nodeDataStorage._onEffectiveEnabledStateChangedObservable?.clear(), this.onClonedObservable.clear();
+           for (const RP of this._behaviors) RP.detach();
+           this._behaviors.length = 0, this.metadata = null
+         }
+         static ParseAnimationRanges(PP, JP, RP) {
+ ... (26 more added lines; see GitHub link above)
```

#### 84. `bundles/preprod.bloxd.io/chunks/js/329.js` (Changed code · before: `L1427-L1428` → after: `L799-L801`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbeR799) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbe) · [After (L799-L801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/329.js#L799-L801) · [Before (L1427-L1428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/329.js#L1427-L1428)

```diff
-           getAlphaTestTexture() {
-             return this._diffuseTexture
+           return {
+             min: PP,
+             max: JP
```

#### 85. `bundles/preprod.bloxd.io/chunks/js/329.js` (Changed code · before: `L1430-L1482` → after: `L803-L815`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbeR803) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbe) · [After (L803-L815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/329.js#L803-L815) · [Before (L1430-L1482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/329.js#L1430-L1482)

```diff
-           isReadyForSubMesh(Lb, Qb) {
-             let Yb = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
-             this._uniformBufferLayoutBuilt || this.buildUniformLayout();
-             const Vb = Qb._drawWrapper;
-             if (Vb.effect && this.isFrozen && Vb._wasPreviouslyReady && Vb._wasPreviouslyUsingInstances === Yb) return !0;
-             Qb.materialDefines || (this._callbackPluginEventGeneric(4, this._eventInfo), Qb.materialDefines = new ob(this._eventInfo.defineNames));
-             const Hb = this.N_(),
-               Sb = Qb.materialDefines;
-             if (this._isReadyForSubMesh(Qb)) return !0;
-             const rb = Hb.MG();
-             if (Sb._needNormals = (0, Nb.ab)(Hb, Lb, Sb, !0, this._maxSimultaneousLights, this._disableLighting), !(0, Nb.c)(Hb, Lb, this._maxSimultaneousLights, this._disableLighting)) return !1;
-             (0, Nb.hb)(Hb, Sb);
-             const Ab = this.needAlphaBlendingForMesh(Lb) && this.N_().useOrderIndependentTransparency;
-             if ((0, Nb.ob)(Hb, Sb, this.canRenderToMRT && !Ab), (0, Nb.kb)(Hb, Sb, Ab), zb.e.PrepareDefines(rb.currentRenderPassId, Lb, Sb), Sb._areTexturesDirty) {
-               this._eventInfo.hasRenderTargetTextures = !1, this._callbackPluginEventHasRenderTargetTextures(this._eventInfo), this._cacheHasRenderTargetTextures = this._eventInfo.hasRenderTargetTextures, Sb._needUVs = !1;
-               for (let bb = 1; bb <= 6; ++bb) Sb["MAINUV" + bb] = !1;
- ... (37 more removed lines; see GitHub link above)
+         }
+       }, (() => {
+         const fP = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
+         JP = [(0, sP.F)()], RP = [(0, sP.F)()], gP = [(0, sP.F)()], jP = [(0, sP.F)()], vP = [(0, sP.F)()], (0, AP.j)(null, null, JP, {
+           kind: "field",
+           name: "name",
+           static: !1,
+           private: !1,
+           access: {
+             has: PP => "name" in PP,
+             get: PP => PP.name,
+             set: (PP, JP) => {
+               PP.name = JP
```

#### 86. `bundles/preprod.bloxd.io/chunks/js/329.js` (Changed code · before: `L1484-L1487` → after: `L817-L828`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbeR817) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbe) · [After (L817-L828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/329.js#L817-L828) · [Before (L1484-L1487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/329.js#L1484-L1487)

```diff
-             if (this._eventInfo.isReadyForSubMesh = !0, this._eventInfo.defines = Sb, this._eventInfo.subMesh = Qb, this._callbackPluginEventIsReadyForSubMesh(this._eventInfo), !this._eventInfo.isReadyForSubMesh) return !1;
-             if (Sb._areImageProcessingDirty && this._imageProcessingConfiguration) {
-               if (!this._imageProcessingConfiguration.isReady()) return !1;
-               this._imageProcessingConfiguration.prepareDefines(Sb), Sb.IS_REFLECTION_LINEAR = null != this.reflectionTexture && !this.reflectionTexture.gammaSpace, Sb.IS_REFRACTION_LINEAR = null != this.refractionTexture && !this.refractionTexture.gammaSpace
+           },
+           metadata: fP
+         }, yP, zP), (0, AP.j)(null, null, RP, {
+           kind: "field",
+           name: "id",
+           static: !1,
+           private: !1,
+           access: {
+             has: PP => "id" in PP,
+             get: PP => PP.id,
+             set: (PP, JP) => {
+               PP.id = JP
```

#### 87. `bundles/preprod.bloxd.io/chunks/js/329.js` (Changed code · before: `L1489-L1549` → after: `L830-L841`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbeR830) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbe) · [After (L830-L841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/329.js#L830-L841) · [Before (L1489-L1549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/329.js#L1489-L1549)

```diff
-             if (Sb._areFresnelDirty && (bb.FresnelEnabled ? (this._diffuseFresnelParameters || this._opacityFresnelParameters || this._emissiveFresnelParameters || this._refractionFresnelParameters || this._reflectionFresnelParameters) && (Sb.DIFFUSEFRESNEL = this._diffuseFresnel … [truncated]
-               for (let bb = 0; bb < Lb.lightSources.length; bb++)
-                 if (!Lb.lightSources[bb]._isReady()) return !1;
-             (0, Nb.fb)(Lb, Hb, this._useLogarithmicDepth, this.pointsCloud, this.fogEnabled, this.needAlphaTestingForMesh(Lb), Sb, this._applyDecalMapAfterDetailMap, this._useVertexPulling, Qb.getRenderingMesh(), this._isVertexOutputInvariant), (0, Nb._)(Hb, rb, this, Sb, Yb, nul … [truncated]
-             let wb = !1;
-             if (Sb.isDirty) {
-               const Yb = Sb._areLightsDisposed;
-               Sb.markAsProcessed();
-               const Vb = new kb.b;
-               Sb.REFLECTION && Vb.addFallback(0, "REFLECTION"), Sb.SPECULAR && Vb.addFallback(0, "SPECULAR"), Sb.BUMP && Vb.addFallback(0, "BUMP"), Sb.PARALLAX && Vb.addFallback(1, "PARALLAX"), Sb.PARALLAX_RHS && Vb.addFallback(1, "PARALLAX_RHS"), Sb.PARALLAXOCCLUSION && Vb.addFa … [truncated]
-               const Ab = [fb.j.PositionKind];
-               Sb.NORMAL && Ab.push(fb.j.NormalKind), Sb.TANGENT && Ab.push(fb.j.TangentKind);
-               for (let bb = 1; bb <= 6; ++bb) Sb["UV" + bb] && Ab.push(`uv${1===bb?"":bb}`);
-               Sb.VERTEXCOLOR && Ab.push(fb.j.ColorKind), (0, Nb.K)(Ab, Lb, Sb, Vb), (0, Nb.N)(Ab, Sb), (0, Nb.R)(Ab, Lb, Sb), (0, Nb.G)(Ab, Lb, Sb);
-               let Xb = "default";
-               const Gb = ["world", "view", "viewProjection", "vEyePosition", "vLightsType", "vAmbientColor", "vDiffuseColor", "vSpecularColor", "vEmissiveColor", "visibility", "vFogInfos", "vFogColor", "pointSize", "vDiffuseInfos", "vAmbientInfos", "vOpacityInfos", "vEmissiveInfo … [truncated]
- ... (45 more removed lines; see GitHub link above)
+           },
+           metadata: fP
+         }, pP, xP), (0, AP.j)(null, null, gP, {
+           kind: "field",
+           name: "uniqueId",
+           static: !1,
+           private: !1,
+           access: {
+             has: PP => "uniqueId" in PP,
+             get: PP => PP.uniqueId,
+             set: (PP, JP) => {
+               PP.uniqueId = JP
```

#### 88. `bundles/preprod.bloxd.io/chunks/js/329.js` (Changed code · before: `L1551-L1715` → after: `L843-L854`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbeR843) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbe) · [After (L843-L854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/329.js#L843-L854) · [Before (L1551-L1715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/329.js#L1551-L1715)

```diff
-             return !(!Qb.effect || !Qb.effect.isReady()) && (Sb._renderId = Hb.getRenderId(), Vb._wasPreviouslyReady = !wb, Vb._wasPreviouslyUsingInstances = Yb, this._checkScenePerformancePriority(), !0)
-           }
-           buildUniformLayout() {
-             const bb = this._uniformBuffer;
-             bb.addUniform("diffuseLeftColor", 4), bb.addUniform("diffuseRightColor", 4), bb.addUniform("opacityParts", 4), bb.addUniform("reflectionLeftColor", 4), bb.addUniform("reflectionRightColor", 4), bb.addUniform("refractionLeftColor", 4), bb.addUniform("refractionRightCol … [truncated]
-           }
-           bindForSubMesh(Lb, Qb, Yb) {
-             const Vb = this.N_(),
-               Hb = Yb.materialDefines;
-             if (!Hb) return;
-             const fb = Yb.effect;
-             if (!fb) return;
-             this._activeEffect = fb, Qb.getMeshUniformBuffer().bindToEffect(fb, "Mesh"), Qb.transferToEffect(Lb), this._uniformBuffer.bindToEffect(fb, "Material"), this.prePassConfiguration.bindForSubMesh(this._activeEffect, Vb, Qb, Lb, this.isFrozen), zb.e.Bind(Vb.MG().currentRe … [truncated]
-             const mb = Vb.activeCamera;
-             mb ? this._uniformBuffer.updateFloat4("cameraInfo", mb.minZ, mb.maxZ, 0, 0) : this._uniformBuffer.updateFloat4("cameraInfo", 0, 0, 0, 0);
-             const Ab = this.textureRepetitionHexTilingParams;
- ... (149 more removed lines; see GitHub link above)
+           },
+           metadata: fP
+         }, LP, HP), (0, AP.j)(null, null, jP, {
+           kind: "field",
+           name: "state",
+           static: !1,
+           private: !1,
+           access: {
+             has: PP => "state" in PP,
+             get: PP => PP.state,
+             set: (PP, JP) => {
+               PP.state = JP
```

#### 89. `bundles/preprod.bloxd.io/chunks/js/329.js` (Changed code · before: `L1717-L2730` → after: `L856-L880`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbeR856) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-355153beae96054e1698b6d3d4c188365a2b059cf4e46ae7520eb845e0873cbe) · [After (L856-L880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/329.js#L856-L880) · [Before (L1717-L2730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/329.js#L1717-L2730)

```diff
-           })], pL = [(0, Vb.E)("useEmissiveAsIllumination")], ML = [(0, Vb.d)("_markAllSubMeshesAsTexturesDirty")], oL = [(0, Vb.E)("linkEmissiveWithDiffuse")], jL = [(0, Vb.d)("_markAllSubMeshesAsTexturesDirty")], IL = [(0, Vb.E)("useSpecularOverAlpha")], EL = [(0, Vb.d)("_markA … [truncated]
-             kind: "accessor",
-             name: "diffuseTexture",
-             static: !1,
-             private: !1,
-             access: {
-               has: bb => "diffuseTexture" in bb,
-               get: bb => bb.diffuseTexture,
-               set: (bb, Lb) => {
-                 bb.diffuseTexture = Lb
-               }
-             },
-             metadata: Lb
-           }, KQ, pQ), (0, Yb.i)(bb, null, rL, {
-             kind: "accessor",
-             name: "ambientTexture",
- ... (998 more removed lines; see GitHub link above)
+           },
+           metadata: fP
+         }, ZP, nP), (0, AP.j)(null, null, vP, {
+           kind: "field",
+           name: "metadata",
+           static: !1,
+           private: !1,
+           access: {
+             has: PP => "metadata" in PP,
+             get: PP => PP.metadata,
+             set: (PP, JP) => {
+               PP.metadata = JP
+             }
+           },
+           metadata: fP
+         }, DP, TP), fP && Object.defineProperty(PP, Symbol.metadata, {
+ ... (9 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/330.js` (c6caxy.bad429cd → i61msn.7a9e44af)

- **File**: `bundles/preprod.bloxd.io/chunks/js/330.js` (109 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca)

#### 1. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/330.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/330.js#L4)

```diff
-   44487: (bb, Lb, Qb) => {
+   45597: (PP, JP, RP) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/330.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/330.js#L6)

```diff
-       b: () => Yb
+       e: () => eP
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L9-L10` → after: `L19-L94`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L19-L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/330.js#L19-L94) · [Before (L9-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/330.js#L9-L10)

```diff
-       constructor(bb, Lb, Qb) {
-         this.bu = bb, this.bv = Lb, this.distance = Qb, this.faceId = 0, this.subMeshId = 0, this._internalSubMeshId = 0
+       constructor() {
+         this._zoomStopsAnimation = !1, this._idleRotationSpeed = .05, this._idleRotationWaitTime = 2e3, this._idleRotationSpinupTime = 2e3, this.targetAlpha = null, this._attachedCamera = null, this._isPointerDown = !1, this._lastFrameTime = null, this._lastInteractionTime = -1 / … [truncated]
+       }
+       get name() {
+         return "AutoRotation"
+       }
+       set zoomStopsAnimation(PP) {
+         this._zoomStopsAnimation = PP
+       }
+       get zoomStopsAnimation() {
+         return this._zoomStopsAnimation
+       }
+       set idleRotationSpeed(PP) {
+         this._idleRotationSpeed = PP
+       }
+       get idleRotationSpeed() {
+ ... (60 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L13-L20` → after: `L97`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR97) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/330.js#L97) · [Before (L13-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/330.js#L13-L20)

```diff
-   },
-   44500: (bb, Lb, Qb) => {
-     Qb.d(Lb, {
-       e: () => Sb
-     });
-     var Yb = Qb(40638),
-       Vb = Qb(40628),
-       Hb = Qb(40630);
+     RP(45603);
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L22-L137` → after: `L99-L117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR99) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L99-L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/330.js#L99-L117) · [Before (L22-L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/330.js#L22-L137)

```diff
-       constructor(bb, Lb, Qb) {
-         this.vectors = (0, Yb.b)(8, Vb.l.Zero), this.center = Vb.l.Zero(), this.centerWorld = Vb.l.Zero(), this.extendSize = Vb.l.Zero(), this.extendSizeWorld = Vb.l.Zero(), this.directions = (0, Yb.b)(3, Vb.l.Zero), this.vectorsWorld = (0, Yb.b)(8, Vb.l.Zero), this.minimumWorld  … [truncated]
-       }
-       reConstruct(bb, Lb, Qb) {
-         const Yb = bb.x,
-           Hb = bb.y,
-           Sb = bb.z,
-           rb = Lb.x,
-           fb = Lb.y,
-           mb = Lb.z,
-           Ab = this.vectors;
-         this.minimum.vYb(Yb, Hb, Sb), this.maximum.vYb(rb, fb, mb), Ab[0].vYb(Yb, Hb, Sb), Ab[1].vYb(rb, fb, mb), Ab[2].vYb(rb, Hb, Sb), Ab[3].vYb(Yb, fb, Sb), Ab[4].vYb(Yb, Hb, mb), Ab[5].vYb(rb, fb, Sb), Ab[6].vYb(Yb, fb, mb), Ab[7].vYb(rb, Hb, mb), Lb.addToRef(bb, this.center) … [truncated]
-       }
-       scale(bb) {
-         const Lb = Sb._TmpVector3,
-           Qb = this.maximum.subtractToRef(this.minimum, Lb[0]),
- ... (100 more removed lines; see GitHub link above)
+       constructor() {
+         this._easingMode = yP.EASINGMODE_EASEIN
+       }
+       setEasingMode(PP) {
+         const JP = Math.min(Math.max(PP, 0), 2);
+         this._easingMode = JP
+       }
+       getEasingMode() {
+         return this._easingMode
+       }
+       easeInCore(PP) {
+         throw new Error("You must implement this method")
+       }
+       ease(PP) {
+         switch (this._easingMode) {
+           case yP.EASINGMODE_EASEIN:
+ ... (3 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L139` → after: `L119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/330.js#L119) · [Before (L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/330.js#L139)

```diff
-         return !0
+         return PP >= .5 ? .5 * (1 - this.easeInCore(2 * (1 - PP))) + .5 : .5 * this.easeInCore(2 * PP)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L142-L150` → after: `L122-L123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L122-L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/330.js#L122-L123) · [Before (L142-L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/330.js#L142-L150)

```diff
-     Sb._TmpVector3 = (0, Yb.b)(3, Vb.l.Zero)
-   },
-   44495: (bb, Lb, Qb) => {
-     Qb.d(Lb, {
-       b: () => Fb
-     });
-     var Yb = Qb(40638),
-       Vb = Qb(40628),
-       Hb = Qb(44500);
+     yP.EASINGMODE_EASEIN = 0, yP.EASINGMODE_EASEOUT = 1, yP.EASINGMODE_EASEINOUT = 2;
+     var zP = RP(45608);
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L152-L180` → after: `L125-L158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L125-L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/330.js#L125-L158) · [Before (L152-L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/330.js#L152-L180)

```diff
-       constructor(bb, Lb, Qb) {
-         this.center = Vb.l.Zero(), this.centerWorld = Vb.l.Zero(), this.minimum = Vb.l.Zero(), this.maximum = Vb.l.Zero(), this.reConstruct(bb, Lb, Qb)
-       }
-       reConstruct(bb, Lb, Qb) {
-         this.minimum.qD(bb), this.maximum.qD(Lb);
-         const Yb = Vb.l.Distance(bb, Lb);
-         Lb.addToRef(bb, this.center).scaleInPlace(.5), this.radius = .5 * Yb, this._update(Qb || Vb.c.IdentityReadOnly)
-       }
-       scale(bb) {
-         const Lb = Sb._TmpVector3,
-           Qb = this.maximum.subtractToRef(this.minimum, Lb[0]),
-           Yb = Qb.length();
-         Qb.normalizeFromLength(Yb);
-         const Vb = Yb * bb,
-           Hb = Qb.scaleInPlace(.5 * Vb),
-           rb = this.center.subtractToRef(Hb, Lb[1]),
- ... (13 more removed lines; see GitHub link above)
+       constructor() {
+         this.transitionDuration = 450, this.lowerRadiusTransitionRange = 2, this.upperRadiusTransitionRange = -2, this._autoTransitionRange = !1, this._attachedCamera = null, this._radiusIsAnimating = !1, this._radiusBounceTransition = null, this._animatables = new Array
+       }
+       get name() {
+         return "Bouncing"
+       }
+       get autoTransitionRange() {
+         return this._autoTransitionRange
+       }
+       set autoTransitionRange(PP) {
+         if (this._autoTransitionRange === PP) return;
+         this._autoTransitionRange = PP;
+         const JP = this._attachedCamera;
+         JP && (PP ? this._onMeshTargetChangedObserver = JP.onMeshTargetChangedObservable.add((PP => {
+           if (PP && (PP.computeWorldMatrix(!0), PP.yE)) {
+             const JP = PP.yE().diagonalLength;
+ ... (18 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L182-L207` → after: `L160-L170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L160-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/330.js#L160-L170) · [Before (L182-L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/330.js#L182-L207)

```diff
-       isInFrustum(bb) {
-         const Lb = this.centerWorld,
-           Qb = this.radiusWorld;
-         for (let Yb = 0; Yb < 6; Yb++)
-           if (bb[Yb].dotCoordinate(Lb) <= -Qb) return !1;
-         return !0
-       }
-       isCenterInFrustum(bb) {
-         const Lb = this.centerWorld;
-         for (let Qb = 0; Qb < 6; Qb++)
-           if (bb[Qb].dotCoordinate(Lb) < 0) return !1;
-         return !0
-       }
-       intersectsPoint(bb) {
-         const Lb = Vb.l.DistanceSquared(this.centerWorld, bb);
-         return !(this.radiusWorld * this.radiusWorld < Lb)
- ... (10 more removed lines; see GitHub link above)
+       _applyBoundRadiusAnimation(PP) {
+         if (!this._attachedCamera) return;
+         this._radiusBounceTransition || (pP.EasingFunction.setEasingMode(pP.EasingMode), this._radiusBounceTransition = zP.c.CreateAnimation("radius", zP.c.ANIMATIONTYPE_FLOAT, 60, pP.EasingFunction)), this._cachedWheelPrecision = this._attachedCamera.wheelPrecision, this._attach … [truncated]
+         const JP = zP.c.TransitionTo("radius", this._attachedCamera.radius + PP, this._attachedCamera, this._attachedCamera.YM(), 60, this._radiusBounceTransition, this.transitionDuration, (() => this._clearAnimationLocks()));
+         JP && this._animatables.push(JP)
+       }
+       _clearAnimationLocks() {
+         this._radiusIsAnimating = !1, this._attachedCamera && (this._attachedCamera.wheelPrecision = this._cachedWheelPrecision)
+       }
+       stopAllAnimations() {
+         for (this._attachedCamera && (this._attachedCamera.animations = []); this._animatables.length;) this._animatables[0].onAnimationEnd = null, this._animatables[0].stop(), this._animatables.shift()
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L210-L224` → after: `L173-L182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L173-L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/330.js#L173-L182) · [Before (L210-L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/330.js#L210-L224)

```diff
-     Sb._TmpVector3 = (0, Yb.b)(3, Vb.l.Zero);
-     const rb = {
-         min: 0,
-         max: 0
-       },
-       fb = {
-         min: 0,
-         max: 0
-       },
-       mb = (bb, Lb, Qb) => {
-         const Yb = Vb.l.Dot(Lb.centerWorld, bb),
-           Hb = Math.abs(Vb.l.Dot(Lb.directions[0], bb)) * Lb.extendSize.x + Math.abs(Vb.l.Dot(Lb.directions[1], bb)) * Lb.extendSize.y + Math.abs(Vb.l.Dot(Lb.directions[2], bb)) * Lb.extendSize.z;
-         Qb.min = Yb - Hb, Qb.max = Yb + Hb
-       },
-       Ab = (bb, Lb, Qb) => (mb(bb, Lb, rb), mb(bb, Qb, fb), !(rb.min > fb.max || fb.min > rb.max));
+     pP.EasingFunction = new class extends yP {
+       constructor() {
+         let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1;
+         super(), this.amplitude = PP
+       }
+       easeInCore(PP) {
+         const JP = Math.max(0, this.amplitude);
+         return Math.pow(PP, 3) - PP * JP * Math.sin(3.141592653589793 * PP)
+       }
+     }(.3), pP.EasingMode = yP.EASINGMODE_EASEOUT;
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L226-L227` → after: `L184-L185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L184-L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/330.js#L184-L185) · [Before (L226-L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/330.js#L226-L227)

```diff
-       constructor(bb, Lb, Qb) {
-         this._isLocked = !1, this.boundingBox = new Hb.e(bb, Lb, Qb), this.tAb = new Sb(bb, Lb, Qb)
+       constructor() {
+         this.onTargetFramingAnimationEndObservable = new sP.b, this._mode = xP.FitFrustumSidesMode, this._radiusScale = 1, this._positionScale = .5, this._defaultElevation = .3, this._elevationReturnTime = 1500, this._elevationReturnWaitTime = 1e3, this._zoomStopsAnimation = !1,  … [truncated]
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L229-L230` → after: `L187-L188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L187-L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/330.js#L187-L188) · [Before (L229-L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/330.js#L229-L230)

```diff
-       reConstruct(bb, Lb, Qb) {
-         this.boundingBox.reConstruct(bb, Lb, Qb), this.tAb.reConstruct(bb, Lb, Qb)
+       get name() {
+         return "Framing"
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L232-L233` → after: `L190-L191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L190-L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/330.js#L190-L191) · [Before (L232-L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/330.js#L232-L233)

```diff
-       get minimum() {
-         return this.boundingBox.minimum
+       set mode(PP) {
+         this._mode = PP
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L235-L236` → after: `L193-L194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L193-L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/330.js#L193-L194) · [Before (L235-L236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/330.js#L235-L236)

```diff
-       get maximum() {
-         return this.boundingBox.maximum
+       get mode() {
+         return this._mode
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L238-L239` → after: `L196-L197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L196-L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/330.js#L196-L197) · [Before (L238-L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/330.js#L238-L239)

```diff
-       get isLocked() {
-         return this._isLocked
+       set radiusScale(PP) {
+         this._radiusScale = PP
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L241-L242` → after: `L199-L200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L199-L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/330.js#L199-L200) · [Before (L241-L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/330.js#L241-L242)

```diff
-       set isLocked(bb) {
-         this._isLocked = bb
+       get radiusScale() {
+         return this._radiusScale
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L244-L245` → after: `L202-L203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L202-L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/330.js#L202-L203) · [Before (L244-L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/330.js#L244-L245)

```diff
-       update(bb) {
-         this._isLocked || (this.boundingBox._update(bb), this.tAb._update(bb))
+       set positionScale(PP) {
+         this._positionScale = PP
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L247-L250` → after: `L205-L206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L205-L206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/330.js#L205-L206) · [Before (L247-L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/330.js#L247-L250)

```diff
-       centerOn(bb, Lb) {
-         const Qb = Fb._TmpVector3[0].qD(bb).EAb(Lb),
-           Yb = Fb._TmpVector3[1].qD(bb).addInPlace(Lb);
-         return this.boundingBox.reConstruct(Qb, Yb, this.boundingBox.getWorldMatrix()), this.tAb.reConstruct(Qb, Yb, this.boundingBox.getWorldMatrix()), this
+       get positionScale() {
+         return this._positionScale
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L252-L255` → after: `L208-L209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L208-L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/330.js#L208-L209) · [Before (L252-L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/330.js#L252-L255)

```diff
-       encapsulate(bb) {
-         const Lb = Vb.l.Minimize(this.minimum, bb),
-           Qb = Vb.l.Maximize(this.maximum, bb);
-         return this.reConstruct(Lb, Qb, this.boundingBox.getWorldMatrix()), this
+       set defaultElevation(PP) {
+         this._defaultElevation = PP
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L257-L261` → after: `L211-L212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L211-L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/330.js#L211-L212) · [Before (L257-L261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/330.js#L257-L261)

```diff
-       encapsulateBoundingInfo(bb) {
-         const Lb = Vb.h.Matrix[0];
-         this.boundingBox.getWorldMatrix().invertToRef(Lb);
-         const Qb = Vb.h.jG[0];
-         return Vb.l.TransformCoordinatesToRef(bb.boundingBox.minimumWorld, Lb, Qb), this.encapsulate(Qb), Vb.l.TransformCoordinatesToRef(bb.boundingBox.maximumWorld, Lb, Qb), this.encapsulate(Qb), this
+       get defaultElevation() {
+         return this._defaultElevation
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L263-L264` → after: `L214-L215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L214-L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/330.js#L214-L215) · [Before (L263-L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/330.js#L263-L264)

```diff
-       scale(bb) {
-         return this.boundingBox.scale(bb), this.tAb.scale(bb), this
+       set elevationReturnTime(PP) {
+         this._elevationReturnTime = PP
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L266-L270` → after: `L217-L218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L217-L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/330.js#L217-L218) · [Before (L266-L270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/330.js#L266-L270)

```diff
-       isInFrustum(bb) {
-         let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
-         if ((2 === Lb || 3 === Lb) && this.tAb.isCenterInFrustum(bb)) return !0;
-         if (!this.tAb.isInFrustum(bb)) return !1;
-         return !(1 !== Lb && 3 !== Lb) || this.boundingBox.isInFrustum(bb)
+       get elevationReturnTime() {
+         return this._elevationReturnTime
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L272-L274` → after: `L220-L221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L220-L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/330.js#L220-L221) · [Before (L272-L274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/330.js#L272-L274)

```diff
-       get diagonalLength() {
-         const bb = this.boundingBox;
-         return bb.maximumWorld.subtractToRef(bb.minimumWorld, Fb._TmpVector3[0]).length()
+       set elevationReturnWaitTime(PP) {
+         this._elevationReturnWaitTime = PP
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L276-L277` → after: `L223-L224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L223-L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/330.js#L223-L224) · [Before (L276-L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/330.js#L276-L277)

```diff
-       isCompletelyInFrustum(bb) {
-         return this.boundingBox.isCompletelyInFrustum(bb)
+       get elevationReturnWaitTime() {
+         return this._elevationReturnWaitTime
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L279-L280` → after: `L226-L227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L226-L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/330.js#L226-L227) · [Before (L279-L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/330.js#L279-L280)

```diff
-       _checkCollision(bb) {
-         return bb._canDoCollision(this.tAb.centerWorld, this.tAb.radiusWorld, this.boundingBox.minimumWorld, this.boundingBox.maximumWorld)
+       set zoomStopsAnimation(PP) {
+         this._zoomStopsAnimation = PP
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L282-L283` → after: `L229-L230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L229-L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/330.js#L229-L230) · [Before (L282-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/330.js#L282-L283)

```diff
-       intersectsPoint(bb) {
-         return !!this.tAb.centerWorld && (!!this.tAb.intersectsPoint(bb) && !!this.boundingBox.intersectsPoint(bb))
+       get zoomStopsAnimation() {
+         return this._zoomStopsAnimation
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L285-L291` → after: `L232-L233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L232-L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/330.js#L232-L233) · [Before (L285-L291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/330.js#L285-L291)

```diff
-       intersects(bb, Lb) {
-         if (!Sb.Intersects(this.tAb, bb.tAb)) return !1;
-         if (!Hb.e.Intersects(this.boundingBox, bb.boundingBox)) return !1;
-         if (!Lb) return !0;
-         const Qb = this.boundingBox,
-           Yb = bb.boundingBox;
-         return !!Ab(Qb.directions[0], Qb, Yb) && (!!Ab(Qb.directions[1], Qb, Yb) && (!!Ab(Qb.directions[2], Qb, Yb) && (!!Ab(Yb.directions[0], Qb, Yb) && (!!Ab(Yb.directions[1], Qb, Yb) && (!!Ab(Yb.directions[2], Qb, Yb) && (!!Ab(Vb.l.Cross(Qb.directions[0], Yb.directions[0]), Qb … [truncated]
+       set framingTime(PP) {
+         this._framingTime = PP
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L293-L339` → after: `L235-L343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L235-L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/330.js#L235-L343) · [Before (L293-L339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/330.js#L293-L339)

```diff
-     }
-     Fb._TmpVector3 = (0, Yb.b)(2, Vb.l.Zero)
-   },
-   44534: (bb, Lb, Qb) => {
-     Qb.d(Lb, {
-       b: () => Hb,
-       e: () => fb,
-       f: () => rb,
-       h: () => Sb
-     });
-     var Yb = Qb(44354),
-       Vb = Qb(40628);
- 
-     function Hb(bb) {
-       -1 === bb.indexOf("vClipPlane") && bb.push("vClipPlane"), -1 === bb.indexOf("vClipPlane2") && bb.push("vClipPlane2"), -1 === bb.indexOf("vClipPlane3") && bb.push("vClipPlane3"), -1 === bb.indexOf("vClipPlane4") && bb.push("vClipPlane4"), -1 === bb.indexOf("vClipPlane5") &&  … [truncated]
-     }
- ... (31 more removed lines; see GitHub link above)
+       get framingTime() {
+         return this._framingTime
+       }
+       get attachedNode() {
+         return this._attachedCamera
+       }
+       init() {}
+       attach(PP) {
+         this._attachedCamera = PP;
+         const JP = this._attachedCamera.YM();
+         xP.EasingFunction.setEasingMode(xP.EasingMode), this._onPrePointerObservableObserver = JP.onPrePointerObservable.add((PP => {
+           PP.type !== IP.b.POINTERDOWN ? PP.type === IP.b.POINTERUP && (this._isPointerDown = !1) : this._isPointerDown = !0
+         })), this._onMeshTargetChangedObserver = PP.onMeshTargetChangedObservable.add((PP => {
+           PP && PP.yE && this.zoomOnMesh(PP, void 0, (() => {
+             this.onTargetFramingAnimationEndObservable.notifyObservers()
+           }))
+ ... (93 more added lines; see GitHub link above)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L342-L347` → after: `L346`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/330.js#L346) · [Before (L342-L347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/330.js#L342-L347)

```diff
-   },
-   44547: (bb, Lb, Qb) => {
-     Qb.d(Lb, {
-       b: () => Yb
-     });
-     class Yb {
+     xP.EasingFunction = new class extends yP {
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L349-L376` → after: `L348-L404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L348-L404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/330.js#L348-L404) · [Before (L349-L376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/330.js#L349-L376)

```diff
-         this._defines = {}, this._currentRank = 32, this._maxRank = -1, this._mesh = null
-       }
-       unBindMesh() {
-         this._mesh = null
-       }
-       addFallback(bb, Lb) {
-         this._defines[bb] || (bb < this._currentRank && (this._currentRank = bb), bb > this._maxRank && (this._maxRank = bb), this._defines[bb] = new Array), this._defines[bb].push(Lb)
-       }
-       addCPUSkinningFallback(bb, Lb) {
-         this._mesh = Lb, bb < this._currentRank && (this._currentRank = bb), bb > this._maxRank && (this._maxRank = bb)
-       }
-       get hasMoreFallbacks() {
-         return this._currentRank <= this._maxRank
-       }
-       reduce(bb, Lb) {
-         if (this._mesh && this._mesh.computeBonesUsingShaders && this._mesh.numBoneInfluencers > 0) {
- ... (12 more removed lines; see GitHub link above)
+         let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 2;
+         super(), this.exponent = PP
+       }
+       easeInCore(PP) {
+         return this.exponent <= 0 ? PP : (Math.exp(this.exponent * PP) - 1) / (Math.exp(this.exponent) - 1)
+       }
+     }, xP.EasingMode = yP.EASINGMODE_EASEINOUT, xP.IgnoreBoundsSizeMode = 0, xP.FitFrustumSidesMode = 1;
+     var LP = RP(44764),
+       HP = RP(44758),
+       ZP = RP(44792),
+       nP = RP(44651);
+     let DP = (() => {
+         var PP;
+         let JP, RP = [],
+           sP = [];
+         return PP = class {
+ ... (41 more added lines; see GitHub link above)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L379` → after: `L433-L441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR433) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L433-L441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/330.js#L433-L441) · [Before (L379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/330.js#L379)

```diff
-             } else !this._mesh.material && Yb.computeBonesUsingShaders && Yb.numBoneInfluencers > 0 && (Yb.computeBonesUsingShaders = !1)
+               }
+             }, this._observer = this.camera.YM()._inputManager._addCameraPointerObserver(this._pointerInput, IP.b.POINTERDOWN | IP.b.POINTERUP | IP.b.POINTERMOVE | IP.b.POINTERDOUBLETAP), this._onLostFocus = () => {
+               this._pointA = this._pointB = null, AP = 0, fP = null, this.onLostFocus()
+             }, this._contextMenuBind = PP => this.onContextMenu(PP), RP && RP.addEventListener("contextmenu", this._contextMenuBind, !1);
+             const sP = this.camera.YM().Ky().getHostWindow();
+             sP && nP.e.RegisterTopRootEvents(sP, [{
+               name: "blur",
+               handler: this._onLostFocus
+             }])
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L381-L405` → after: `L443-L753`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L443-L753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/330.js#L443-L753) · [Before (L381-L405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/330.js#L381-L405)

```diff
-         } else {
-           const Lb = this._defines[this._currentRank];
-           if (Lb)
-             for (let Qb = 0; Qb < Lb.length; Qb++) bb = bb.replace("#define " + Lb[Qb], "");
-           this._currentRank++
-         }
-         return bb
-       }
-     }
-   },
-   44475: (bb, Lb, Qb) => {
-     Qb.d(Lb, {
-       c: () => ab
-     });
-     var Yb = Qb(44185),
-       Vb = Qb(44189),
- ... (9 more removed lines; see GitHub link above)
+           detachControl() {
+             if (this._onLostFocus) {
+               const PP = this.camera.YM().Ky().getHostWindow();
+               PP && nP.e.UnregisterTopRootEvents(PP, [{
+                 name: "blur",
+                 handler: this._onLostFocus
+               }])
+             }
+             if (this._observer) {
+               if (this.camera.YM()._inputManager._removeCameraPointerObserver(this._observer), this._observer = null, this._contextMenuBind) {
+                 const PP = this.camera.YM().Ky().getInputElement();
+                 PP && PP.removeEventListener("contextmenu", this._contextMenuBind)
+               }
+               this._onLostFocus = null
+             }
+             this._altKey = !1, this._ctrlKey = !1, this._metaKey = !1, this._shiftKey = !1, this._buttonsPressed = 0, this._currentMousePointerIdDown = -1
+ ... (295 more added lines; see GitHub link above)
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L408` → after: `L756-L776`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR756) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L756-L776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/330.js#L756-L776) · [Before (L408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/330.js#L408)

```diff
-       let Lb, Qb, Hb, Sb, rb, fb, mb, Ab, Fb, wb, Gb, Tb, kb = [];
+       let JP, RP, sP, GP, lP, wP, IP, gP, jP, vP, yP, zP = [],
+         pP = [],
+         xP = [],
+         LP = [],
+         HP = [],
+         ZP = [],
+         DP = [],
+         TP = [],
+         hP = [],
+         YP = [],
+         iP = [],
+         WP = [],
+         mP = [],
+         OP = [],
+         rP = [],
+         XP = [],
+ ... (5 more added lines; see GitHub link above)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L411-L483` → after: `L779-L806`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR779) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L779-L806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/330.js#L779-L806) · [Before (L411-L483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/330.js#L411-L483)

```diff
-           this._func = (0, Yb.l)(this, kb), this.reset()
-         }
-         reset() {
-           this.enabled = !1, this.mask = 255, this.funcRef = 1, this.funcMask = 255, this.func = 519, this.opStencilFail = 7680, this.opDepthFail = 7680, this.opStencilDepthPass = 7681, this.backFunc = 519, this.backOpStencilFail = 7680, this.backOpDepthFail = 7680, this.backOpSt … [truncated]
-         }
-         get func() {
-           return this._func
-         }
-         set func(bb) {
-           this._func = bb
-         }
-         get backFunc() {
-           return this._backFunc
-         }
-         set backFunc(bb) {
-           this._backFunc = bb
- ... (57 more removed lines; see GitHub link above)
+           this.camera = (0, AP.l)(this, zP), this.keysUp = (0, AP.l)(this, pP, [38]), this.keysDown = ((0, AP.l)(this, xP), (0, AP.l)(this, LP, [40])), this.keysLeft = ((0, AP.l)(this, HP), (0, AP.l)(this, ZP, [37])), this.keysRight = ((0, AP.l)(this, DP), (0, AP.l)(this, TP, [39 … [truncated]
+             ctrl: !1,
+             alt: !1
+           }, this._keyboardConditions = {
+             modifiers: this._keyboardModifiers
+           }, this._rotateDirection = new SP.o, this._panDirection = new SP.o
+         }
+         get useAltToZoom() {
+           return this._useAltToZoom
+         }
+         set useAltToZoom(PP) {
+           this._useAltToZoom = PP, this._applyUseAltToZoomToInputMap()
+         }
+         _applyUseAltToZoomToInputMap() {
+           if (!this.camera?.movement) return;
+           const PP = this.camera.movement.input,
+ ... (12 more added lines; see GitHub link above)
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L485-L486` → after: `L808-L848`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR808) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L808-L848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/330.js#L808-L848) · [Before (L485-L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/330.js#L485-L486)

```diff
-         set enabled(bb) {
-           this._enabled = bb
+         attachControl(PP) {
+           PP = nP.e.BackCompatCameraNoPreventDefault(arguments), this._onCanvasBlurObserver || (this._scene = this.camera.YM(), this._engine = this._scene.Ky(), this._applyUseAltToZoomToInputMap(), this._onCanvasBlurObserver = this._engine.onCanvasBlurObservable.add((() => {
+             this._keys.length = 0
+           })), this._onKeyboardObserver = this._scene.onKeyboardObservable.add((JP => {
+             const RP = JP.event;
+             if (!RP.metaKey)
+               if (JP.type === aP.d.KEYDOWN) {
+                 if (this._ctrlPressed = RP.ctrlKey, this._altPressed = RP.altKey, -1 !== this.keysUp.indexOf(RP.keyCode) || -1 !== this.keysDown.indexOf(RP.keyCode) || -1 !== this.keysLeft.indexOf(RP.keyCode) || -1 !== this.keysRight.indexOf(RP.keyCode) || -1 !== this.keysReset.i … [truncated]
+                   -1 === this._keys.indexOf(RP.keyCode) && this._keys.push(RP.keyCode), RP.preventDefault && (PP || RP.preventDefault())
+                 }
+               } else if (-1 !== this.keysUp.indexOf(RP.keyCode) || -1 !== this.keysDown.indexOf(RP.keyCode) || -1 !== this.keysLeft.indexOf(RP.keyCode) || -1 !== this.keysRight.indexOf(RP.keyCode) || -1 !== this.keysReset.indexOf(RP.keyCode) || -1 !== this.keysZoomIn.indexOf(RP.k … [truncated]
+               const JP = this._keys.indexOf(RP.keyCode);
+               JP >= 0 && this._keys.splice(JP, 1), RP.preventDefault && (PP || RP.preventDefault())
+             }
+           })))
+         }
+ ... (25 more added lines; see GitHub link above)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L489-L495` → after: `L851`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR851) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/330.js#L851) · [Before (L489-L495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/330.js#L489-L495)

```diff
-           return "MaterialStencilState"
-         }
-         copyTo(bb) {
-           Xb.b.Clone((() => bb), this)
-         }
-         serialize() {
-           return Xb.b.Serialize(this)
+           return "ArcRotateCameraKeyboardMoveInput"
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L497-L498` → after: `L853-L854`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR853) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L853-L854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/330.js#L853-L854) · [Before (L497-L498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/330.js#L497-L498)

```diff
-         parse(bb, Lb, Qb) {
-           Xb.b.Parse((() => this), bb, Lb, Qb)
+         getSimpleName() {
+           return "keyboard"
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L502` → after: `L858`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR858) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/330.js#L858) · [Before (L502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/330.js#L502)

```diff
-         Lb = [(0, Vb.E)()], Qb = [(0, Vb.E)()], Hb = [(0, Vb.E)()], Sb = [(0, Vb.E)()], rb = [(0, Vb.E)()], fb = [(0, Vb.E)()], mb = [(0, Vb.E)()], Ab = [(0, Vb.E)()], Fb = [(0, Vb.E)()], wb = [(0, Vb.E)()], Gb = [(0, Vb.E)()], Tb = [(0, Vb.E)()], (0, Yb.i)(bb, null, Lb, {
+         JP = [(0, fP.F)()], RP = [(0, fP.F)()], sP = [(0, fP.F)()], GP = [(0, fP.F)()], lP = [(0, fP.F)()], wP = [(0, fP.F)()], IP = [(0, fP.F)()], gP = [(0, fP.F)()], jP = [(0, fP.F)()], vP = [(0, fP.F)()], yP = [(0, fP.F)()], (0, AP.j)(PP, null, yP, {
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L504` → after: `L860`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR860) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/330.js#L860) · [Before (L504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/330.js#L504)

```diff
-           name: "func",
+           name: "useAltToZoom",
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L508-L509` → after: `L864-L865`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR864) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L864-L865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/330.js#L864-L865) · [Before (L508-L509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/330.js#L508-L509)

```diff
-             has: bb => "func" in bb,
-             get: bb => bb.func
+             has: PP => "useAltToZoom" in PP,
+             get: PP => PP.useAltToZoom
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L512-L524` → after: `L868-L870`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR868) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L868-L870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/330.js#L868-L870) · [Before (L512-L524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/330.js#L512-L524)

```diff
-         }, null, kb), (0, Yb.i)(bb, null, Qb, {
-           kind: "getter",
-           name: "backFunc",
-           static: !1,
-           private: !1,
-           access: {
-             has: bb => "backFunc" in bb,
-             get: bb => bb.backFunc
-           },
-           metadata: Xb
-         }, null, kb), (0, Yb.i)(bb, null, Hb, {
-           kind: "getter",
-           name: "funcRef",
+         }, null, zP), (0, AP.j)(null, null, JP, {
+           kind: "field",
+           name: "keysUp",
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L528-L529` → after: `L874-L878`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR874) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L874-L878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/330.js#L874-L878) · [Before (L528-L529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/330.js#L528-L529)

```diff
-             has: bb => "funcRef" in bb,
-             get: bb => bb.funcRef
+             has: PP => "keysUp" in PP,
+             get: PP => PP.keysUp,
+             set: (PP, JP) => {
+               PP.keysUp = JP
+             }
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L532-L534` → after: `L881-L883`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR881) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L881-L883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/330.js#L881-L883) · [Before (L532-L534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/330.js#L532-L534)

```diff
-         }, null, kb), (0, Yb.i)(bb, null, Sb, {
-           kind: "getter",
-           name: "funcMask",
+         }, pP, xP), (0, AP.j)(null, null, RP, {
+           kind: "field",
+           name: "keysDown",
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L538-L539` → after: `L887-L891`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR887) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L887-L891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/330.js#L887-L891) · [Before (L538-L539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/330.js#L538-L539)

```diff
-             has: bb => "funcMask" in bb,
-             get: bb => bb.funcMask
+             has: PP => "keysDown" in PP,
+             get: PP => PP.keysDown,
+             set: (PP, JP) => {
+               PP.keysDown = JP
+             }
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L542-L544` → after: `L894-L896`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR894) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L894-L896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/330.js#L894-L896) · [Before (L542-L544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/330.js#L542-L544)

```diff
-         }, null, kb), (0, Yb.i)(bb, null, rb, {
-           kind: "getter",
-           name: "opStencilFail",
+         }, LP, HP), (0, AP.j)(null, null, sP, {
+           kind: "field",
+           name: "keysLeft",
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L548-L549` → after: `L900-L904`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR900) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L900-L904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/330.js#L900-L904) · [Before (L548-L549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/330.js#L548-L549)

```diff
-             has: bb => "opStencilFail" in bb,
-             get: bb => bb.opStencilFail
+             has: PP => "keysLeft" in PP,
+             get: PP => PP.keysLeft,
+             set: (PP, JP) => {
+               PP.keysLeft = JP
+             }
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L552-L554` → after: `L907-L909`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR907) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L907-L909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/330.js#L907-L909) · [Before (L552-L554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/330.js#L552-L554)

```diff
-         }, null, kb), (0, Yb.i)(bb, null, fb, {
-           kind: "getter",
-           name: "opDepthFail",
+         }, ZP, DP), (0, AP.j)(null, null, GP, {
+           kind: "field",
+           name: "keysRight",
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L558-L559` → after: `L913-L917`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR913) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L913-L917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/330.js#L913-L917) · [Before (L558-L559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/330.js#L558-L559)

```diff
-             has: bb => "opDepthFail" in bb,
-             get: bb => bb.opDepthFail
+             has: PP => "keysRight" in PP,
+             get: PP => PP.keysRight,
+             set: (PP, JP) => {
+               PP.keysRight = JP
+             }
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L562-L564` → after: `L920-L922`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR920) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L920-L922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/330.js#L920-L922) · [Before (L562-L564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/330.js#L562-L564)

```diff
-         }, null, kb), (0, Yb.i)(bb, null, mb, {
-           kind: "getter",
-           name: "opStencilDepthPass",
+         }, TP, hP), (0, AP.j)(null, null, lP, {
+           kind: "field",
+           name: "keysReset",
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L568-L569` → after: `L926-L930`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR926) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L926-L930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/330.js#L926-L930) · [Before (L568-L569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/330.js#L568-L569)

```diff
-             has: bb => "opStencilDepthPass" in bb,
-             get: bb => bb.opStencilDepthPass
+             has: PP => "keysReset" in PP,
+             get: PP => PP.keysReset,
+             set: (PP, JP) => {
+               PP.keysReset = JP
+             }
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L572-L574` → after: `L933-L935`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR933) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L933-L935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/330.js#L933-L935) · [Before (L572-L574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/330.js#L572-L574)

```diff
-         }, null, kb), (0, Yb.i)(bb, null, Ab, {
-           kind: "getter",
-           name: "backOpStencilFail",
+         }, YP, iP), (0, AP.j)(null, null, wP, {
+           kind: "field",
+           name: "keysZoomIn",
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L578-L579` → after: `L939-L943`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR939) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L939-L943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/330.js#L939-L943) · [Before (L578-L579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/330.js#L578-L579)

```diff
-             has: bb => "backOpStencilFail" in bb,
-             get: bb => bb.backOpStencilFail
+             has: PP => "keysZoomIn" in PP,
+             get: PP => PP.keysZoomIn,
+             set: (PP, JP) => {
+               PP.keysZoomIn = JP
+             }
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L582-L584` → after: `L946-L948`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR946) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L946-L948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/330.js#L946-L948) · [Before (L582-L584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/330.js#L582-L584)

```diff
-         }, null, kb), (0, Yb.i)(bb, null, Fb, {
-           kind: "getter",
-           name: "backOpDepthFail",
+         }, WP, mP), (0, AP.j)(null, null, IP, {
+           kind: "field",
+           name: "keysZoomOut",
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L588-L589` → after: `L952-L956`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR952) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L952-L956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/330.js#L952-L956) · [Before (L588-L589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/330.js#L588-L589)

```diff
-             has: bb => "backOpDepthFail" in bb,
-             get: bb => bb.backOpDepthFail
+             has: PP => "keysZoomOut" in PP,
+             get: PP => PP.keysZoomOut,
+             set: (PP, JP) => {
+               PP.keysZoomOut = JP
+             }
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L592-L594` → after: `L959-L961`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR959) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L959-L961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/330.js#L959-L961) · [Before (L592-L594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/330.js#L592-L594)

```diff
-         }, null, kb), (0, Yb.i)(bb, null, wb, {
-           kind: "getter",
-           name: "backOpStencilDepthPass",
+         }, OP, rP), (0, AP.j)(null, null, gP, {
+           kind: "field",
+           name: "panningSensibility",
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L598-L599` → after: `L965-L969`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR965) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L965-L969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/330.js#L965-L969) · [Before (L598-L599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/330.js#L598-L599)

```diff
-             has: bb => "backOpStencilDepthPass" in bb,
-             get: bb => bb.backOpStencilDepthPass
+             has: PP => "panningSensibility" in PP,
+             get: PP => PP.panningSensibility,
+             set: (PP, JP) => {
+               PP.panningSensibility = JP
+             }
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L602-L604` → after: `L972-L974`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR972) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L972-L974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/330.js#L972-L974) · [Before (L602-L604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/330.js#L602-L604)

```diff
-         }, null, kb), (0, Yb.i)(bb, null, Gb, {
-           kind: "getter",
-           name: "mask",
+         }, XP, oP), (0, AP.j)(null, null, jP, {
+           kind: "field",
+           name: "zoomingSensibility",
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L608-L609` → after: `L978-L982`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR978) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L978-L982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/330.js#L978-L982) · [Before (L608-L609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/330.js#L608-L609)

```diff
-             has: bb => "mask" in bb,
-             get: bb => bb.mask
+             has: PP => "zoomingSensibility" in PP,
+             get: PP => PP.zoomingSensibility,
+             set: (PP, JP) => {
+               PP.zoomingSensibility = JP
+             }
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L612-L614` → after: `L985-L987`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR985) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L985-L987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/330.js#L985-L987) · [Before (L612-L614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/330.js#L612-L614)

```diff
-         }, null, kb), (0, Yb.i)(bb, null, Tb, {
-           kind: "getter",
-           name: "enabled",
+         }, NP, cP), (0, AP.j)(null, null, vP, {
+           kind: "field",
+           name: "angularSpeed",
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L618-L619` → after: `L991-L995`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR991) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L991-L995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/330.js#L991-L995) · [Before (L618-L619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/330.js#L618-L619)

```diff
-             has: bb => "enabled" in bb,
-             get: bb => bb.enabled
+             has: PP => "angularSpeed" in PP,
+             get: PP => PP.angularSpeed,
+             set: (PP, JP) => {
+               PP.angularSpeed = JP
+             }
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L622` → after: `L998`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR998) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/330.js#L998) · [Before (L622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/330.js#L622)

```diff
-         }, null, kb), Xb && Object.defineProperty(bb, Symbol.metadata, {
+         }, FP, kP), SP && Object.defineProperty(PP, Symbol.metadata, {
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L630-L632` → after: `L1006-L1008`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR1006) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L1006-L1008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/330.js#L1006-L1008) · [Before (L630-L632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/330.js#L630-L632)

```diff
-     var Tb = Qb(44526),
-       kb = Qb(44101),
-       ib = Qb(44066);
+     ZP.c.ArcRotateCameraKeyboardMoveInput = YP;
+     var iP = RP(41688),
+       WP = RP(44740);
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L635-L680` → after: `L1011`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR1011) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L1011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/330.js#L1011) · [Before (L635-L680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/330.js#L635-L680)

```diff
-       let Lb, Qb, ib, ab, lb, Nb, sb, xb, zb, Pb, gb, Jb, eb, Kb, pb, Mb, ob, jb, Ib, Eb, Ob, Bb, hb, tb, Cb, qb, ub, cb, yb, Wb = [],
-         Db = [],
-         Ub = [],
-         Zb = [],
-         nb = [],
-         vb = [],
-         Rb = [],
-         db = [],
-         bL = [],
-         LL = [],
-         QL = [],
-         YL = [],
-         VL = [],
-         HL = [],
-         SL = [],
-         rL = [],
- ... (30 more removed lines; see GitHub link above)
+       let JP, RP, sP, lP = [],
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L687-L807` → after: `L1018-L1058`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR1018) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L1018-L1058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/330.js#L1018-L1058) · [Before (L687-L807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/330.js#L687-L807)

```diff
-         get useVertexPulling() {
-           return this._useVertexPulling
-         }
-         set useVertexPulling(Lb) {
-           this._useVertexPulling !== Lb && (this._useVertexPulling = Lb, this.qHb(bb.MiscDirtyFlag))
-         }
-         get _supportGlowLayer() {
-           return !1
-         }
-         set _glowModeEnabled(bb) {}
-         get shaderLanguage() {
-           return this._shaderLanguage
-         }
-         get canRenderToMRT() {
-           return !1
-         }
- ... (105 more removed lines; see GitHub link above)
+         constructor() {
+           this.wheelPrecision = (0, AP.l)(this, lP, 3), this.zoomToMouseLocation = ((0, AP.l)(this, wP), (0, AP.l)(this, gP, !1)), this.wheelDeltaPercentage = ((0, AP.l)(this, vP), (0, AP.l)(this, yP, 0)), this.customComputeDeltaFromMouseWheel = ((0, AP.l)(this, zP), null), this. … [truncated]
+         }
+         _computeDeltaFromMouseWheelLegacyEvent(PP, JP) {
+           let RP;
+           const AP = .01 * PP * this.wheelDeltaPercentage * JP;
+           return RP = PP > 0 ? AP / (1 + this.wheelDeltaPercentage) : AP * (1 + this.wheelDeltaPercentage), RP
+         }
+         attachControl(PP) {
+           PP = nP.e.BackCompatCameraNoPreventDefault(arguments), this._wheel = JP => {
+             if (JP.type !== IP.b.POINTERWHEEL) return;
+             const RP = JP.event;
+             let AP;
+             const fP = RP.deltaMode === WP.c.DOM_DELTA_LINE ? 40 : 1,
+               sP = -RP.deltaY * fP;
+             if (this.customComputeDeltaFromMouseWheel) AP = this.customComputeDeltaFromMouseWheel(sP, this, RP);
+ ... (25 more added lines; see GitHub link above)
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L853-L911` → after: `L1062`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR1062) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L1062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/330.js#L1062) · [Before (L853-L911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/330.js#L853-L911)

```diff
-           return "Material"
-         }
-         get _isMaterial() {
-           return !0
-         }
-         get isFrozen() {
-           return this.checkReadyOnlyOnce
-         }
-         freeze() {
-           this.markDirty(), this.checkReadyOnlyOnce = !0
-         }
-         unfreeze() {
-           this.markDirty(), this.checkReadyOnlyOnce = !1
-         }
-         isReady(bb, Lb) {
-           return !0
- ... (43 more removed lines; see GitHub link above)
+           return "ArcRotateCameraMouseWheelInput"
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L913-L914` → after: `L1064-L1065`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR1064) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L1064-L1065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/330.js#L1064-L1065) · [Before (L913-L914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/330.js#L913-L914)

```diff
-         getAlphaTestTexture() {
-           return null
+         getSimpleName() {
+           return "mousewheel"
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L916-L924` → after: `L1067-L1070`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR1067) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L1067-L1070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/330.js#L1067-L1070) · [Before (L916-L924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/330.js#L916-L924)

```diff
-         markDirty() {
-           let Lb = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-           const Qb = this.N_().meshes;
-           for (const bb of Qb)
-             if (bb.bC)
-               for (const Qb of bb.bC)
-                 if (Qb.OG() === this)
-                   for (const bb of Qb._drawWrappers) bb && this._materialContext === bb.materialContext && (bb._wasPreviouslyReady = !1, bb._wasPreviouslyUsingInstances = null, bb._forceRebindOnNextCall = Lb);
-           Lb && this.qHb(bb.AllDirtyFlag)
+         _updateHitPlane() {
+           const PP = this.camera,
+             JP = PP.target.subtract(PP.position);
+           this._hitPlane = iP.b.FromPositionAndNormal(PP.target, JP)
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L926-L1005` → after: `L1072-L1086`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR1072) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L1072-L1086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/330.js#L1072-L1086) · [Before (L926-L1005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/330.js#L926-L1005)

```diff
-         _preBind(Lb) {
-           let Qb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
-           const Yb = this._scene.MG(),
-             Vb = (null == Qb ? this.sideOrientation : Qb) === bb.ClockWiseSideOrientation,
-             Hb = Lb || this._getDrawWrapper();
-           return (0, kb.c)(Hb) && Hb.materialContext && (Hb.materialContext.useVertexPulling = this.useVertexPulling), Yb.enableEffect(Hb), Yb.setState(this.backFaceCulling, this.zOffset, !1, Vb, this._scene._mirroredCameraPosition ? !this.cullBackFaces : this.cullBackFaces, this … [truncated]
-         }
-         bind(bb, Lb) {}
-         buildUniformLayout() {
-           const bb = this._uniformBuffer;
-           this._eventInfo.ubo = bb, this._callbackPluginEventGeneric(8, this._eventInfo), bb.create(), this._uniformBufferLayoutBuilt = !0
-         }
-         bindForSubMesh(bb, Lb, Qb) {
-           const Yb = Qb._drawWrapper;
-           this._eventInfo.subMesh = Qb, this._callbackPluginEventBindForSubMesh(this._eventInfo), Yb._forceRebindOnNextCall = !1
-         }
- ... (64 more removed lines; see GitHub link above)
+         _getPosition() {
+           const PP = this.camera,
+             JP = PP.YM(),
+             RP = JP.createPickingRay(JP.pointerX, JP.pointerY, SP.d.Identity(), PP, !1);
+           0 === PP.targetScreenOffset.x && 0 === PP.targetScreenOffset.y || (this._viewOffset.set(PP.targetScreenOffset.x, PP.targetScreenOffset.y, 0), PP.getViewMatrix().invertToRef(PP._cameraTransformMatrix), this._globalOffset = SP.s.TransformNormal(this._viewOffset, PP._camer … [truncated]
+           let AP = 0;
+           return this._hitPlane && (AP = RP.intersectsPlane(this._hitPlane) ?? 0), RP.origin.addInPlace(RP.direction.scaleInPlace(AP))
+         }
+         _zoomToMouse(PP) {
+           const JP = this.camera,
+             RP = 1 - JP.inertia,
+             AP = JP.movement.getFrameIndependentInputScale(JP.inertia);
+           if (JP.lowerRadiusLimit) {
+             const fP = JP.lowerRadiusLimit ?? 0;
+             JP.radius - (this._zoomToMouseRadiusOffset + PP * AP) / RP < fP && (PP = ((JP.radius - fP) * RP - this._zoomToMouseRadiusOffset) / AP)
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L1007-L1106` → after: `L1088-L1090`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR1088) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L1088-L1090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/330.js#L1088-L1090) · [Before (L1007-L1106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/330.js#L1007-L1106)

```diff
-           return this._scene.meshes.filter((bb => bb.material === this))
-         }
-         forceCompilation(bb, Lb, Qb, Yb) {
-           const Vb = {
-               clipPlane: !1,
-               useInstances: !1,
-               ...Qb
-             },
-             Hb = this.N_(),
-             Sb = this.allowShaderHotSwapping;
-           this.allowShaderHotSwapping = !1;
-           const rb = () => {
-             if (!this._scene || !this._scene.MG()) return;
-             const Qb = Hb.clipPlane;
-             if (Vb.clipPlane && (Hb.clipPlane = new Fb.e(0, 0, 0, 1)), this._storeEffectOnSubMeshes) {
-               let Qb = !0,
- ... (84 more removed lines; see GitHub link above)
+           if (JP.upperRadiusLimit) {
+             const fP = JP.upperRadiusLimit ?? 0;
+             JP.radius - (this._zoomToMouseRadiusOffset + PP * AP) / RP > fP && (PP = ((JP.radius - fP) * RP - this._zoomToMouseRadiusOffset) / AP)
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L1109-L1174` → after: `L1097-L1098`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR1097) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L1097-L1098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/330.js#L1097-L1098) · [Before (L1109-L1174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/330.js#L1109-L1174)

```diff
-         setPrePassRenderer(bb) {
-           return !1
-         }
-         dispose(bb, Lb, Qb) {
-           const Yb = this.N_();
-           if (Yb.stopAnimation(this), Yb.freeProcessedMaterials(), Yb.removeMaterial(this), this._eventInfo.forceDisposeTextures = Lb, this._callbackPluginEventGeneric(2, this._eventInfo), this._parentContainer) {
-             const bb = this._parentContainer.materials.indexOf(this);
-             bb > -1 && this._parentContainer.materials.splice(bb, 1), this._parentContainer = null
-           }
-           if (!0 !== Qb)
-             if (this.meshMap)
-               for (const Vb in this.meshMap) {
-                 const bb = this.meshMap[Vb];
-                 this._disposeMeshResources(bb)
-               } else {
-                 const bb = Yb.meshes;
- ... (50 more removed lines; see GitHub link above)
+         _zeroIfClose(PP) {
+           Math.abs(PP.x) < jP.e && (PP.x = 0), Math.abs(PP.y) < jP.e && (PP.y = 0), Math.abs(PP.z) < jP.e && (PP.z = 0)
```

#### 71. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L1178-L1244` → after: `L1102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR1102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L1102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/330.js#L1102) · [Before (L1178-L1244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/330.js#L1178-L1244)

```diff
-         Lb = [(0, Vb.E)()], Qb = [(0, Vb.E)()], ib = [(0, Vb.E)()], ab = [(0, Vb.E)()], lb = [(0, Vb.E)()], Nb = [(0, Vb.E)()], sb = [(0, Vb.E)()], xb = [(0, Vb.E)("alpha")], zb = [(0, Vb.E)("backFaceCulling")], Pb = [(0, Vb.E)("textureRepetitionMode")], gb = [(0, Vb.E)("textureR … [truncated]
-           kind: "getter",
-           name: "pointsCloud",
-           static: !1,
-           private: !1,
-           access: {
-             has: bb => "pointsCloud" in bb,
-             get: bb => bb.pointsCloud
-           },
-           metadata: Hb
-         }, null, Wb), (0, Yb.i)(bb, null, qb, {
-           kind: "getter",
-           name: "fillMode",
-           static: !1,
-           private: !1,
-           access: {
- ... (51 more removed lines; see GitHub link above)
+         JP = [(0, fP.F)()], RP = [(0, fP.F)()], sP = [(0, fP.F)()], (0, AP.j)(null, null, JP, {
```

#### 72. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L1246` → after: `L1104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR1104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L1104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/330.js#L1104) · [Before (L1246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/330.js#L1246)

```diff
-           name: "name",
+           name: "wheelPrecision",
```

#### 73. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L1250-L1251` → after: `L1108-L1109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR1108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L1108-L1109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/330.js#L1108-L1109) · [Before (L1250-L1251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/330.js#L1250-L1251)

```diff
-             has: bb => "name" in bb,
-             get: bb => bb.name,
+             has: PP => "wheelPrecision" in PP,
+             get: PP => PP.wheelPrecision,
```

#### 74. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L1253` → after: `L1111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR1111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L1111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/330.js#L1111) · [Before (L1253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/330.js#L1253)

```diff
-               bb.name = Lb
+               PP.wheelPrecision = JP
```

#### 75. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L1257` → after: `L1115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR1115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L1115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/330.js#L1115) · [Before (L1257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/330.js#L1257)

```diff
-         }, vb, Rb), (0, Yb.i)(null, null, ab, {
+         }, lP, wP), (0, AP.j)(null, null, RP, {
```

#### 76. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L1259` → after: `L1117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR1117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L1117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/330.js#L1117) · [Before (L1259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/330.js#L1259)

```diff
-           name: "metadata",
+           name: "zoomToMouseLocation",
```

#### 77. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L1263-L1264` → after: `L1121-L1122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR1121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L1121-L1122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/330.js#L1121-L1122) · [Before (L1263-L1264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/330.js#L1263-L1264)

```diff
-             has: bb => "metadata" in bb,
-             get: bb => bb.metadata,
+             has: PP => "zoomToMouseLocation" in PP,
+             get: PP => PP.zoomToMouseLocation,
```

#### 78. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L1266` → after: `L1124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR1124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L1124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/330.js#L1124) · [Before (L1266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/330.js#L1266)

```diff
-               bb.metadata = Lb
+               PP.zoomToMouseLocation = JP
```

#### 79. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L1270` → after: `L1128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR1128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L1128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/330.js#L1128) · [Before (L1270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/330.js#L1270)

```diff
-         }, db, bL), (0, Yb.i)(null, null, lb, {
+         }, gP, vP), (0, AP.j)(null, null, sP, {
```

#### 80. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L1272` → after: `L1130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR1130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L1130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/330.js#L1130) · [Before (L1272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/330.js#L1272)

```diff
-           name: "checkReadyOnEveryCall",
+           name: "wheelDeltaPercentage",
```

#### 81. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L1276-L1277` → after: `L1134-L1135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR1134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L1134-L1135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/330.js#L1134-L1135) · [Before (L1276-L1277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/330.js#L1276-L1277)

```diff
-             has: bb => "checkReadyOnEveryCall" in bb,
-             get: bb => bb.checkReadyOnEveryCall,
+             has: PP => "wheelDeltaPercentage" in PP,
+             get: PP => PP.wheelDeltaPercentage,
```

#### 82. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L1279` → after: `L1137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR1137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L1137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/330.js#L1137) · [Before (L1279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/330.js#L1279)

```diff
-               bb.checkReadyOnEveryCall = Lb
+               PP.wheelDeltaPercentage = JP
```

#### 83. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L1283-L1319` → after: `L1141-L1172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR1141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L1141-L1172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/330.js#L1141-L1172) · [Before (L1283-L1319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/330.js#L1283-L1319)

```diff
-         }, LL, QL), (0, Yb.i)(null, null, Nb, {
-           kind: "field",
-           name: "checkReadyOnlyOnce",
-           static: !1,
-           private: !1,
-           access: {
-             has: bb => "checkReadyOnlyOnce" in bb,
-             get: bb => bb.checkReadyOnlyOnce,
-             set: (bb, Lb) => {
-               bb.checkReadyOnlyOnce = Lb
-             }
-           },
-           metadata: Hb
-         }, YL, VL), (0, Yb.i)(null, null, sb, {
-           kind: "field",
-           name: "state",
- ... (21 more removed lines; see GitHub link above)
+         }, yP, zP), SP && Object.defineProperty(PP, Symbol.metadata, {
+           enumerable: !0,
+           configurable: !0,
+           writable: !0,
+           value: SP
+         })
+       })(), PP
+     })();
+     ZP.c.ArcRotateCameraMouseWheelInput = mP;
+     var OP, rP, XP = RP(44430);
+     class oP extends ZP.e {
+       constructor(PP) {
+         super(PP)
+       }
+       addMouseWheel() {
+         return this.add(new mP), this
+ ... (16 more added lines; see GitHub link above)
```

#### 84. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L1321-L1332` → after: `L1174-L1175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR1174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L1174-L1175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/330.js#L1174-L1175) · [Before (L1321-L1332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/330.js#L1321-L1332)

```diff
-           metadata: Hb
-         }, rL, fL), (0, Yb.i)(null, null, zb, {
-           kind: "field",
-           name: "_backFaceCulling",
-           static: !1,
-           private: !1,
-           access: {
-             has: bb => "_backFaceCulling" in bb,
-             get: bb => bb._backFaceCulling,
-             set: (bb, Lb) => {
-               bb._backFaceCulling = Lb
-             }
+           rotate: (PP, JP) => {
+             this.rotationAccumulatedPixels.x += PP, this.rotationAccumulatedPixels.y += JP
```

#### 85. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L1334-L1345` → after: `L1177-L1187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR1177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L1177-L1187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/330.js#L1177-L1187) · [Before (L1334-L1345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/330.js#L1334-L1345)

```diff
-           metadata: Hb
-         }, mL, AL), (0, Yb.i)(null, null, Pb, {
-           kind: "field",
-           name: "_textureRepetitionMode",
-           static: !1,
-           private: !1,
-           access: {
-             has: bb => "_textureRepetitionMode" in bb,
-             get: bb => bb._textureRepetitionMode,
-             set: (bb, Lb) => {
-               bb._textureRepetitionMode = Lb
-             }
+           zoom: PP => {
+             this.zoomAccumulatedPixels += PP
+           }
+         }, (() => this._createDefaultInputMap()))
+       }
+       _createDefaultInputMap() {
+         return [{
+           source: "pointer",
+           button: 0,
+           modifiers: {
+             ctrl: !0
```

#### 86. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L1347-L1358` → after: `L1189-L1208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR1189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L1189-L1208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/330.js#L1189-L1208) · [Before (L1347-L1358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/330.js#L1347-L1358)

```diff
-           metadata: Hb
-         }, FL, wL), (0, Yb.i)(null, null, gb, {
-           kind: "field",
-           name: "textureRepetitionHexTilingParams",
-           static: !1,
-           private: !1,
-           access: {
-             has: bb => "textureRepetitionHexTilingParams" in bb,
-             get: bb => bb.textureRepetitionHexTilingParams,
-             set: (bb, Lb) => {
-               bb.textureRepetitionHexTilingParams = Lb
-             }
+           interaction: "pan"
+         }, {
+           source: "pointer",
+           button: 0,
+           interaction: "rotate"
+         }, {
+           source: "pointer",
+           button: 2,
+           interaction: "pan"
+         }, {
+           source: "wheel",
+           interaction: "zoom"
+         }, {
+           source: "keyboard",
+           key: [187, 107, 189, 109],
+           interaction: "zoom"
+ ... (4 more added lines; see GitHub link above)
```

#### 87. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L1360-L1371` → after: `L1210-L1214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR1210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L1210-L1214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/330.js#L1210-L1214) · [Before (L1360-L1371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/330.js#L1360-L1371)

```diff
-           metadata: Hb
-         }, XL, GL), (0, Yb.i)(null, null, Jb, {
-           kind: "field",
-           name: "_cullBackFaces",
-           static: !1,
-           private: !1,
-           access: {
-             has: bb => "_cullBackFaces" in bb,
-             get: bb => bb._cullBackFaces,
-             set: (bb, Lb) => {
-               bb._cullBackFaces = Lb
-             }
+           interaction: "pan"
+         }, {
+           source: "keyboard",
+           modifiers: {
+             alt: !0
```

#### 88. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L1373-L1448` → after: `L1216-L1549`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR1216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L1216-L1549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/330.js#L1216-L1549) · [Before (L1373-L1448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/330.js#L1373-L1448)

```diff
-           metadata: Hb
-         }, TL, kL), (0, Yb.i)(null, null, eb, {
-           kind: "field",
-           name: "sideOrientation",
-           static: !1,
-           private: !1,
-           access: {
-             has: bb => "sideOrientation" in bb,
-             get: bb => bb.sideOrientation,
-             set: (bb, Lb) => {
-               bb.sideOrientation = Lb
-             }
-           },
-           metadata: Hb
-         }, iL, aL), (0, Yb.i)(null, null, Kb, {
-           kind: "field",
- ... (60 more removed lines; see GitHub link above)
+           interaction: "zoom"
+         }, {
+           source: "keyboard",
+           interaction: "rotate"
+         }]
+       }
+     }
+ 
+     function qP(PP, JP) {
+       return isNaN(PP) ? JP : PP
+     }
+     let eP = (() => {
+         var PP;
+         let JP, RP, lP, IP, gP, yP, zP, ZP, DP, TP, hP, aP, YP, iP, WP, mP, OP, rP, XP, NP, cP, FP, eP, dP, KP, BP, QP, CP, MP = HP.g,
+           UP = [],
+           tP = [],
+ ... (318 more added lines; see GitHub link above)
```

#### 89. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L1450-L1461` → after: `L1551-L1580`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR1551) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L1551-L1580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/330.js#L1551-L1580) · [Before (L1450-L1461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/330.js#L1450-L1461)

```diff
-           },
-           metadata: Hb
-         }, eL, KL), (0, Yb.i)(null, null, Ib, {
-           kind: "field",
-           name: "depthFunction",
-           static: !1,
-           private: !1,
-           access: {
-             has: bb => "depthFunction" in bb,
-             get: bb => bb.depthFunction,
-             set: (bb, Lb) => {
-               bb.depthFunction = Lb
+             const PP = this._getLockedTargetPosition();
+             return PP || this.Fg
+           }
+           storeState() {
+             return this._storedAlpha = this.alpha, this._storedBeta = this.beta, this._storedRadius = this.radius, this._storedTarget = this._getTargetPosition().clone(), this._storedTargetScreenOffset = this.targetScreenOffset.clone(), super.storeState()
+           }
+           _restoreStateValues() {
+             return this.hasStateStored() && this.restoreStateInterpolationFactor > jP.e && this.restoreStateInterpolationFactor < 1 ? (this.interpolateTo(this._storedAlpha, this._storedBeta, this._storedRadius, this._storedTarget, this._storedTargetScreenOffset, this.restoreState … [truncated]
+           }
+           stopInterpolation() {
+             this._goalAlpha = NaN, this._goalBeta = NaN, this._goalRadius = NaN, this._goalTarget.set(NaN, NaN, NaN), this._goalTargetScreenOffset.set(NaN, NaN)
+           }
+           interpolateTo() {
+             let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.alpha,
+               JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.beta,
+               RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.radius,
+ ... (14 more added lines; see GitHub link above)
```

#### 90. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L1463-L1474` → after: `L1582-L1621`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR1582) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L1582-L1621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/330.js#L1582-L1621) · [Before (L1463-L1474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/330.js#L1463-L1474)

```diff
-           },
-           metadata: Hb
-         }, pL, ML), (0, Yb.i)(null, null, Eb, {
-           kind: "field",
-           name: "separateCullingPass",
-           static: !1,
-           private: !1,
-           access: {
-             has: bb => "separateCullingPass" in bb,
-             get: bb => bb.separateCullingPass,
-             set: (bb, Lb) => {
-               bb.separateCullingPass = Lb
+           }
+           detachControl() {
+             this.inputs.detachElement(), this._reset && this._reset()
+           }
+           _applyRotationAndZoomDelta(PP, JP, RP) {
+             const AP = this.invertRotation ? -1 : 1;
+             let fP = PP * this._calculateHandednessMultiplier();
+             this.beta < 0 && (fP *= -1), this.alpha += fP * AP, this.beta += JP * AP, this.radius -= RP
+           }
+           _applyPanDelta(PP, JP) {
+             const RP = SP.m.Cy[0].nAP(PP, JP, JP);
+             if (this._viewMatrix.invertToRef(this._cameraTransformMatrix), RP.multiplyInPlace(this.panningAxis), SP.s.TransformNormalToRef(RP, this._cameraTransformMatrix, this._transformedDirection), this.mapPanning) {
+               const PP = this.upVector,
+                 JP = SP.s.CrossToRef(this._transformedDirection, PP, this._transformedDirection);
+               SP.s.CrossToRef(PP, JP, this._transformedDirection)
+             } else this.panningAxis.y || (this._transformedDirection.y = 0);
+ ... (24 more added lines; see GitHub link above)
```

#### 91. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L1476-L1487` → after: `L1623-L1649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR1623) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L1623-L1649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/330.js#L1623-L1649) · [Before (L1476-L1487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/330.js#L1476-L1487)

```diff
-           },
-           metadata: Hb
-         }, oL, jL), (0, Yb.i)(null, null, Ob, {
-           kind: "field",
-           name: "_fogEnabled",
-           static: !1,
-           private: !1,
-           access: {
-             has: bb => "_fogEnabled" in bb,
-             get: bb => bb._fogEnabled,
-             set: (bb, Lb) => {
-               bb._fogEnabled = Lb
+             if (PP) this.stopInterpolation();
+             else if (this._isInterpolating) {
+               let PP = !1;
+               const JP = this._scene.Ky().getDeltaTime() / 1e3,
+                 RP = 1 - Math.pow(2, -JP / this._currentInterpolationFactor),
+                 AP = qP(this._goalRadius, this.radius);
+               if (!isNaN(this._goalTarget.x) || !isNaN(this._goalTarget.y) || !isNaN(this._goalTarget.z)) {
+                 const JP = SP.m.Cy[0].set(qP(this._goalTarget.x, this.Fg.x), qP(this._goalTarget.y, this.Fg.y), qP(this._goalTarget.z, this.Fg.z));
+                 SP.s.LerpToRef(this.target, JP, RP, this.Fg), 10 * SP.s.Distance(this.target, JP) / AP < jP.e ? (this._goalTarget.set(NaN, NaN, NaN), this.target.Wk(JP), this.setTarget(this.target, !1, !0, !0)) : PP = !0
+               }
+               if (!isNaN(this._goalAlpha) || !isNaN(this._goalBeta)) {
+                 const JP = SP.g.RotationAlphaBetaGammaToRef(qP(this._goalAlpha, this.alpha), qP(this._goalBeta, this.beta), 0, SP.m.Quaternion[0]),
+                   AP = SP.g.RotationAlphaBetaGammaToRef(this.alpha, this.beta, 0, SP.m.Quaternion[1]),
+                   fP = SP.g.SlerpToRef(AP, JP, RP, SP.m.Quaternion[2]);
+                 fP.normalize();
+                 const sP = fP.toAlphaBetaGammaToRef(SP.m.Cy[0]);
+ ... (11 more added lines; see GitHub link above)
```

#### 92. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L1489-L1500` → after: `L1651-L1679`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR1651) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L1651-L1679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/330.js#L1651-L1679) · [Before (L1489-L1500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/330.js#L1489-L1500)

```diff
-           },
-           metadata: Hb
-         }, IL, EL), (0, Yb.i)(null, null, Bb, {
-           kind: "field",
-           name: "pointSize",
-           static: !1,
-           private: !1,
-           access: {
-             has: bb => "pointSize" in bb,
-             get: bb => bb.pointSize,
-             set: (bb, Lb) => {
-               bb.pointSize = Lb
+             this._checkLimits(), super._checkInputs()
+           }
+           _checkLimits() {
+             null === this.lowerBetaLimit || void 0 === this.lowerBetaLimit ? this.allowUpsideDown && this.beta > Math.PI && (this.beta = this.beta - 2 * Math.PI) : this.beta < this.lowerBetaLimit && (this.beta = this.lowerBetaLimit), null === this.upperBetaLimit || void 0 === thi … [truncated]
+           }
+           rebuildAnglesAndRadius() {
+             this._position.subtractToRef(this._getTargetPosition(), this._computationVector), 0 === this._upVector.x && 1 === this._upVector.y && 0 === this._upVector.z || SP.s.TransformCoordinatesToRef(this._computationVector, this._upToYMatrix, this._computationVector), this.ra … [truncated]
+             const PP = this.alpha;
+             var JP, RP;
+             this.alpha = function(PP) {
+               let JP = Math.PI / 2;
+               return 0 === PP.x && 0 === PP.z || (JP = Math.acos(PP.x / Math.sqrt(Math.pow(PP.x, 2) + Math.pow(PP.z, 2)))), PP.z < 0 && (JP = 2 * Math.PI - JP), JP
+             }(this._computationVector), this.beta = (JP = this._computationVector.y, RP = this.radius, Math.acos(JP / RP));
+             const AP = Math.round((PP - this.alpha) / (2 * Math.PI));
+             this.alpha += 2 * AP * Math.PI, this._checkLimits()
+           }
+ ... (13 more added lines; see GitHub link above)
```

#### 93. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L1502-L1513` → after: `L1681-L1696`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR1681) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L1681-L1696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/330.js#L1681-L1696) · [Before (L1502-L1513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/330.js#L1502-L1513)

```diff
-           },
-           metadata: Hb
-         }, OL, BL), (0, Yb.i)(null, null, hb, {
-           kind: "field",
-           name: "zOffset",
-           static: !1,
-           private: !1,
-           access: {
-             has: bb => "zOffset" in bb,
-             get: bb => bb.zOffset,
-             set: (bb, Lb) => {
-               bb.zOffset = Lb
+             AP || this.rebuildAnglesAndRadius()
+           }
+           _getViewMatrix() {
+             const PP = Math.cos(this.alpha),
+               JP = Math.sin(this.alpha),
+               RP = Math.cos(this.beta);
+             let AP = Math.sin(this.beta);
+             0 === AP && (AP = 1e-4), 0 === this.radius && (this.radius = 1e-4);
+             const fP = this._getTargetPosition();
+             if (this._computationVector.nAP(this.radius * PP * AP, this.radius * RP, this.radius * JP * AP), 0 === this._upVector.x && 1 === this._upVector.y && 0 === this._upVector.z || SP.s.TransformCoordinatesToRef(this._computationVector, this._yToUpMatrix, this._computationV … [truncated]
+               const PP = this.YM().collisionCoordinator;
+               this._collider || (this._collider = PP.createCollider()), this._collider._radius = this.collisionRadius, this._newPosition.subtractToRef(this._position, this._collisionVelocity), this._collisionTriggered = !0, PP.getNewPosition(this._position, this._collisionVelocit … [truncated]
+             } else {
+               this._position.Wk(this._newPosition);
+               let PP = this.upVector;
+               this.allowUpsideDown && AP < 0 && (PP = PP.By()), this._computeViewMatrix(this._position, fP, PP), this._viewMatrix.addAtIndex(12, this.targetScreenOffset.x), this._viewMatrix.addAtIndex(13, this.targetScreenOffset.y)
```

#### 94. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L1515-L1526` → after: `L1698-L1708`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR1698) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L1698-L1708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/330.js#L1698-L1708) · [Before (L1515-L1526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/330.js#L1515-L1526)

```diff
-           },
-           metadata: Hb
-         }, hL, tL), (0, Yb.i)(null, null, tb, {
-           kind: "field",
-           name: "zOffsetUnits",
-           static: !1,
-           private: !1,
-           access: {
-             has: bb => "zOffsetUnits" in bb,
-             get: bb => bb.zOffsetUnits,
-             set: (bb, Lb) => {
-               bb.zOffsetUnits = Lb
+             return this._currentTarget.Wk(fP), this._viewMatrix
+           }
+           zoomOn(PP) {
+             let JP = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+             PP = PP || this.YM().meshes;
+             const RP = wP.c.MinMax(PP);
+             let AP = this._calculateLowerRadiusFromModelBoundingSphere(RP.min, RP.max);
+             if (AP = Math.max(Math.min(AP, this.upperRadiusLimit || Number.MAX_VALUE), this.lowerRadiusLimit || 0), this.radius = AP * this.zoomOnFactor, this.mode === LP.e.ORTHOGRAPHIC_CAMERA) {
+               const PP = this.YM().Ky().getAspectRatio(this),
+                 JP = AP * this.zoomOnFactor / 2;
+               this.orthoLeft = -JP * PP, this.orthoRight = JP * PP, this.orthoBottom = -JP, this.orthoTop = JP
```

#### 95. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L1528-L1539` → after: `L1710-L1722`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR1710) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L1710-L1722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/330.js#L1710-L1722) · [Before (L1528-L1539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/330.js#L1528-L1539)

```diff
-           },
-           metadata: Hb
-         }, CL, qL), (0, Yb.i)(null, null, cb, {
-           kind: "field",
-           name: "_isVertexOutputInvariant",
-           static: !1,
-           private: !1,
-           access: {
-             has: bb => "_isVertexOutputInvariant" in bb,
-             get: bb => bb._isVertexOutputInvariant,
-             set: (bb, Lb) => {
-               bb._isVertexOutputInvariant = Lb
+             this.focusOn({
+               min: RP.min,
+               max: RP.max,
+               distance: AP
+             }, JP)
+           }
+           focusOn(PP) {
+             let JP, RP, AP = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+             if (void 0 === PP.min) {
+               const AP = PP || this.YM().meshes;
+               JP = wP.c.MinMax(AP), RP = SP.s.Distance(JP.min, JP.max)
+             } else {
+               JP = PP, RP = PP.distance
```

#### 96. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L1541-L2081` → after: `L1724-L1737`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR1724) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L1724-L1737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/330.js#L1724-L1737) · [Before (L1541-L2081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/330.js#L1541-L2081)

```diff
-           },
-           metadata: Hb
-         }, uL, cL), Hb && Object.defineProperty(bb, Symbol.metadata, {
-           enumerable: !0,
-           configurable: !0,
-           writable: !0,
-           value: Hb
-         })
-       })(), bb.TriangleFillMode = 0, bb.WireFrameFillMode = 1, bb.PointFillMode = 2, bb.PointListDrawMode = 3, bb.LineListDrawMode = 4, bb.LineLoopDrawMode = 5, bb.LineStripDrawMode = 6, bb.TriangleStripDrawMode = 7, bb.TriangleFanDrawMode = 8, bb.ClockWiseSideOrientation = 0, bb … [truncated]
-         bb._FresnelDirtyCallBack(Lb), bb._MiscDirtyCallBack(Lb)
-       }, bb._TextureAndMiscDirtyCallBack = Lb => {
-         bb._TextureDirtyCallBack(Lb), bb._MiscDirtyCallBack(Lb)
-       }, bb._DirtyCallbackArray = [], bb._RunDirtyCallBacks = Lb => {
-         for (const Qb of bb._DirtyCallbackArray) Qb(Lb)
-       }, bb
-     })();
- ... (525 more removed lines; see GitHub link above)
+             this.Fg = wP.c.Center(JP), AP || (this.maxZ = 2 * RP)
+           }
+           createRigCamera(JP, RP) {
+             let AP = 0;
+             switch (this.cameraRigMode) {
+               case LP.e.RIG_MODE_STEREOSCOPIC_ANAGLYPH:
+               case LP.e.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_PARALLEL:
+               case LP.e.RIG_MODE_STEREOSCOPIC_OVERUNDER:
+               case LP.e.RIG_MODE_STEREOSCOPIC_INTERLACED:
+               case LP.e.RIG_MODE_VR:
+                 AP = this._cameraRigParams.stereoHalfAngle * (0 === RP ? 1 : -1);
+                 break;
+               case LP.e.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_CROSSEYED:
+                 AP = this._cameraRigParams.stereoHalfAngle * (0 === RP ? -1 : 1)
```

#### 97. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L2083-L2093` → after: `L1739-L1754`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR1739) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L1739-L1754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/330.js#L1739-L1754) · [Before (L2083-L2093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/330.js#L2083-L2093)

```diff
-             const Sb = !0 === Lb.MULTIVIEW,
-               rb = 2 * Lb.BonesPerMesh + (Sb ? 1 : 0);
-             if (tb.get(bb.skeleton) !== rb) {
-               tb.set(bb.skeleton, rb);
-               const Qb = Vb.MG().getCaps().maxVertexUniformVectors;
-               if (Qb && !Cb.has(bb.skeleton)) {
-                 const Vb = 4 * Lb.BonesPerMesh,
-                   Hb = Sb ? hb : Bb,
-                   rb = Math.max(Qb - Hb, 0);
-                 (Vb > rb || Sb && 3 * Vb > Qb) && (Cb.add(bb.skeleton), Yb.d.Warn(`Skeleton "${bb.skeleton.name}": ${bb.skeleton.bones.length} bones stored as vertex uniforms use ${Vb} of ~${rb} usable uniform vectors${Sb?" (multiview)":""} on a device reporting ${Qb}. This can e … [truncated]
-               }
+             const fP = new PP(JP, this.alpha + AP, this.beta, this.radius, this.Fg, this.YM());
+             return fP._cameraRigParams = {}, fP.isRigCamera = !0, fP.rigParent = this, fP.upVector = this.upVector, fP.mode = this.mode, fP.orthoLeft = this.orthoLeft, fP.orthoRight = this.orthoRight, fP.orthoBottom = this.orthoBottom, fP.orthoTop = this.orthoTop, fP
+           }
+           _updateRigCameras() {
+             const PP = this._rigCameras[0],
+               JP = this._rigCameras[1];
+             switch (PP.beta = JP.beta = this.beta, this.cameraRigMode) {
+               case LP.e.RIG_MODE_STEREOSCOPIC_ANAGLYPH:
+               case LP.e.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_PARALLEL:
+               case LP.e.RIG_MODE_STEREOSCOPIC_OVERUNDER:
+               case LP.e.RIG_MODE_STEREOSCOPIC_INTERLACED:
+               case LP.e.RIG_MODE_VR:
+                 PP.alpha = this.alpha - this._cameraRigParams.stereoHalfAngle, JP.alpha = this.alpha + this._cameraRigParams.stereoHalfAngle;
+                 break;
+               case LP.e.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_CROSSEYED:
+                 PP.alpha = this.alpha + this._cameraRigParams.stereoHalfAngle, JP.alpha = this.alpha - this._cameraRigParams.stereoHalfAngle
```

#### 98. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L2096-L2261` → after: `L1758-L2135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR1758) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L1758-L2135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/330.js#L1758-L2135) · [Before (L2096-L2261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/330.js#L2096-L2261)

```diff
-         } else Lb.NUM_BONE_INFLUENCERS = 0, Lb.BonesPerMesh = 0, void 0 !== Lb.BONETEXTURE && (Lb.BONETEXTURE = !1)
-       }(bb, Lb), Hb && function(bb, Lb) {
-         const Qb = bb.morphTargetManager;
-         Qb ? (Lb.MORPHTARGETS_UV = Qb.supportsUVs && Lb.UV1, Lb.MORPHTARGETS_UV2 = Qb.supportsUV2s && Lb.UV2, Lb.MORPHTARGETS_TANGENT = Qb.supportsTangents && Lb.TANGENT, Lb.MORPHTARGETS_NORMAL = Qb.supportsNormals && Lb.NORMAL, Lb.MORPHTARGETS_POSITION = Qb.supportsPositions, Lb … [truncated]
-       }(bb, Lb), rb && function(bb, Lb) {
-         const Qb = bb.bakedVertexAnimationManager;
-         Lb.BAKED_VERTEX_ANIMATION_TEXTURE = !(!Qb || !Qb.isEnabled)
-       }(bb, Lb), !0
-     }
- 
-     function ub(bb, Lb) {
-       if (bb.activeCamera) {
-         const Qb = Lb.MULTIVIEW;
-         Lb.MULTIVIEW = null !== bb.activeCamera.outputRenderTarget && bb.activeCamera.outputRenderTarget.getViewCount() > 1, Lb.MULTIVIEW != Qb && Lb.markAsUnprocessed()
-       }
-     }
- ... (150 more removed lines; see GitHub link above)
+           _calculateLowerRadiusFromModelBoundingSphere(PP, JP) {
+             let RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
+             const AP = SP.s.Distance(PP, JP),
+               fP = this.YM().Ky().getAspectRatio(this),
+               sP = Math.tan(this.fov / 2),
+               GP = sP * fP,
+               lP = .5 * AP * RP,
+               wP = lP * Math.sqrt(1 + 1 / (GP * GP)),
+               IP = lP * Math.sqrt(1 + 1 / (sP * sP));
+             return Math.max(wP, IP)
+           }
+           dispose() {
+             this.inputs.clear(), super.dispose()
+           }
+           getClassName() {
+             return "ArcRotateCamera"
+ ... (362 more added lines; see GitHub link above)
```

#### 99. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L2263` → after: `L2137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR2137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L2137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/330.js#L2137) · [Before (L2263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/330.js#L2263)

```diff
-   44563: (bb, Lb, Qb) => {
+   44799: (PP, JP, RP) => {
```

#### 100. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L2265-L2266` → after: `L2139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR2139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L2139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/330.js#L2139) · [Before (L2265-L2266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/330.js#L2265-L2266)

```diff
-       e: () => Hb,
-       i: () => Vb
+       c: () => AP.c
```

#### 101. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L2268-L2305` → after: `L2141-L2142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR2141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L2141-L2142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/330.js#L2141-L2142) · [Before (L2268-L2305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/330.js#L2268-L2305)

```diff
-     const Yb = new WeakMap;
- 
-     function Vb(bb) {
-       const Lb = bb.getVertexBuffers();
-       if (!Lb) return null;
-       let Qb = Yb.get(bb);
-       if (Qb) {
-         let bb = !1;
-         for (const Yb in Lb)
-           if (!Qb.has(Yb)) {
-             bb = !0;
-             break
-           } if (!bb) return Qb
-       } else Qb = new Map, Yb.set(bb, Qb);
-       for (const Yb in Lb) {
-         const bb = Lb[Yb];
- ... (22 more removed lines; see GitHub link above)
+     var AP = RP(44805);
+     (0, AP.f)()
```

#### 102. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L2307` → after: `L2144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR2144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L2144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/330.js#L2144) · [Before (L2307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/330.js#L2307)

```diff
-   44508: (bb, Lb, Qb) => {
+   44805: (PP, JP, RP) => {
```

#### 103. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L2310` → after: `L2147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR2147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L2147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/330.js#L2147) · [Before (L2310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/330.js#L2310)

```diff
-       g: () => fb
+       f: () => jP
```

#### 104. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L2312-L2314` → after: `L2149-L2155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR2149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L2149-L2155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/330.js#L2149-L2155) · [Before (L2312-L2314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/330.js#L2312-L2314)

```diff
-     var Yb = Qb(44185),
-       Vb = Qb(40628),
-       Hb = Qb(44189);
+     var AP = RP(44547),
+       fP = RP(44553),
+       sP = RP(40968),
+       SP = RP(41088),
+       GP = RP(44813),
+       lP = RP(44769),
+       wP = RP(41014);
```

#### 105. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L2316-L2325` → after: `L2157-L2165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR2157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L2157-L2165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/330.js#L2157-L2165) · [Before (L2316-L2325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/330.js#L2316-L2325)

```diff
-       var bb;
-       let Lb, Qb, Vb = [];
-       return bb = class {
-         static extractMinAndMaxIndexed(bb, Lb, Qb, Yb, Vb, Hb) {
-           for (let Sb = Qb; Sb < Qb + Yb; Sb++) {
-             const Qb = 3 * Lb[Sb],
-               Yb = bb[Qb],
-               rb = bb[Qb + 1],
-               fb = bb[Qb + 2];
-             Vb.minimizeInPlaceFromFloats(Yb, rb, fb), Hb.maximizeInPlaceFromFloats(Yb, rb, fb)
+         var PP;
+         let JP, RP, lP = GP.d,
+           wP = [],
+           IP = [],
+           gP = [],
+           jP = [];
+         return PP = class extends lP {
+           constructor(PP, JP, RP, fP) {
+             super(PP, RP, fP), this.groundColor = (0, AP.l)(this, wP, new SP.c(0, 0, 0)), this.direction = ((0, AP.l)(this, IP), (0, AP.l)(this, gP, void 0)), (0, AP.l)(this, jP), this.direction = JP || sP.s.Up()
```

#### 106. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L2327-L2333` → after: `L2167-L2168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR2167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L2167-L2168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/330.js#L2167-L2168) · [Before (L2327-L2333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/330.js#L2327-L2333)

```diff
-         }
-         static extractMinAndMax(bb, Lb, Qb, Yb, Vb, Hb) {
-           for (let Sb = Lb, rb = Lb * Yb; Sb < Lb + Qb; Sb++, rb += Yb) {
-             const Lb = bb[rb],
-               Qb = bb[rb + 1],
-               Yb = bb[rb + 2];
-             Vb.minimizeInPlaceFromFloats(Lb, Qb, Yb), Hb.maximizeInPlaceFromFloats(Lb, Qb, Yb)
+           _buildUniformLayout() {
+             this._uniformBuffer.addUniform("vLightData", 4), this._uniformBuffer.addUniform("vLightDiffuse", 4), this._uniformBuffer.addUniform("vLightSpecular", 4), this._uniformBuffer.addUniform("vLightGround", 3), this._uniformBuffer.addUniform("shadowsInfo", 3), this._uniform … [truncated]
```

#### 107. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L2335-L2596` → after: `L2170-L2171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR2170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L2170-L2171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/330.js#L2170-L2171) · [Before (L2335-L2596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/330.js#L2335-L2596)

```diff
-         }
-       }, (() => {
-         const Sb = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
-         Lb = [Hb.g.filter((function() {
-           return !Array.isArray(arguments.length <= 0 ? void 0 : arguments[0]) && !Array.isArray(arguments.length <= 1 ? void 0 : arguments[1])
-         }))], Qb = [Hb.g.filter((function() {
-           return !Array.isArray(arguments.length <= 0 ? void 0 : arguments[0])
-         }))], (0, Yb.i)(bb, null, Lb, {
-           kind: "method",
-           name: "extractMinAndMaxIndexed",
-           static: !0,
-           private: !1,
-           access: {
-             has: bb => "extractMinAndMaxIndexed" in bb,
-             get: bb => bb.extractMinAndMaxIndexed
-           },
- ... (246 more removed lines; see GitHub link above)
+           getClassName() {
+             return "HemisphericLight"
```

#### 108. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L2598-L2611` → after: `L2173-L2174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR2173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L2173-L2174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/330.js#L2173-L2174) · [Before (L2598-L2611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/330.js#L2598-L2611)

```diff
-         }
-         return rb
-       }
-       _intersectUnIndexedTriangles(bb, Lb, Qb, Yb, Vb) {
-         let Hb = null;
-         for (let Sb = this.verticesStart; Sb < this.verticesStart + this.verticesCount; Sb += 3) {
-           const Qb = Lb[Sb],
-             rb = Lb[Sb + 1],
-             fb = Lb[Sb + 2];
-           if (Vb && !Vb(Qb, rb, fb, bb, -1, -1, -1)) continue;
-           const mb = bb.intersectsTriangle(Qb, rb, fb);
-           if (mb) {
-             if (mb.distance < 0) continue;
-             if ((Yb || !Hb || mb.distance < Hb.distance) && (Hb = mb, Hb.faceId = Sb / 3, Yb)) break
+           setDirectionToTarget(PP) {
+             return this.direction = sP.s.Normalize(PP.subtract(sP.s.Zero())), this.direction
```

#### 109. `bundles/preprod.bloxd.io/chunks/js/330.js` (Changed code · before: `L2613-L2648` → after: `L2176-L2236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadcaR2176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-ea02a4763f7f262c50bb32007273b2f3e1432387e1483799d960f1a8a25dadca) · [After (L2176-L2236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/330.js#L2176-L2236) · [Before (L2613-L2648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/330.js#L2613-L2648)

```diff
-         }
-         return Hb
-       }
-       _rebuild() {
-         this._linesIndexBuffer && (this._linesIndexBuffer = null)
-       }
-       clone(bb, Lb) {
-         const Qb = new Ab(this.materialIndex, this.verticesStart, this.verticesCount, this.indexStart, this.indexCount, bb, Lb, !1);
-         if (!this.IsGlobal) {
-           const bb = this.W9();
-           if (!bb) return Qb;
-           Qb._boundingInfo = new Sb.b(bb.minimum, bb.maximum)
-         }
-         return Qb
-       }
-       dispose() {
- ... (20 more removed lines; see GitHub link above)
+           getShadowGenerator() {
+             return null
+           }
+           transferToEffect(PP, JP) {
+             const RP = sP.s.Normalize(this.direction);
+             return this._uniformBuffer.updateFloat4("vLightData", RP.x, RP.y, RP.z, 0, JP), this._uniformBuffer.updateColor3("vLightGround", this.groundColor.scale(this.intensity), JP), this
+           }
+           transferToNodeMaterialEffect(PP, JP) {
+             const RP = sP.s.Normalize(this.direction);
+             return PP.setFloat3(JP, RP.x, RP.y, RP.z), this
+           }
+           computeWorldMatrix() {
+             return this._worldMatrix || (this._worldMatrix = sP.d.Identity()), this._worldMatrix
+           }
+           getTypeID() {
+             return GP.d.LIGHTTYPEID_HEMISPHERICLIGHT
+ ... (45 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/331.js` (c6caxy.bad429cd → i61msn.7a9e44af)

- **File**: `bundles/preprod.bloxd.io/chunks/js/331.js` (60 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824)

#### 1. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/331.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/331.js#L4)

```diff
-   57216: (bb, Lb, Qb) => {
+   44947: (PP, JP, RP) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L6-L13` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/331.js#L6) · [Before (L6-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/331.js#L6-L13)

```diff
-       c: () => Yb
-     });
-     class Yb {}
-     Yb.AUTOSAMPLERSUFFIX = "Sampler", Yb.DISABLEUA = "#define DISABLE_UNIFORMITY_ANALYSIS", Yb.ALPHA_DISABLE = 0, Yb.ALPHA_ADD = 1, Yb.ALPHA_COMBINE = 2, Yb.ALPHA_SUBTRACT = 3, Yb.ALPHA_MULTIPLY = 4, Yb.ALPHA_MAXIMIZED = 5, Yb.ALPHA_ONEONE = 6, Yb.ALPHA_PREMULTIPLIED = 7, Yb.ALPH … [truncated]
-   },
-   57200: (bb, Lb, Qb) => {
-     Qb.d(Lb, {
-       e: () => fb
+       b: () => fP
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L15-L24` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/331.js#L8-L11) · [Before (L15-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/331.js#L15-L24)

```diff
-     var Yb = Qb(44185),
-       Vb = Qb(44189),
-       Hb = Qb(40628),
-       Sb = Qb(44450),
-       rb = Qb(44421);
-     let fb = (() => {
-       var bb;
-       let Lb, Qb, fb, mb, Ab = Sb.e,
-         Fb = [];
-       return bb = class extends Ab {
+     var AP = RP(44562);
+ 
+     function fP(PP) {
+       return class extends PP {
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L26` → after: `L13-L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L13-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/331.js#L13-L26) · [Before (L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/331.js#L26)

```diff
-           super(...arguments), this._position = (0, Yb.l)(this, Fb), this._needProjectionMatrixCompute = !0, this._viewMatrix = Hb.c.Identity(), this._projectionMatrix = Hb.c.Identity()
+           super(...arguments);
+           const PP = new.target;
+           if (!PP[Symbol.metadata]) {
+             const JP = Object.getPrototypeOf(PP)?.[Symbol.metadata];
+             PP[Symbol.metadata] = JP ? Object.create(JP) : {}
+           }
+           const JP = (0, AP.e)(PP[Symbol.metadata]);
+           JP._imageProcessingConfiguration || (JP._imageProcessingConfiguration = {
+             type: 9,
+             sourceName: void 0
+           })
+         }
+         get imageProcessingConfiguration() {
+           return this._imageProcessingConfiguration
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L28-L29` → after: `L28-L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R28) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L28-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/331.js#L28-L29) · [Before (L28-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/331.js#L28-L29)

```diff
-         _setPosition(bb) {
-           this._position = bb
+         set imageProcessingConfiguration(PP) {
+           this._attachImageProcessingConfiguration(PP), this._markAllSubMeshesAsImageProcessingDirty && this._markAllSubMeshesAsImageProcessingDirty()
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L31-L32` → after: `L31-L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L31-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/331.js#L31-L34) · [Before (L31-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/331.js#L31-L32)

```diff
-         get position() {
-           return this._position
+         _attachImageProcessingConfiguration(PP) {
+           PP !== this._imageProcessingConfiguration && (this._imageProcessingConfiguration && this._imageProcessingObserver && this._imageProcessingConfiguration.onUpdateParameters.remove(this._imageProcessingObserver), !PP && this.YM ? this._imageProcessingConfiguration = this.Y … [truncated]
+             this._markAllSubMeshesAsImageProcessingDirty && this._markAllSubMeshesAsImageProcessingDirty()
+           }))))
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L34-L35` → after: `L36-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L36-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/331.js#L36-L37) · [Before (L34-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/331.js#L34-L35)

```diff
-         set position(bb) {
-           this._setPosition(bb)
+         get cameraColorCurvesEnabled() {
+           return this.imageProcessingConfiguration.colorCurvesEnabled
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L37-L38` → after: `L39-L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R39) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L39-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/331.js#L39-L40) · [Before (L37-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/331.js#L37-L38)

```diff
-         _setDirection(bb) {
-           this._direction = bb
+         set cameraColorCurvesEnabled(PP) {
+           this.imageProcessingConfiguration.colorCurvesEnabled = PP
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L40-L41` → after: `L42-L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R42) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L42-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/331.js#L42-L43) · [Before (L40-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/331.js#L40-L41)

```diff
-         get direction() {
-           return this._direction
+         get cameraColorGradingEnabled() {
+           return this.imageProcessingConfiguration.colorGradingEnabled
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L43-L44` → after: `L45-L46`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L45-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/331.js#L45-L46) · [Before (L43-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/331.js#L43-L44)

```diff
-         set direction(bb) {
-           this._setDirection(bb)
+         set cameraColorGradingEnabled(PP) {
+           this.imageProcessingConfiguration.colorGradingEnabled = PP
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L46-L47` → after: `L48-L49`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L48-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/331.js#L48-L49) · [Before (L46-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/331.js#L46-L47)

```diff
-         get shadowMinZ() {
-           return this._shadowMinZ
+         get cameraToneMappingEnabled() {
+           return this._imageProcessingConfiguration.toneMappingEnabled
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L49-L50` → after: `L51-L52`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R51) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L51-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/331.js#L51-L52) · [Before (L49-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/331.js#L49-L50)

```diff
-         set shadowMinZ(bb) {
-           this._shadowMinZ = bb, this.forceProjectionMatrixCompute()
+         set cameraToneMappingEnabled(PP) {
+           this._imageProcessingConfiguration.toneMappingEnabled = PP
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L52-L53` → after: `L54-L91`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R54) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L54-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/331.js#L54-L91) · [Before (L52-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/331.js#L52-L53)

```diff
-         get shadowMaxZ() {
-           return this._shadowMaxZ
+         get cameraExposure() {
+           return this._imageProcessingConfiguration.exposure
+         }
+         set cameraExposure(PP) {
+           this._imageProcessingConfiguration.exposure = PP
+         }
+         get cameraContrast() {
+           return this._imageProcessingConfiguration.contrast
+         }
+         set cameraContrast(PP) {
+           this._imageProcessingConfiguration.contrast = PP
+         }
+         get cameraColorGradingTexture() {
+           return this._imageProcessingConfiguration.colorGradingTexture
+         }
+         set cameraColorGradingTexture(PP) {
+ ... (22 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L55-L56` → after: `L93-L134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R93) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L93-L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/331.js#L93-L134) · [Before (L55-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/331.js#L55-L56)

```diff
-         set shadowMaxZ(bb) {
-           this._shadowMaxZ = bb, this.forceProjectionMatrixCompute()
+       }
+     }
+     class sP extends AP.c {
+       constructor() {
+         super(), this.IMAGEPROCESSING = !1, this.WHITEBALANCE = !1, this.VIGNETTE = !1, this.VIGNETTEBLENDMODEMULTIPLY = !1, this.VIGNETTEBLENDMODEOPAQUE = !1, this.TONEMAPPING = 0, this.CONTRAST = !1, this.COLORCURVES = !1, this.COLORGRADING = !1, this.COLORGRADING3D = !1, this. … [truncated]
+       }
+     }
+   },
+   44907: (PP, JP, RP) => {
+     RP.d(JP, {
+       d: () => gP
+     });
+     var AP = RP(44547),
+       fP = RP(44842),
+       sP = RP(44553),
+       SP = RP(44891),
+ ... (26 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L58-L59` → after: `L136-L137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L136-L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/331.js#L136-L137) · [Before (L58-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/331.js#L58-L59)

```diff
-         computeTransformedInformation() {
-           return !(!this.parent || !this.parent.getWorldMatrix) && (this.transformedPosition || (this.transformedPosition = Hb.l.Zero()), Hb.l.TransformCoordinatesToRef(this.position, this.parent.getWorldMatrix(), this.transformedPosition), this.direction && (this.transformedDire … [truncated]
+         set texture(PP) {
+           (0, AP.g)(this, JP, PP, "f")
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L61-L62` → after: `L139-L140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L139-L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/331.js#L139-L140) · [Before (L61-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/331.js#L61-L62)

```diff
-         getDepthScale() {
-           return 50
+         get normalBlendMethod() {
+           return (0, AP.d)(this, RP, "f")
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L64-L65` → after: `L142-L143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L142-L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/331.js#L142-L143) · [Before (L64-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/331.js#L64-L65)

```diff
-         getShadowDirection(bb) {
-           return this.transformedDirection ? this.transformedDirection : this.direction
+         set normalBlendMethod(PP) {
+           (0, AP.g)(this, RP, PP, "f")
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L67-L68` → after: `L145-L146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L145-L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/331.js#L145-L146) · [Before (L67-L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/331.js#L67-L68)

```diff
-         getAbsolutePosition() {
-           return this.transformedPosition ? this.transformedPosition : this.position
+         get isEnabled() {
+           return (0, AP.d)(this, GP, "f")
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L70-L71` → after: `L148-L149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L148-L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/331.js#L148-L149) · [Before (L70-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/331.js#L70-L71)

```diff
-         setDirectionToTarget(bb) {
-           return this.direction = Hb.l.Normalize(bb.subtract(this.position)), this.direction
+         set isEnabled(PP) {
+           (0, AP.g)(this, GP, PP, "f")
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L73-L77` → after: `L151-L152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L151-L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/331.js#L151-L152) · [Before (L73-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/331.js#L73-L77)

```diff
-         getRotation() {
-           this.direction.normalize();
-           const bb = Hb.l.Cross(this.direction, rb.c.Y),
-             Lb = Hb.l.Cross(bb, this.direction);
-           return Hb.l.RotationFromAxis(bb, Lb, this.direction)
+         _markAllSubMeshesAsTexturesDirty() {
+           this._enable(this._isEnabled), this._internalMarkAllSubMeshesAsTexturesDirty()
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L79-L80` → after: `L154-L155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L154-L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/331.js#L154-L155) · [Before (L79-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/331.js#L79-L80)

```diff
-         needCube() {
-           return !1
+         isCompatible() {
+           return !0
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L82-L83` → after: `L157-L159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L157-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/331.js#L157-L159) · [Before (L82-L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/331.js#L82-L83)

```diff
-         needProjectionMatrixCompute() {
-           return this._needProjectionMatrixCompute
+         constructor(PP) {
+           let sP = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
+           super(PP, "DetailMap", 140, new IP, sP), this._texture = null, JP.set(this, (0, AP.l)(this, LP, void 0)), this.diffuseBlendLevel = ((0, AP.l)(this, HP), (0, AP.l)(this, ZP, 1)), this.roughnessBlendLevel = ((0, AP.l)(this, nP), (0, AP.l)(this, DP, 1)), this.bumpLevel = ( … [truncated]
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L85-L86` → after: `L161-L162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L161-L162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/331.js#L161-L162) · [Before (L85-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/331.js#L85-L86)

```diff
-         forceProjectionMatrixCompute() {
-           this._needProjectionMatrixCompute = !0
+         isReadyForSubMesh(PP, JP, RP) {
+           return !this._isEnabled || !(PP._areTexturesDirty && JP.texturesEnabled && RP.getCaps().standardDerivatives && this._texture && SP.e.DetailTextureEnabled && !this._texture.isReady())
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L88-L89` → after: `L164-L169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L164-L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/331.js#L164-L169) · [Before (L88-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/331.js#L88-L89)

```diff
-         _initCache() {
-           super._initCache(), this._cache.position = Hb.l.Zero()
+         prepareDefines(PP, JP) {
+           if (this._isEnabled) {
+             PP.DETAIL_NORMALBLENDMETHOD = this._normalBlendMethod;
+             const RP = JP.Ky();
+             PP._areTexturesDirty && (RP.getCaps().standardDerivatives && this._texture && SP.e.DetailTextureEnabled && this._isEnabled ? ((0, wP.W)(this._texture, PP, "DETAIL"), PP.DETAIL_NORMALBLENDMETHOD = this._normalBlendMethod) : PP.DETAIL = !1)
+           } else PP.DETAIL = !1
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L91-L92` → after: `L171-L174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L171-L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/331.js#L171-L174) · [Before (L91-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/331.js#L91-L92)

```diff
-         _isSynchronized() {
-           return !!this._cache.position.equals(this.position)
+         bindForSubMesh(PP, JP) {
+           if (!this._isEnabled) return;
+           const RP = this._material.isFrozen;
+           PP.useUbo && RP && PP.isSync || this._texture && SP.e.DetailTextureEnabled && (PP.updateFloat4("vDetailInfos", this._texture.coordinatesIndex, this.diffuseBlendLevel, this.bumpLevel, this.roughnessBlendLevel), (0, wP.y)(this._texture, PP, "detail")), JP.texturesEnabled  … [truncated]
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L94-L95` → after: `L176-L177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L176-L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/331.js#L176-L177) · [Before (L94-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/331.js#L94-L95)

```diff
-         computeWorldMatrix(bb) {
-           return !bb && this.isSynchronized() ? (this._currentRenderId = this.N_().getRenderId(), this._worldMatrix) : (this._updateCache(), this._cache.position.qD(this.position), this._worldMatrix || (this._worldMatrix = Hb.c.Identity()), Hb.c.TranslationToRef(this.position.x,  … [truncated]
+         hasTexture(PP) {
+           return this._texture === PP
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L97-L98` → after: `L179-L180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L179-L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/331.js#L179-L180) · [Before (L97-L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/331.js#L97-L98)

```diff
-         getDepthMinZ(bb) {
-           return void 0 !== this.shadowMinZ ? this.shadowMinZ : bb?.minZ || 0
+         getActiveTextures(PP) {
+           this._texture && PP.push(this._texture)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L100-L101` → after: `L182-L183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L182-L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/331.js#L182-L183) · [Before (L100-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/331.js#L100-L101)

```diff
-         getDepthMaxZ(bb) {
-           return void 0 !== this.shadowMaxZ ? this.shadowMaxZ : bb?.maxZ || 1e4
+         getAnimatables(PP) {
+           this._texture && this._texture.animations && this._texture.animations.length > 0 && PP.push(this._texture)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L103-L104` → after: `L185-L186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L185-L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/331.js#L185-L186) · [Before (L103-L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/331.js#L103-L104)

```diff
-         setShadowProjectionMatrix(bb, Lb, Qb) {
-           return this.customProjectionMatrixBuilder ? this.customProjectionMatrixBuilder(Lb, Qb, bb) : this._setDefaultShadowProjectionMatrix(bb, Lb, Qb), this
+         dispose(PP) {
+           PP && this._texture?.dispose()
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L106-L107` → after: `L188-L189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L188-L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/331.js#L188-L189) · [Before (L106-L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/331.js#L106-L107)

```diff
-         _syncParentEnabledState() {
-           super._syncParentEnabledState(), this.parent && this.parent.getWorldMatrix || (this.transformedPosition = null, this.transformedDirection = null)
+         getClassName() {
+           return "DetailMapConfiguration"
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L109-L114` → after: `L191-L192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L191-L192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/331.js#L191-L192) · [Before (L109-L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/331.js#L109-L114)

```diff
-         getViewMatrix(bb) {
-           const Lb = Hb.h.jG[0];
-           let Qb = this.position;
-           this.computeTransformedInformation() && (Qb = this.transformedPosition), Hb.l.NormalizeToRef(this.getShadowDirection(bb), Lb), 1 === Math.abs(Hb.l.Dot(Lb, Hb.l.Up())) && (Lb.z = 1e-13);
-           const Yb = Hb.h.jG[1];
-           return Qb.addToRef(Lb, Yb), Hb.c.LookAtLHToRef(Qb, Yb, Hb.l.Up(), this._viewMatrix), this._viewMatrix
+         getSamplers(PP) {
+           PP.push("detailSampler")
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L116-L117` → after: `L194-L205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L194-L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/331.js#L194-L205) · [Before (L116-L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/331.js#L116-L117)

```diff
-         getProjectionMatrix(bb, Lb) {
-           return this.setShadowProjectionMatrix(this._projectionMatrix, bb ?? this._viewMatrix, Lb ?? []), this._projectionMatrix
+         getUniforms() {
+           return {
+             ubo: [{
+               name: "vDetailInfos",
+               size: 4,
+               type: "vec4"
+             }, {
+               name: "detailMatrix",
+               size: 16,
+               type: "mat4"
+             }]
+           }
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L119` → after: `L207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/331.js#L207) · [Before (L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/331.js#L119)

```diff
-       }, (() => {
+       }, JP = new WeakMap, RP = new WeakMap, GP = new WeakMap, (() => {
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L121-L123` → after: `L209-L211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L209-L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/331.js#L209-L211) · [Before (L121-L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/331.js#L121-L123)

```diff
-         Lb = [(0, Vb.A)()], Qb = [(0, Vb.A)()], fb = [(0, Vb.E)()], mb = [(0, Vb.E)()], (0, Yb.i)(bb, null, Lb, {
-           kind: "getter",
-           name: "position",
+         gP = [(0, sP.B)("detailTexture"), (0, sP.d)("_markAllSubMeshesAsTexturesDirty")], jP = [(0, sP.F)()], vP = [(0, sP.F)()], yP = [(0, sP.F)()], zP = [(0, sP.F)(), (0, sP.d)("_markAllSubMeshesAsTexturesDirty")], pP = [(0, sP.F)(), (0, sP.d)("_markAllSubMeshesAsTexturesDirty" … [truncated]
+           kind: "accessor",
+           name: "texture",
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L127-L128` → after: `L215-L219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L215-L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/331.js#L215-L219) · [Before (L127-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/331.js#L127-L128)

```diff
-             has: bb => "position" in bb,
-             get: bb => bb.position
+             has: PP => "texture" in PP,
+             get: PP => PP.texture,
+             set: (PP, JP) => {
+               PP.texture = JP
+             }
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L131-L133` → after: `L222-L224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L222-L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/331.js#L222-L224) · [Before (L131-L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/331.js#L131-L133)

```diff
-         }, null, Fb), (0, Yb.i)(bb, null, Qb, {
-           kind: "getter",
-           name: "direction",
+         }, LP, HP), (0, AP.j)(PP, null, zP, {
+           kind: "accessor",
+           name: "normalBlendMethod",
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L137-L138` → after: `L228-L232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L228-L232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/331.js#L228-L232) · [Before (L137-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/331.js#L137-L138)

```diff
-             has: bb => "direction" in bb,
-             get: bb => bb.direction
+             has: PP => "normalBlendMethod" in PP,
+             get: PP => PP.normalBlendMethod,
+             set: (PP, JP) => {
+               PP.normalBlendMethod = JP
+             }
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L141-L143` → after: `L235-L237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L235-L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/331.js#L235-L237) · [Before (L141-L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/331.js#L141-L143)

```diff
-         }, null, Fb), (0, Yb.i)(bb, null, fb, {
-           kind: "getter",
-           name: "shadowMinZ",
+         }, YP, iP), (0, AP.j)(PP, null, pP, {
+           kind: "accessor",
+           name: "isEnabled",
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L147-L148` → after: `L241-L245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L241-L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/331.js#L241-L245) · [Before (L147-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/331.js#L147-L148)

```diff
-             has: bb => "shadowMinZ" in bb,
-             get: bb => bb.shadowMinZ
+             has: PP => "isEnabled" in PP,
+             get: PP => PP.isEnabled,
+             set: (PP, JP) => {
+               PP.isEnabled = JP
+             }
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L151-L153` → after: `L248-L250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L248-L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/331.js#L248-L250) · [Before (L151-L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/331.js#L151-L153)

```diff
-         }, null, Fb), (0, Yb.i)(bb, null, mb, {
-           kind: "getter",
-           name: "shadowMaxZ",
+         }, WP, mP), (0, AP.j)(null, null, jP, {
+           kind: "field",
+           name: "diffuseBlendLevel",
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L157-L158` → after: `L254-L258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L254-L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/331.js#L254-L258) · [Before (L157-L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/331.js#L157-L158)

```diff
-             has: bb => "shadowMaxZ" in bb,
-             get: bb => bb.shadowMaxZ
+             has: PP => "diffuseBlendLevel" in PP,
+             get: PP => PP.diffuseBlendLevel,
+             set: (PP, JP) => {
+               PP.diffuseBlendLevel = JP
+             }
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L161` → after: `L261-L287`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L261-L287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/331.js#L261-L287) · [Before (L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/331.js#L161)

```diff
-         }, null, Fb), Hb && Object.defineProperty(bb, Symbol.metadata, {
+         }, ZP, nP), (0, AP.j)(null, null, vP, {
+           kind: "field",
+           name: "roughnessBlendLevel",
+           static: !1,
+           private: !1,
+           access: {
+             has: PP => "roughnessBlendLevel" in PP,
+             get: PP => PP.roughnessBlendLevel,
+             set: (PP, JP) => {
+               PP.roughnessBlendLevel = JP
+             }
+           },
+           metadata: JP
+         }, DP, TP), (0, AP.j)(null, null, yP, {
+           kind: "field",
+           name: "bumpLevel",
+ ... (11 more added lines; see GitHub link above)
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L170` → after: `L296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/331.js#L296) · [Before (L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/331.js#L170)

```diff
-   57213: (bb, Lb, Qb) => {
+   44839: (PP, JP, RP) => {
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L172` → after: `L298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/331.js#L298) · [Before (L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/331.js#L172)

```diff
-       b: () => Vb
+       c: () => AP
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L174-L229` → after: `L300-L391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L300-L391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/331.js#L300-L391) · [Before (L174-L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/331.js#L174-L229)

```diff
-     var Yb = Qb(44671);
-     class Vb extends Yb.f {
-       constructor(bb, Lb, Qb, Vb, Hb) {
-         let Sb = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
-           rb = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
-           fb = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 3,
-           mb = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : 0,
-           Ab = arguments.length > 9 ? arguments[9] : void 0,
-           Fb = arguments.length > 10 ? arguments[10] : void 0,
-           wb = arguments.length > 11 ? arguments[11] : void 0,
-           Xb = arguments.length > 12 ? arguments[12] : void 0;
-         super(null, Hb, !Sb, rb, void 0, void 0, void 0, void 0, void 0, void 0, void 0, void 0, Ab), this.format = Vb, this._engine && (this._engine._caps.textureFloatLinearFiltering || 1 !== mb || (fb = 1), this._engine._caps.textureHalfFloatLinearFiltering || 2 !== mb || (fb = … [truncated]
-       }
-       update(bb) {
-         this.updateMipLevel(bb, 0)
-       }
- ... (40 more removed lines; see GitHub link above)
+     class AP {
+       constructor(PP) {
+         if (this.VERTEXOUTPUT_INVARIANT = !1, this._keys = [], this._isDirty = !0, this._areLightsDirty = !0, this._areLightsDisposed = !1, this._areAttributesDirty = !0, this._areTexturesDirty = !0, this._areFresnelDirty = !0, this._areMiscDirty = !0, this._arePrePassDirty = !0, … [truncated]
+           for (const JP in PP) Object.prototype.hasOwnProperty.call(PP, JP) && this._setDefaultValue(JP)
+       }
+       get isDirty() {
+         return this._isDirty
+       }
+       markAsProcessed() {
+         this._isDirty = !1, this._areAttributesDirty = !1, this._areTexturesDirty = !1, this._areFresnelDirty = !1, this._areLightsDirty = !1, this._areLightsDisposed = !1, this._areMiscDirty = !1, this._arePrePassDirty = !1, this._areImageProcessingDirty = !1
+       }
+       markAsUnprocessed() {
+         this._isDirty = !0
+       }
+       markAllAsDirty() {
+         this._areTexturesDirty = !0, this._areAttributesDirty = !0, this._areLightsDirty = !0, this._areFresnelDirty = !0, this._areMiscDirty = !0, this._arePrePassDirty = !0, this._areImageProcessingDirty = !0, this._isDirty = !0
+ ... (76 more added lines; see GitHub link above)
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L233` → after: `L395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R395) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/331.js#L395) · [Before (L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/331.js#L233)

```diff
-   57256: (bb, Lb, Qb) => {
+   44926: (PP, JP, RP) => {
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L235` → after: `L397-L399`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L397-L399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/331.js#L397-L399) · [Before (L235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/331.js#L235)

```diff
-       c: () => Yb.d
+       d: () => GP,
+       f: () => SP,
+       i: () => sP
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L237-L238` → after: `L401-L628`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R401) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L401-L628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/331.js#L401-L628) · [Before (L237-L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/331.js#L237-L238)

```diff
-     var Yb = Qb(44630);
-     (0, Yb.h)()
+     var AP, fP = RP(40968);
+ 
+     function sP(PP, JP) {
+       let RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 16777215;
+       const AP = JP(PP);
+       if (!Number.isInteger(AP) || AP < 0 || AP > RP) throw new Error(`Invalid geometry object ID ${AP} for mesh "${PP.name}". Object IDs must be integers between 0 and 0x${RP.toString(16).toUpperCase()}.`);
+       return AP
+     }
+ 
+     function SP(PP, JP) {
+       const RP = JP(PP);
+       if (!Number.isInteger(RP) || RP < 0 || RP > 255 || 0 !== RP && 0 === (63 & RP)) throw new Error(`Invalid geometry mesh-blending tag ${RP} for mesh "${PP.name}". Tags must be 0 or contain a group ID between 1 and 63.`);
+       return RP
+     }! function(PP) {
+       PP[PP.Zero = 0] = "Zero", PP[PP.One = 1] = "One", PP[PP.MaxViewZ = 2] = "MaxViewZ", PP[PP.NoClear = 3] = "NoClear"
+     }(AP || (AP = {}));
+ ... (212 more added lines; see GitHub link above)
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L240` → after: `L630`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R630) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/331.js#L630) · [Before (L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/331.js#L240)

```diff
-   57208: (bb, Lb, Qb) => {
+   44912: (PP, JP, RP) => {
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L242` → after: `L632-L633`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R632) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L632-L633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/331.js#L632-L633) · [Before (L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/331.js#L242)

```diff
-       d: () => Yb.d
+       b: () => jP,
+       c: () => yP
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L244-L245` → after: `L635-L974`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R635) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L635-L974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/331.js#L635-L974) · [Before (L244-L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/331.js#L244-L245)

```diff
-     var Yb = Qb(44655);
-     (0, Yb.e)()
+     var AP = RP(44547),
+       fP = RP(44553),
+       sP = RP(44439),
+       SP = RP(44399);
+     const GP = new RegExp("^([gimus]+)!");
+     class lP {
+       constructor(PP) {
+         this._plugins = [], this._activePlugins = [], this._activePluginsForExtraEvents = [], this._material = PP, this._scene = PP.YM(), this._engine = this._scene.Ky()
+       }
+       _addPlugin(PP) {
+         for (let AP = 0; AP < this._plugins.length; ++AP)
+           if (this._plugins[AP].name === PP.name) return !1;
+         if (this._material._uniformBufferLayoutBuilt && (this._material.resetDrawCache(), this._material._createUniformBuffer()), !PP.isCompatible(this._material.shaderLanguage)) throw `The plugin "${PP.name}" can't be added to the material "${this._material.name}" because the pl … [truncated]
+         const JP = PP.getClassName();
+         lP._MaterialPluginClassToMainDefine[JP] || (lP._MaterialPluginClassToMainDefine[JP] = "MATERIALPLUGIN_" + ++lP._MaterialPluginCounter), this._material._callbackPluginEventGeneric = (PP, JP) => this._handlePluginEvent(PP, JP), this._plugins.push(PP), this._plugins.sort(((P … [truncated]
+         const RP = {};
+ ... (324 more added lines; see GitHub link above)
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L247` → after: `L976`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R976) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/331.js#L976) · [Before (L247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/331.js#L247)

```diff
-   44655: (bb, Lb, Qb) => {
+   44832: (PP, JP, RP) => {
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L249-L250` → after: `L978`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R978) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/331.js#L978) · [Before (L249-L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/331.js#L249-L250)

```diff
-       d: () => wb,
-       e: () => Tb
+       b: () => AP
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L252-L261` → after: `L980-L982`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R980) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L980-L982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/331.js#L980-L982) · [Before (L252-L261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/331.js#L252-L261)

```diff
-     var Yb, Vb, Hb = Qb(40749),
-       Sb = Qb(44337),
-       rb = Qb(44600),
-       fb = Qb(44661),
-       mb = Qb(44475),
-       Ab = Qb(44663),
-       Fb = Qb(44066);
-     class wb extends rb.b {
-       _isShaderMaterial(bb) {
-         return !!bb && "ShaderMaterial" === bb.getClassName()
+     class AP {
+       constructor() {
+         this.previousWorldMatrices = {}, this.previousBones = {}
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L263-L340` → after: `L984-L992`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R984) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L984-L992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/331.js#L984-L992) · [Before (L263-L340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/331.js#L263-L340)

```diff
-       constructor(bb) {
-         let Lb = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
-           Yb = arguments.length > 5 ? arguments[5] : void 0,
-           Vb = arguments.length > 6 ? arguments[6] : void 0,
-           rb = arguments.length > 7 ? arguments[7] : void 0;
-         super(bb, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null, Lb, arguments.length > 4 ? arguments[4] : void 0), this.useVertexColor = Yb, this.useVertexAlpha = Vb, this.color = new  … [truncated]
-         const fb = {
-           attributes: [Sb.j.PositionKind],
-           uniforms: ["world", "viewProjection"],
-           needAlphaBlending: !0,
-           defines: [],
-           useClipPlane: null,
-           shaderLanguage: 0
-         };
-         if (this.useVertexAlpha ? fb.defines.push("#define VERTEXALPHA") : fb.needAlphaBlending = !1, this.useVertexColor ? (fb.defines.push("#define VERTEXCOLOR"), fb.attributes.push(Sb.j.ColorKind)) : (fb.uniforms.push("color"), this._color4 = new Hb.e), rb) this.material = rb;
-         else {
- ... (62 more removed lines; see GitHub link above)
+       static AddUniforms(PP) {
+         PP.push("previousWorld", "previousViewProjection", "mPreviousBones")
+       }
+       static AddSamplers(PP) {}
+       bindForSubMesh(PP, JP, RP, AP, fP) {
+         if (JP.prePassRenderer && JP.prePassRenderer.enabled && JP.prePassRenderer.currentRTisSceneRT && (-1 !== JP.prePassRenderer.getIndex(2) || -1 !== JP.prePassRenderer.getIndex(11))) {
+           this.previousWorldMatrices[RP.uniqueId] || (this.previousWorldMatrices[RP.uniqueId] = AP.clone()), this.previousViewProjection || (this.previousViewProjection = JP.getTransformMatrix().clone(), this.currentViewProjection = JP.getTransformMatrix().clone());
+           const fP = JP.Ky();
+           this.currentViewProjection.updateFlag !== JP.getTransformMatrix().updateFlag ? (this._lastUpdateFrameId = fP.frameId, this.previousViewProjection.Wk(this.currentViewProjection), this.currentViewProjection.Wk(JP.getTransformMatrix())) : this._lastUpdateFrameId !== fP.fra … [truncated]
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L344-L345` → after: `L995-L1002`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R995) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L995-L1002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/331.js#L995-L1002) · [Before (L344-L345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/331.js#L344-L345)

```diff
-       serialize(bb) {
-         super.serialize(bb), bb.color = this.color.hrb(), bb.alpha = this.alpha
+     }
+   },
+   44943: (PP, JP, RP) => {
+     function AP(PP) {
+       return class extends PP {
+         constructor() {
+           super(...arguments), this.PREPASS = !1, this.PREPASS_COLOR = !1, this.PREPASS_COLOR_INDEX = -1, this.PREPASS_IRRADIANCE_LEGACY = !1, this.PREPASS_IRRADIANCE_LEGACY_INDEX = -1, this.PREPASS_IRRADIANCE = !1, this.PREPASS_IRRADIANCE_INDEX = -1, this.PREPASS_ALBEDO = !1, th … [truncated]
+         }
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L347-L349` → after: `L1004-L1054`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R1004) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L1004-L1054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/331.js#L1004-L1054) · [Before (L347-L349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/331.js#L347-L349)

```diff
-       static Parse(bb, Lb) {
-         const Qb = new wb(bb.name, Lb);
-         return Qb.color = Hb.c.FromArray(bb.color), Qb.alpha = bb.alpha, Qb
+     }
+     RP.d(JP, {
+       d: () => AP
+     })
+   },
+   44819: (PP, JP, RP) => {
+     RP.d(JP, {
+       StandardMaterial: () => AP.c
+     });
+     var AP = RP(44825);
+     (0, AP.b)()
+   },
+   44825: (PP, JP, RP) => {
+     RP.d(JP, {
+       b: () => cP,
+       c: () => oP
+ ... (35 more added lines; see GitHub link above)
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L352-L353` → after: `L1057-L2697`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R1057) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L1057-L2697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/331.js#L1057-L2697) · [Before (L352-L353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/331.js#L352-L353)

```diff
-     wb.ForceGLSL = !1;
-     class Xb extends fb.e {
+     class XP extends((0, YP.b)(yP.c)) {}
+     let oP = (() => {
+         var PP, JP, IP, vP, hP, aP, YP, iP, WP, OP, oP, NP, cP, FP, kP, qP, eP, dP, KP, BP, QP, CP, MP, UP, tP, bP, VP, EP, uP, PJ, JJ, RJ, AJ;
+         let fJ, sJ, SJ, GJ, lJ, wJ, IJ, gJ, jJ, vJ, yJ, zJ, pJ, xJ, LJ, HJ, ZJ, nJ, DJ, TJ, hJ, aJ, YJ, iJ, WJ, mJ, OJ, rJ, XJ, oJ, NJ, cJ, FJ, kJ, qJ, eJ, dJ, KJ, BJ, QJ, CJ, MJ, UJ, tJ, bJ, VJ, EJ, uJ, PR, JR, RR, AR, fR, sR, SR, GR, lR, wR, IR, gR, jR, vR, yR, zR, pR, xR, LR,  … [truncated]
+           YR = [],
+           iR = [],
+           WR = [],
+           mR = [],
+           OR = [],
+           rR = [],
+           XR = [],
+           oR = [],
+           NR = [],
+           cR = [],
+           FR = [],
+           kR = [],
+ ... (1625 more added lines; see GitHub link above)
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L355` → after: `L2699-L2725`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R2699) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L2699-L2725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/331.js#L2699-L2725) · [Before (L355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/331.js#L355)

```diff
-         super(bb, Lb), this.intersectionThreshold = Lb.intersectionThreshold
+         this._webGL = {
+           load: PP,
+           loaded: !1,
+           loadPromise: null
+         }, this._webGPU = {
+           load: JP,
+           loaded: !1,
+           loadPromise: null
+         }
+       }
+       getLoadCallback(PP) {
+         const JP = 1 === PP ? this._webGPU : this._webGL;
+         return JP.loaded ? void 0 : async () => {
+           await this._loadAsync(JP)
+         }
+       }
+ ... (11 more added lines; see GitHub link above)
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/331.js` (Changed code · before: `L357-L358` → after: `L2727-L2728`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824R2727) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9fdf07b7a98d8a3372f0df0da430d876017ea71ba623f9ba496cce6cbdf58824) · [After (L2727-L2728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/331.js#L2727-L2728) · [Before (L357-L358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/331.js#L357-L358)

```diff
-       getClassName() {
-         return "InstancedLinesMesh"
+       _completeLoad(PP, JP) {
+         PP.loaded = JP, PP.loadPromise = null
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/332.js` (c6caxy.bad429cd → i61msn.7a9e44af)

- **File**: `bundles/preprod.bloxd.io/chunks/js/332.js` (54 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782)

#### 1. `bundles/preprod.bloxd.io/chunks/js/332.js` (Changed code · before: `L4` → after: `L4-L296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782) · [After (L4-L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/332.js#L4-L296) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/332.js#L4)

```diff
-   44663: (bb, Lb, Qb) => {
+   44853: (PP, JP, RP) => {
+     RP.d(JP, {
+       d: () => AP
+     });
+     class AP {
+       constructor(PP, JP, RP) {
+         this.bu = PP, this.bv = JP, this.distance = RP, this.faceId = 0, this.subMeshId = 0, this._internalSubMeshId = 0
+       }
+     }
+   },
+   44861: (PP, JP, RP) => {
+     RP.d(JP, {
+       d: () => SP
+     });
+     var AP = RP(40981),
+       fP = RP(40968),
+ ... (277 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/332.js` (Changed code · before: `L7-L9` → after: `L299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782R299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782) · [After (L299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/332.js#L299) · [Before (L7-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/332.js#L7-L9)

```diff
-       f: () => sb,
-       h: () => lb,
-       j: () => Nb,
+       g: () => lP,
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/332.js` (Changed code · before: `L11` → after: `L301-L1561`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782R301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782) · [After (L301-L1561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/332.js#L301-L1561) · [Before (L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/332.js#L11)

```diff
-       n: () => ib
+       m: () => SP
+     });
+     var AP = RP(44692),
+       fP = RP(40968);
+ 
+     function sP(PP) {
+       -1 === PP.indexOf("vClipPlane") && PP.push("vClipPlane"), -1 === PP.indexOf("vClipPlane2") && PP.push("vClipPlane2"), -1 === PP.indexOf("vClipPlane3") && PP.push("vClipPlane3"), -1 === PP.indexOf("vClipPlane4") && PP.push("vClipPlane4"), -1 === PP.indexOf("vClipPlane5") &&  … [truncated]
+     }
+ 
+     function SP(PP, JP, RP) {
+       const AP = !!(PP.clipPlane ?? JP.clipPlane),
+         fP = !!(PP.clipPlane2 ?? JP.clipPlane2),
+         sP = !!(PP.clipPlane3 ?? JP.clipPlane3),
+         SP = !!(PP.clipPlane4 ?? JP.clipPlane4),
+         GP = !!(PP.clipPlane5 ?? JP.clipPlane5),
+         lP = !!(PP.clipPlane6 ?? JP.clipPlane6);
+ ... (1245 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/332.js` (Changed code · before: `L13-L58` → after: `L1563-L1566`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782R1563) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782) · [After (L1563-L1566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/332.js#L1563-L1566) · [Before (L13-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/332.js#L13-L58)

```diff
-     var Yb = Qb(44202),
-       Vb = Qb(44283),
-       Hb = Qb(40628),
-       Sb = Qb(44337),
-       rb = Qb(44671),
-       fb = Qb(44547),
-       mb = Qb(44234),
-       Ab = Qb(44542),
-       Fb = Qb(40647),
-       wb = Qb(44534),
-       Xb = Qb(44526),
-       Gb = Qb(44563),
-       Tb = Qb(40674);
-     const kb = {
-       effect: null,
-       subMesh: null
- ... (30 more removed lines; see GitHub link above)
+     var AP = RP(44448);
+     class fP {
+       static get DiffuseTextureEnabled() {
+         return this._DiffuseTextureEnabled
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/332.js` (Changed code · before: `L60-L61` → after: `L1568-L1569`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782R1568) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782) · [After (L1568-L1569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/332.js#L1568-L1569) · [Before (L60-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/332.js#L60-L61)

```diff
-       getClassName() {
-         return "ShaderMaterial"
+       static set DiffuseTextureEnabled(PP) {
+         this._DiffuseTextureEnabled !== PP && (this._DiffuseTextureEnabled = PP, AP.d.MarkAllMaterialsAsDirty(1))
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/332.js` (Changed code · before: `L63-L64` → after: `L1571-L1572`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782R1571) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782) · [After (L1571-L1572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/332.js#L1571-L1572) · [Before (L63-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/332.js#L63-L64)

```diff
-       needAlphaBlending() {
-         return this.alpha < 1 || this._options.needAlphaBlending
+       static get BaseWeightTextureEnabled() {
+         return this._BaseWeightTextureEnabled
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/332.js` (Changed code · before: `L66-L67` → after: `L1574-L1575`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782R1574) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782) · [After (L1574-L1575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/332.js#L1574-L1575) · [Before (L66-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/332.js#L66-L67)

```diff
-       needAlphaTesting() {
-         return this._options.needAlphaTesting
+       static set BaseWeightTextureEnabled(PP) {
+         this._BaseWeightTextureEnabled !== PP && (this._BaseWeightTextureEnabled = PP, AP.d.MarkAllMaterialsAsDirty(1))
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/332.js` (Changed code · before: `L69-L70` → after: `L1577-L1578`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782R1577) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782) · [After (L1577-L1578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/332.js#L1577-L1578) · [Before (L69-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/332.js#L69-L70)

```diff
-       _checkUniform(bb) {
-         -1 === this._options.uniforms.indexOf(bb) && this._options.uniforms.push(bb)
+       static get BaseDiffuseRoughnessTextureEnabled() {
+         return this._BaseDiffuseRoughnessTextureEnabled
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/332.js` (Changed code · before: `L72-L73` → after: `L1580-L1581`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782R1580) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782) · [After (L1580-L1581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/332.js#L1580-L1581) · [Before (L72-L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/332.js#L72-L73)

```diff
-       setTexture(bb, Lb) {
-         return -1 === this._options.samplers.indexOf(bb) && this._options.samplers.push(bb), this._textures[bb] = Lb, this
+       static set BaseDiffuseRoughnessTextureEnabled(PP) {
+         this._BaseDiffuseRoughnessTextureEnabled !== PP && (this._BaseDiffuseRoughnessTextureEnabled = PP, AP.d.MarkAllMaterialsAsDirty(1))
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/332.js` (Changed code · before: `L75-L76` → after: `L1583-L1584`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782R1583) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782) · [After (L1583-L1584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/332.js#L1583-L1584) · [Before (L75-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/332.js#L75-L76)

```diff
-       setInternalTexture(bb, Lb) {
-         return -1 === this._options.samplers.indexOf(bb) && this._options.samplers.push(bb), this._internalTextures[bb] = Lb, this
+       static get DetailTextureEnabled() {
+         return this._DetailTextureEnabled
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/332.js` (Changed code · before: `L78-L79` → after: `L1586-L1587`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782R1586) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782) · [After (L1586-L1587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/332.js#L1586-L1587) · [Before (L78-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/332.js#L78-L79)

```diff
-       removeTexture(bb) {
-         delete this._textures[bb]
+       static set DetailTextureEnabled(PP) {
+         this._DetailTextureEnabled !== PP && (this._DetailTextureEnabled = PP, AP.d.MarkAllMaterialsAsDirty(1))
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/332.js` (Changed code · before: `L81-L82` → after: `L1589-L1590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782R1589) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782) · [After (L1589-L1590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/332.js#L1589-L1590) · [Before (L81-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/332.js#L81-L82)

```diff
-       setTextureArray(bb, Lb) {
-         return -1 === this._options.samplers.indexOf(bb) && this._options.samplers.push(bb), this._checkUniform(bb), this._textureArrays[bb] = Lb, this
+       static get DecalMapEnabled() {
+         return this._DecalMapEnabled
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/332.js` (Changed code · before: `L84-L85` → after: `L1592-L1593`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782R1592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782) · [After (L1592-L1593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/332.js#L1592-L1593) · [Before (L84-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/332.js#L84-L85)

```diff
-       setExternalTexture(bb, Lb) {
-         return -1 === this._options.externalTextures.indexOf(bb) && this._options.externalTextures.push(bb), this._externalTextures[bb] = Lb, this
+       static set DecalMapEnabled(PP) {
+         this._DecalMapEnabled !== PP && (this._DecalMapEnabled = PP, AP.d.MarkAllMaterialsAsDirty(1))
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/332.js` (Changed code · before: `L87-L88` → after: `L1595-L1596`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782R1595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782) · [After (L1595-L1596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/332.js#L1595-L1596) · [Before (L87-L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/332.js#L87-L88)

```diff
-       setFloat(bb, Lb) {
-         return this._checkUniform(bb), this._floats[bb] = Lb, this
+       static get AmbientTextureEnabled() {
+         return this._AmbientTextureEnabled
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/332.js` (Changed code · before: `L90-L91` → after: `L1598-L1599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782R1598) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782) · [After (L1598-L1599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/332.js#L1598-L1599) · [Before (L90-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/332.js#L90-L91)

```diff
-       setInt(bb, Lb) {
-         return this._checkUniform(bb), this._ints[bb] = Lb, this
+       static set AmbientTextureEnabled(PP) {
+         this._AmbientTextureEnabled !== PP && (this._AmbientTextureEnabled = PP, AP.d.MarkAllMaterialsAsDirty(1))
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/332.js` (Changed code · before: `L93-L94` → after: `L1601-L1602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782R1601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782) · [After (L1601-L1602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/332.js#L1601-L1602) · [Before (L93-L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/332.js#L93-L94)

```diff
-       setUInt(bb, Lb) {
-         return this._checkUniform(bb), this._uints[bb] = Lb, this
+       static get OpacityTextureEnabled() {
+         return this._OpacityTextureEnabled
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/332.js` (Changed code · before: `L96-L97` → after: `L1604-L1605`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782R1604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782) · [After (L1604-L1605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/332.js#L1604-L1605) · [Before (L96-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/332.js#L96-L97)

```diff
-       setFloats(bb, Lb) {
-         return this._checkUniform(bb), this._floatsArrays[bb] = Lb, this
+       static set OpacityTextureEnabled(PP) {
+         this._OpacityTextureEnabled !== PP && (this._OpacityTextureEnabled = PP, AP.d.MarkAllMaterialsAsDirty(1))
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/332.js` (Changed code · before: `L99-L100` → after: `L1607-L1608`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782R1607) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782) · [After (L1607-L1608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/332.js#L1607-L1608) · [Before (L99-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/332.js#L99-L100)

```diff
-       setColor3(bb, Lb) {
-         return this._checkUniform(bb), this._colors3[bb] = Lb, this
+       static get ReflectionTextureEnabled() {
+         return this._ReflectionTextureEnabled
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/332.js` (Changed code · before: `L102-L103` → after: `L1610-L1611`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782R1610) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782) · [After (L1610-L1611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/332.js#L1610-L1611) · [Before (L102-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/332.js#L102-L103)

```diff
-       setColor3Array(bb, Lb) {
-         return this._checkUniform(bb), this._colors3Arrays[bb] = Lb.reduce(((bb, Lb) => (bb.push(Lb.r, Lb.g, Lb.b), bb)), []), this
+       static set ReflectionTextureEnabled(PP) {
+         this._ReflectionTextureEnabled !== PP && (this._ReflectionTextureEnabled = PP, AP.d.MarkAllMaterialsAsDirty(1))
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/332.js` (Changed code · before: `L105-L106` → after: `L1613-L1614`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782R1613) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782) · [After (L1613-L1614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/332.js#L1613-L1614) · [Before (L105-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/332.js#L105-L106)

```diff
-       setColor4(bb, Lb) {
-         return this._checkUniform(bb), this._colors4[bb] = Lb, this
+       static get EmissiveTextureEnabled() {
+         return this._EmissiveTextureEnabled
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/332.js` (Changed code · before: `L108-L109` → after: `L1616-L1617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782R1616) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782) · [After (L1616-L1617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/332.js#L1616-L1617) · [Before (L108-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/332.js#L108-L109)

```diff
-       setColor4Array(bb, Lb) {
-         return this._checkUniform(bb), this._colors4Arrays[bb] = Lb.reduce(((bb, Lb) => (bb.push(Lb.r, Lb.g, Lb.b, Lb.a), bb)), []), this
+       static set EmissiveTextureEnabled(PP) {
+         this._EmissiveTextureEnabled !== PP && (this._EmissiveTextureEnabled = PP, AP.d.MarkAllMaterialsAsDirty(1))
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/332.js` (Changed code · before: `L111-L112` → after: `L1619-L1620`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782R1619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782) · [After (L1619-L1620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/332.js#L1619-L1620) · [Before (L111-L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/332.js#L111-L112)

```diff
-       setVector2(bb, Lb) {
-         return this._checkUniform(bb), this._vectors2[bb] = Lb, this
+       static get SpecularTextureEnabled() {
+         return this._SpecularTextureEnabled
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/332.js` (Changed code · before: `L114-L115` → after: `L1622-L1623`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782R1622) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782) · [After (L1622-L1623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/332.js#L1622-L1623) · [Before (L114-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/332.js#L114-L115)

```diff
-       setVector3(bb, Lb) {
-         return this._checkUniform(bb), this._vectors3[bb] = Lb, this
+       static set SpecularTextureEnabled(PP) {
+         this._SpecularTextureEnabled !== PP && (this._SpecularTextureEnabled = PP, AP.d.MarkAllMaterialsAsDirty(1))
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/332.js` (Changed code · before: `L117-L118` → after: `L1625-L1626`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782R1625) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782) · [After (L1625-L1626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/332.js#L1625-L1626) · [Before (L117-L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/332.js#L117-L118)

```diff
-       setVector4(bb, Lb) {
-         return this._checkUniform(bb), this._vectors4[bb] = Lb, this
+       static get BumpTextureEnabled() {
+         return this._BumpTextureEnabled
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/332.js` (Changed code · before: `L120-L121` → after: `L1628-L1629`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782R1628) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782) · [After (L1628-L1629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/332.js#L1628-L1629) · [Before (L120-L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/332.js#L120-L121)

```diff
-       setQuaternion(bb, Lb) {
-         return this._checkUniform(bb), this._quaternions[bb] = Lb, this
+       static set BumpTextureEnabled(PP) {
+         this._BumpTextureEnabled !== PP && (this._BumpTextureEnabled = PP, AP.d.MarkAllMaterialsAsDirty(1))
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/332.js` (Changed code · before: `L123-L124` → after: `L1631-L1632`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782R1631) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782) · [After (L1631-L1632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/332.js#L1631-L1632) · [Before (L123-L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/332.js#L123-L124)

```diff
-       setQuaternionArray(bb, Lb) {
-         return this._checkUniform(bb), this._quaternionsArrays[bb] = Lb.reduce(((bb, Lb) => (Lb.toArray(bb, bb.length), bb)), []), this
+       static get LightmapTextureEnabled() {
+         return this._LightmapTextureEnabled
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/332.js` (Changed code · before: `L126-L127` → after: `L1634-L1635`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782R1634) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782) · [After (L1634-L1635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/332.js#L1634-L1635) · [Before (L126-L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/332.js#L126-L127)

```diff
-       setMatrix(bb, Lb) {
-         return this._checkUniform(bb), this._matrices[bb] = Lb, this
+       static set LightmapTextureEnabled(PP) {
+         this._LightmapTextureEnabled !== PP && (this._LightmapTextureEnabled = PP, AP.d.MarkAllMaterialsAsDirty(1))
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/332.js` (Changed code · before: `L129-L135` → after: `L1637-L1656`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782R1637) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782) · [After (L1637-L1656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/332.js#L1637-L1656) · [Before (L129-L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/332.js#L129-L135)

```diff
-       setMatrices(bb, Lb) {
-         this._checkUniform(bb);
-         const Qb = new Float32Array(16 * Lb.length);
-         for (let Yb = 0; Yb < Lb.length; Yb++) {
-           Lb[Yb].copyToArray(Qb, 16 * Yb)
-         }
-         return this._matrixArrays[bb] = Qb, this
+       static get RefractionTextureEnabled() {
+         return this._RefractionTextureEnabled
+       }
+       static set RefractionTextureEnabled(PP) {
+         this._RefractionTextureEnabled !== PP && (this._RefractionTextureEnabled = PP, AP.d.MarkAllMaterialsAsDirty(1))
+       }
+       static get ColorGradingTextureEnabled() {
+         return this._ColorGradingTextureEnabled
+       }
+       static set ColorGradingTextureEnabled(PP) {
+         this._ColorGradingTextureEnabled !== PP && (this._ColorGradingTextureEnabled = PP, AP.d.MarkAllMaterialsAsDirty(1))
+       }
+       static get FresnelEnabled() {
+         return this._FresnelEnabled
+       }
+       static set FresnelEnabled(PP) {
+ ... (4 more added lines; see GitHub link above)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/332.js` (Changed code · before: `L137-L138` → after: `L1658-L1659`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782R1658) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782) · [After (L1658-L1659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/332.js#L1658-L1659) · [Before (L137-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/332.js#L137-L138)

```diff
-       setMatrix3x3(bb, Lb) {
-         return this._checkUniform(bb), this._matrices3x3[bb] = Lb, this
+       static set ClearCoatTextureEnabled(PP) {
+         this._ClearCoatTextureEnabled !== PP && (this._ClearCoatTextureEnabled = PP, AP.d.MarkAllMaterialsAsDirty(1))
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/332.js` (Changed code · before: `L140-L141` → after: `L1661-L1662`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782R1661) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782) · [After (L1661-L1662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/332.js#L1661-L1662) · [Before (L140-L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/332.js#L140-L141)

```diff
-       setMatrix2x2(bb, Lb) {
-         return this._checkUniform(bb), this._matrices2x2[bb] = Lb, this
+       static get ClearCoatBumpTextureEnabled() {
+         return this._ClearCoatBumpTextureEnabled
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/332.js` (Changed code · before: `L143-L144` → after: `L1664-L1665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782R1664) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782) · [After (L1664-L1665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/332.js#L1664-L1665) · [Before (L143-L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/332.js#L143-L144)

```diff
-       setArray2(bb, Lb) {
-         return this._checkUniform(bb), this._vectors2Arrays[bb] = Lb, this
+       static set ClearCoatBumpTextureEnabled(PP) {
+         this._ClearCoatBumpTextureEnabled !== PP && (this._ClearCoatBumpTextureEnabled = PP, AP.d.MarkAllMaterialsAsDirty(1))
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/332.js` (Changed code · before: `L146-L147` → after: `L1667-L1668`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782R1667) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782) · [After (L1667-L1668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/332.js#L1667-L1668) · [Before (L146-L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/332.js#L146-L147)

```diff
-       setArray3(bb, Lb) {
-         return this._checkUniform(bb), this._vectors3Arrays[bb] = Lb, this
+       static get ClearCoatTintTextureEnabled() {
+         return this._ClearCoatTintTextureEnabled
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/332.js` (Changed code · before: `L149-L150` → after: `L1670-L1671`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782R1670) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782) · [After (L1670-L1671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/332.js#L1670-L1671) · [Before (L149-L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/332.js#L149-L150)

```diff
-       setArray4(bb, Lb) {
-         return this._checkUniform(bb), this._vectors4Arrays[bb] = Lb, this
+       static set ClearCoatTintTextureEnabled(PP) {
+         this._ClearCoatTintTextureEnabled !== PP && (this._ClearCoatTintTextureEnabled = PP, AP.d.MarkAllMaterialsAsDirty(1))
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/332.js` (Changed code · before: `L152-L153` → after: `L1673-L1674`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782R1673) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782) · [After (L1673-L1674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/332.js#L1673-L1674) · [Before (L152-L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/332.js#L152-L153)

```diff
-       setUniformBuffer(bb, Lb) {
-         return -1 === this._options.uniformBuffers.indexOf(bb) && this._options.uniformBuffers.push(bb), this._uniformBuffers[bb] = Lb, this
+       static get SheenTextureEnabled() {
+         return this._SheenTextureEnabled
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/332.js` (Changed code · before: `L155-L156` → after: `L1676-L1677`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782R1676) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782) · [After (L1676-L1677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/332.js#L1676-L1677) · [Before (L155-L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/332.js#L155-L156)

```diff
-       setTextureSampler(bb, Lb) {
-         return -1 === this._options.samplerObjects.indexOf(bb) && this._options.samplerObjects.push(bb), this._textureSamplers[bb] = Lb, this
+       static set SheenTextureEnabled(PP) {
+         this._SheenTextureEnabled !== PP && (this._SheenTextureEnabled = PP, AP.d.MarkAllMaterialsAsDirty(1))
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/332.js` (Changed code · before: `L158-L159` → after: `L1679-L1680`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782R1679) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782) · [After (L1679-L1680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/332.js#L1679-L1680) · [Before (L158-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/332.js#L158-L159)

```diff
-       setStorageBuffer(bb, Lb) {
-         return -1 === this._options.storageBuffers.indexOf(bb) && this._options.storageBuffers.push(bb), this._storageBuffers[bb] = Lb, this
+       static get AnisotropicTextureEnabled() {
+         return this._AnisotropicTextureEnabled
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/332.js` (Changed code · before: `L161-L164` → after: `L1682-L1683`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782R1682) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782) · [After (L1682-L1683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/332.js#L1682-L1683) · [Before (L161-L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/332.js#L161-L164)

```diff
-       setDefine(bb, Lb) {
-         const Qb = bb.trimEnd() + " ",
-           Yb = this.options.defines.findIndex((Lb => Lb === bb || Lb.startsWith(Qb)));
-         return Yb >= 0 && this.options.defines.splice(Yb, 1), ("boolean" !== typeof Lb || Lb) && this.options.defines.push(Qb + Lb), this
+       static set AnisotropicTextureEnabled(PP) {
+         this._AnisotropicTextureEnabled !== PP && (this._AnisotropicTextureEnabled = PP, AP.d.MarkAllMaterialsAsDirty(1))
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/332.js` (Changed code · before: `L166-L167` → after: `L1685-L1686`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782R1685) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782) · [After (L1685-L1686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/332.js#L1685-L1686) · [Before (L166-L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/332.js#L166-L167)

```diff
-       isReadyForSubMesh(bb, Lb, Qb) {
-         return this.isReady(bb, Qb, Lb)
+       static get ThicknessTextureEnabled() {
+         return this._ThicknessTextureEnabled
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/332.js` (Changed code · before: `L169-L173` → after: `L1688-L1829`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782R1688) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782) · [After (L1688-L1829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/332.js#L1688-L1829) · [Before (L169-L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/332.js#L169-L173)

```diff
-       isReady(bb, Lb, Qb) {
-         const Yb = Qb && this._storeEffectOnSubMeshes;
-         if (this.isFrozen) {
-           const bb = Yb ? Qb._drawWrapper : this._drawWrapper;
-           if (bb.effect && bb._wasPreviouslyReady && bb._wasPreviouslyUsingInstances === Lb) return !0
+       static set ThicknessTextureEnabled(PP) {
+         this._ThicknessTextureEnabled !== PP && (this._ThicknessTextureEnabled = PP, AP.d.MarkAllMaterialsAsDirty(1))
+       }
+       static get RefractionIntensityTextureEnabled() {
+         return this._ThicknessTextureEnabled
+       }
+       static set RefractionIntensityTextureEnabled(PP) {
+         this._RefractionIntensityTextureEnabled !== PP && (this._RefractionIntensityTextureEnabled = PP, AP.d.MarkAllMaterialsAsDirty(1))
+       }
+       static get TranslucencyIntensityTextureEnabled() {
+         return this._TranslucencyIntensityTextureEnabled
+       }
+       static set TranslucencyIntensityTextureEnabled(PP) {
+         this._TranslucencyIntensityTextureEnabled !== PP && (this._TranslucencyIntensityTextureEnabled = PP, AP.d.MarkAllMaterialsAsDirty(1))
+       }
+       static get TranslucencyColorTextureEnabled() {
+ ... (126 more added lines; see GitHub link above)
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/332.js` (Changed code · before: `L198-L322` → after: `L1832-L1833`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782R1832) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782) · [After (L1832-L1833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/332.js#L1832-L1833) · [Before (L198-L322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/332.js#L198-L322)

```diff
-           const Lb = -1 !== mb.indexOf("#define UV1"),
-             Qb = -1 !== mb.indexOf("#define UV2"),
-             Yb = -1 !== mb.indexOf("#define TANGENT"),
-             Vb = -1 !== mb.indexOf("#define NORMAL"),
-             Hb = -1 !== mb.indexOf("#define VERTEXCOLOR");
-           Nb = (0, Xb.U)(sb, mb, Ab, bb, !0, Vb, Yb, Lb, Qb, Hb), sb.isUsingTextureForTargets && (-1 === ib.indexOf("morphTargetTextureIndices") && ib.push("morphTargetTextureIndices"), -1 === this._options.samplers.indexOf("morphTargets") && this._options.samplers.push("morphTar … [truncated]
-         } else mb.push("#define NUM_MORPH_INFLUENCERS 0");
-         if (bb) {
-           const Qb = bb.bakedVertexAnimationManager;
-           Qb && Qb.isEnabled && (mb.push("#define BAKED_VERTEX_ANIMATION_TEXTURE"), -1 === ib.indexOf("bakedVertexAnimationSettings") && ib.push("bakedVertexAnimationSettings"), -1 === ib.indexOf("bakedVertexAnimationTextureSizeInverted") && ib.push("bakedVertexAnimationTextureSi … [truncated]
-         }
-         for (const Vb in this._textures)
-           if (!this._textures[Vb].isReady()) return !1;
-         for (const Vb in this._internalTextures)
-           if (!this._internalTextures[Vb].isReady) return !1;
-         bb && this.needAlphaTestingForMesh(bb) && mb.push("#define ALPHATEST"), !1 !== this._options.useClipPlane && ((0, wb.b)(ib), (0, wb.h)(this, Hb, mb)), Hb.fogEnabled && bb?.applyFog && Hb.fogMode !== Vb.g.FOGMODE_NONE && (mb.push("#define FOG"), -1 === ib.indexOf("view") & … [truncated]
- ... (109 more removed lines; see GitHub link above)
+           const PP = fP.getSize().width;
+           RP.updateFloat2("vReflectionFilteringInfo", PP, Math.log2(PP))
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/332.js` (Changed code · before: `L324` → after: `L1835-L1854`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782R1835) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782) · [After (L1835-L1854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/332.js#L1835-L1854) · [Before (L324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/332.js#L324)

```diff
-         this._afterBind(Lb, Hb, Yb)
+         if (IP && !JP.USEIRRADIANCEMAP) {
+           const PP = fP.sphericalPolynomial;
+           if (JP.USESPHERICALFROMREFLECTIONMAP && PP)
+             if (JP.SPHERICAL_HARMONICS) {
+               const JP = PP.preScaledHarmonics;
+               RP.updateVector3("vSphericalL00", JP.l00), RP.updateVector3("vSphericalL1_1", JP.l1_1), RP.updateVector3("vSphericalL10", JP.l10), RP.updateVector3("vSphericalL11", JP.l11), RP.updateVector3("vSphericalL2_2", JP.l2_2), RP.updateVector3("vSphericalL2_1", JP.l2_1), RP … [truncated]
+             } else RP.updateFloat3("vSphericalX", PP.x.x, PP.x.y, PP.x.z), RP.updateFloat3("vSphericalY", PP.y.x, PP.y.y, PP.y.z), RP.updateFloat3("vSphericalZ", PP.z.x, PP.z.y, PP.z.z), RP.updateFloat3("vSphericalXX_ZZ", PP.xx.x - PP.zz.x, PP.xx.y - PP.zz.y, PP.xx.z - PP.zz.z),  … [truncated]
+         } else wP && JP.USEIRRADIANCEMAP && JP.USE_IRRADIANCE_DOMINANT_DIRECTION && fP.irradianceTexture && RP.updateVector3("vReflectionDominantDirection", fP.irradianceTexture._dominantDirection);
+         SP && RP.updateFloat3("vReflectionMicrosurfaceInfos", fP.getSize().width, fP.lodGenerationScale, fP.lodGenerationOffset)
+       }
+       gP && RP.updateColor3("vReflectionColor", AP)
+     }
+ 
+     function LP(PP, JP, RP) {
+       let AP = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
+         fP = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
+ ... (4 more added lines; see GitHub link above)
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/332.js` (Changed code · before: `L326-L331` → after: `L1856-L1880`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782R1856) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782) · [After (L1856-L1880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/332.js#L1856-L1880) · [Before (L326-L331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/332.js#L326-L331)

```diff
-       getActiveTextures() {
-         const bb = super.getActiveTextures();
-         for (const Lb in this._textures) bb.push(this._textures[Lb]);
-         for (const Lb in this._textureArrays) {
-           const Qb = this._textureArrays[Lb];
-           for (let Lb = 0; Lb < Qb.length; Lb++) bb.push(Qb[Lb])
+     }
+ 
+     function HP(PP, JP, RP) {
+       JP._needUVs = !0, JP[RP] = !0, PP.optimizeUVAllocation && PP.getTextureMatrix().isIdentityAs3x2() ? (JP[RP + "DIRECTUV"] = PP.coordinatesIndex + 1, JP["MAINUV" + (PP.coordinatesIndex + 1)] = !0) : JP[RP + "DIRECTUV"] = 0
+     }
+ 
+     function ZP(PP, JP, RP) {
+       const AP = PP.getTextureMatrix();
+       JP.fAP(RP + "Matrix", AP)
+     }
+ 
+     function nP(PP, JP, RP) {
+       RP.BAKED_VERTEX_ANIMATION_TEXTURE && RP.INSTANCES && PP.push("bakedVertexAnimationSettingsInstanced")
+     }
+ 
+     function DP(PP, JP, RP) {
+ ... (9 more added lines; see GitHub link above)
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/332.js` (Changed code · before: `L335-L389` → after: `L1883-L1896`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782R1883) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782) · [After (L1883-L1896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/332.js#L1883-L1896) · [Before (L335-L389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/332.js#L335-L389)

```diff
-       hasTexture(bb) {
-         if (super.hasTexture(bb)) return !0;
-         for (const Qb in this._textures)
-           if (this._textures[Qb] === bb) return !0;
-         const Lb = bb.getInternalTexture();
-         for (const Qb in this._internalTextures)
-           if (this._internalTextures[Qb] === Lb) return !0;
-         for (const Qb in this._textureArrays) {
-           const Lb = this._textureArrays[Qb];
-           for (let Qb = 0; Qb < Lb.length; Qb++)
-             if (Lb[Qb] === bb) return !0
-         }
-         return !1
-       }
-       clone(bb) {
-         const Lb = Yb.b.Clone((() => new ib(bb, this.N_(), this._shaderPath, this._options, this._storeEffectOnSubMeshes)), this);
- ... (39 more removed lines; see GitHub link above)
+     }
+ 
+     function TP(PP, JP, RP, AP, fP) {
+       let sP = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
+       PP._bindLight(JP, RP, AP, fP, sP)
+     }
+     const hP = 4,
+       aP = new WeakMap;
+ 
+     function YP(PP, JP, RP, AP) {
+       let fP = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 4;
+       const sP = Math.min(JP.lightSources.length, fP);
+       for (let SP = 0; SP < sP; SP++) {
+         TP(JP.lightSources[SP], SP, PP, RP, "boolean" === typeof AP ? AP : AP.SPECULARTERM, JP.receiveShadows)
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/332.js` (Changed code · before: `L391` → after: `L1898-L2029`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782R1898) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782) · [After (L1898-L2029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/332.js#L1898-L2029) · [Before (L391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/332.js#L391)

```diff
-       dispose(bb, Lb, Qb) {
+     }
+ 
+     function iP(PP, JP, RP, AP) {
+       RP.NUM_BONE_INFLUENCERS > 0 && (AP.addCPUSkinningFallback(0, JP), PP.push("matricesIndices"), PP.push("matricesWeights"), RP.NUM_BONE_INFLUENCERS > 4 && (PP.push("matricesIndicesExtra"), PP.push("matricesWeightsExtra")))
+     }
+ 
+     function WP(PP, JP) {
+       (JP.INSTANCES || JP.THIN_INSTANCES) && yP(PP, !!JP.PREPASS_VELOCITY), JP.INSTANCESCOLOR && PP.push("instanceColor")
+     }
+ 
+     function mP(PP, JP) {
+       let RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 4,
+         AP = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
+         fP = 0;
+       for (let sP = 0; sP < RP && PP["LIGHT" + sP]; sP++) sP > 0 && (fP = AP + sP, JP.addFallback(fP, "LIGHT" + sP)), PP.SHADOWS || (PP["SHADOW" + sP] && JP.addFallback(AP, "SHADOW" + sP), PP["SHADOWPCF" + sP] && JP.addFallback(AP, "SHADOWPCF" + sP), PP["SHADOWPCSS" + sP] && JP.a … [truncated]
+       return fP
+ ... (116 more added lines; see GitHub link above)
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/332.js` (Changed code · before: `L393-L399` → after: `L2031-L2032`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782R2031) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782) · [After (L2031-L2032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/332.js#L2031-L2032) · [Before (L393-L399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/332.js#L393-L399)

```diff
-           let bb;
-           for (bb in this._textures) this._textures[bb].dispose();
-           for (bb in this._internalTextures) this._internalTextures[bb].dispose();
-           for (bb in this._textureArrays) {
-             const Lb = this._textureArrays[bb];
-             for (let bb = 0; bb < Lb.length; bb++) Lb[bb].dispose()
-           }
+           const PP = JP.getShadowMap();
+           PP && PP.renderList && PP.renderList.length > 0 && (GP.shadowEnabled = !0, JP.prepareDefines(fP, AP))
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/332.js` (Changed code · before: `L403-L447` → after: `L2035-L2109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782R2035) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782) · [After (L2035-L2109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/332.js#L2035-L2109) · [Before (L403-L447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/332.js#L403-L447)

```diff
-       serialize() {
-         const bb = Yb.b.Serialize(this);
-         let Lb;
-         for (Lb in bb.customType = "BABYLON.ShaderMaterial", bb.uniqueId = this.uniqueId, bb.options = this._options, bb.shaderPath = this._shaderPath, bb.storeEffectOnSubMeshes = this._storeEffectOnSubMeshes, bb.stencil = this.stencil.serialize(), bb.textures = {}, this._texture … [truncated]
-         for (Lb in bb.textureArrays = {}, this._textureArrays) {
-           bb.textureArrays[Lb] = [];
-           const Qb = this._textureArrays[Lb];
-           for (let Yb = 0; Yb < Qb.length; Yb++) bb.textureArrays[Lb].push(Qb[Yb].serialize())
-         }
-         for (Lb in bb.ints = {}, this._ints) bb.ints[Lb] = this._ints[Lb];
-         for (Lb in bb.uints = {}, this._uints) bb.uints[Lb] = this._uints[Lb];
-         for (Lb in bb.floats = {}, this._floats) bb.floats[Lb] = this._floats[Lb];
-         for (Lb in bb.floatsArrays = {}, this._floatsArrays) bb.floatsArrays[Lb] = this._floatsArrays[Lb];
-         for (Lb in bb.colors3 = {}, this._colors3) {
-           const Qb = this._colors3[Lb];
-           bb.colors3[Lb] = [Qb.r, Qb.g, Qb.b]
- ... (29 more removed lines; see GitHub link above)
+       RP.lightmapMode != sP.b.LIGHTMAP_DEFAULT ? (GP.lightmapMode = !0, fP["LIGHTMAPEXCLUDED" + AP] = !0, fP["LIGHTMAPNOSPECULAR" + AP] = RP.lightmapMode == sP.b.LIGHTMAP_SHADOWSONLY) : (fP["LIGHTMAPEXCLUDED" + AP] = !1, fP["LIGHTMAPNOSPECULAR" + AP] = !1)
+     }
+ 
+     function cP(PP, JP, RP, AP, fP) {
+       let sP = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
+         GP = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
+         lP = function(PP, JP) {
+           let RP = !1;
+           if (PP.activeCamera) {
+             const AP = JP.CAMERA_ORTHOGRAPHIC ? 1 : 0,
+               fP = JP.CAMERA_PERSPECTIVE ? 1 : 0,
+               sP = 1 === PP.activeCamera.mode ? 1 : 0,
+               SP = 0 === PP.activeCamera.mode ? 1 : 0;
+             (AP ^ sP || fP ^ SP) && (JP.CAMERA_ORTHOGRAPHIC = 1 === sP, JP.CAMERA_PERSPECTIVE = 1 === SP, RP = !0)
+           }
+           return RP
+ ... (59 more added lines; see GitHub link above)
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/332.js` (Changed code · before: `L452-L471` → after: `L2114-L2178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782R2114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782) · [After (L2114-L2178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/332.js#L2114-L2178) · [Before (L452-L471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/332.js#L452-L471)

```diff
-       const Vb = Yb.b.Parse((() => new ib(bb.name, Lb, bb.shaderPath, bb.options, bb.storeEffectOnSubMeshes)), bb, Lb, Qb);
-       let Sb;
-       for (Sb in bb.stencil && Vb.stencil.parse(bb.stencil, Lb, Qb), bb.textures) Vb.setTexture(Sb, rb.f.Parse(bb.textures[Sb], Lb, Qb));
-       for (Sb in bb.textureArrays) {
-         const Yb = bb.textureArrays[Sb],
-           Hb = [];
-         for (let bb = 0; bb < Yb.length; bb++) Hb.push(rb.f.Parse(Yb[bb], Lb, Qb));
-         Vb.setTextureArray(Sb, Hb)
-       }
-       for (Sb in bb.ints) Vb.setInt(Sb, bb.ints[Sb]);
-       for (Sb in bb.uints) Vb.setUInt(Sb, bb.uints[Sb]);
-       for (Sb in bb.floats) Vb.setFloat(Sb, bb.floats[Sb]);
-       for (Sb in bb.floatsArrays) Vb.setFloats(Sb, bb.floatsArrays[Sb]);
-       for (Sb in bb.colors3) {
-         const Lb = bb.colors3[Sb];
-         Vb.setColor3(Sb, {
- ... (4 more removed lines; see GitHub link above)
+       const AP = JP.ORDER_INDEPENDENT_TRANSPARENCY,
+         fP = JP.ORDER_INDEPENDENT_TRANSPARENCY_16BITS;
+       JP.ORDER_INDEPENDENT_TRANSPARENCY = PP.useOrderIndependentTransparency && RP, JP.ORDER_INDEPENDENT_TRANSPARENCY_16BITS = !PP.Ky().getCaps().textureFloatLinearFiltering, AP === JP.ORDER_INDEPENDENT_TRANSPARENCY && fP === JP.ORDER_INDEPENDENT_TRANSPARENCY_16BITS || JP.markAsU … [truncated]
+     }
+ 
+     function QP(PP, JP, RP) {
+       const AP = JP.PREPASS;
+       if (!JP._arePrePassDirty) return;
+       const fP = [{
+         type: 1,
+         define: "PREPASS_POSITION",
+         index: "PREPASS_POSITION_INDEX"
+       }, {
+         type: 9,
+         define: "PREPASS_LOCAL_POSITION",
+         index: "PREPASS_LOCAL_POSITION_INDEX"
+ ... (49 more added lines; see GitHub link above)
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/332.js` (Changed code · before: `L473-L488` → after: `L2180-L2228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782R2180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782) · [After (L2180-L2228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/332.js#L2180-L2228) · [Before (L473-L488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/332.js#L473-L488)

```diff
-       for (Sb in bb.colors3Arrays) {
-         const Lb = bb.colors3Arrays[Sb].reduce(((bb, Lb, Qb) => (Qb % 3 === 0 ? bb.push([Lb]) : bb[bb.length - 1].push(Lb), bb)), []).map((bb => ({
-           r: bb[0],
-           g: bb[1],
-           b: bb[2]
-         })));
-         Vb.setColor3Array(Sb, Lb)
-       }
-       for (Sb in bb.colors4) {
-         const Lb = bb.colors4[Sb];
-         Vb.setColor4(Sb, {
-           r: Lb[0],
-           g: Lb[1],
-           b: Lb[2],
-           a: Lb[3]
-         })
+       JP.PREPASS != AP && (JP.markAsUnprocessed(), JP.markAsImageProcessingDirty())
+     }
+ 
+     function CP(PP, JP, RP, AP) {
+       let fP = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
+         sP = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
+         SP = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
+         GP = arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
+         lP = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
+         wP = arguments.length > 9 && void 0 !== arguments[9] && arguments[9];
+       fP && fP.push("Light" + PP), sP || (JP.push("vLightData" + PP, "vLightDiffuse" + PP, "vLightSpecular" + PP, "vLightDirection" + PP, "vLightWidth" + PP, "vLightHeight" + PP, "vLightFalloff" + PP, "vLightGround" + PP, "vSliceData" + PP, "vSliceRanges" + PP, "lightMatrix" + PP … [truncated]
+     }
+ 
+     function MP(PP, JP, RP) {
+       const AP = ["vReflectionMicrosurfaceInfos", "vReflectionDominantDirection", "reflectionMatrix", "vReflectionInfos", "vReflectionPosition", "vReflectionSize", "vReflectionColor", "vReflectionFilteringInfo"];
+       RP && AP.push("vSphericalX", "vSphericalY", "vSphericalZ", "vSphericalXX_ZZ", "vSphericalYY_ZZ", "vSphericalZZ", "vSphericalXY", "vSphericalYZ", "vSphericalZX", "vSphericalL00", "vSphericalL1_1", "vSphericalL10", "vSphericalL11", "vSphericalL2_2", "vSphericalL2_1", "vSpheri … [truncated]
+ ... (33 more added lines; see GitHub link above)
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/332.js` (Changed code · before: `L490-L504` → after: `L2230-L2231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782R2230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782) · [After (L2230-L2231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/332.js#L2230-L2231) · [Before (L490-L504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/332.js#L490-L504)

```diff
-       for (Sb in bb.colors4Arrays) {
-         const Lb = bb.colors4Arrays[Sb].reduce(((bb, Lb, Qb) => (Qb % 4 === 0 ? bb.push([Lb]) : bb[bb.length - 1].push(Lb), bb)), []).map((bb => ({
-           r: bb[0],
-           g: bb[1],
-           b: bb[2],
-           a: bb[3]
-         })));
-         Vb.setColor4Array(Sb, Lb)
-       }
-       for (Sb in bb.vectors2) {
-         const Lb = bb.vectors2[Sb];
-         Vb.setVector2(Sb, {
-           x: Lb[0],
-           y: Lb[1]
-         })
+       getEffect() {
+         return this._storeEffectOnSubMeshes ? this._activeEffect : super.getEffect()
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/332.js` (Changed code · before: `L506-L512` → after: `L2233-L2234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782R2233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782) · [After (L2233-L2234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/332.js#L2233-L2234) · [Before (L506-L512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/332.js#L506-L512)

```diff
-       for (Sb in bb.vectors3) {
-         const Lb = bb.vectors3[Sb];
-         Vb.setVector3(Sb, {
-           x: Lb[0],
-           y: Lb[1],
-           z: Lb[2]
-         })
+       isReady(PP, JP) {
+         return !!PP && (!this._storeEffectOnSubMeshes || (!PP.wW || 0 === PP.wW.length || this.isReadyForSubMesh(PP, PP.wW[0], JP)))
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/332.js` (Changed code · before: `L514-L521` → after: `L2236-L2295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782R2236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782) · [After (L2236-L2295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/332.js#L2236-L2295) · [Before (L514-L521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/332.js#L514-L521)

```diff
-       for (Sb in bb.vectors4) {
-         const Lb = bb.vectors4[Sb];
-         Vb.setVector4(Sb, {
-           x: Lb[0],
-           y: Lb[1],
-           z: Lb[2],
-           w: Lb[3]
-         })
+       _isReadyForSubMesh(PP) {
+         const JP = PP.materialDefines;
+         return !(this.checkReadyOnEveryCall || !PP.effect || !JP || JP._renderId !== this.YM().getRenderId())
+       }
+       bindOnlyWorldMatrix(PP) {
+         this._activeEffect.setMatrix("world", PP)
+       }
+       bindOnlyNormalMatrix(PP) {
+         this._activeEffect.setMatrix("normalMatrix", PP)
+       }
+       bind(PP, JP) {
+         JP && this.bindForSubMesh(PP, JP, JP.wW[0])
+       }
+       _afterBind(PP) {
+         let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
+           RP = arguments.length > 2 ? arguments[2] : void 0;
+ ... (44 more added lines; see GitHub link above)
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/332.js` (Changed code · before: `L535-L545` → after: `L2299-L2303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782R2299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782) · [After (L2299-L2303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/332.js#L2299-L2303) · [Before (L535-L545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/332.js#L535-L545)

```diff
-     async function lb(bb, Lb, Qb) {
-       let Yb = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "";
-       return await new Promise(((Vb, Hb) => {
-         const Sb = new mb.e;
-         Sb.addEventListener("readystatechange", (() => {
-           if (4 == Sb.readyState)
-             if (200 == Sb.status) {
-               const Lb = ab(JSON.parse(Sb.responseText), Qb || Fb.e.LastCreatedScene, Yb);
-               bb && (Lb.name = bb), Vb(Lb)
-             } else Hb("Unable to load the ShaderMaterial")
-         })), Sb.open("GET", Lb), Sb.send()
+ 
+     function sP(PP, JP) {
+       JP.forEach(((JP, RP) => {
+         const AP = `vp_${RP}_info`;
+         PP.setFloat4(AP, JP.offset, JP.stride, JP.type, JP.normalized ? 1 : 0)
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/332.js` (Changed code · before: `L548-L561` → after: `L2306-L2378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782R2306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782) · [After (L2306-L2378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/332.js#L2306-L2378) · [Before (L548-L561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/332.js#L548-L561)

```diff
-     async function Nb(bb, Lb) {
-       let Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
-       const Yb = this?.SnippetUrl ?? ib.SnippetUrl;
-       return await new Promise(((Vb, Hb) => {
-         const Sb = new mb.e;
-         Sb.addEventListener("readystatechange", (() => {
-           if (4 == Sb.readyState)
-             if (200 == Sb.status) {
-               const Yb = JSON.parse(JSON.parse(Sb.responseText).jsonPayload),
-                 Hb = ab(JSON.parse(Yb.shaderMaterial), Lb || Fb.e.LastCreatedScene, Qb);
-               Hb.snippetId = bb, Vb(Hb)
-             } else Hb("Unable to load the snippet " + bb)
-         })), Sb.open("GET", Yb + "/" + bb.replace(/#/g, "/")), Sb.send()
-       }))
+   },
+   44867: (PP, JP, RP) => {
+     RP.d(JP, {
+       c: () => GP,
+       g: () => lP
+     });
+     var AP = RP(44547),
+       fP = RP(40968),
+       sP = RP(44553);
+     let SP = (() => {
+       var PP;
+       let JP, RP, fP = [];
+       return PP = class {
+         static extractMinAndMaxIndexed(PP, JP, RP, AP, fP, sP) {
+           for (let SP = RP; SP < RP + AP; SP++) {
+             const RP = 3 * JP[SP],
+ ... (57 more added lines; see GitHub link above)
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/332.js` (Changed code · before: `L567-L568` → after: `L2381-L2389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782R2381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782) · [After (L2381-L2389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/332.js#L2381-L2389) · [Before (L567-L568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/332.js#L567-L568)

```diff
-     function zb() {
-       xb || (xb = !0, ib.Parse = ab, ib.ParseFromFileAsync = lb, ib.ParseFromSnippetAsync = Nb, ib.CreateFromSnippetAsync = sb, (0, Tb.e)("BABYLON.ShaderMaterial", ib))
+     function lP(PP, JP, RP) {
+       let AP = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
+         sP = arguments.length > 4 ? arguments[4] : void 0;
+       const GP = new fP.s(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE),
+         lP = new fP.s(-Number.MAX_VALUE, -Number.MAX_VALUE, -Number.MAX_VALUE);
+       return sP || (sP = 3), SP.extractMinAndMax(PP, JP, RP, sP, GP, lP), AP && (GP.x -= GP.x * AP.x + AP.y, GP.y -= GP.y * AP.x + AP.y, GP.z -= GP.z * AP.x + AP.y, lP.x += lP.x * AP.x + AP.y, lP.y += lP.y * AP.x + AP.y, lP.z += lP.z * AP.x + AP.y), {
+         minimum: GP,
+         maximum: lP
+       }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/333.js` (c6caxy.bad429cd → i61msn.7a9e44af)

- **File**: `bundles/preprod.bloxd.io/chunks/js/333.js` (50 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a)

#### 1. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/333.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/333.js#L4-L6)

```diff
-   44685: (bb, Lb, Qb) => {
-     Qb.r(Lb), Qb.d(Lb, {
-       default: () => BQ
+   57651: (PP, JP, RP) => {
+     RP.d(JP, {
+       c: () => AP
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L8-L74` → after: `L8-L20`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L8-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/333.js#L8-L20) · [Before (L8-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/333.js#L8-L74)

```diff
-     var Yb = Qb(73),
-       Vb = Qb(1385),
-       Hb = Qb.n(Vb);
-     const Sb = ["forward", "backward", "left", "right", "jump", "sprint", "crouch", "primary", "secondary", "middle"],
-       rb = 3e3;
- 
-     function fb(bb) {
-       return bb.down && bb.inPlay && !bb.bound
-     }
- 
-     function mb(bb, Lb) {
-       let Qb = 0,
-         Yb = bb.length;
-       for (; Qb < Yb;) {
-         const Vb = Qb + Yb >> 1;
-         bb[Vb].atMs <= Lb ? Qb = Vb + 1 : Yb = Vb
- ... (51 more removed lines; see GitHub link above)
+     class AP {}
+     AP.AUTOSAMPLERSUFFIX = "Sampler", AP.DISABLEUA = "#define DISABLE_UNIFORMITY_ANALYSIS", AP.ALPHA_DISABLE = 0, AP.ALPHA_ADD = 1, AP.ALPHA_COMBINE = 2, AP.ALPHA_SUBTRACT = 3, AP.ALPHA_MULTIPLY = 4, AP.ALPHA_MAXIMIZED = 5, AP.ALPHA_ONEONE = 6, AP.ALPHA_PREMULTIPLIED = 7, AP.ALPH … [truncated]
+   },
+   57625: (PP, JP, RP) => {
+     RP.d(JP, {
+       d: () => lP
+     });
+     var AP = RP(44547),
+       fP = RP(44553),
+       sP = RP(40968),
+       SP = RP(44813),
+       GP = RP(44771);
+     let lP = (() => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L76-L365` → after: `L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR22) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/333.js#L22) · [Before (L76-L365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/333.js#L76-L365)

```diff
-       const Qb = wb[bb];
-       if (void 0 !== Qb) return Qb;
-       const Yb = null !== (Lb = /^(?:Key|Digit)(.)$/.exec(bb)) && void 0 !== Lb ? Lb : /^Numpad(.+)$/.exec(bb);
-       return null !== Yb ? bb.startsWith("Numpad") ? `Num ${Yb[1]}` : Yb[1] : bb
-     }
-     const Gb = 250,
-       Tb = 60;
-     var kb = Qb(1569);
-     const ib = 6;
- 
-     function ab(bb) {
-       const Lb = Math.max(0, Math.floor(bb / 1e3)),
-         Qb = Math.floor(Lb / 3600),
-         Yb = Math.floor(Lb % 3600 / 60),
-         Vb = String(Lb % 60).padStart(2, "0");
-       return Qb > 0 ? `${Qb}:${String(Yb).padStart(2,"0")}:${Vb}` : `${Yb}:${Vb}`
- ... (274 more removed lines; see GitHub link above)
+       let JP, RP, lP, wP, IP = SP.d,
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L367-L393` → after: `L24-L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L24-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/333.js#L24-L26) · [Before (L367-L393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/333.js#L367-L393)

```diff
-       for (const Yb of Lb) {
-         const bb = Qb.at(-1);
-         void 0 !== bb && Yb.startMs <= bb.endMs ? bb.endMs = Math.max(bb.endMs, Yb.endMs) : Qb.push({
-           ...Yb
-         })
-       }
-       return Qb
-     }
-     class Ob {
-       constructor(bb) {
-         this.mk = void 0, this.durationMs = void 0, this.positionStarts = void 0, this.mk = Eb(bb), this.positionStarts = [];
-         let Lb = 0;
-         for (const Qb of this.mk) this.positionStarts.push(Lb), Lb += Qb.endMs - Qb.startMs;
-         this.durationMs = Lb
-       }
-       get startMs() {
- ... (11 more removed lines; see GitHub link above)
+       return PP = class extends IP {
+         constructor() {
+           super(...arguments), this._position = (0, AP.l)(this, gP), this._needProjectionMatrixCompute = !0, this._viewMatrix = sP.d.Identity(), this._projectionMatrix = sP.d.Identity()
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L395-L409` → after: `L28-L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR28) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L28-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/333.js#L28-L29) · [Before (L395-L409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/333.js#L395-L409)

```diff
-         return this.durationMs
-       }
-       toTime(bb) {
-         const Lb = Math.max(0, Math.min(this.durationMs, bb));
-         for (let Qb = this.mk.length - 1; Qb >= 0; Qb--)
-           if (Lb >= this.positionStarts[Qb]) return this.mk[Qb].startMs + (Lb - this.positionStarts[Qb]);
-         return this.startMs
-       }
-       contains(bb) {
-         return this.mk.some((Lb => bb >= Lb.startMs && bb < Lb.endMs))
-       }
-       nextPlayableTime(bb) {
-         for (const Lb of this.mk) {
-           if (bb < Lb.startMs) return Lb.startMs;
-           if (bb < Lb.endMs) return bb
+         _setPosition(PP) {
+           this._position = PP
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L411-L478` → after: `L31-L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L31-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/333.js#L31-L32) · [Before (L411-L478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/333.js#L411-L478)

```diff
-         return null
-       }
-     }
- 
-     function Bb(bb) {
-       return [...bb].sort(((bb, Lb) => bb.startMs - Lb.startMs))
-     }
- 
-     function hb(bb, Lb) {
-       let Qb = 1 / 0,
-         Yb = -1 / 0;
-       const Vb = bb => {
-         Qb = Math.min(Qb, bb), Yb = Math.max(Yb, bb)
-       };
-       for (const Hb of [...bb.videoSegments, ...bb.telemetryChunks]) Vb(Hb.startMs), Vb(Hb.endMs);
-       for (const Hb of bb.domEvents) Vb(Lb.toEpoch(Hb.timestamp));
- ... (52 more removed lines; see GitHub link above)
+         get position() {
+           return this._position
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L480-L494` → after: `L34-L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L34-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/333.js#L34-L35) · [Before (L480-L494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/333.js#L480-L494)

```diff
-         this.samples.sort(((bb, Lb) => bb.domMs - Lb.domMs))
-       }
-       toEpoch(bb) {
-         return bb + this.offsetAtDom(bb)
-       }
-       toDom(bb) {
-         return bb - this.offsetAtDom(bb)
-       }
-       offsetAtDom(bb) {
-         var Lb, Qb;
-         let Yb = 0,
-           Vb = this.samples.length - 1;
-         for (; Yb < Vb;) {
-           const Lb = Math.ceil((Yb + Vb) / 2);
-           this.samples[Lb].domMs <= bb ? Yb = Lb : Vb = Lb - 1
+         set position(PP) {
+           this._setPosition(PP)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L496-L522` → after: `L37-L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR37) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L37-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/333.js#L37-L38) · [Before (L496-L522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/333.js#L496-L522)

```diff
-         return null !== (Lb = null === (Qb = this.samples[Yb]) || void 0 === Qb ? void 0 : Qb.offsetMs) && void 0 !== Lb ? Lb : 0
-       }
-     }
-     const ub = new Set([Ib.f.MouseMove, Ib.f.MouseInteraction, Ib.f.Scroll, Ib.f.Input, Ib.f.TouchMove, Ib.f.Drag]),
-       cb = "bloxd-active",
-       yb = "player_death",
-       Wb = "error",
-       Db = {
-         $exception: "error",
-         [Wb]: "error",
-         death: "death",
-         [yb]: "death"
-       };
- 
-     function Ub(bb, Lb, Qb) {
-       return function(bb, Lb) {
- ... (11 more removed lines; see GitHub link above)
+         _setDirection(PP) {
+           this._direction = PP
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L524-L532` → after: `L40-L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR40) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L40-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/333.js#L40-L41) · [Before (L524-L532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/333.js#L524-L532)

```diff
-         return Qb
-       }(function(bb) {
-         const Lb = [];
-         for (const Qb of bb) {
-           const bb = Lb.at(-1);
-           void 0 !== bb && Qb.atMs - bb.endMs <= 5e3 ? bb.endMs = Qb.atMs : Lb.push({
-             startMs: Qb.atMs,
-             endMs: Qb.atMs
-           })
+         get direction() {
+           return this._direction
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L534-L594` → after: `L43-L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L43-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/333.js#L43-L44) · [Before (L534-L594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/333.js#L534-L594)

```diff
-         return Lb
-       }(bb), Eb([...Lb, ...Qb])).filter((bb => bb.endMs - bb.startMs >= 1e3))
-     }
- 
-     function Zb(bb) {
-       var Lb, Qb, Yb;
-       return bb.type === Ib.c.IncrementalSnapshot ? ub.has(null !== (Qb = null === (Yb = bb.data) || void 0 === Yb ? void 0 : Yb.source) && void 0 !== Qb ? Qb : -1) : bb.type === Ib.c.Custom && (null === (Lb = bb.data) || void 0 === Lb ? void 0 : Lb.tag) === cb
-     }
-     const nb = {
-         [Ib.i.MouseDown]: "mouse",
-         [Ib.i.TouchStart]: "touch"
-       },
-       vb = {
-         [Ib.i.MouseUp]: "mouse",
-         [Ib.i.TouchEnd]: "touch",
-         [Ib.i.TouchCancel]: "touch"
- ... (45 more removed lines; see GitHub link above)
+         set direction(PP) {
+           this._setDirection(PP)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L596-L750` → after: `L46-L47`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR46) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L46-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/333.js#L46-L47) · [Before (L596-L750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/333.js#L596-L750)

```diff
-         Zb(fb) && Yb.push({
-           startMs: bb,
-           endMs: bb
-         })
-       }
-       return rb(1 / 0), Hb("mouse", 1 / 0), Hb("touch", 1 / 0), Yb.sort(((bb, Lb) => bb.startMs - Lb.startMs))
-     }
- 
-     function LL(bb, Lb) {
-       const Qb = [];
-       for (const Sb of bb)
-         if (Sb.type === Ib.c.Custom) {
-           var Yb;
-           const bb = null === (Yb = Sb.data) || void 0 === Yb ? void 0 : Yb.tag,
-             Vb = void 0 === bb ? void 0 : Db[bb];
-           void 0 !== Vb && Qb.push({
- ... (139 more removed lines; see GitHub link above)
+         get shadowMinZ() {
+           return this._shadowMinZ
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L752-L757` → after: `L49-L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR49) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L49-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/333.js#L49-L50) · [Before (L752-L757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/333.js#L752-L757)

```diff
-       }
-       replaceUrls(bb) {
-         this.urls.reset(mL(bb));
-         for (const Lb of this.chunks) {
-           const Qb = bb.find((bb => bb.startMs === Lb.chunk.startMs && bb.endMs === Lb.chunk.endMs));
-           void 0 !== Qb && (Lb.chunk = Qb, "failed" === Lb.status && (Lb.status = "idle"))
+         set shadowMinZ(PP) {
+           this._shadowMinZ = PP, this.forceProjectionMatrixCompute()
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L759-L977` → after: `L52-L53`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR52) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L52-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/333.js#L52-L53) · [Before (L759-L977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/333.js#L759-L977)

```diff
-       }
-       destroy() {
-         this.destroyed = !0, this.urls.destroy()
-       }
-       getUrl(bb) {
-         var Lb;
-         if (void 0 === bb.sequence) return null !== (Lb = bb.url) && void 0 !== Lb ? Lb : null;
-         const Qb = this.urls.get(bb.sequence);
-         return "string" === typeof Qb ? null : Qb.url
-       }
-       startLoad(bb, Lb, Qb) {
-         bb.status = "loading", bb.attempts++, this.loading++, Qb(Lb).then((Lb => {
-           this.destroyed || (bb.status = "loaded", bb.telemetry = Lb, this.merge(), this.onLoaded())
-         })).catch((Lb => {
-           this.destroyed || (console.error(`Failed to load replay telemetry for ${bb.chunk.startMs}-${bb.chunk.endMs}.`, Lb), bb.status = bb.attempts < 2 ? "idle" : "failed", this.onFailed())
-         })).finally((() => {
- ... (203 more removed lines; see GitHub link above)
+         get shadowMaxZ() {
+           return this._shadowMaxZ
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L979-L1004` → after: `L55-L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR55) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L55-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/333.js#L55-L56) · [Before (L979-L1004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/333.js#L979-L1004)

```diff
-       }
-       settle(bb) {
-         const Lb = bb.iframe.contentDocument;
-         if (null === Lb || void 0 === Lb || !Lb.documentElement.classList.contains("rrweb-paused")) return;
-         const Qb = bb.getMetaData().startTime + bb.getCurrentTime();
-         ! function(bb, Lb, Qb, Yb) {
-           for (const Vb of bb) {
-             const bb = Vb.effect,
-               Hb = Qb.get(Lb.getId(bb.target)),
-               Sb = void 0 === Hb ? 1 / 0 : Yb - Hb,
-               rb = Math.min(Math.max(Sb, Number(Vb.currentTime)), Number(bb.getComputedTiming().endTime));
-             Number.isFinite(rb) && (Vb.currentTime = rb)
-           }
-         }(Lb.getAnimations(), bb.getMirror(), this.addedAt, Qb)
-       }
-       record(bb) {
- ... (10 more removed lines; see GitHub link above)
+         set shadowMaxZ(PP) {
+           this._shadowMaxZ = PP, this.forceProjectionMatrixCompute()
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L1006-L1091` → after: `L58-L59`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR58) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L58-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/333.js#L58-L59) · [Before (L1006-L1091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/333.js#L1006-L1091)

```diff
-       }
-     }
-     const GL = new Set(["src", "href", "xlink:href", "poster", "data", "background", "lowsrc", "dynsrc", "manifest", "icon", "action", "formaction", "ping", "codebase", "archive", "longdesc", "rr_src", "rr_dataurl"]),
-       TL = new Set(["srcset", "imagesrcset"]),
-       kL = new Set(["to", "from", "by", "values"]),
-       iL = new Set(["srcdoc", "http-equiv", "attributionsrc"]),
-       aL = /url\(\s*(?:"([^"]*)"|'([^']*)'|([^"')\s]*))\s*\)|@import\s*(?:"([^"]*)"|'([^']*)')|"\s*((?:[a-z][a-z\d+.-]*:|\/\/)[^"]*)"|'\s*((?:[a-z][a-z\d+.-]*:|\/\/)[^']*)'/gi,
-       lL = /url\(|@import|image-set|\\|["']\s*(?:[a-z][a-z\d+.-]*:|\/\/)/i,
-       NL = /\\(?:([\da-f]{1,6})\s?|(.))/gis,
-       sL = /url\(|@import(?!\s*"")|\/\\|\\[/\\]/i,
-       xL = /^(?:[a-z][a-z\d+.-]*:|\/\/|\\\\)/i,
-       zL = /^data:image\/(?!svg)/i,
-       PL = "about:invalid";
- 
-     function gL(bb, Lb) {
-       let {
- ... (70 more removed lines; see GitHub link above)
+         computeTransformedInformation() {
+           return !(!this.parent || !this.parent.getWorldMatrix) && (this.transformedPosition || (this.transformedPosition = sP.s.Zero()), sP.s.TransformCoordinatesToRef(this.position, this.parent.getWorldMatrix(), this.transformedPosition), this.direction && (this.transformedDire … [truncated]
```
