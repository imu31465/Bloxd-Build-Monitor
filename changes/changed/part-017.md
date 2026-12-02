# Changed — Bundle Modifications Report (Part 017 / 083)

- **Updated at**: `2026-12-03T00:33 JST`
- **Part**: `17 / 83` (**267** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 016](part-016.md) · [Part 018 →](part-018.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/288.js` (e4gpbt.0c8acc4d → rnibpp.06cc369f · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/288.js` (405 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468)

#### 123. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L6576-L6610` → after: `L8866-L8910`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R8866) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L8866-L8910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L8866-L8910) · [Before (L6576-L6610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L6576-L6610)

```diff
-     function IZ(VV) {
-       let {
-         view: XV,
-         t: PV
-       } = VV;
-       if (!XV.name) return null;
-       const tV = rp(XV.rows);
-       return (0, Sf.jsxs)("li", {
-         className: "Baf2BookQuest Current",
-         children: [(0, Sf.jsx)("span", {
-           className: "Baf2BookEyebrow",
-           children: PV(`${Dj}currentQuest`)
-         }), (0, Sf.jsx)("strong", {
-           className: "Baf2BookTitle",
-           children: tZ(PV, XV.name)
-         }), (0, Sf.jsx)(fZ, {
- ... (19 more removed lines; see GitHub link above)
+     function Fq(UU, oU, yU, qU, RU, DU) {
+       const VU = DU.glyphs[UU] || DU.glyphs["?"];
+       if (!VU) return null;
+       const kU = new Kq(RU);
+       if (VU.o) {
+         const UU = VU.o.split(" ");
+         for (let RU = 0, DU = UU.length; RU < DU;) {
+           switch (UU[RU++]) {
+             case "m": {
+               const DU = parseInt(UU[RU++]) * oU + yU,
+                 VU = parseInt(UU[RU++]) * oU + qU;
+               kU.moveTo(DU, VU);
+               break
+             }
+             case "l": {
+               const DU = parseInt(UU[RU++]) * oU + yU,
+ ... (29 more added lines; see GitHub link above)
```

#### 124. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L6613-L6638` → after: `L8913-L8928`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R8913) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L8913-L8928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L8913-L8928) · [Before (L6613-L6638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L6613-L6638)

```diff
-     function SZ(VV) {
-       let {
-         quest: XV,
-         upcoming: PV,
-         t: tV
-       } = VV;
-       return (0, Sf.jsxs)("li", {
-         className: gp()("Baf2BookQuest", {
-           Done: XV[3],
-           Upcoming: PV
-         }),
-         children: [(0, Sf.jsx)("span", {
-           className: "Baf2BookMark",
-           "aria-hidden": "true",
-           children: XV[3] ? "\u2713" : "\u25cb"
-         }), (0, Sf.jsxs)("span", {
- ... (10 more removed lines; see GitHub link above)
+     function eq(UU, oU, yU, qU) {
+       const RU = Array.from(UU),
+         DU = oU / qU.resolution,
+         VU = (qU.boundingBox.yMax - qU.boundingBox.yMin + qU.underlineThickness) * DU,
+         kU = [];
+       let MU = 0,
+         ZU = 0;
+       for (let nU = 0; nU < RU.length; nU++) {
+         const UU = RU[nU];
+         if ("\n" === UU) MU = 0, ZU -= VU;
+         else {
+           const oU = Fq(UU, DU, MU, ZU, yU, qU);
+           oU && (MU += oU.offsetX, kU.push(oU.shapePath))
+         }
+       }
+       return kU
```

#### 125. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L6640-L6664` → after: `L8930-L9000`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R8930) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L8930-L9000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L8930-L9000) · [Before (L6640-L6664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L6640-L6664)

```diff
- 
-     function gZ(VV) {
-       let {
-         done: XV,
-         total: PV,
-         t: tV
-       } = VV;
-       const pV = PV > 0 ? Math.round(100 * XV / PV) : 0,
-         fV = tV(`${Dj}questBookChapterProgress`, {
-           done: String(XV),
-           total: String(PV)
-         });
-       return (0, Sf.jsxs)("span", {
-         className: "Baf2BookProgress",
-         children: [(0, Sf.jsx)("span", {
-           className: "Baf2BookProgressBar",
- ... (9 more removed lines; see GitHub link above)
+     class lq {
+       static ConvertPoints(UU, oU) {
+         if (UU.length && Array.isArray(UU) && "number" === typeof UU[0]) return [UU];
+         if (UU.length && Array.isArray(UU[0]) && "number" === typeof UU[0][0]) return UU;
+         if (UU.length && !Array.isArray(UU[0]) && UU[0] instanceof tU.q) {
+           const oU = [];
+           for (let yU = 0; yU < UU.length; yU++) {
+             const qU = UU[yU];
+             oU.push(qU.x, qU.y, qU.z)
+           }
+           return [oU]
+         }
+         if (UU.length > 0 && Array.isArray(UU[0]) && UU[0].length > 0 && UU[0][0] instanceof tU.q) {
+           const oU = [],
+             yU = UU;
+           for (const UU of yU) oU.push(UU.flatMap((UU => [UU.x, UU.y, UU.z])));
+ ... (55 more added lines; see GitHub link above)
```

#### 126. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L6667-L6671` → after: `L9095-L9190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R9095) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L9095-L9190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L9095-L9190) · [Before (L6667-L6671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L6667-L6671)

```diff
-         }), (0, Sf.jsx)("span", {
-           className: "Baf2BookProgressText",
-           children: fV
-         })]
-       })
+         }
+         return oU
+       }
+       static GetMinMaxSegmentLength(UU) {
+         const oU = lq.GetLineSegments(UU).sort((UU => UU.length));
+         return {
+           min: oU[0].length,
+           max: oU[oU.length - 1].length
+         }
+       }
+       static GetPositionOnLineByVisibility(UU, oU, yU) {
+         let qU = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
+         const RU = oU * yU;
+         let DU = 0,
+           VU = 0;
+         const kU = UU.length;
+ ... (80 more added lines; see GitHub link above)
```

#### 127. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L6673-L6746` → after: `L9192-L9195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R9192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L9192-L9195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L9192-L9195) · [Before (L6673-L6746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L6673-L6746)

```diff
- 
-     function jZ(VV) {
-       let {
-         view: XV,
-         tier: PV,
-         quests: tV,
-         t: pV
-       } = VV;
-       const fV = PV === XV.tier,
-         IV = (null !== tV && void 0 !== tV ? tV : []).filter((VV => !VV[4])),
-         SV = (null !== tV && void 0 !== tV ? tV : []).filter((VV => VV[4])),
-         gV = IV.filter((VV => VV[3])).length,
-         jV = fV && XV.name ? pZ(XV.name) : null,
-         ZV = IV.findIndex((VV => !VV[3] && pZ(VV) === jV));
-       return (0, Sf.jsxs)("div", {
-         className: "Baf2BookChapter",
- ... (58 more removed lines; see GitHub link above)
+     class sq extends LU.d {
+       constructor() {
+         super(...arguments), this.GREASED_LINE_HAS_COLOR = !1, this.GREASED_LINE_SIZE_ATTENUATION = !1, this.GREASED_LINE_COLOR_DISTRIBUTION_TYPE_LINE = !1, this.GREASED_LINE_RIGHT_HANDED_COORDINATE_SYSTEM = !1, this.GREASED_LINE_CAMERA_FACING = !0, this.GREASED_LINE_USE_OFFSETS  … [truncated]
+       }
```

#### 128. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L6748-L6850` → after: `L9197-L9395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R9197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L9197-L9395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L9197-L9395) · [Before (L6748-L6850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L6748-L6850)

```diff
- 
-     function ZZ(VV) {
-       var XV, PV, fV;
-       let {
-         store: IV,
-         tutorial: SV,
-         close: gV
-       } = VV;
-       const {
-         t: jV
-       } = (0, bp.F)(), cV = (0, ij.j)(Up, IV.get()), bV = null !== (XV = cV.tier) && void 0 !== XV ? XV : 1, [kV, LV] = (0, tV.useState)(null), nV = (null === kV || void 0 === kV ? void 0 : kV.at) === bV ? kV.tier : bV, eV = (0, tV.useRef)(null), sV = null !== cV.chapters;
-       (0, tV.useEffect)((() => {
-         var VV;
-         eV.current && (eV.current.scrollTop = 0);
-         const XV = null === (VV = eV.current) || void 0 === VV ? void 0 : VV.querySelector(".Baf2BookQuest.Current");
-         if (eV.current && XV) {
- ... (87 more removed lines; see GitHub link above)
+     class rq extends IU.c {
+       isCompatible(UU) {
+         return !0
+       }
+       constructor(UU, oU, yU) {
+         yU = yU || {
+           color: Cq.DEFAULT_COLOR
+         };
+         const qU = new sq;
+         qU.GREASED_LINE_HAS_COLOR = !!yU.color && !yU.useColors, qU.GREASED_LINE_SIZE_ATTENUATION = yU.sizeAttenuation ?? !1, qU.GREASED_LINE_COLOR_DISTRIBUTION_TYPE_LINE = 1 === yU.colorDistributionType, qU.GREASED_LINE_RIGHT_HANDED_COORDINATE_SYSTEM = (oU ?? UU.iW()).useRightHa … [truncated]
+           lq.DisposeEmptyColorsTexture()
+         }))
+       }
+       getAttributes(UU) {
+         UU.push("grl_offsets"), UU.push("grl_widths"), UU.push("grl_colorPointers"), UU.push("grl_counters"), this._cameraFacing ? (UU.push("grl_previousAndSide"), UU.push("grl_nextAndCounters")) : UU.push("grl_slopes")
+       }
+ ... (183 more added lines; see GitHub link above)
```

#### 129. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L6852-L6887` → after: `L9397-L9422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R9397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L9397-L9422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L9397-L9422) · [Before (L6852-L6887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L6852-L6887)

```diff
-     const cZ = "buildAFactory2Game:";
- 
-     function bZ(VV) {
-       let {
-         tiers: XV,
-         from: PV,
-         tier: tV,
-         shown: pV,
-         sk: fV
-       } = VV;
-       const {
-         t: IV
-       } = (0, bp.F)(), SV = XV.map(((VV, XV) => {
-         const SV = PV + XV,
-           {
-             kind: gV,
- ... (20 more removed lines; see GitHub link above)
+     rq.GREASED_LINE_MATERIAL_NAME = "GreasedLinePluginMaterial", rq.ForceGLSL = !1;
+     var aq = yU(43778),
+       Oq = yU(43790),
+       Jq = yU(41678),
+       Gq = yU(43849),
+       Yq = yU(43228);
+     class Qq extends Gq.x {
+       constructor(UU, oU, qU) {
+         const RU = oU.Ep(),
+           DU = RU.isWebGPU && !(qU.forceGLSL || Qq.ForceGLSL),
+           VU = ["COLOR_DISTRIBUTION_TYPE_LINE 1.", "COLOR_DISTRIBUTION_TYPE_SEGMENT 0.", "COLOR_MODE_SET 0.", "COLOR_MODE_ADD 1.", "COLOR_MODE_MULTIPLY 2."];
+         oU.useRightHandedSystem && VU.push("GREASED_LINE_RIGHT_HANDED_COORDINATE_SYSTEM");
+         const kU = ["position", "grl_widths", "grl_offsets", "grl_colorPointers"];
+         qU.cameraFacing ? (VU.push("GREASED_LINE_CAMERA_FACING"), kU.push("grl_previousAndSide", "grl_nextAndCounters")) : (kU.push("grl_slopes"), kU.push("grl_counters"));
+         const MU = ["grlColorsWidth", "grlUseColors", "grlWidth", "grlColor", "grl_colorModeAndColorDistributionType", "grlResolution", "grlAspect", "grlAizeAttenuation", "grlDashArray", "grlDashOffset", "grlDashRatio", "grlUseDash", "grlVisibility", "grlColors"];
+         if (DU || MU.push("world", "viewProjection", "view", "projection"), super(UU, oU, {
+ ... (10 more added lines; see GitHub link above)
```

#### 130. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L6889-L6975` → after: `L9424-L9663`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R9424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L9424-L9663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L9424-L9663) · [Before (L6889-L6975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L6889-L6975)

```diff
-             children: ZV ? "?" : jV
-           })
-         }, VV.nameKey)
-       }));
-       return (0, Sf.jsx)(Sf.Fragment, {
-         children: SV
-       })
-     }
- 
-     function kZ(VV) {
-       let {
-         id: XV,
-         label: PV,
-         tiers: tV,
-         from: pV,
-         ...fV
- ... (71 more removed lines; see GitHub link above)
+             shaderLanguage: DU ? 1 : 0
+           }), this._color = dU.d.White(), this._colorsDistributionType = 0, this._colorsTexture = null, qU = qU || {
+             color: Cq.DEFAULT_COLOR
+           }, this.visibility = qU.visibility ?? 1, this.useDash = qU.useDash ?? !1, this.dashRatio = qU.dashRatio ?? .5, this.dashOffset = qU.dashOffset ?? 0, this.dashCount = qU.dashCount ?? 1, this.width = qU.width ? qU.width : qU.sizeAttenuation && qU.cameraFacing ? Cq.DEFAULT … [truncated]
+           const UU = new Yq.e;
+           UU.setParameters(), UU.samplingMode = this.colorsSampling, this.setTextureSampler("grlColorsSampler", UU)
+         }
+         RU.fW.add((() => {
+           lq.DisposeEmptyColorsTexture()
+         }))
+       }
+       dispose() {
+         this._colorsTexture && this._colorsTexture !== Cq.EmptyColorsTexture && this._colorsTexture.dispose(), super.dispose()
+       }
+       _setColorModeAndColorDistributionType() {
+         this.setVector2("grl_colorModeAndColorDistributionType", new tU.p(this._colorMode, this._colorsDistributionType))
+ ... (224 more added lines; see GitHub link above)
```

#### 131. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L6981-L7140` → after: `L9666-L9677`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R9666) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L9666-L9677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L9666-L9677) · [Before (L6981-L7140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L6981-L7140)

```diff
-       return [...XV]
-     }
- 
-     function eZ(VV) {
-       let {
-         value: XV,
-         label: PV,
-         more: tV
-       } = VV;
-       return (0, Sf.jsxs)("li", {
-         children: [(0, Sf.jsx)("strong", {
-           children: XV
-         }), (0, Sf.jsx)("span", {
-           children: PV
-         }), tV > 0 && (0, Sf.jsxs)("em", {
-           children: ["+", tV]
- ... (144 more removed lines; see GitHub link above)
+       serialize(UU) {
+         super.serialize(UU), UU.type = this.getClassName(), UU.lineOptions = this._createLineOptions()
+       }
+       _createVertexBuffers() {
+         let UU = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
+         const oU = new Oq.e;
+         return oU.positions = this._vertexPositions, oU.indices = this._indices, oU.uvs = this._uvs, UU && (oU.normals = [], Oq.e.ComputeNormals(this._vertexPositions, this._indices, oU.normals)), oU.applyToMesh(this, this._options.updatable), oU
+       }
+       _createOffsetsBuffer(UU) {
+         const oU = this._scene.Ep(),
+           yU = new gU.e(oU, UU, this._updatable, 3);
+         this.setVerticesBuffer(yU.createVertexBuffer("grl_offsets", 0, 3)), this._offsetsBuffer = yU
```

#### 132. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L7143-L7150` → after: `L9680-L9742`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R9680) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L9680-L9742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L9680-L9742) · [Before (L7143-L7150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L7143-L7150)

```diff
- 
-     function EZ(VV, XV) {
-       const PV = XV.filter((XV => {
-         var PV;
-         return !1 !== (null === (PV = VV.get(XV)) || void 0 === PV ? void 0 : PV.value)
-       }));
-       for (const [tV, pV] of VV) pV.value && !XV.includes(tV) && PV.push(tV);
-       return PV
+     class Nq {
+       constructor(UU, oU) {
+         this._indicesAccessorMap = new Map, this._vertexBufferViewMap = new Map, this._vertexAccessorMap = new Map, this._remappedBufferView = new Map, this._meshMorphTargetMap = new Map, this._vertexMapColorAlpha = new Map, this._exportedNodes = new Set, this._meshMap = new Map, … [truncated]
+       }
+       getIndicesAccessor(UU, oU, yU, qU, RU) {
+         return this._indicesAccessorMap.get(UU)?.get(oU)?.get(yU)?.get(qU)?.get(RU)
+       }
+       setIndicesAccessor(UU, oU, yU, qU, RU, DU) {
+         let VU = this._indicesAccessorMap.get(UU);
+         VU || (VU = new Map, this._indicesAccessorMap.set(UU, VU));
+         let kU = VU.get(oU);
+         kU || (kU = new Map, VU.set(oU, kU));
+         let MU = kU.get(yU);
+         MU || (MU = new Map, kU.set(yU, MU));
+         let ZU = MU.get(qU);
+         ZU || (ZU = new Map, MU.set(qU, ZU)), ZU.set(RU, DU)
+ ... (47 more added lines; see GitHub link above)
```

#### 133. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L7152-L7160` → after: `L9744-L9767`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R9744) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L9744-L9767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L9744-L9767) · [Before (L7152-L7160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L7152-L7160)

```diff
- 
-     function OZ(VV, XV) {
-       const [PV, pV] = (0, tV.useState)((() => new Map)), fV = () => {
-         pV((XV => function(VV, XV, PV, tV) {
-           var pV;
-           let fV = null;
-           for (const [IV, SV] of VV) {
-             const pV = lZ(SV, XV(IV), PV, tV);
-             pV !== SV && (fV ??= new Map(VV), null === pV ? fV.delete(IV) : fV.set(IV, pV))
+     class zq {
+       _ApplyExtension(UU, oU, yU, qU) {
+         if (yU >= oU.length) return Promise.resolve(UU);
+         const RU = qU(oU[yU], UU);
+         return RU ? RU.then((async UU => UU ? await this._ApplyExtension(UU, oU, yU + 1, qU) : null)) : this._ApplyExtension(UU, oU, yU + 1, qU)
+       }
+       _ApplyExtensions(UU, oU) {
+         const yU = [];
+         for (const qU of zq._ExtensionNames) yU.push(this._extensions[qU]);
+         return this._ApplyExtension(UU, yU, 0, oU)
+       }
+       _extensionsPostExportNodeAsync(UU, oU, yU, qU, RU) {
+         return this._ApplyExtensions(oU, ((oU, DU) => oU.postExportNodeAsync && oU.postExportNodeAsync(UU, DU, yU, qU, RU, this._bufferManager)))
+       }
+       _extensionsPostExportMaterialAsync(UU, oU, yU) {
+         return this._ApplyExtensions(oU, ((oU, qU) => oU.postExportMaterialAsync && oU.postExportMaterialAsync(UU, qU, yU)))
+ ... (8 more added lines; see GitHub link above)
```

#### 134. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L7162-L7184` → after: `L9769-L9798`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R9769) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L9769-L9798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L9769-L9798) · [Before (L7162-L7184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L7162-L7184)

```diff
-           return null !== (pV = fV) && void 0 !== pV ? pV : VV
-         }(XV, VV, Date.now(), Yp.b)))
-       };
-       (0, tV.useEffect)((() => {
-         fV()
-       }), [XV]), (0, tV.useEffect)((() => {
-         if (0 === PV.size) return;
-         const VV = Math.min(...[...PV.values()].map((VV => VV.atMs))),
-           XV = setTimeout(fV, Math.max(0, VV + Yp.b - Date.now()) + 1);
-         return () => {
-           clearTimeout(XV)
-         }
-       }), [PV, XV]);
-       return [PV, (XV, PV) => {
-         pV((tV => {
-           const pV = new Map(tV);
- ... (7 more removed lines; see GitHub link above)
+         }))), qU
+       }
+       _extensionsPostExportTextures(UU, oU, yU) {
+         for (const qU of zq._ExtensionNames) {
+           const RU = this._extensions[qU];
+           RU.postExportTexture && RU.postExportTexture(UU, oU, yU)
+         }
+       }
+       _extensionsPostExportMeshPrimitive(UU) {
+         for (const oU of zq._ExtensionNames) {
+           const yU = this._extensions[oU];
+           yU.postExportMeshPrimitive && yU.postExportMeshPrimitive(UU, this._bufferManager, this._accessors)
+         }
+       }
+       async _extensionsPreGenerateBinaryAsync() {
+         for (const UU of zq._ExtensionNames) {
+ ... (14 more added lines; see GitHub link above)
```

#### 135. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L7186-L7372` → after: `L9800-L9813`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R9800) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L9800-L9813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L9800-L9813) · [Before (L7186-L7372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L7186-L7372)

```diff
-       }]
-     }
-     const FZ = "buildAFactory2Game:";
- 
-     function KZ(VV) {
-       let {
-         message: XV,
-         itemNames: PV
-       } = VV;
-       const pV = eI(),
-         {
-           t: fV
-         } = (0, bp.F)(),
-         [IV, SV] = (0, tV.useState)(!1),
-         [gV, jV] = function(VV) {
-           const [XV, PV] = OZ((XV => VV.includes(XV)), VV);
- ... (171 more removed lines; see GitHub link above)
+       }
+       _loadExtensions() {
+         for (const UU of zq._ExtensionNames) {
+           const oU = zq._ExtensionFactories[UU](this);
+           this._extensions[UU] = oU
+         }
+       }
+       constructor() {
+         let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : mU.c.LastCreatedScene,
+           oU = arguments.length > 1 ? arguments[1] : void 0;
+         if (this._glTF = {
+             asset: {
+               generator: `Babylon.js v${pU.b.Version}`,
+               version: "2.0"
```

#### 136. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L7374-L7432` → after: `L9815-L9870`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R9815) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L9815-L9870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L9815-L9870) · [Before (L7374-L7432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L7374-L7432)

```diff
-           })
-         }), (0, Sf.jsxs)("ul", {
-           className: "Baf2CoreNeeds",
-           children: [IV.map((VV => {
-             var XV;
-             let [PV, pV, IV] = VV;
-             const SV = IV >= .9 * pV;
-             return (0, Sf.jsxs)("li", {
-               className: gp()({
-                 Done: SV,
-                 Short: TV && !SV
-               }),
-               children: [(0, Sf.jsx)(dZ, {
-                 item: PV
-               }), (0, Sf.jsxs)("div", {
-                 className: "Baf2CoreNeedText",
- ... (43 more removed lines; see GitHub link above)
+           }, this._animations = [], this._accessors = [], this._bufferViews = [], this._cameras = [], this._images = [], this._materials = [], this._meshes = [], this._nodes = [], this._samplers = [], this._scenes = [], this._skins = [], this._textures = [], this._imageData = {}, … [truncated]
+         this._babylonScene = UU, this._options = {
+           shouldExportNode: () => !0,
+           shouldExportAnimation: () => !0,
+           metadataSelector: UU => UU?.yE?.extras,
+           animationSampleRate: 1 / 60,
+           exportWithoutWaitingForScene: !1,
+           exportUnusedUVs: !1,
+           removeNoopRootNodes: !0,
+           includeCoordinateSystemConversionNodes: !1,
+           meshCompressionMethod: "None",
+           khrInteractivity: void 0,
+           ...oU
+         }, this._loadExtensions()
+       }
+       dispose() {
+ ... (40 more added lines; see GitHub link above)
```

#### 137. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L7434-L7789` → after: `L9872-L9906`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R9872) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L9872-L9906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L9872-L9906) · [Before (L7434-L7789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L7434-L7789)

```diff
-           onClick: () => {
-             pV.send(sV, {
-               baf2CoreAction: "chargePause"
-             }), LV(!kV)
-           },
-           children: fV(kV ? `${rZ}coreChargeRestart` : `${rZ}coreChargeStop`)
-         })]
-       })
-     }
- 
-     function zZ(VV) {
-       let {
-         charge: XV,
-         reached: PV,
-         itemNames: tV
-       } = VV;
- ... (340 more removed lines; see GitHub link above)
+           RU = UU + ".gltf",
+           DU = UU + ".bin",
+           VU = new ZU;
+         if (VU.files[RU] = yU, VU.files[DU] = qU, this._imageData)
+           for (const kU in this._imageData) VU.files[kU] = this._imageData[kU];
+         return VU
+       }
+       async _generateBinaryAsync() {
+         return await this._exportSceneAsync(), await this._extensionsPreGenerateBinaryAsync(), this._bufferManager.generateBinary(this._bufferViews)
+       }
+       _getPadding(UU) {
+         const oU = UU % 4;
+         return 0 === oU ? oU : 4 - oU
+       }
+       async generateGLBAsync(UU) {
+         this._shouldUseGlb = !0;
+ ... (19 more added lines; see GitHub link above)
```

#### 138. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L7791-L7883` → after: `L9908-L9996`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R9908) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L9908-L9996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L9908-L9996) · [Before (L7791-L7883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L7791-L7883)

```diff
-       }), [IV]);
-       const {
-         message: gV,
-         itemNames: jV
-       } = XV, ZV = gV.baf2CoreTier, cV = nV(ZV), bV = eV(ZV, YV(gV)), [TV, wV] = gV.baf2CoreMachines, [sV, UV] = gV.baf2CoreBelts, CV = gV.baf2CoreStorage, lV = gV.baf2CoreReady, [EV, OV] = (0, tV.useState)(null), FV = (null === EV || void 0 === EV ? void 0 : EV.at) === ZV && EV. … [truncated]
-       let KV = "coreTierLocked";
-       FV <= ZV ? KV = "coreTierReached" : FV === ZV + 1 && (KV = "coreTierNext");
-       const rV = fV(`${qZ}${nV(FV).nameKey}`),
-         WV = FV === ZV + 1 ? bV : null,
-         dV = kV(FV, {
-           tier: KV,
-           stage: GZ[KV],
-           atomic: JZ[KV]
-         }),
-         aV = fV(`${qZ}${dV.key}`, {
-           ...dV.params,
- ... (77 more removed lines; see GitHub link above)
+         for (let ZU = 0; ZU < VU; ++ZU) nU.writeUInt8(32);
+         nU.writeUInt32(oU.byteLength + kU), nU.writeUInt32(5130562), nU.writeTypedArray(oU);
+         for (let ZU = 0; ZU < kU; ++ZU) nU.writeUInt8(0);
+         const TU = new ZU;
+         return TU.files[qU] = new Blob([nU.getOutputData()], {
+           type: "application/octet-stream"
+         }), TU
+       }
+       _setNodeTransformation(UU, oU, yU) {
+         if (oU.getPivotPoint().equalsWithEpsilon(ty, Ny.b) || RU.Tools.Warn("Pivot points are not supported in the glTF serializer"), !oU.position.equalsWithEpsilon(ty, Ny.b)) {
+           const RU = qU.TmpVectors.cp[0].Av(oU.position);
+           yU && uy(RU), UU.translation = RU.LVU()
+         }
+         oU.AT.equalsWithEpsilon(Ly, Ny.b) || (UU.scale = oU.AT.LVU());
+         const DU = oU.rotationQuaternion?.clone() || qU.Quaternion.FromEulerAngles(oU.rotation.x, oU.rotation.y, oU.rotation.z);
+         DU.equalsWithEpsilon(gy, Ny.b) || (yU && Xy(DU), UU.rotation = DU.normalize().LVU())
+ ... (73 more added lines; see GitHub link above)
```

#### 139. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L7885-L7980` → after: `L9998-L10018`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R9998) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L9998-L10018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L9998-L10018) · [Before (L7885-L7980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L7885-L7980)

```diff
-           }), (0, Sf.jsxs)("p", {
-             className: "Baf2CoreLadderCaption",
-             children: [aV, FV > ZV + 1 && (0, Sf.jsx)("span", {
-               className: "Baf2CoreLockedHint",
-               children: hZ(fV, FV)
-             })]
-           }), 6 === FV && FV > ZV && (0, Sf.jsx)("p", {
-             className: "Baf2CoreLadderCaption Baf2CoreStagesNote",
-             children: fV(`${qZ}coreStagesNote`)
-           }), 11 === FV && FV > ZV && (0, Sf.jsx)("p", {
-             className: "Baf2CoreLadderCaption Baf2CoreStagesNote",
-             children: fV(`${qZ}coreAtomicNote`)
-           }), WV && (0, Sf.jsx)(QZ, {
-             message: gV,
-             itemNames: jV,
-             next: WV
- ... (80 more removed lines; see GitHub link above)
+             DU.joints.push(nU);
+             const TU = kU.getAbsoluteInverseBindMatrix().clone();
+             UU.has(ZU) && (oU = TU, zy.invertToRef(qU.TmpVectors.Matrix[0]).multiplyToRef(oU, oU).multiplyToRef(zy, oU)), MU.push(TU)
+           }
+           const ZU = this._nodesSkinMap.get(DU);
+           if (DU.joints.length > 0 && void 0 !== ZU) {
+             const UU = new Float32Array(16 * MU.length);
+             MU.forEach(((oU, yU) => {
+               UU.set(oU.m, 16 * yU)
+             }));
+             const oU = this._bufferManager.createBufferView(UU);
+             this._accessors.push(this._bufferManager.createAccessor(oU, "MAT4", 5126, MU.length)), DU.inverseBindMatrices = this._accessors.length - 1, this._skins.push(DU);
+             const yU = this._skins.length - 1;
+             for (const qU of ZU) qU.skin = yU
+           }
+         }
+ ... (5 more added lines; see GitHub link above)
```

#### 140. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L7982-L7989` → after: `L10020-L10100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R10020) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L10020-L10100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L10020-L10100) · [Before (L7982-L7989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L7982-L7989)

```diff
-       let UV = SV("buildAFactory2Game:dropRuinNone");
-       if (null !== TV) {
-         let VV = XV.baf2DropRuinUnderground ? "dropRuinUnderground" : "dropRuinSurface";
-         XV.baf2DropRuinOldWorks && (VV = "dropRuinOldWorks");
-         const PV = void 0 === XV.baf2DropRuinCluster ? SV("buildAFactory2Game:dropRuinOpen") : SV("buildAFactory2Game:dropRuinCluster", {
-           count: String(XV.baf2DropRuinCluster)
-         });
-         UV = `${SV(`buildAFactory2Game:${VV}`,{distance:String(TV)})} ${PV}`
+         if (this._babylonScene.metadata) {
+           const oU = this._options.metadataSelector(this._babylonScene.metadata);
+           oU && (UU.extras = oU)
+         }
+         const oU = new Array,
+           yU = new Array,
+           qU = new Array,
+           RU = this._options.removeNoopRootNodes && !this._options.khrInteractivity;
+         let DU;
+         if (RU && !this._options.includeCoordinateSystemConversionNodes)
+           for (const ZU of this._babylonScene.animationGroups)
+             for (const UU of ZU.targetedAnimations) {
+               const oU = UU.target;
+               oU instanceof TU.d && !oU.parent && (DU ?? (DU = new Set)).add(oU)
+             }
+         for (const ZU of this._babylonScene.rootNodes) {
+ ... (65 more added lines; see GitHub link above)
```

#### 141. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L7991-L8006` → after: `L10102-L10129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R10102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L10102-L10129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L10102-L10129) · [Before (L7991-L8006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L7991-L8006)

```diff
-       let CV = SV("buildAFactory2Game:dropBelowDescription");
-       void 0 !== XV.baf2DropBelowLook && (CV = SV("buildAFactory2Game:dropBelowLook", {
-         look: SV(XV.baf2DropBelowLook)
-       }));
-       const lV = "buildAFactory2Game:wildsRegion_survivorGrove" === XV.baf2DropBelowLook ? "dropGroveMiddle" : "dropGroveDescription",
-         EV = ff(SV, 60 * function(VV) {
-           const [XV, PV] = (0, tV.useState)((() => Date.now())), [pV, fV] = (0, tV.useState)(XV);
-           return (0, tV.useEffect)((() => {
-             const VV = Date.now();
-             PV(VV), fV(VV)
-           }), [VV]), (0, tV.useEffect)((() => {
-             const VV = window.setInterval((() => {
-               fV(Date.now())
-             }), 1e4);
-             return () => {
-               window.clearInterval(VV)
+       _setNodeExtension(UU, oU, yU) {
+         const qU = this._nodes[UU];
+         if (!qU) throw new Error(`Cannot write ${oU}: glTF node ${UU} does not exist.`);
+         qU.extensions || (qU.extensions = {}), qU.extensions[oU] = yU
+       }
+       _shouldExportNode(UU) {
+         let oU = this._shouldExportNodeMap.get(UU);
+         return void 0 === oU && (oU = this._options.shouldExportNode(UU), this._shouldExportNodeMap.set(UU, oU)), oU
+       }
+       async _exportNodesAsync(UU, oU) {
+         const yU = new Array;
+         this._exportBuffers(UU, oU);
+         for (const qU of UU) await this._exportNodeAsync(qU, yU, oU);
+         return yU
+       }
+       _collectBuffers(UU, oU, yU, qU, RU) {
+ ... (12 more added lines; see GitHub link above)
```

#### 142. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L8008-L8432` → after: `L10131-L10191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R10131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L10131-L10191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L10131-L10191) · [Before (L8008-L8432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L8008-L8432)

```diff
-           }), []), Math.max(1, VV.baf2DropRenewMinutes - Math.floor((pV - XV) / 6e4))
-         }(XV)),
-         OV = function(VV, XV, PV) {
-           return "ruin" === VV && !PV || "owed" === VV && !XV.baf2DropOwedComet ? null : VV
-         }(jV, XV, null !== TV),
-         FV = function(VV) {
-           for (var XV = arguments.length, PV = new Array(XV > 1 ? XV - 1 : 0), tV = 1; tV < XV; tV++) PV[tV - 1] = arguments[tV];
-           return gp()("Baf2DropTile", ...PV, {
-             Wanted: OV === VV
-           })
-         };
-       return (0, Sf.jsx)(fI.c, {
-         close: pV,
-         togglePointerLock: !1,
-         className: "Baf2PanelOverlay",
-         children: (0, Sf.jsxs)("section", {
- ... (409 more removed lines; see GitHub link above)
+           const VU = UU.morphTargetManager;
+           if (VU)
+             for (let oU = 0; oU < VU.numTargets; oU++) {
+               const yU = VU.getTarget(oU),
+                 RU = qU.get(yU) || [];
+               qU.set(yU, RU), -1 === RU.indexOf(UU) && RU.push(UU)
+             }
+         }
+         for (const DU of UU.getChildren()) this._collectBuffers(DU, oU, yU, qU, RU)
+       }
+       _exportBuffers(UU, oU) {
+         const yU = new Map,
+           qU = new Map,
+           RU = new Map;
+         for (const kU of UU) this._collectBuffers(kU, yU, qU, RU, oU);
+         const DU = Array.from(yU.keys());
+ ... (45 more added lines; see GitHub link above)
```

#### 143. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L8443-L8904` → after: `L10194-L10212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R10194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L10194-L10212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L10194-L10212) · [Before (L8443-L8904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L8443-L8904)

```diff
-         }(XV, pV),
-         EV = () => {
-           var VV;
-           nV(null), null === (VV = eV.current) || void 0 === VV || VV.focus()
-         };
-       return (0, Sf.jsxs)("div", {
-         ref: eV,
-         tabIndex: -1,
-         className: "Baf2IslandForm Baf2IslandPeople",
-         ...Uj(null === UV ? gV : EV),
-         children: [YV && (0, Sf.jsxs)(Sf.Fragment, {
-           children: [(0, Sf.jsx)("p", {
-             className: "Baf2IslandFormTitle",
-             children: ZV(`${xZ}islandsPlayersTitle`, {
-               count: String(YV.baf2CoopMembers.length),
-               max: String(YV.baf2CoopMax)
- ... (446 more removed lines; see GitHub link above)
+           if (oU.convertToRightHanded) {
+             for (const UU of RU) {
+               const oU = qU.get(UU),
+                 {
+                   byteOffset: yU,
+                   byteStride: RU,
+                   componentCount: DU,
+                   type: kU,
+                   count: MU,
+                   normalized: ZU,
+                   kind: TU
+                 } = By(UU, oU);
+               switch (TU) {
+                 case nU.d.PositionKind:
+                 case nU.d.NormalKind:
+                 case nU.d.TangentKind:
+ ... (3 more added lines; see GitHub link above)
```

#### 144. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L8907-L8910` → after: `L10215-L10232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R10215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L10215-L10232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L10215-L10232) · [Before (L8907-L8910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L8907-L8910)

```diff
-           } : VV.baf2InvitePlayers >= pV ? {
-             join: !1,
-             note: {
-               key: `${Ag}islandsJoinFull`
+             oU.convertedToRightHandedBuffers.set(kU, VU)
+           }
+           const MU = this._bufferManager.createBufferView(VU, DU);
+           oU.setVertexBufferView(kU, MU);
+           const ZU = new Map;
+           for (const oU of RU) {
+             const UU = qU.get(oU),
+               {
+                 kind: yU,
+                 totalVertices: RU
+               } = By(oU, UU);
+             switch (yU) {
+               case nU.d.MatricesIndicesKind:
+               case nU.d.MatricesIndicesExtraKind:
+                 if (oU.type == nU.d.FLOAT) {
+                   const UU = oU.getFloatData(RU);
+ ... (2 more added lines; see GitHub link above)
```

#### 145. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L8916-L8968` → after: `L10235-L10264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R10235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L10235-L10264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L10235-L10264) · [Before (L8916-L8968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L8916-L8968)

```diff
-         }(XV, PV, pV, fV, 10),
-         wV = XV.baf2InviteIsland,
-         nV = XV.baf2InvitePlayers,
-         eV = () => {
-           var VV;
-           kV(!1), null === (VV = LV.current) || void 0 === VV || VV.focus()
-         },
-         sV = IV > 0 && null === TV.note ? cV(`${gc}islandsJoinIn`, {
-           time: ff(cV, IV)
-         }) : cV(`${gc}islandsJoin`);
-       return (0, Sf.jsxs)("li", {
-         ref: LV,
-         tabIndex: -1,
-         className: "Baf2IslandCard Invite",
-         ...bV ? Uj(eV) : {},
-         children: [(0, Sf.jsx)("div", {
- ... (37 more removed lines; see GitHub link above)
+           0 !== ZU.size && GU.d.Warn("Joint indices conversion needed: some joint indices are stored as floats in Babylon but GLTF requires UNSIGNED BYTES. We will perform the conversion but this might lead to unused data in the buffer.");
+           const TU = Array.from(ZU.keys());
+           for (const yU of TU) {
+             const UU = ZU.get(yU);
+             if (!UU) continue;
+             const qU = UU.some((UU => UU >= 256)),
+               RU = new(qU ? Uint16Array : Uint8Array)(UU.length);
+             for (let oU = 0; oU < UU.length; oU++) RU[oU] = UU[oU];
+             const DU = this._bufferManager.createBufferView(RU, 4 * (qU ? 2 : 1));
+             oU.setRemappedBufferView(kU, yU, DU)
+           }
+         }
+         const VU = Array.from(RU.keys());
+         for (const kU of VU) {
+           const UU = RU.get(kU);
+           if (!UU) continue;
+ ... (14 more added lines; see GitHub link above)
```

#### 146. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L8970-L9034` → after: `L10266-L10268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R10266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L10266-L10268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L10266-L10268) · [Before (L8970-L9034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L8970-L9034)

```diff
-             children: sV
-           }), (0, Sf.jsx)(II.d, {
-             onClick: ZV,
-             children: cV(`${gc}islandsDecline`)
-           })]
-         }), bV && (0, Sf.jsxs)("div", {
-           className: "Baf2IslandButtons Stacked",
-           children: [(0, Sf.jsx)(II.o, {
-             disabled: !TV.join,
-             onClick: jV,
-             children: cV(`${gc}islandsJoinYes`)
-           }), (0, Sf.jsx)(II.d, {
-             onClick: eV,
-             children: cV(`${gc}islandsCancel`)
-           })]
-         })]
- ... (49 more removed lines; see GitHub link above)
+             VU = [];
+           this._babylonScene.animationGroups.length || (Pq._CreateMorphTargetAnimationFromMorphTargetAnimations(UU, DU, VU, this._nodeMap, this._nodes, this._bufferManager, this._bufferViews, this._accessors, this._animationSampleRate, yU.convertToRightHanded, this._options.shoul … [truncated]
+             UU.channels.length && UU.samplers.length && this._animations.push(UU)
```

#### 147. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L9036-L9195` → after: `L10270-L10299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R10270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L10270-L10299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L10270-L10299) · [Before (L9036-L9195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L9036-L9195)

```diff
-         })]
-       })
-     }
-     const cc = "buildAFactory2Game:";
- 
-     function bc(VV) {
-       let {
-         cards: XV,
-         activeName: PV,
-         canStart: pV,
-         waitSeconds: fV,
-         leave: IV,
-         t: SV
-       } = VV;
-       const gV = eI(),
-         [jV, ZV] = (0, tV.useState)(!1),
- ... (144 more removed lines; see GitHub link above)
+         }
+         const DU = RU ? [] : oU;
+         for (const VU of UU.getChildren()) await this._exportNodeAsync(VU, DU, yU);
+         RU && DU.length && (RU.children = DU)
+       }
+       async _createNodeAsync(UU, oU) {
+         if (!this._shouldExportNode(UU)) return null;
+         const yU = {};
+         if (UU.name && (yU.name = UU.name), UU.metadata) {
+           const oU = this._options.metadataSelector(UU.metadata);
+           oU && (yU.extras = oU)
+         }
+         if (UU instanceof TU.d && (this._setNodeTransformation(yU, UU, oU.convertToRightHanded), UU instanceof hU.b)) {
+           const qU = UU instanceof PU.d ? UU.knU : UU;
+           if (qU.ZY && qU.ZY.length > 0 && (yU.mesh = await this._exportMeshAsync(qU, oU)), UU.skeleton) {
+             const oU = this._skinMap.get(UU.skeleton);
+ ... (14 more added lines; see GitHub link above)
```

#### 148. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L9197-L9414` → after: `L10301-L10441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R10301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L10301-L10441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L10301-L10441) · [Before (L9197-L9414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L9197-L9414)

```diff
-           } : {
-             key: XV ? `${Ag}islandsKeepOwn` : `${Ag}islandsKeepOwnSolo`
-           }
-         }(eV, iV),
-         [uV, vV] = (0, tV.useState)(null);
-       (0, tV.useEffect)((() => {
-         void 0 !== pV.baf2IslandsFocusInvite && vV(pV.baf2IslandsFocusInvite)
-       }), [pV]);
-       const DV = (0, tV.useCallback)((() => {
-           vV(null)
-         }), []),
-         BV = bV ? eV.find((VV => VV.baf2IslandId === bV.id)) : void 0,
-         QV = bV && BV && "hidden" !== Tj(BV, OV, aV, KV, iV, EV)[bV.mode] ? bV : null;
-       return (0, Sf.jsx)(fI.c, {
-         close: IV,
-         togglePointerLock: !1,
- ... (202 more removed lines; see GitHub link above)
+             this._nodesCameraMap.get(qU)?.push(yU)
+           }
+         }
+         return await this._extensionsPostExportNodeAsync("exportNodeAsync", yU, UU, this._nodeMap, oU.convertToRightHanded) ? yU : (GU.d.Warn(`Not exporting node ${UU.name}`), null)
+       }
+       _exportIndices(UU, oU, yU, qU, RU, VU, kU, MU, ZU) {
+         let nU = null;
+         ZU.mode = function(UU) {
+           switch (UU) {
+             case DU.d.TriangleFillMode:
+               return 4;
+             case DU.d.TriangleStripDrawMode:
+               return 5;
+             case DU.d.TriangleFanDrawMode:
+               return 6;
+             case DU.d.PointListDrawMode:
+ ... (125 more added lines; see GitHub link above)
```

#### 149. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L9416-L9494` → after: `L10443-L10476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R10443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L10443-L10476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L10443-L10476) · [Before (L9416-L9494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L9416-L9494)

```diff
-         }), []), [VV, XV, pV]
-       }(), CV = (0, tV.useMemo)((() => new Map), [fV]), lV = VV => {
-         let XV = CV.get(VV);
-         return void 0 === XV && (XV = function(VV, XV) {
-           const PV = /^(.+) \((.+)\)$/.exec(VV);
-           return PV ? XV(PV[2], PV[1]) : VV
-         }((0, hp.f)(fV, VV), ((VV, XV) => fV("buildAFactory2Game:terminalTileKind", {
-           kind: VV,
-           base: XV
-         }))), CV.set(VV, XV)), XV
-       }, EV = XV.isReadOnly(), OV = nV && !EV, FV = XV.recent(), KV = XV.items(), rV = kV.trim().toLowerCase(), WV = OV ? XV.heldItems(TV) : ("recent" === SV ? FV : KV).filter((VV => {
-         const XV = lV(VV);
-         return ("all" === SV || "recent" === SV || function(VV) {
-           return yp(VV) ? "farm" : ec.test(VV) ? "nuclear" : Yc.test(VV) ? "bars" : Uc.test(VV) ? "farm" : sc.test(VV) ? "hX" : nc.has(VV) ? "parts" : Cc.test(VV) ? "farm" : "other"
-         }(VV) === SV) && ("" === rV || XV.toLowerCase().includes(rV)) && ("" === cV || XV.toUpperCase().startsWith(cV))
-       })), dV = new Set(KV.map((VV => lV(VV).charAt(0).toUpperCase()))), aV = VV => OV ? XV.heldAmount(VV) : XV.amount(VV), iV = !OV && "recent" !== SV && FV.length > 0, zV = function(VV, XV) {
- ... (63 more removed lines; see GitHub link above)
+           throw new Error(`Unknown kind: ${UU}`)
+         }(VU)] = kU
+       }
+       async _exportMaterialAsync(UU, oU, yU, qU) {
+         let RU = this._materialMap.get(UU);
+         if (void 0 === RU) {
+           const qU = oU && Object.keys(oU).some((UU => UU.startsWith("uv")));
+           if ((UU = UU instanceof Vq.c ? UU.pqU[yU.materialIndex] : UU) instanceof ro) RU = await this._materialExporter.exportPBRMaterialAsync(UU, qU);
+           else if (UU instanceof kq.StandardMaterial) RU = await this._materialExporter.exportStandardMaterialAsync(UU, qU);
+           else {
+             if (!(UU instanceof Uy)) return void GU.d.Warn(`Unsupported material '${UU.name}' with type ${UU.getClassName()}`);
+             RU = await this._materialExporter.exportOpenPBRMaterialAsync(UU, qU)
+           }
+           this._materialMap.set(UU, RU)
+         }
+         qU.material = RU
+ ... (18 more added lines; see GitHub link above)
```

#### 150. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L9496-L9555` → after: `L10478-L10481`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R10478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L10478-L10481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L10478-L10481) · [Before (L9496-L9555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L9496-L9555)

```diff
-               ariaLabel: fV("buildAFactory2Game:terminalModes")
-             }), (0, Sf.jsx)(II.g, {
-               onClick: PV
-             })]
-           }), (0, Sf.jsxs)("div", {
-             className: "Baf2TermBody",
-             children: [(0, Sf.jsxs)("div", {
-               className: gp()("Baf2TermTools", {
-                 Hidden: OV
-               }),
-               children: [(0, Sf.jsx)("div", {
-                 ref: sV,
-                 className: gp()("Baf2TermChips", {
-                   MoreRight: YV
-                 }),
-                 onScroll: UV,
- ... (44 more removed lines; see GitHub link above)
+               nU = TU.om() || this._babylonScene.defaultMaterial;
+             if (ZU) {
+               const oU = {
+                   name: nU.name
```

#### 151. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L9557-L9566` → after: `L10483-L10492`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R10483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L10483-L10492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L10483-L10492) · [Before (L9557-L9566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L9557-L9566)

```diff
-                 onKeyDown: VV => {
-                   VV.stopPropagation()
-                 }
-               }), (0, Sf.jsx)("button", {
-                 type: "button",
-                 className: "Baf2TermResort",
-                 "aria-label": fV("buildAFactory2Game:terminalResort"),
-                 title: fV("buildAFactory2Game:terminalResort"),
-                 onClick: () => {
-                   XV.resort()
+                 qU = UU,
+                 RU = CU.Color3.White(),
+                 DU = qU.material?.alpha ?? 1,
+                 VU = qU.greasedLineMaterial?.color ?? RU;
+               (!VU.equalsWithEpsilon(RU, Ny.b) || DU < 1) && (oU.pbrMetallicRoughness = {
+                 baseColorFactor: [...VU.LVU(), DU]
+               }), this._materials.push(oU), yU.material = this._materials.length - 1
+             } else if (MU) {
+               const oU = {
+                   name: nU.name
```

#### 152. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L9568-L9628` → after: `L10494-L10514`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R10494) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L10494-L10514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L10494-L10514) · [Before (L9568-L9628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L9568-L9628)

```diff
-                 children: "\u21c5"
-               })]
-             }), iV && (0, Sf.jsxs)("div", {
-               className: "Baf2TermRecents",
-               children: [(0, Sf.jsx)("span", {
-                 children: fV(Tc.recent)
-               }), FV.map((VV => (0, Sf.jsx)(lc, {
-                 item: VV,
-                 name: lV(VV),
-                 amount: XV.amount(VV),
-                 selected: zV === VV,
-                 small: !0,
-                 onPick: DV
-               }, VV)))]
-             }), (0, Sf.jsx)("div", {
-               className: "Baf2TermTiles",
- ... (45 more removed lines; see GitHub link above)
+                 qU = UU;
+               (!qU.color.equalsWithEpsilon(CU.Color3.White(), Ny.b) || qU.alpha < 1) && (oU.pbrMetallicRoughness = {
+                 baseColorFactor: [...qU.color.LVU(), qU.alpha]
+               }), this._materials.push(oU), yU.material = this._materials.length - 1
+             } else await this._exportMaterialAsync(nU, VU, TU, yU);
+             const hU = MU || ZU ? DU.d.LineListDrawMode : UU.overrideRenderingFillMode ?? nU.fillMode;
+             let PU = nU._getEffectiveOrientation(UU);
+             oU.wasAddedByNoopNode && !UU.iW().useRightHandedSystem && (PU = PU === DU.d.ClockWiseSideOrientation ? DU.d.CounterClockWiseSideOrientation : DU.d.ClockWiseSideOrientation), this._exportIndices(RU, RU ? (0, by.b)(RU, TU.indexCount, TU.indexStart, TU.verticesStart) : T … [truncated]
+             for (const UU of Object.values(VU)) this._exportVertexBuffer(UU, nU, TU.verticesStart, TU.verticesCount, oU, yU);
+             if (kU) {
+               yU.targets = [];
+               for (const UU of kU) yU.targets.push(UU.attributes)
+             }
+             qU.primitives.push(yU), this._extensionsPostExportMeshPrimitive(yU)
+           }
+         if (kU) {
+ ... (5 more added lines; see GitHub link above)
```

#### 153. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L9630-L9671` → after: `L10516-L10529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R10516) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L10516-L10529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L10516-L10529) · [Before (L9630-L9671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L9630-L9671)

```diff
- 
-     function Oc(VV) {
-       let {
-         kind: XV,
-         icon: PV,
-         label: tV,
-         number: pV,
-         preview: fV,
-         note: IV,
-         tone: SV = null,
-         share: gV,
-         onExplain: jV
-       } = VV;
-       return (0, Sf.jsxs)("button", {
-         type: "button",
-         className: gp()("NxLane", XV, {
- ... (26 more removed lines; see GitHub link above)
+     zq._ExtensionNames = new Array, zq._ExtensionFactories = {}, zq._ExtensionOrders = {};
+     class vq {
+       static async GLTFAsync(UU, oU, yU) {
+         yU && yU.exportWithoutWaitingForScene || await UU.whenReadyAsync();
+         const qU = new zq(UU, yU),
+           RU = await qU.generateGLTFAsync(oU.replace(/\.[^/.]+$/, ""));
+         return qU.dispose(), RU
+       }
+       static async GLBAsync(UU, oU, yU) {
+         yU && yU.exportWithoutWaitingForScene || await UU.whenReadyAsync();
+         const qU = new zq(UU, yU),
+           RU = await qU.generateGLBAsync(oU.replace(/\.[^/.]+$/, ""));
+         return qU.dispose(), RU
+       }
```

#### 154. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L9674-L9687` → after: `L10533-L10536`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R10533) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L10533-L10536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L10533-L10536) · [Before (L9674-L9687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L9674-L9687)

```diff
-     function Fc(VV) {
-       let {
-         kind: XV,
-         step: PV,
-         short: tV,
-         planned: pV
-       } = VV;
-       return (0, Sf.jsx)("i", {
-         className: gp()("NxPipe", XV, `Step${PV}`, {
-           Short: tV,
-           Planned: pV
-         }),
-         "aria-hidden": "true"
-       })
+     function gq(UU, oU) {
+       const yU = new Float32Array(3 * oU);
+       for (let qU = 0; qU < oU; qU++) yU[3 * qU + 0] = UU[4 * qU + 0], yU[3 * qU + 1] = UU[4 * qU + 1], yU[3 * qU + 2] = UU[4 * qU + 2];
+       return yU
```

#### 155. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L9689-L9708` → after: `L10538-L10564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R10538) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L10538-L10564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L10538-L10564) · [Before (L9689-L9708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L9689-L9708)

```diff
- 
-     function Kc(VV) {
-       let {
-         max: XV,
-         bands: PV,
-         ticks: tV,
-         now: pV,
-         settle: fV,
-         settleTone: IV,
-         onExplain: SV
-       } = VV;
-       const gV = VV => Math.max(0, Math.min(XV, VV)) / XV * 100 + "%";
-       let jV = 0;
-       return (0, Sf.jsxs)("button", {
-         type: "button",
-         className: "NxGauge",
- ... (4 more removed lines; see GitHub link above)
+     class Lq {
+       constructor(UU) {
+         this.name = tq, this.enabled = !0, this.required = !1, this._instanceColorWarned = !1, this._wasUsed = !1, this._exporter = UU
+       }
+       dispose() {}
+       get wasUsed() {
+         return this._wasUsed
+       }
+       async postExportNodeAsync(UU, oU, yU, qU, RU, DU) {
+         return await new Promise((UU => {
+           if (oU && yU instanceof aq.b && yU.hasThinInstances && this._exporter) {
+             this._wasUsed = !0;
+             const UU = tU.q.Zero(),
+               qU = tU.h.Identity(),
+               VU = tU.q.One(),
+               kU = yU.thinInstanceGetWorldMatrices(),
+ ... (11 more added lines; see GitHub link above)
```

#### 156. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L9710-L9711` → after: `L10566`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R10566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L10566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L10566) · [Before (L9710-L9711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L9710-L9711)

```diff
-               bottom: gV(jV),
-               height: `calc(${gV(VV.upTo)} - ${gV(jV)})`
+               attributes: {}
```

#### 157. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L9713-L9720` → after: `L10568-L10573`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R10568) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L10568-L10573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L10568-L10573) · [Before (L9713-L9720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L9713-L9720)

```diff
-             return jV = VV.upTo, (0, Sf.jsx)("i", {
-               className: gp()("NxGaugeBand", VV.kind),
-               style: XV
-             }, VV.kind)
-           })), null !== pV && (0, Sf.jsx)("i", {
-             className: "NxGaugeNow",
-             style: {
-               bottom: gV(pV)
+             TU && (KU.attributes.TRANSLATION = this._buildAccessor(pU, "VEC3", yU.cyU, DU)), hU && (KU.attributes.ROTATION = this._buildAccessor(mU, "VEC4", yU.cyU, DU)), PU && (KU.attributes.SCALE = this._buildAccessor(CU, "VEC3", yU.cyU, DU));
+             let FU = yU._userThinInstanceBuffersStorage?.data?.instanceColor;
+             if (FU) {
+               const UU = yU.cyU,
+                 oU = "VEC3";
+               yU.hasVertexAlpha && FU.length === 4 * UU ? (this._instanceColorWarned || (GU.d.Warn("EXT_mesh_gpu_instancing: Exporting instance colors as RGB, alpha channel of instance color is not exported"), this._instanceColorWarned = !0), FU = gq(FU, UU)) : FU.length === 4 *  … [truncated]
```

#### 158. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L9722-L9768` → after: `L10575`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R10575) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L10575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L10575) · [Before (L9722-L9768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L9722-L9768)

```diff
-           }), void 0 !== fV && null !== fV && (0, Sf.jsx)("i", {
-             className: gp()("NxGaugeSettle", {
-               Bad: "bad" === IV
-             }),
-             style: {
-               bottom: gV(fV)
-             }
-           })]
-         }), (0, Sf.jsx)("span", {
-           className: "NxGaugeTicks",
-           children: tV.map((VV => (0, Sf.jsx)("small", {
-             style: {
-               bottom: gV(VV)
-             },
-             children: VV
-           }, VV)))
- ... (31 more removed lines; see GitHub link above)
+             oU.extensions = oU.extensions || {}, oU.extensions[tq] = KU
```

#### 159. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L9771-L9776` → after: `L10578-L10583`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R10578) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L10578-L10583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L10578-L10583) · [Before (L9771-L9776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L9771-L9776)

```diff
-         }), [SV, VV]);
-       return {
-         explained: XV,
-         hinting: pV,
-         explain: SV,
-         explainOnce: gV
+         }))
+       }
+       _buildAccessor(UU, oU, yU, qU) {
+         const RU = qU.createBufferView(UU),
+           DU = qU.createAccessor(RU, oU, 5126, yU);
+         return this._exporter._accessors.push(DU), this._exporter._accessors.length - 1
```

#### 160. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L9780-L9793` → after: `L10588-L10589`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R10588) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L10588-L10589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L10588-L10589) · [Before (L9780-L9793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L9780-L9793)

```diff
-     function Wc(VV) {
-       let {
-         text: XV,
-         tone: PV,
-         explained: tV
-       } = VV;
-       return (0, Sf.jsxs)("p", {
-         className: gp()("NxStatus", null === tV ? PV : "Explain"),
-         "aria-live": "polite",
-         children: [null !== tV && (0, Sf.jsx)("b", {
-           className: "NxStatusWhy",
-           children: "?"
-         }), null !== tV && void 0 !== tV ? tV : XV]
-       })
+     function Bq() {
+       Iq || (Iq = !0, zq.RegisterExtension(tq, (UU => new Lq(UU))))
```

#### 161. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L9795` → after: `L10591-L10593`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R10591) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L10591-L10593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L10591-L10593) · [Before (L9795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L9795)

```diff
-     const dc = [null, "Fuel Rod", "Graphite Block", "Coolant Channel"];
+     yU(43862);
+     Bq();
+     var jq = yU(56294);
```

#### 162. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L9797-L9799` → after: `L10595-L10637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R10595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L10595-L10637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L10595-L10637) · [Before (L9797-L9799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L9797-L9799)

```diff
-     function ac(VV, XV) {
-       const PV = Number(VV[XV]);
-       return 1 === PV || 2 === PV || 3 === PV ? PV : 0
+     function Sq(UU, oU, yU, qU) {
+       const RU = UU;
+       let DU = null,
+         VU = null,
+         kU = null,
+         MU = null;
+       const ZU = {},
+         nU = oU.find((UU => "POSITION" === UU.dracoName));
+       if (!nU) throw new Error("Draco: Missing position attribute for encoding.");
+       if (!yU) {
+         const UU = nU.data.length / nU.size;
+         yU = new(UU > 65535 ? Uint32Array : Uint16Array)(UU);
+         for (let oU = 0; oU < UU; oU++) yU[oU] = oU
+       }
+       try {
+         DU = new RU.Encoder, VU = new RU.MeshBuilder, kU = new RU.Mesh, VU.AddFacesToMesh(kU, yU.length / 3, yU);
+ ... (27 more added lines; see GitHub link above)
```

#### 163. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L9802-L9806` → after: `L10640-L10727`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R10640) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L10640-L10727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L10640-L10727) · [Before (L9802-L9806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L9802-L9806)

```diff
-     function ic(VV) {
-       return !!Xg("reactor", VV.baf2RxNeed) || void 0 !== VV.baf2RxLayout && VV.baf2RxNeed.some((VV => {
-         let [XV, PV] = VV;
-         return PV > 0 && dc.includes(XV)
-       }))
+     function dq() {
+       let UU;
+       onmessage = oU => {
+         const yU = oU.data;
+         switch (yU.id) {
+           case "init": {
+             yU.url && importScripts(yU.url);
+             const oU = yU.wasmBinary ? {
+               wasmBinary: yU.wasmBinary
+             } : {};
+             UU = DracoEncoderModule(oU), postMessage({
+               id: "initDone"
+             });
+             break
+           }
+           case "encodeMesh":
+ ... (72 more added lines; see GitHub link above)
```

#### 164. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L9810-L9829` → after: `L10730-L10741`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R10730) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L10730-L10741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L10730-L10741) · [Before (L9810-L9829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L9810-L9829)

```diff
-     function uc(VV) {
-       let {
-         status: XV,
-         store: PV,
-         busy: tV
-       } = VV;
-       const {
-         t: pV
-       } = (0, bp.F)();
-       return function(VV) {
-         return 0 !== (VV.baf2RxFlags & vV) && (!VV.baf2RxFormed || void 0 !== VV.baf2RxLayout)
-       }(XV) ? (0, Sf.jsx)(II.k, {
-         disabled: !ic(XV) || tV,
-         onClick: () => {
-           PV.tap("fill", (() => {
-             PV.send("fill")
- ... (4 more removed lines; see GitHub link above)
+     function Xq() {
+       const UU = UU => !!UU && "object" === typeof UU;
+       for (var oU = arguments.length, yU = new Array(oU), qU = 0; qU < oU; qU++) yU[qU] = arguments[qU];
+       return yU.reduce(((oU, yU) => {
+         const qU = Object.keys(yU);
+         for (const RU of qU) {
+           const qU = oU[RU],
+             DU = yU[RU];
+           Array.isArray(qU) && Array.isArray(DU) ? oU[RU] = qU.concat(DU) : UU(qU) && UU(DU) ? oU[RU] = Xq(qU, DU) : oU[RU] = DU
+         }
+         return oU
+       }), {})
```

#### 165. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L9833-L9851` → after: `L10745-L10776`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R10745) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L10745-L10776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L10745-L10776) · [Before (L9833-L9851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L9833-L9851)

```diff
-       let {
-         status: XV,
-         store: PV,
-         readOnly: pV,
-         bare: fV = !1
-       } = VV;
-       const {
-         t: IV
-       } = (0, bp.F)(), SV = XV.baf2RxLayout, [gV, jV, ZV] = XV.baf2RxDims, cV = (0, tV.useMemo)((() => {
-         if (void 0 === SV) return 0;
-         const VV = Uint8Array.from(SV, ((VV, XV) => ac(SV, XV)));
-         return aS([gV - 2, jV - 2, ZV - 2], VV).max
-       }), [SV, gV, jV, ZV]);
-       return void 0 === SV ? null : (0, Sf.jsxs)("div", {
-         className: "Baf2RxRow",
-         children: [!fV && (0, Sf.jsx)("span", {
- ... (3 more removed lines; see GitHub link above)
+       return UU === gU.n.PositionKind ? "POSITION" : UU === gU.n.NormalKind ? "NORMAL" : UU === gU.n.ColorKind ? "COLOR" : UU.startsWith(gU.n.UVKind) ? "TEX_COORD" : "GENERIC"
+     }
+     const Wq = {
+       decodeSpeed: 5,
+       encodeSpeed: 5,
+       method: "MESH_EDGEBREAKER_ENCODING",
+       quantizationBits: {
+         POSITION: 14,
+         NORMAL: 10,
+         COLOR: 8,
+         TEX_COORD: 12,
+         GENERIC: 12
+       }
+     };
+     class cq extends uq {
+       static get DefaultAvailable() {
+ ... (16 more added lines; see GitHub link above)
```

#### 166. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L9853-L9859` → after: `L10778-L10842`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R10778) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L10778-L10842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L10778-L10842) · [Before (L9853-L9859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L9853-L9859)

```diff
-         }), !pV && (0, Sf.jsx)(II.d, {
-           onClick: () => {
-             PV.send("layout", 0)
-           },
-           children: IV(`${zc}rxLayoutHide`)
-         })]
-       })
+         }
+       }
+       _getWorkerContent() {
+         return `${Sq}(${dq})()`
+       }
+       constructor() {
+         super(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : cq.DefaultConfiguration)
+       }
+       async _encodeAsync(UU, oU, yU) {
+         const qU = yU ? Xq(Wq, yU) : Wq;
+         if (this._workerPoolPromise) {
+           const yU = await this._workerPoolPromise;
+           return await new Promise(((RU, DU) => {
+             yU.push(((yU, VU) => {
+               const kU = UU => {
+                   yU.removeEventListener("error", kU), yU.removeEventListener("message", MU), DU(UU), VU()
+ ... (49 more added lines; see GitHub link above)
```

#### 167. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L9861-L9881` → after: `L10844-L10867`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R10844) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L10844-L10867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L10844-L10867) · [Before (L9861-L9881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L9861-L9881)

```diff
-     const Dc = "buildAFactory2Game:",
-       Bc = {
-         off: {
-           colour: "#6b717c",
-           rows: ["........", "........", ".oo..oo.", "........", "........", "..oooo..", "........", "........"]
-         },
-         calm: {
-           colour: "#5aa9ff",
-           rows: ["........", ".oo..oo.", ".oo..oo.", "........", ".o....o.", "..oooo..", "........", "........"]
-         },
-         warm: {
-           colour: "#ffb020",
-           rows: ["........", ".oo..oo.", ".oo..oo.", "........", "........", ".oooooo.", "........", "........"]
-         },
-         hot: {
-           colour: "#ff7a2b",
- ... (5 more removed lines; see GitHub link above)
+     cq.DefaultConfiguration = {
+       wasmUrl: `${Oo.m._DefaultCdnUrl}/draco_encoder_wasm_wrapper.js`,
+       wasmBinaryUrl: `${Oo.m._DefaultCdnUrl}/draco_encoder.wasm`,
+       fallbackUrl: `${Oo.m._DefaultCdnUrl}/draco_encoder.js`
+     }, cq._Default = null;
+     const iq = "KHR_draco_mesh_compression";
+     class fq {
+       get wasUsed() {
+         return this._wasUsed
+       }
+       constructor(UU) {
+         this.name = iq, this.required = !0, this._bufferViewsUsed = new Set, this._accessorsUsed = new Set, this._encodePromises = [], this._wasUsed = !1, this.enabled = "Draco" === UU.options.meshCompressionMethod && cq.DefaultAvailable
+       }
+       dispose() {}
+       postExportMeshPrimitive(UU, oU, yU) {
+         if (!this.enabled) return;
+ ... (8 more added lines; see GitHub link above)
```

#### 168. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L9883-L9917` → after: `L10869-L10905`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R10869) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L10869-L10905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L10869-L10905) · [Before (L9883-L9917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L9883-L9917)

```diff
-       };
- 
-     function Qc(VV) {
-       let {
-         id: XV,
-         title: PV,
-         body: tV,
-         bodyParams: pV,
-         yes: fV,
-         cancel: IV,
-         confirm: SV
-       } = VV;
-       const {
-         t: gV
-       } = (0, bp.F)();
-       return (0, Sf.jsxs)("div", {
- ... (19 more removed lines; see GitHub link above)
+         const VU = [];
+         for (const [nU, TU] of Object.entries(UU.attributes)) {
+           const UU = yU[TU],
+             DU = oU.getBufferView(UU),
+             MU = jy(UU.type),
+             ZU = (0, by.p)(oU.getData(DU), MU, UU.componentType, UU.byteOffset || 0, DU.byteStride || (0, by.l)(UU.componentType) * MU, UU.count, !0);
+           VU.push({
+             kind: nU,
+             dracoName: (kU = nU, "POSITION" === kU ? "POSITION" : "NORMAL" === kU ? "NORMAL" : kU.startsWith("COLOR") ? "COLOR" : kU.startsWith("TEXCOORD") ? "TEX_COORD" : "GENERIC"),
+             size: jy(UU.type),
+             data: ZU
+           }), qU.push(DU), RU.push(UU)
+         }
+         var kU;
+         const MU = {
+             method: UU.targets ? "MESH_SEQUENTIAL_ENCODING" : "MESH_EDGEBREAKER_ENCODING"
+ ... (21 more added lines; see GitHub link above)
```

#### 169. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L9920-L9924` → after: `L10909-L10910`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R10909) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L10909-L10910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L10909-L10910) · [Before (L9920-L9924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L9920-L9924)

```diff
-     function oc(VV) {
-       const [XV, PV] = (0, tV.useState)((() => VV.get()));
-       return (0, tV.useEffect)((() => (PV(VV.get()), VV.subscribe((() => {
-         PV(VV.get())
-       })))), [VV]), XV
+     function oR() {
+       UR || (UR = !0, zq.RegisterExtension(iq, (UU => new fq(UU))))
```

#### 170. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L9926-L9974` → after: `L10912-L10984`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R10912) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L10912-L10984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L10912-L10984) · [Before (L9926-L9974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L9926-L9974)

```diff
- 
-     function hc(VV) {
-       let {
-         kind: XV,
-         cap: PV,
-         busy: pV = !1,
-         whyNot: fV = null,
-         apart: IV
-       } = VV;
-       const {
-         t: SV
-       } = (0, bp.F)(), [gV, jV] = (0, tV.useState)(!1), ZV = null !== fV, cV = (0, tV.useRef)(null);
-       if ((0, tV.useEffect)((() => {
-           ZV && jV(!1)
-         }), [ZV]), (0, tV.useLayoutEffect)((() => {
-           var VV;
- ... (33 more removed lines; see GitHub link above)
+     oR();
+     var yR = yU(56012);
+     const qR = "KHR_lights_punctual",
+       RR = {
+         name: "",
+         color: [1, 1, 1],
+         intensity: 1,
+         range: Number.MAX_VALUE
+       },
+       DR = {
+         innerConeAngle: 0,
+         outerConeAngle: Math.PI / 4
+       },
+       VR = tU.q.Backward();
+     class kR {
+       constructor(UU) {
+ ... (57 more added lines; see GitHub link above)
```

#### 171. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L9977-L10011` → after: `L10988-L11019`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R10988) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L10988-L11019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L10988-L11019) · [Before (L9977-L10011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L9977-L10011)

```diff
-     function qc(VV) {
-       let {
-         mood: XV,
-         big: PV
-       } = VV;
-       const tV = Bc[XV],
-         pV = [];
-       return tV.rows.forEach(((VV, XV) => {
-         for (let PV = 0; PV < VV.length; PV++) "." !== VV[PV] && pV.push((0, Sf.jsx)("rect", {
-           x: PV + 1,
-           y: XV + 1,
-           width: 1,
-           height: 1,
-           fill: "w" === VV[PV] ? "#8fd3ff" : tV.colour
-         }, `${PV},${XV}`))
-       })), (0, Sf.jsxs)("svg", {
- ... (19 more removed lines; see GitHub link above)
+     function ZR() {
+       MR || (MR = !0, zq.RegisterExtension(qR, (UU => new kR(UU))))
+     }
+     ZR();
+     const nR = "KHR_interactivity";
+     class TR {
+       constructor(UU) {
+         this._exporter = UU, this.name = nR, this.enabled = !!UU.options.khrInteractivity, this.required = UU.options.khrInteractivity?.required ?? !1
+       }
+       dispose() {
+         this._exporter = null
+       }
+       get wasUsed() {
+         return this.enabled
+       }
+       onExporting() {
+ ... (16 more added lines; see GitHub link above)
```

#### 172. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L10014-L10015` → after: `L11023-L11091`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R11023) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L11023-L11091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L11023-L11091) · [Before (L10014-L10015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L10014-L10015)

```diff
-     function Gc(VV) {
-       return Pf(VV, "+").replace("+", "")
+     function PR() {
+       hR || (hR = !0, zq.RegisterExtension(nR, (UU => new TR(UU)), 200))
+     }
+     PR();
+     const pR = "EXT_lights_area",
+       mR = {
+         name: "",
+         color: [1, 1, 1],
+         intensity: 1,
+         size: 1
+       },
+       CR = {
+         aspect: 1
+       },
+       wR = tU.q.Backward();
+     class KR {
+ ... (53 more added lines; see GitHub link above)
```

#### 173. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L10018-L10081` → after: `L11095-L11184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R11095) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L11095-L11184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L11095-L11184) · [Before (L10018-L10081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L10018-L10081)

```diff
-     function Jc(VV) {
-       let {
-         kind: XV,
-         dims: PV,
-         cap: tV,
-         disabled: pV,
-         compact: fV,
-         resize: IV
-       } = VV;
-       const {
-         t: SV
-       } = (0, bp.F)(), {
-         min: gV,
-         max: jV
-       } = rP(XV), ZV = Math.min(tV, jV), cV = [`${Dc}rxWide`, `${Dc}rxTall`, `${Dc}rxDeep`], bV = {
-         w: String(PV[0]),
- ... (48 more removed lines; see GitHub link above)
+     function eR() {
+       FR || (FR = !0, zq.RegisterExtension(pR, (UU => new KR(UU))))
+     }
+     eR();
+     const lR = "KHR_materials_anisotropy";
+     class sR {
+       constructor(UU) {
+         this.name = lR, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._anisoTexturesMap = {}, this._exporter = UU
+       }
+       dispose() {}
+       get wasUsed() {
+         return this._wasUsed
+       }
+       async postExportMaterialAdditionalTexturesAsync(UU, oU, yU) {
+         const qU = [];
+         if (yU instanceof ro) {
+ ... (74 more added lines; see GitHub link above)
```

#### 174. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L10084-L10108` → after: `L11188-L11189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R11188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L11188-L11189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L11188-L11189) · [Before (L10084-L10108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L10084-L10108)

```diff
-     function Nc(VV) {
-       let {
-         on: XV,
-         label: PV,
-         disabled: tV,
-         locked: pV,
-         pending: fV,
-         toggle: IV
-       } = VV;
-       return (0, Sf.jsxs)("button", {
-         type: "button",
-         role: "switch",
-         "aria-checked": XV,
-         disabled: tV,
-         "aria-disabled": pV || void 0,
-         className: gp()("Baf2RxSwitch", {
- ... (9 more removed lines; see GitHub link above)
+     function aR() {
+       rR || (rR = !0, zq.RegisterExtension(lR, (UU => new sR(UU))))
```

#### 175. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L10110-L10111` → after: `L11191-L11192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R11191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L11191-L11192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L11191-L11192) · [Before (L10110-L10111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L10110-L10111)

```diff
-     const Rc = "buildAFactory2Game:",
-       Mc = .95;
+     aR();
+     const OR = "KHR_materials_clearcoat";
```

#### 176. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L10114` → after: `L11195-L11196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R11195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L11195-L11196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L11195-L11196) · [Before (L10114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L10114)

```diff
-       return 0 !== (VV.baf2RxFlags & XV)
+       const yU = new QU.f(oU.name, oU.iW());
+       return yU._texture = UU, yU.coordinatesIndex = oU.coordinatesIndex, oU instanceof QU.f && (yU.uOffset = oU.uOffset, yU.vOffset = oU.vOffset, yU.uScale = oU.uScale, yU.vScale = oU.vScale, yU.wAng = oU.wAng), yU.wrapU = oU.wrapU, yU.wrapV = oU.wrapV, yU
```

#### 177. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L10116-L10140` → after: `L11198-L11200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R11198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L11198-L11200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L11198-L11200) · [Before (L10116-L10140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L10116-L10140)

```diff
- 
-     function yc(VV) {
-       return "cryo" === VV ? fX.n : fX.p
-     }
- 
-     function xc(VV) {
-       var XV, PV, tV, pV, fV, IV, SV, gV, jV;
-       return VV.baf2RxCryo ? {
-         Fk: "cryo",
-         usePerS: null !== (pV = VV.baf2RxCryoUse) && void 0 !== pV ? pV : 0,
-         needPerS: null !== (fV = VV.baf2RxCryoNeed) && void 0 !== fV ? fV : 0,
-         inPerS: null !== (IV = VV.baf2RxCryoIn) && void 0 !== IV ? IV : 0,
-         stored: null !== (SV = VV.baf2RxCryoStored) && void 0 !== SV ? SV : 0,
-         makersShort: null !== (gV = VV.baf2RxMixersShort) && void 0 !== gV ? gV : 0,
-         waterBeside: null !== (jV = VV.baf2RxWaterUse) && void 0 !== jV ? jV : 0,
-         pct: VV.baf2RxWater
- ... (9 more removed lines; see GitHub link above)
+     class GR {
+       constructor(UU) {
+         this.name = OR, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._mergedTexturesMap = {}, this._cachedInternalTexturesMap = {}, this._exporter = UU
```

#### 178. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L10142-L10198` → after: `L11202-L11275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R11202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L11202-L11275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L11202-L11275) · [Before (L10142-L10198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L10142-L10198)

```diff
-     }
- 
-     function Hc(VV) {
-       const XV = "running" === VV.baf2RxState || "idle" === VV.baf2RxState;
-       return VV.baf2RxFormed && VV.baf2RxTarget !== VV.baf2RxThrottle && XV ? mc(VV, VV.baf2RxTarget) : null
-     }
- 
-     function mc(VV, XV) {
-       const [PV, tV, pV, , , , fV, , IV] = VV.baf2RxStats, SV = Ac(VV, zV), gV = xc(VV), jV = gV.pct / 100, {
-         gen: ZV,
-         out: cV,
-         load: bV
-       } = function(VV, XV, PV, tV) {
-         const pV = PV ? ES : 1,
-           fV = Math.min(VV.fuelHeat * pV * Math.max(0, Math.min(1, XV)), VV.size * pV);
-         return {
- ... (41 more removed lines; see GitHub link above)
+       dispose() {
+         for (const UU of Object.keys(this._mergedTexturesMap)) {
+           this._mergedTexturesMap[UU].dispose()
+         }
+         this._mergedTexturesMap = {};
+         for (const UU of Object.keys(this._cachedInternalTexturesMap)) {
+           this._cachedInternalTexturesMap[UU].dispose()
+         }
+         this._cachedInternalTexturesMap = {}
+       }
+       get wasUsed() {
+         return this._wasUsed
+       }
+       async postExportMaterialAdditionalTexturesAsync(UU, oU, yU) {
+         const qU = [];
+         if (yU instanceof ro) {
+ ... (58 more added lines; see GitHub link above)
```

#### 179. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L10202-L10203` → after: `L11280-L11281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R11280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L11280-L11281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L11280-L11281) · [Before (L10202-L10203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L10202-L10203)

```diff
-     function Vb(VV) {
-       return VV.baf2RxThrottle <= 0 && "running" !== VV.baf2RxState ? 0 : mc(VV, VV.baf2RxTarget).pelletsPerMin / 60
+     function QR() {
+       YR || (YR = !0, zq.RegisterExtension(OR, (UU => new GR(UU))))
```

#### 180. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L10206-L10209` → after: `L11286-L11289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R11286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L11286-L11289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L11286-L11289) · [Before (L10206-L10209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L10206-L10209)

```diff
-     function Xb(VV, XV) {
-       if (VV <= 0 || XV <= 0) return 0;
-       const PV = VV / XV;
-       return PV < .25 ? 1 : PV < .5 ? 2 : PV < .8 ? 3 : 4
+     function HR(UU) {
+       const oU = UU.coatRoughnessAnisotropyTexture,
+         yU = UU.geometryCoatTangentTexture;
+       return `${oU&&oU.getInternalTexture()?oU.getInternalTexture().uniqueId:"NoStrength"}_${yU&&yU.getInternalTexture()?yU.getInternalTexture().uniqueId:"NoTangent"}`
```

#### 181. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L10213-L10215` → after: `L11293-L11294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R11293) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L11293-L11294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L11293-L11294) · [Before (L10213-L10215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L10213-L10215)

```diff
-       const PV = {};
-       for (const [tV, pV] of Object.entries(XV.params)) PV[tV] = "time" === tV ? ff(VV, pV) : "amount" === tV ? gg(pV) : String(Math.round(pV));
-       return VV(XV.key, PV)
+       const yU = new QU.f(oU.name, oU.iW());
+       return yU._texture = UU, yU.coordinatesIndex = oU.coordinatesIndex, oU instanceof QU.f && (yU.uOffset = oU.uOffset, yU.vOffset = oU.vOffset, yU.uScale = oU.uScale, yU.vScale = oU.vScale, yU.wAng = oU.wAng), yU.wrapU = oU.wrapU, yU.wrapV = oU.wrapV, yU
```

#### 182. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L10217-L10222` → after: `L11296-L11430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R11296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L11296-L11430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L11296-L11430) · [Before (L10217-L10222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L10217-L10222)

```diff
- 
-     function tb(VV, XV) {
-       return {
-         key: `${Rc}${VV}`,
-         params: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
-         tone: XV
+     class xR {
+       constructor(UU) {
+         this.name = AR, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._mergedTexturesMap = {}, this._cachedInternalTexturesMap = {}, this._exporter = UU
+       }
+       dispose() {
+         for (const UU of Object.keys(this._mergedTexturesMap)) {
+           this._mergedTexturesMap[UU].dispose()
+         }
+         this._mergedTexturesMap = {};
+         for (const UU of Object.keys(this._cachedInternalTexturesMap)) {
+           this._cachedInternalTexturesMap[UU].dispose()
+         }
+         this._cachedInternalTexturesMap = {}
+       }
+       get wasUsed() {
+         return this._wasUsed
+ ... (119 more added lines; see GitHub link above)
```

#### 183. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L10226-L10286` → after: `L11435-L11655`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R11435) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L11435-L11655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L11435-L11655) · [Before (L10226-L10286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L10226-L10286)

```diff
-     function pb(VV) {
-       var XV;
-       const PV = Ac(VV, zV),
-         tV = "running" === VV.baf2RxState,
-         pV = yS(VV),
-         fV = VV.baf2RxHeat;
-       var IV;
-       if (tV && fV > CS) return {
-         key: null !== (IV = pV.fix) && void 0 !== IV ? IV : `${Rc}rxFix_tooHot`,
-         params: {},
-         tone: "bad"
-       };
-       const SV = tV ? mc(VV, VV.baf2RxTarget).coolantSecs : null,
-         gV = "cryo" === xc(VV).Fk;
-       if (null !== SV && SV >= 1 && SV <= 30) return tb(gV ? "rxWarnCryo" : "rxWarnWater", "bad");
-       const jV = rS(dS(...VV.baf2RxDims)).waste,
- ... (45 more removed lines; see GitHub link above)
+     function zR() {
+       NR || (NR = !0, zq.RegisterExtension(AR, (UU => new xR(UU))))
+     }
+     zR();
+     let vR = (() => {
+       var UU, oU, yU, qU, RU, VU, kU, MU, ZU, nU, TU, hU, PU, pU, mU, CU, wU, KU, FU, eU, lU, sU, rU, aU, GU, YU, QU, AU, HU, bU, NU, zU, vU, tU, gU, LU, IU, BU, jU, SU, uU, XU, EU, WU, cU, iU, fU, Uo, oo, yo, qo, Ro, Do, Vo, ko, Mo, Zo, no, To, ho, Po, po, mo, Co, wo, Ko, Fo;
+       let eo, so, Oo, Jo, Go, Yo, Qo, Ao, Ho, bo, xo, No, zo, vo, to, go, Lo, Io, Bo, jo, So, uo, Xo, Eo, Wo, co, io, fo, Uy, oy, yy, qy, Ry, Dy, Vy, ky, My, Zy, ny, Ty, hy, Py, py, my, Cy, wy, Ky, Fy, ey, ly, sy, ry, ay, Oy, Jy, Gy, Yy, Qy, Ay, Hy, by, xy, Ny, zy, vy, ty, gy, Ly … [truncated]
+         By = [],
+         jy = [],
+         Sy = [],
+         dy = [],
+         uy = [],
+         Xy = [],
+         Ey = [],
+         Wy = [],
+         cy = [],
+ ... (205 more added lines; see GitHub link above)
```

#### 184. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L10288-L10380` → after: `L11657-L11658`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R11657) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L11657-L11658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L11657-L11658) · [Before (L10288-L10380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L10288-L10380)

```diff
-         return tb(nV ? "rxCryoShortPipe" : "rxWaterShortPipe", "warn", {
-           pct: XV
-         })
-       }
-       const sV = function(VV) {
-         const [XV, PV, tV] = VV.baf2RxStats, pV = xc(VV), fV = JS({
-           fuelHeat: XV,
-           cooling: PV,
-           size: tV
-         }, "cryo" === pV.Fk ? fX.f : 1, !0);
-         return Math.max(0, fV * yc(pV.Fk) - pV.inPerS)
-       }(VV);
-       if (PV && sV > 0) return tb("cryo" === bV.Fk ? "rxOdShortCryo" : "rxOdShortWater", "warn", {
-         rate: Math.ceil(sV)
-       });
-       if (fV >= oS) return tb("rxHotLine", "warn");
- ... (77 more removed lines; see GitHub link above)
+         set emissiveTexture(UU) {
+           (0, OU.c)(this, mU, UU, "f")
```

#### 185. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L10382-L10386` → after: `L11660-L11661`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R11660) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L11660-L11661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L11660-L11661) · [Before (L10382-L10386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L10382-L10386)

```diff
-       }
-       return VV === uS ? {
-         key: `${Rc}rxWhy_channel`,
-         params: {
-           amount: String(nS)
+         get reflectivityTexture() {
+           return (0, OU.b)(this, CU, "f")
```

#### 186. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L10388-L10424` → after: `L11663-L11664`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R11663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L11663-L11664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L11663-L11664) · [Before (L10388-L10424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L10388-L10424)

```diff
-       } : VV === vS ? {
-         key: `${Rc}rxWhy_deadChannel`,
-         params: {}
-       } : VV === DS ? {
-         key: `${Rc}rxWhy_graphite`,
-         params: {}
-       } : {
-         key: `${Rc}rxWhy_core`,
-         params: {}
-       }
-     }
-     const gb = "buildAFactory2Game:";
- 
-     function jb(VV, XV) {
-       return 0 !== (VV.baf2RxFlags & XV)
-     }
- ... (21 more removed lines; see GitHub link above)
+         set reflectivityTexture(UU) {
+           (0, OU.c)(this, CU, UU, "f")
```

#### 187. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L10426-L10955` → after: `L11666-L11667`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R11666) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L11666-L11667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L11666-L11667) · [Before (L10426-L10955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L10426-L10955)

```diff
-       }(tV), ZV = null === (cV = mc(XV, 100).hotAbove) ? {
-         amber: 100,
-         red: 100
-       } : {
-         amber: Math.max(0, cV - 10),
-         red: cV
-       };
-       var cV;
-       return (0, Sf.jsxs)("div", {
-         className: gp()("Baf2RxThrottle", {
-           Off: IV
-         }),
-         onClick: () => {
-           IV && pV(`${gb}rxWhy_startFirst`)
-         },
-         children: [(0, Sf.jsx)("span", {
- ... (514 more removed lines; see GitHub link above)
+         get metallicTexture() {
+           return (0, OU.b)(this, wU, "f")
```

#### 188. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L10957-L11230` → after: `L11669-L11670`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R11669) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L11669-L11670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L11669-L11670) · [Before (L10957-L11230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L10957-L11230)

```diff
-       return (0, Sf.jsxs)("div", {
-         className: "Baf2RxMap",
-         children: [(0, Sf.jsx)("svg", {
-           className: gp()("Baf2RxMapGrid", {
-             Melted: IV
-           }),
-           viewBox: `0 0 ${Math.max(1,jV)} ${Math.max(1,cV)}`,
-           shapeRendering: "crispEdges",
-           role: "img",
-           "aria-label": gV(`${nb}rxWhy_core`),
-           onClick: () => {
-             SV(`${nb}rxWhy_core`, {})
-           },
-           children: kV
-         }), ZV > 1 && (0, Sf.jsxs)("div", {
-           className: "Baf2RxLayers",
- ... (258 more removed lines; see GitHub link above)
+         set metallicTexture(UU) {
+           (0, OU.c)(this, wU, UU, "f")
```

#### 189. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L11232-L11637` → after: `L11672-L11829`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R11672) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L11672-L11829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L11672-L11829) · [Before (L11232-L11637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L11232-L11637)

```diff
-         return {
-           kind: pV ? "Cryo" : "Water",
-           label: XV(pV ? `${Ub}rxCryo` : `${Ub}rxWater`),
-           number: `${Gc(tV.usePerS)}/s`,
-           preview: PV ? `${Gc(PV.coolPerS)}/s` : null,
-           note: IV,
-           tone: "noWater" === VV.baf2RxState ? "danger" : SV ? "warn" : (gV = tV.pct, jV = fV, gV < 100 ? "danger" : null === jV ? null : jV < 300 ? "danger" : "warn"),
-           share: tV.pct / 100,
-           why: pV ? `${Ub}rxWhy_cryo` : `${Ub}rxWhy_water`,
-           short: tV.pct < 100
-         };
-         var gV, jV
-       }(fV, pV, tV), bV = Pg(fV, IV.waste, SV), kV = Fb(fV, pV), LV = mc(fV, fV.baf2RxTarget), TV = jV && Math.abs(LV.settle - fV.baf2RxHeat) >= 3, wV = tV ? tV.pelletsPerMin / 60 : null;
-       return (0, Sf.jsxs)("div", {
-         className: "Baf2RxFlow",
-         children: [(0, Sf.jsxs)("div", {
- ... (390 more removed lines; see GitHub link above)
+         get metallic() {
+           return (0, OU.b)(this, KU, "f")
+         }
+         set metallic(UU) {
+           (0, OU.c)(this, KU, UU, "f")
+         }
+         get roughness() {
+           return (0, OU.b)(this, FU, "f")
+         }
+         set roughness(UU) {
+           (0, OU.c)(this, FU, UU, "f")
+         }
+         get metallicF0Factor() {
+           return (0, OU.b)(this, eU, "f")
+         }
+         set metallicF0Factor(UU) {
+ ... (142 more added lines; see GitHub link above)
```

#### 190. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L11639-L11805` → after: `L11831-L11832`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R11831) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L11831-L11832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L11831-L11832) · [Before (L11639-L11805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L11639-L11805)

```diff
-       }
-     }
- 
-     function zb(VV) {
-       let {
-         requests: XV,
-         store: PV,
-         power: pV,
-         water: fV,
-         reactor: IV,
-         battery: SV,
-         collider: gV,
-         terminal: jV,
-         quests: ZV,
-         tutorial: cV,
-         close: bV,
- ... (151 more removed lines; see GitHub link above)
+         set useSpecularOverAlpha(UU) {
+           (0, OU.c)(this, SU, UU, "f")
```

#### 191. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L11807-L11853` → after: `L11834-L11835`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R11834) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L11834-L11835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L11834-L11835) · [Before (L11807-L11853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L11807-L11853)

```diff
-         return this.stale && (this.stale = !1, this.measure()), this.list
-       }
-       dispose() {
-         for (let VV = 0; VV < this.watched.length; VV++) this.watch(VV, null);
-         this.sizes.disconnect(), window.removeEventListener("resize", this.onChange)
-       }
-       measure() {
-         const VV = this.list;
-         VV.length = 0;
-         for (const XV of this.watched) {
-           if (!XV || XV.closest(".NoRoom")) continue;
-           const PV = XV.getBoundingClientRect();
-           let tV = PV.top,
-             pV = PV.bottom;
-           if (XV === this.watched[0] && this.hud) {
-             const VV = this.hud.getBoundingClientRect();
- ... (31 more removed lines; see GitHub link above)
+         get useMicroSurfaceFromReflectivityMapAlpha() {
+           return (0, OU.b)(this, uU, "f")
```

#### 192. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L11855-L11870` → after: `L11837-L11838`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R11837) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L11837-L11838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L11837-L11838) · [Before (L11855-L11870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L11855-L11870)

```diff
-         this.markers = XV, this.keys = new Set(XV.map((VV => {
-           let {
-             key: XV
-           } = VV;
-           return XV
-         }))), this.notify()
-       }
-       covers(VV) {
-         return this.keys.has(VV)
-       }
-       get() {
-         return this.markers
-       }
-       subscribe(VV) {
-         return this.listeners.add(VV), () => {
-           this.listeners.delete(VV)
+         set useMicroSurfaceFromReflectivityMapAlpha(UU) {
+           (0, OU.c)(this, uU, UU, "f")
```

#### 193. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L11872-L11887` → after: `L11840-L11841`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R11840) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L11840-L11841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L11840-L11841) · [Before (L11872-L11887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L11872-L11887)

```diff
-       }
-       bind(VV) {
-         let XV = this.refs.get(VV);
-         return XV || (XV = XV => {
-           const PV = this.elements.get(VV);
-           var tV, pV;
-           PV && (null === (tV = this.onElement) || void 0 === tV || tV.call(this, PV, !1));
-           XV ? (this.elements.set(VV, XV), null === (pV = this.onElement) || void 0 === pV || pV.call(this, XV, !0)) : (this.elements.delete(VV), this.refs.delete(VV))
-         }, this.refs.set(VV, XV)), XV
-       }
-       onAfterRender(VV, XV, PV) {
-         for (const tV of this.markers) {
-           const pV = this.elements.get(tV.key);
-           if (!pV) continue;
-           const fV = (0, hb.d)(pV, VV, XV, tV.pos, 1.05, 24);
-           fV && PV.add(fV, pV, .45, !0)
+         get useRoughnessFromMetallicTextureAlpha() {
+           return (0, OU.b)(this, XU, "f")
```

#### 194. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L11889-L12149` → after: `L11843-L11844`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R11843) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L11843-L11844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L11843-L11844) · [Before (L11889-L12149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L11889-L12149)

```diff
-       }
-       notify() {
-         for (const VV of this.listeners) VV()
-       }
-     }
-     const Gb = {
-       noFuel: "Coal",
-       outputFull: "Chest",
-       noDeposit: "Iron Deposit",
-       noPower: "Generator",
-       noTree: "Maple Log",
-       noSky: "Sky Tap",
-       noCrops: "Wheat Seeds",
-       noWater: "Fluid Tank",
-       noOutlet: "Fluid Pipe"
-     };
- ... (245 more removed lines; see GitHub link above)
+         set useRoughnessFromMetallicTextureAlpha(UU) {
+           (0, OU.c)(this, XU, UU, "f")
```

#### 195. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L12151-L12198` → after: `L11846-L11847`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R11846) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L11846-L11847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L11846-L11847) · [Before (L12151-L12198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L12151-L12198)

```diff
-         XV.commit()
-       }
-       dispose() {
-         var VV;
-         window.removeEventListener("resize", this.AY), this.lines.clear(), this.shown = [], this.pending.length = 0, this.pendingHead = 0, null === (VV = this.pool) || void 0 === VV || VV.dispose(), this.pool = null
-       }
-       setView(VV, XV) {
-         const {
-           cameraDir: PV,
-           lastDir: tV
-         } = this, pV = VV.cameraDirection;
-         for (let ZV = 0; ZV < 3; ZV++) tV[ZV] = PV[ZV], PV[ZV] = pV[ZV];
-         const fV = PV[0] * tV[0] + PV[1] * tV[1] + PV[2] * tV[2],
-           IV = Number.isNaN(fV) ? 0 : Math.acos(Math.min(1, Math.max(-1, fV))),
-           {
-             width: SV,
- ... (32 more removed lines; see GitHub link above)
+         get useRoughnessFromMetallicTextureGreen() {
+           return (0, OU.b)(this, EU, "f")
```

#### 196. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L12200-L12882` → after: `L11849-L11922`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R11849) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L11849-L11922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L11849-L11922) · [Before (L12200-L12882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L12200-L12882)

```diff
-         this.pendingHead === XV.length ? (XV.length = 0, this.pendingHead = 0) : this.pendingHead > 256 && 2 * this.pendingHead > XV.length && (XV.splice(0, this.pendingHead), this.pendingHead = 0)
-       }
-       applyLines(VV, XV) {
-         this.clearIsland(VV.baf2BeltIsland);
-         for (const PV of VV.baf2BeltLineList) this.lines.set(PV[0], tk(VV.baf2BeltIsland, PV, XV));
-         this.shown = [...this.lines.values()]
-       }
-       applyMove(VV, XV, PV) {
-         let {
-           name: tV,
-           pos: pV,
-           idx: fV
-         } = XV;
-         VV.changed = !0, VV.loop && (pk(VV, PV), (0, fP.z)(VV.items, VV.length, PV, VV.cellsPerMs)), null !== tV && null !== pV ? (0, fP.A)(VV.items, VV.length, Xk(tV, PV), pV, PV, VV.cellsPerMs) : null !== tV ? VV.items.push(Xk(tV, PV)) : VV.items.length > fV && this.release((0, … [truncated]
-       }
-       clearIsland(VV) {
- ... (667 more removed lines; see GitHub link above)
+         set useRoughnessFromMetallicTextureGreen(UU) {
+           (0, OU.c)(this, EU, UU, "f")
+         }
+         get useMetallnessFromMetallicTextureBlue() {
+           return (0, OU.b)(this, WU, "f")
+         }
+         set useMetallnessFromMetallicTextureBlue(UU) {
+           (0, OU.c)(this, WU, UU, "f")
+         }
+         get useAmbientOcclusionFromMetallicTextureRed() {
+           return (0, OU.b)(this, cU, "f")
+         }
+         set useAmbientOcclusionFromMetallicTextureRed(UU) {
+           (0, OU.c)(this, cU, UU, "f")
+         }
+         get useAmbientInGrayScale() {
+ ... (58 more added lines; see GitHub link above)
```

#### 197. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L12884-L12977` → after: `L11924-L11925`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R11924) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L11924-L11925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L11924-L11925) · [Before (L12884-L12977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L12884-L12977)

```diff
-       }(PV, XV);
-       return null === tV ? null : (0, Sf.jsx)(jk.g, {
-         children: (0, Sf.jsx)("div", {
-           className: gp()("Baf2GearPill SmallTextBold", {
-             NoPower: "noPower" === XV.gearChargeState || "outOfCharge" === XV.gearChargeState
-           }),
-           role: "status",
-           children: tV
-         })
-       })
-     }
-     const ik = (() => {
-       const VV = VV => {
-         const XV = VV * Math.PI / 180;
-         return `${(40*Math.cos(XV)).toFixed(2)} ${(40*Math.sin(XV)).toFixed(2)}`
-       };
- ... (78 more removed lines; see GitHub link above)
+         get forceIrradianceInFragment() {
+           return (0, OU.b)(this, Vo, "f")
```

#### 198. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L12979-L13083` → after: `L11927-L11928`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R11927) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L11927-L11928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L11927-L11928) · [Before (L12979-L13083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L12979-L13083)

```diff
-       }
-     }
-     const uk = (0, tV.memo)((function(VV) {
-         let {
-           item: XV
-         } = VV;
-         return (0, Sf.jsx)("div", {
-           className: "Baf2IslandLabelIcon",
-           children: (0, Sf.jsx)(Lp.e, {
-             itemName: XV,
-             amount: 0
-           })
-         })
-       })),
-       vk = (0, tV.memo)((function(VV) {
-         let {
- ... (89 more removed lines; see GitHub link above)
+         set forceIrradianceInFragment(UU) {
+           (0, OU.c)(this, Vo, UU, "f")
```

#### 199. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L13085-L13125` → after: `L11930-L11931`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R11930) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L11930-L11931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L11930-L11931) · [Before (L13085-L13125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L13085-L13125)

```diff
-         this.changed()
-       }
-       all() {
-         return [...this.plans.keys()].map((VV => this.planByKey(VV)))
-       }
-       planAt(VV) {
-         return this.planByKey(Qk(VV))
-       }
-       predictSize(VV, XV) {
-         this.predicted.set(Qk(VV), XV), this.changed()
-       }
-       unpredict(VV) {
-         this.predicted.delete(Qk(VV)) && this.changed()
-       }
-       lastFormed() {
-         return this.formed
- ... (25 more removed lines; see GitHub link above)
+         get maxSimultaneousLights() {
+           return (0, OU.b)(this, ko, "f")
```

#### 200. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L13127-L13199` → after: `L11933-L11934`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R11933) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L11933-L11934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L11933-L11934) · [Before (L13127-L13199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L13127-L13199)

```diff
-       }
-       dispose() {
-         this.plans.clear(), this.predicted.clear(), this.startersOff.clear(), this.layouts.clear(), this.listeners.clear(), this.formed = null
-       }
-       planByKey(VV) {
-         const XV = this.plans.get(VV);
-         if (!XV) return null;
-         const PV = this.predicted.get(VV);
-         return PV ? {
-           ...XV,
-           box: zP(XV.box, XV.kind, PV[0], PV[1], PV[2])
-         } : XV
-       }
-       changed() {
-         this.version++;
-         for (const VV of this.listeners) VV()
- ... (57 more removed lines; see GitHub link above)
+         set maxSimultaneousLights(UU) {
+           (0, OU.c)(this, ko, UU, "f")
```

#### 201. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L13201-L13350` → after: `L11936-L11937`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R11936) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L11936-L11937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L11936-L11937) · [Before (L13201-L13350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L13201-L13350)

```diff
-         if (tV) return Mk(VV.box, JP(VV.box, XV))
-       }
-       if ("missing" !== gV) return null;
-       const ZV = AP(VV.kind, SV);
-       return null === ZV ? null : null !== (fV = pg(ZV)) && void 0 !== fV ? fV : null
-     }
-     const xk = [
-       [1, 0, 0],
-       [-1, 0, 0],
-       [0, 1, 0],
-       [0, -1, 0],
-       [0, 0, 1],
-       [0, 0, -1]
-     ];
- 
-     function Hk(VV, XV, PV) {
- ... (134 more removed lines; see GitHub link above)
+         get invertNormalMapX() {
+           return (0, OU.b)(this, Mo, "f")
```

#### 202. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L13352-L13371` → after: `L11939-L12724`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R11939) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L11939-L12724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L11939-L12724) · [Before (L13352-L13371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L13352-L13371)

```diff
-         if (PV - this.lastCheckMs < 150) return;
-         this.lastCheckMs = PV;
-         const tV = this.plans.all().filter((VV => {
-             const [PV, tV, pV] = VV.box.ctrl;
-             return (!VV.formed || null !== this.plans.layoutOf(VV.box.ctrl)) && (PV - XV[0]) ** 2 + (tV - XV[1]) ** 2 + (pV - XV[2]) ** 2 <= 2304
-           })),
-           pV = function(VV, XV) {
-             const PV = Gk.e.wc,
-               tV = new Map;
-             for (const fV of XV) {
-               const XV = hP(fV.box, 0),
-                 IV = hP(fV.box, DP(fV.box) - 1),
-                 SV = [Math.min(XV[0], IV[0]), Math.min(XV[1], IV[1]), Math.min(XV[2], IV[2])].map((VV => Math.floor(VV / PV))),
-                 gV = [Math.max(XV[0], IV[0]), Math.max(XV[1], IV[1]), Math.max(XV[2], IV[2])].map((VV => Math.floor(VV / PV)));
-               for (let PV = SV[0]; PV <= gV[0]; PV++)
-                 for (let XV = SV[1]; XV <= gV[1]; XV++)
- ... (4 more removed lines; see GitHub link above)
+         set invertNormalMapX(UU) {
+           (0, OU.c)(this, Mo, UU, "f")
+         }
+         get invertNormalMapY() {
+           return (0, OU.b)(this, Zo, "f")
+         }
+         set invertNormalMapY(UU) {
+           (0, OU.c)(this, Zo, UU, "f")
+         }
+         get twoSidedLighting() {
+           return (0, OU.b)(this, no, "f")
+         }
+         set twoSidedLighting(UU) {
+           (0, OU.c)(this, no, UU, "f")
+         }
+         get useAlphaFresnel() {
+ ... (770 more added lines; see GitHub link above)
```

#### 203. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L13373-L13414` → after: `L12726-L12737`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R12726) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L12726-L12737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L12726-L12737) · [Before (L13373-L13414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L13373-L13414)

```diff
-             return tV
-           }(VV, tV);
-         this.plans.getVersion() === this.storeVersion && (function(VV, XV) {
-           if (VV.size !== XV.size) return !1;
-           for (const [PV, tV] of VV)
-             if (XV.get(PV) !== tV) return !1;
-           return !0
-         }(pV, this.chunkVersions) || PV - this.lastRescanMs < 600) || (this.lastRescanMs = PV, this.storeVersion = this.plans.getVersion(), this.chunkVersions = pV, this.redraw(VV, tV))
-       }
-       dispose(VV) {
-         this.unwatch(), cL = null, this.clearMeshes(VV), this.chunkVersions.clear(), this.shownKey = ""
-       }
-       setGoal(VV, XV) {
-         var PV;
-         (null === VV || void 0 === VV ? void 0 : VV.join()) === (null === (PV = this.goal) || void 0 === PV ? void 0 : PV.join()) && XV === this.startsBattery || (this.goal = VV, this.startsBattery = XV, this.storeVersion = -1)
-       }
- ... (26 more removed lines; see GitHub link above)
+           },
+           metadata: oU
+         }, IR, BR), (0, OU.g)(UU, null, Jy, {
+           kind: "accessor",
+           name: "forceIrradianceInFragment",
+           static: !1,
+           private: !1,
+           access: {
+             has: UU => "forceIrradianceInFragment" in UU,
+             get: UU => UU.forceIrradianceInFragment,
+             set: (UU, oU) => {
+               UU.forceIrradianceInFragment = oU
```

#### 204. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L13416-L13598` → after: `L12739-L12918`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R12739) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L12739-L12918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L12739-L12918) · [Before (L13416-L13598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L13416-L13598)

```diff
-           }
-         }
-         if (fV && this.startsBattery && this.goal) {
-           const [VV, XV, pV] = this.goal, fV = [];
-           for (const [tV, IV, SV] of IL) {
-             const gV = [VV + tV, XV + IV, pV + SV];
-             "Air" === PV(gV) && fV.push(gV)
-           }
-           if (fV.length > 0) {
-             var IV;
-             const VV = null !== (IV = tV.get("cell")) && void 0 !== IV ? IV : {
-               draw: {
-                 ghost: "cell",
-                 dim: !1
-               },
-               list: []
- ... (167 more removed lines; see GitHub link above)
+           },
+           metadata: oU
+         }, jR, SR), (0, OU.g)(UU, null, Gy, {
+           kind: "accessor",
+           name: "maxSimultaneousLights",
+           static: !1,
+           private: !1,
+           access: {
+             has: UU => "maxSimultaneousLights" in UU,
+             get: UU => UU.maxSimultaneousLights,
+             set: (UU, oU) => {
+               UU.maxSimultaneousLights = oU
+             }
+           },
+           metadata: oU
+         }, dR, uR), (0, OU.g)(UU, null, Yy, {
+ ... (164 more added lines; see GitHub link above)
```

#### 205. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L13601-L13639` → after: `L12921-L12923`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R12921) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L12921-L12923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L12921-L12923) · [Before (L13601-L13639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L13601-L13639)

```diff
-       return VV === XV || null !== VV && null !== XV && VV.key === XV.key && VV.kindKey === XV.kindKey && VV.w === XV.w && VV.h === XV.h && VV.d === XV.d && VV.count === XV.count && VV.why === XV.why && VV.ctrl === XV.ctrl
-     }
- 
-     function CL() {
-       return performance.now()
-     }
-     class lL {
-       constructor() {
-         let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : CL;
-         this.now = VV, this.sentAt = void 0, this.sentAt = VV()
-       }
-       answered() {
-         return this.age() > Yp.b
-       }
-       age() {
-         return this.now() - this.sentAt
- ... (23 more removed lines; see GitHub link above)
+       const yU = oU.subSurface;
+       let qU = null;
+       return yU.translucencyIntensityTexture ? qU = yU.translucencyIntensityTexture : yU.thicknessTexture && yU.useMaskFromThicknessTexture && (qU = yU.thicknessTexture), qU && !yU.useGltfStyleTextures ? (GU.d.Warn(`${UU}: Translucency intensity texture is not supported when useG … [truncated]
```

#### 206. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L13643-L13696` → after: `L12927`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R12927) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L12927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L12927) · [Before (L13643-L13696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L13643-L13696)

```diff
-         this.send = VV, this.value = null, this.sent = null, this.echoes = new EL, this.down = !1, this.timer = null
-       }
-       shown(VV) {
-         return null === this.value ? VV : this.down || this.value !== this.sent ? this.value : VV === this.sent && this.echoes.agreeCounts() || this.echoes.answered() ? (this.value = null, this.sent = null, this.echoes.clear(), VV) : this.value
-       }
-       pendingFor(VV) {
-         return null !== this.value && this.value === this.sent && VV !== this.value ? this.echoes.age() : null
-       }
-       assume(VV, XV) {
-         this.disarm(), this.down = !1, this.value = VV, this.sent = VV, this.echoes.clear(), this.echoes.add(XV)
-       }
-       press() {
-         this.down = !0
-       }
-       drag(VV) {
-         this.value = VV, this.arm(this.down ? 1e3 : 400)
- ... (38 more removed lines; see GitHub link above)
+         this.name = tR, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._exporter = UU
```

#### 207. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L13698-L13701` → after: `L12929-L12931`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R12929) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L12929-L12931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L12929-L12931) · [Before (L13698-L13701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L13698-L13701)

```diff
-       pendingMask() {
-         let VV = 0;
-         for (const XV of this.pending.keys()) VV |= XV;
-         return VV
+       dispose() {}
+       get wasUsed() {
+         return this._wasUsed
```

#### 208. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L13703-L13712` → after: `L12933-L12937`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R12933) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L12933-L12937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L12933-L12937) · [Before (L13703-L13712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L13703-L13712)

```diff
-       pendingFor(VV) {
-         let XV = null;
-         for (const [tV, {
-             on: pV,
-             echoes: fV
-           }] of this.pending) {
-           if (void 0 !== VV && 0 !== (VV & tV) === pV) continue;
-           const IV = fV.age();
-           var PV;
-           if (null !== IV) XV = Math.max(null !== (PV = XV) && void 0 !== PV ? PV : 0, IV)
+       async postExportMaterialAdditionalTexturesAsync(UU, oU, yU) {
+         const qU = [];
+         if (yU instanceof vR && this._isExtensionEnabled(yU)) {
+           const oU = gR(UU, yU);
+           return oU && qU.push(oU), yU.subSurface.translucencyColorTexture && qU.push(yU.subSurface.translucencyColorTexture), qU
```

#### 209. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L13716-L13770` → after: `L12941-L12965`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R12941) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L12941-L12965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L12941-L12965) · [Before (L13716-L13770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L13716-L13770)

```diff
-       clear() {
-         this.pending.clear()
-       }
-     }
-     class KL {
-       constructor() {
-         this.dims = null, this.echoes = new EL, this.unmet = null
-       }
-       shown(VV) {
-         var XV;
-         return this.dims && (rL(this.dims, VV) && this.echoes.agreeCounts() || this.echoes.answered()) && (rL(this.dims, VV) || (this.unmet = this.dims), this.dims = null, this.echoes.clear()), null !== (XV = this.dims) && void 0 !== XV ? XV : VV
-       }
-       takeUnmet() {
-         const VV = this.unmet;
-         return this.unmet = null, VV
-       }
- ... (39 more removed lines; see GitHub link above)
+       _isExtensionEnabled(UU) {
+         if (UU.unlit) return !1;
+         const oU = UU.subSurface;
+         return !!oU.isTranslucencyEnabled && (!UU.unlit && !oU.useAlbedoToTintTranslucency && oU.useGltfStyleTextures && 1 === oU.volumeIndexOfRefraction && 0 === oU.minimumThickness && 0 === oU.maximumThickness)
+       }
+       postExportMaterialAsync(UU, oU, yU) {
+         return new Promise((qU => {
+           if (yU instanceof vR && this._isExtensionEnabled(yU)) {
+             this._wasUsed = !0;
+             const qU = yU.subSurface,
+               RU = gR(UU, yU),
+               DU = 0 == qU.translucencyIntensity ? void 0 : qU.translucencyIntensity,
+               VU = this._exporter._materialExporter.getTextureInfo(RU) ?? void 0,
+               kU = !qU.translucencyColor || qU.translucencyColor.equalsFloats(1, 1, 1) ? void 0 : qU.translucencyColor.LVU(),
+               MU = this._exporter._materialExporter.getTextureInfo(qU.translucencyColorTexture) ?? void 0,
+               ZU = {
+ ... (9 more added lines; see GitHub link above)
```

#### 210. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L13775-L13813` → after: `L12971`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R12971) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L12971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L12971) · [Before (L13775-L13813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L13775-L13813)

```diff
-       return performance.now()
-     }
- 
-     function aL(VV) {
-       const XV = VV.baf2RxNeed.map((VV => {
-         let [XV, PV] = VV;
-         return [XV, PV]
-       }));
-       return JSON.stringify([VV.baf2RxFormed, XV, VV.baf2RxBad, VV.baf2RxCells])
-     }
- 
-     function iL(VV, XV) {
-       const PV = 0 !== (XV & iV),
-         tV = 0 !== (VV.baf2RxFlags & iV);
-       return !PV || tV || "running" !== VV.baf2RxState && "idle" !== VV.baf2RxState ? !PV && tV && "scram" === VV.baf2RxState && VV.baf2RxFuel > 0 ? "idle" : VV.baf2RxState : "scram"
-     }
- ... (23 more removed lines; see GitHub link above)
+       IR || (IR = !0, zq.RegisterExtension(tR, (UU => new LR(UU))))
```

#### 211. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L13817-L13900` → after: `L12977`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R12977) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L12977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L12977) · [Before (L13817-L13900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L13817-L13900)

```diff
-         this.lastAt = -1 / 0, this.lastUntil = -1 / 0
-       }
-       heard(VV, XV) {
-         this.lastAt = VV, this.lastUntil = VV + XV
-       }
-       answered(VV) {
-         return this.lastAt >= VV || VV < this.lastUntil
-       }
-     }
-     class BL {
-       constructor(VV, XV) {
-         this.send = VV, this.now = XV, this.hold = new KL, this.picked = null, this.notTaken = null
-       }
-       shown(VV) {
-         const XV = this.hold.shown(VV);
-         if (this.hold.takeUnmet() && this.picked) {
- ... (68 more removed lines; see GitHub link above)
+         this.name = jR, this.enabled = !0, this.required = !1, this._wasUsed = !1
```

#### 212. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L13902-L13903` → after: `L12979-L12981`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R12979) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L12979-L12981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L12979-L12981) · [Before (L13902-L13903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L13902-L13903)

```diff
-       startGuard() {
-         return null !== this.startedAt && this.now() - this.startedAt < 400
+       dispose() {}
+       get wasUsed() {
+         return this._wasUsed
```

#### 213. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L13905-L13908` → after: `L12983-L12986`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R12983) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L12983-L12986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L12983-L12986) · [Before (L13905-L13908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L13905-L13908)

```diff
-       setFlag(VV, XV) {
-         if (!this.raw) return;
-         const PV = VV === iV ? this.sendEchoed(XV ? "scram" : "start") : this.sendEchoed("od", XV ? 1 : 0);
-         this.flags.set(VV, XV, PV), XV && VV === iV && this.throttle.assume(0, PV), this.mZ(this.raw)
+       _isExtensionEnabled(UU) {
+         if (UU.unlit) return !1;
+         const oU = UU.subSurface;
+         return !(!oU.isRefractionEnabled && !oU.isDispersionEnabled)
```

#### 214. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L13910-L14021` → after: `L12988-L12998`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R12988) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L12988-L12998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L12988-L12998) · [Before (L13910-L14021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L13910-L14021)

```diff
-       throttlePress() {
-         this.throttle.press()
-       }
-       throttleDrag(VV) {
-         this.throttle.drag(VV), this.raw && this.mZ(this.raw)
-       }
-       throttleRelease() {
-         this.throttle.release(), this.raw && this.mZ(this.raw)
-       }
-       subscribe(VV) {
-         return this.listeners.subscribe(VV)
-       }
-       closed() {
-         this.throttle.release()
-       }
-       dispose() {
- ... (96 more removed lines; see GitHub link above)
+       postExportMaterialAsync(UU, oU, yU) {
+         return new Promise((UU => {
+           if (yU instanceof vR && this._isExtensionEnabled(yU)) {
+             this._wasUsed = !0;
+             const UU = {
+               dispersion: yU.subSurface.dispersion
+             };
+             oU.extensions = oU.extensions || {}, oU.extensions[jR] = UU
+           }
+           UU(oU)
+         }))
```

#### 215. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L14024` → after: `L13001`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R13001) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L13001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L13001) · [Before (L14024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L14024)

```diff
-     const hL = "buildAFactory2Game:";
+     let dR = !1;
```

#### 216. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L14027-L14039` → after: `L13004`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R13004) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L13004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L13004) · [Before (L14027-L14039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L14027-L14039)

```diff
-       var VV;
-       const XV = document.querySelector(".Baf2PanelOverlay .Baf2PanelHeader");
-       if (!XV) return null;
-       const PV = XV.querySelector(".ExitButton");
-       return function(VV, XV) {
-         const PV = XV ? XV.left - 8 : VV.right;
-         return {
-           left: VV.left,
-           top: VV.top,
-           width: Math.max(0, PV - VV.left),
-           height: VV.height
-         }
-       }(XV.getBoundingClientRect(), null !== (VV = null === PV || void 0 === PV ? void 0 : PV.getBoundingClientRect()) && void 0 !== VV ? VV : null)
+       dR || (dR = !0, zq.RegisterExtension(jR, (() => new SR)))
```

#### 217. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L14041-L14094` → after: `L13006-L13007`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R13006) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L13006-L13007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L13006-L13007) · [Before (L14041-L14094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L14041-L14094)

```diff
-     const GL = (0, tV.memo)((function(VV) {
-       let {
-         store: XV
-       } = VV;
-       const {
-         t: PV
-       } = (0, bp.F)(), [pV, fV] = (0, tV.useState)((() => XV.get())), [IV, SV] = (0, tV.useState)((() => performance.now()));
-       (0, tV.useEffect)((() => (fV(XV.get()), XV.subscribe((() => {
-         fV(XV.get()), SV(performance.now())
-       })))), [XV]);
-       const {
-         alarm: gV,
-         boomAt: jV
-       } = pV, ZV = null !== gV && null !== gV.secs, [cV, bV] = (0, tV.useState)(null);
-       (0, tV.useEffect)((() => {
-         if (!ZV) return;
- ... (38 more removed lines; see GitHub link above)
+     uR();
+     const XR = "KHR_materials_emissive_strength";
```

#### 218. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L14097-L14117` → after: `L13010-L13029`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R13010) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L13010-L13029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L13010-L13029) · [Before (L14097-L14117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L14097-L14117)

```diff
-         this.byReactor = new Map, this.snapshot = {
-           alarm: null,
-           boomAt: -1 / 0
-         }, this.listeners = new Set
-       }
-       Gw(VV) {
-         let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
-         const PV = VV.baf2RxAlarmAt.join(",");
-         let tV = this.snapshot.boomAt;
-         if (VV.baf2RxAlarmBoom) this.byReactor.delete(PV), tV = XV;
-         else if (VV.baf2RxAlarmDamage <= 0) this.byReactor.delete(PV);
-         else {
-           var pV;
-           this.byReactor.set(PV, {
-             damage: VV.baf2RxAlarmDamage,
-             secs: null !== (pV = VV.baf2RxAlarmSecs) && void 0 !== pV ? pV : null,
- ... (5 more removed lines; see GitHub link above)
+         this.name = XR, this.enabled = !0, this.required = !1, this._wasUsed = !1
+       }
+       dispose() {}
+       get wasUsed() {
+         return this._wasUsed
+       }
+       async postExportMaterialAsync(UU, oU, yU) {
+         return await new Promise((UU => {
+           if (!(yU instanceof vR)) return UU(oU);
+           const qU = yU.emissiveColor.scale(yU.emissiveIntensity),
+             RU = Math.max(...qU.LVU());
+           if (RU > 1) {
+             oU.emissiveFactor = qU.scale(1 / RU).LVU(), this._wasUsed = !0;
+             const UU = {
+               emissiveStrength: RU
+             };
+ ... (4 more added lines; see GitHub link above)
```

#### 219. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L14119-L14122` → after: `L13031-L13041`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R13031) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L13031-L13041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L13031-L13041) · [Before (L14119-L14122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L14119-L14122)

```diff
-       retain(VV) {
-         let XV = !1;
-         for (const PV of [...this.byReactor.keys()]) VV.has(PV) || (this.byReactor.delete(PV), XV = !0);
-         XV && this.mZ(this.snapshot.boomAt)
+     }
+     let WR = !1;
+ 
+     function cR() {
+       WR || (WR = !0, zq.RegisterExtension(XR, (() => new ER)))
+     }
+     cR();
+     const iR = "KHR_materials_ior";
+     class fR {
+       constructor() {
+         this.name = iR, this.enabled = !0, this.required = !1, this._wasUsed = !1
```

#### 220. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L14124-L14125` → after: `L13043-L13045`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R13043) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L13043-L13045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L13043-L13045) · [Before (L14124-L14125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L14124-L14125)

```diff
-       has(VV) {
-         return this.byReactor.has(VV)
+       dispose() {}
+       get wasUsed() {
+         return this._wasUsed
```

#### 221. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L14127-L14128` → after: `L13047-L13048`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R13047) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L13047-L13048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L13047-L13048) · [Before (L14127-L14128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L14127-L14128)

```diff
-       get() {
-         return this.snapshot
+       _isExtensionEnabled(UU) {
+         return !UU.unlit && (UU instanceof Uy ? 1.5 != UU.specularIor : UU instanceof vR && (void 0 != UU.indexOfRefraction && 1.5 != UU.indexOfRefraction))
```

#### 222. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L14130-L14133` → after: `L13050-L13066`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R13050) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L13050-L13066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L13050-L13066) · [Before (L14130-L14133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L14130-L14133)

```diff
-       subscribe(VV) {
-         return this.listeners.add(VV), () => {
-           this.listeners.delete(VV)
-         }
+       postExportMaterialAsync(UU, oU, yU) {
+         return new Promise((UU => {
+           if (yU instanceof vR && this._isExtensionEnabled(yU)) {
+             this._wasUsed = !0;
+             const UU = {
+               ior: yU.indexOfRefraction
+             };
+             oU.extensions = oU.extensions || {}, oU.extensions[iR] = UU
+           } else if (yU instanceof Uy && this._isExtensionEnabled(yU)) {
+             this._wasUsed = !0;
+             const UU = {
+               ior: yU.specularIor
+             };
+             oU.extensions = oU.extensions || {}, oU.extensions[iR] = UU
+           }
+           UU(oU)
+ ... (1 more added lines; see GitHub link above)
```

#### 223. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L14135-L14136` → after: `L13068-L13078`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R13068) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L13068-L13078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L13068-L13078) · [Before (L14135-L14136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L14135-L14136)

```diff
-       dispose() {
-         this.listeners.clear(), this.byReactor.clear()
+     }
+     let UD = !1;
+ 
+     function oD() {
+       UD || (UD = !0, zq.RegisterExtension(iR, (() => new fR)))
+     }
+     oD();
+     const yD = "KHR_materials_iridescence";
+     class qD {
+       constructor(UU) {
+         this.name = yD, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._exporter = UU
```

#### 224. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L14138-L14145` → after: `L13080-L13082`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R13080) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L13080-L13082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L13080-L13082) · [Before (L14138-L14145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L14138-L14145)

```diff
-       mZ(VV) {
-         let XV = null;
-         for (const PV of this.byReactor.values())(!XV || PV.damage > XV.damage) && (XV = PV);
-         this.snapshot = {
-           alarm: XV,
-           boomAt: VV
-         };
-         for (const PV of this.listeners) PV()
+       dispose() {}
+       get wasUsed() {
+         return this._wasUsed
```

#### 225. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L14147-L14157` → after: `L13084-L13123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R13084) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L13084-L13123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L13084-L13123) · [Before (L14147-L14157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L14147-L14157)

```diff
-     }
-     const NL = {
-       formed: {
-         colour: [1, 1, .85],
-         ms: 1200,
-         thick: .18
-       },
-       on: {
-         colour: [.45, 1, .35],
-         ms: 900,
-         thick: .14
+       async postExportMaterialAdditionalTexturesAsync(UU, oU, yU) {
+         const qU = [];
+         if (yU instanceof ro) {
+           if (yU.iridescence.isEnabled) return yU.iridescence.texture && qU.push(yU.iridescence.texture), yU.iridescence.thicknessTexture && yU.iridescence.thicknessTexture !== yU.iridescence.texture && qU.push(yU.iridescence.thicknessTexture), qU
+         } else if (yU instanceof Uy && yU.thinFilmWeight > 0) return yU.thinFilmWeightTexture && qU.push(yU.thinFilmWeightTexture), yU.thinFilmThicknessTexture && yU.thinFilmThicknessTexture !== yU.thinFilmWeightTexture && qU.push(yU.thinFilmThicknessTexture), qU;
+         return []
+       }
+       postExportMaterialAsync(UU, oU, yU) {
+         return new Promise((UU => {
+           if (yU instanceof ro) {
+             if (!yU.iridescence.isEnabled) return void UU(oU);
+             this._wasUsed = !0, oU.extensions = oU.extensions || {};
+             const qU = this._exporter._materialExporter.getTextureInfo(yU.iridescence.texture),
+               RU = this._exporter._materialExporter.getTextureInfo(yU.iridescence.thicknessTexture),
+               DU = {
+                 iridescenceFactor: yU.iridescence.intensity,
+ ... (24 more added lines; see GitHub link above)
```

#### 226. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L14165-L14166` → after: `L13128-L13129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R13128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L13128-L13129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L13128-L13129) · [Before (L14165-L14166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L14165-L14166)

```diff
-     function ML(VV) {
-       return `${VV[0]},${VV[1]},${VV[2]}`
+     function DD() {
+       RD || (RD = !0, zq.RegisterExtension(yD, (UU => new qD(UU))))
```

#### 227. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L14170-L14183` → after: `L13135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R13135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L13135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L13135) · [Before (L14170-L14183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L14170-L14183)

```diff
-         if (this.plans = VV, this.flashedAt = 0, this.levels = new Map, this.glows = [], this.devLog = null, this.devAccessor = () => {
-             var VV;
-             return {
-               active: this.glows.flatMap((VV => {
-                 let {
-                   record: XV
-                 } = VV;
-                 return XV ? [XV] : []
-               })),
-               log: [...null !== (VV = this.devLog) && void 0 !== VV ? VV : []]
-             }
-           }, this.devLog && "undefined" !== typeof window) {
-           window.baf2Glows = this.devAccessor
-         }
+         this.name = VD, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._exporter = UU
```

#### 228. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L14185-L14187` → after: `L13137-L13139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R13137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L13137-L13139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L13137-L13139) · [Before (L14185-L14187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L14185-L14187)

```diff
-       glowLog() {
-         var VV;
-         return null !== (VV = this.devLog) && void 0 !== VV ? VV : []
+       dispose() {}
+       get wasUsed() {
+         return this._wasUsed
```

#### 229. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L14189-L14224` → after: `L13141-L13142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R13141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L13141-L13142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L13141-L13142) · [Before (L14189-L14224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L14189-L14224)

```diff
-       check(VV, XV, PV) {
-         const tV = new Set(XV.map((VV => ML(VV.box.ctrl))));
-         for (const IV of function(VV, XV) {
-             const PV = [],
-               tV = new Map(VV);
-             VV.clear();
-             for (const pV of XV) {
-               const XV = Qk(pV.box.ctrl),
-                 fV = pV.formed ? pV.level : 0;
-               VV.set(XV, fV), fV > 0 && 0 === tV.get(XV) && PV.push(pV)
-             }
-             return PV
-           }(this.levels, this.plans.all())) tV.has(ML(IV.box.ctrl)) && this.show(VV, IV, "on", PV);
-         const pV = this.plans.lastFormed();
-         if (null === pV || pV.receivedAt <= this.flashedAt) return null;
-         this.flashedAt = pV.receivedAt;
- ... (20 more removed lines; see GitHub link above)
+       async postExportMaterialAdditionalTexturesAsync(UU, oU, yU) {
+         return yU instanceof vR && yU.sheen.isEnabled && yU.sheen.texture ? [yU.sheen.texture] : []
```

#### 230. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L14226-L14228` → after: `L13144-L13153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R13144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L13144-L13153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L13144-L13153) · [Before (L14226-L14228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L14226-L14228)

```diff
-       dispose(VV) {
-         for (const {
-             mesh: PV
+       async postExportMaterialAsync(UU, oU, yU) {
+         return await new Promise((UU => {
+           if (yU instanceof vR) {
+             if (!yU.sheen.isEnabled) return void UU(oU);
+             this._wasUsed = !0, null == oU.extensions && (oU.extensions = {});
+             const qU = {
+               sheenColorFactor: yU.sheen.color.LVU(),
+               sheenRoughnessFactor: yU.sheen.roughness ?? 0
+             };
+             null === qU.sheenColorTexture && null === qU.sheenRoughnessTexture || this._exporter._materialNeedsUVsSet.add(yU), yU.sheen.texture && (qU.sheenColorTexture = this._exporter._materialExporter.getTextureInfo(yU.sheen.texture) ?? void 0), yU.sheen.textureRoughness && !y … [truncated]
```

#### 231. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L14230-L14298` → after: `L13155-L13156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R13155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L13155-L13156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L13155-L13156) · [Before (L14230-L14298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L14230-L14298)

```diff
-           of this.glows) VV.disposeGameMesh(PV);
-         this.glows = [], this.levels.clear();
-         const XV = "undefined" !== typeof window ? window : null;
-         (null === XV || void 0 === XV ? void 0 : XV.baf2Glows) === this.devAccessor && delete XV.baf2Glows
-       }
-       show(VV, XV, PV, tV) {
-         const {
-           lo: pV,
-           hi: fV
-         } = Zg(XV.box);
-         let IV = null;
-         this.devLog && (IV = {
-           glow: PV,
-           ctrl: RL(XV.box.ctrl),
-           lo: RL(pV),
-           hi: RL(fV),
- ... (53 more removed lines; see GitHub link above)
+           UU(oU)
+         }))
```

#### 232. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L14301-L14303` → after: `L13159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R13159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L13159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L13159) · [Before (L14301-L14303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L14301-L14303)

```diff
-     const VT = mL([150, 225, 255]),
-       XT = mL([185, 145, 255]),
-       PT = ["Deep Drill", "Shatter Mill", "Sky Tap"];
+     let MD = !1;
```

#### 233. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L14305-L14307` → after: `L13161-L13162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R13161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L13161-L13162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L13161-L13162) · [Before (L14305-L14307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L14305-L14307)

```diff
-     function tT(VV) {
-       const XV = lX[VV];
-       return null === XV.fuelSlot || MX(XV) ? PT.includes(VV) ? XT : VT : xL
+     function ZD() {
+       MD || (MD = !0, zq.RegisterExtension(VD, (UU => new kD(UU))))
```

#### 234. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L14309-L14312` → after: `L13164-L13165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R13164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L13164-L13165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L13164-L13165) · [Before (L14309-L14312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L14309-L14312)

```diff
-     const pT = {
-         kind: "smokePuff"
-       },
-       fT = [.2, .025, .2];
+     ZD();
+     const nD = "KHR_materials_fuzz";
```

#### 235. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L14315-L14342` → after: `L13168-L13169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R13168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L13168-L13169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L13168-L13169) · [Before (L14315-L14342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L14315-L14342)

```diff
-       const [
-         [PV, tV, pV],
-         [fV, IV, SV]
-       ] = VV.colours;
-       return {
-         texture: VV.soft ? pT : "square_particle",
-         yc: XV,
-         minLifeTime: VV.life[0] / yL,
-         maxLifeTime: VV.life[1] / yL,
-         minEmitPower: VV.power[0] * yL,
-         maxEmitPower: VV.power[1] * yL,
-         minSize: VV.size[0],
-         maxSize: VV.size[1],
-         emitRate: 0,
-         gravity: [0, VV.lift * yL * yL, 0],
-         dir1: [-VV.spread, 1, -VV.spread],
- ... (12 more removed lines; see GitHub link above)
+       const yU = new QU.f(oU.name, oU.iW());
+       return yU._texture = UU, yU.coordinatesIndex = oU.coordinatesIndex, oU instanceof QU.f && (yU.uOffset = oU.uOffset, yU.vOffset = oU.vOffset, yU.uScale = oU.uScale, yU.vScale = oU.vScale, yU.wAng = oU.wAng), yU.wrapU = oU.wrapU, yU.wrapV = oU.wrapV, yU
```

#### 236. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L14346-L14361` → after: `L13173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R13173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L13173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L13173) · [Before (L14346-L14361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L14346-L14361)

```diff
-         this.fixed = VV, this.particles = new Map, this.lastFrame = -1, this.at = [0, 0, 0]
-       }
-       puff(VV, XV, PV) {
-         var tV;
-         if (PV === this.lastFrame) return !1;
-         this.lastFrame = PV;
-         const pV = this.at;
-         pV[0] = XV[0] + .5, pV[1] = XV[1] + 1.025, pV[2] = XV[2] + .5;
-         const fV = null !== (tV = this.fixed) && void 0 !== tV ? tV : SV() ? HL : xL;
-         let IV = this.particles.get(fV);
-         return IV || (IV = VV.createParticles(function(VV) {
-           return IT(VV, Math.ceil(12 * VV.count * VV.life[1]) + VV.count)
-         }(fV), {
-           pos: pV,
-           half: fT
-         }), this.particles.set(fV, IV)), IV.moveTo(pV), IV.emit(fV.count), !0
+         this.name = nD, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._mergedTexturesMap = {}, this._cachedInternalTexturesMap = {}, this._exporter = UU
```

#### 237. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L14364-L14365` → after: `L13176-L13231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R13176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L13176-L13231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L13176-L13231) · [Before (L14364-L14365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L14364-L14365)

```diff
-         for (const VV of this.particles.values()) VV.stop();
-         this.particles.clear()
+         for (const UU of Object.keys(this._mergedTexturesMap)) {
+           this._mergedTexturesMap[UU].dispose()
+         }
+         this._mergedTexturesMap = {};
+         for (const UU of Object.keys(this._cachedInternalTexturesMap)) {
+           this._cachedInternalTexturesMap[UU].dispose()
+         }
+         this._cachedInternalTexturesMap = {}
+       }
+       get wasUsed() {
+         return this._wasUsed
+       }
+       async postExportMaterialAdditionalTexturesAsync(UU, oU, yU) {
+         if (yU instanceof Uy) {
+           const UU = [];
+           if (yU.fuzzWeight > 0) {
+ ... (40 more added lines; see GitHub link above)
```

#### 238. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L14369-L14370` → after: `L13242-L13243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R13242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L13242-L13243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L13242-L13243) · [Before (L14369-L14370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L14369-L14370)

```diff
-       constructor() {
-         this.pufferList = [], this.pufferIndexByStyle = new Map, this.pufferIndexById = new Uint8Array(65536), this.indexed = !1, this.hits = [], this.sources = [], this.found = [], this.origin = [0, 0, 0], this.scanRow = 0, this.cursor = 0, this.budget = 0, this.lastMs = 0, this … [truncated]
+       constructor(UU) {
+         this.name = mD, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._exporter = UU
```

#### 239. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L14372-L14382` → after: `L13245-L13247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R13245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L13245-L13247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L13245-L13247) · [Before (L14372-L14382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L14372-L14382)

```diff
-       index(VV) {
-         this.indexed = !0;
-         for (const XV of nX) {
-           const PV = tT(XV);
-           for (let tV = 1; tV <= 4; tV++) {
-             const pV = VV.blockNameToBlockId(`${XV}|meta|rot${tV}|Running`, !0);
-             if (null === pV) continue;
-             let fV = this.pufferIndexByStyle.get(PV);
-             void 0 === fV && (fV = this.pufferList.push(new ST(PV === xL ? null : PV)) - 1, this.pufferIndexByStyle.set(PV, fV)), this.pufferIndexById[pV] = fV + 1
-           }
-         }
+       dispose() {}
+       get wasUsed() {
+         return this._wasUsed
```

#### 240. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L14384-L14388` → after: `L13249-L13251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R13249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L13249-L13251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L13249-L13251) · [Before (L14384-L14388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L14384-L14388)

```diff
-       onAfterRender(VV, XV) {
-         this.indexed || this.index(VV);
-         const PV = performance.now(),
-           tV = 0 === this.lastMs ? 0 : Math.min(PV - this.lastMs, 250) / 1e3;
-         this.lastMs = PV, this.frame++, VV.particlesEnabled() ? (this.scan(VV, XV), this.puff(VV, tV)) : this.sources = []
+       async postExportMaterialAdditionalTexturesAsync(UU, oU, yU) {
+         const qU = [];
+         return yU instanceof vR && this._isExtensionEnabled(yU) ? (yU.metallicReflectanceTexture && qU.push(yU.metallicReflectanceTexture), yU.reflectanceTexture && qU.push(yU.reflectanceTexture), qU) : qU
```

#### 241. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L14390-L14413` → after: `L13253-L13257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R13253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L13253-L13257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L13253-L13257) · [Before (L14390-L14413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L14390-L14413)

```diff
-       dispose() {
-         for (const VV of this.pufferList) VV.dispose();
-         this.sources = [], this.found = []
-       }
-       scan(VV, XV) {
-         0 === this.scanRow && (this.origin = [Math.floor(XV[0]) - 12, Math.floor(XV[1]) - 6, Math.floor(XV[2]) - 12]);
-         const PV = Math.min(this.scanRow + 16, 325),
-           [tV, pV, fV] = this.origin,
-           IV = this.hits;
-         IV.length = 0;
-         for (let SV = this.scanRow; SV < PV; SV++) {
-           const XV = tV + SV % 25,
-             PV = pV + Math.floor(SV / 25);
-           VV.scanBlocks(XV, PV, fV, XV + 1, PV + 1, fV + 25, this.pufferIndexById, IV)
-         }
-         for (let SV = 0; SV < IV.length; SV += 4) {
- ... (8 more removed lines; see GitHub link above)
+       _isExtensionEnabled(UU) {
+         return !UU.unlit && (void 0 != UU.metallicF0Factor && 1 != UU.metallicF0Factor || void 0 != UU.metallicReflectanceColor && !UU.metallicReflectanceColor.equalsFloats(1, 1, 1) || this._hasTexturesExtension(UU))
+       }
+       _hasTexturesExtension(UU) {
+         return null != UU.metallicReflectanceTexture || null != UU.reflectanceTexture
```

#### 242. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L14415-L14421` → after: `L13259-L13291`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R13259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L13259-L13291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L13259-L13291) · [Before (L14415-L14421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L14415-L14421)

```diff
-       puff(VV, XV) {
-         const PV = this.sources.length;
-         if (0 !== PV) {
-           this.budget = Math.min(this.budget + Math.min(PV / 1.2, 12) * XV, 2);
-           for (let XV = 0; XV < PV && this.budget >= 1; XV++) {
-             const XV = this.sources[this.cursor % PV];
-             this.cursor = (this.cursor + 1) % PV, VV.getBlockId(XV.pos[0], XV.pos[1], XV.pos[2]) === XV.rS && (XV.puffer.puff(VV, XV.pos, this.frame) && this.budget--)
+       postExportMaterialAsync(UU, oU, yU) {
+         return new Promise((UU => {
+           var qU;
+           if (yU instanceof vR && this._isExtensionEnabled(yU)) {
+             this._wasUsed = !0, oU.extensions = oU.extensions || {};
+             const UU = this._exporter._materialExporter.getTextureInfo(yU.metallicReflectanceTexture) ?? void 0,
+               qU = this._exporter._materialExporter.getTextureInfo(yU.reflectanceTexture) ?? void 0,
+               RU = {
+                 specularFactor: 1 == yU.metallicF0Factor ? void 0 : yU.metallicF0Factor,
+                 specularTexture: UU,
+                 specularColorFactor: yU.metallicReflectanceColor.equalsFloats(1, 1, 1) ? void 0 : yU.metallicReflectanceColor.LVU(),
+                 specularColorTexture: qU
+               };
+             this._hasTexturesExtension(yU) && this._exporter._materialNeedsUVsSet.add(yU), oU.extensions[mD] = RU
+           } else if (yU instanceof Uy) {
+             oU.extensions = oU.extensions || {};
+ ... (17 more added lines; see GitHub link above)
```

#### 243. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L14423` → after: `L13293-L13294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R13293) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L13293-L13294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L13293-L13294) · [Before (L14423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L14423)

```diff
-         } else this.budget = 0
+           UU(oU)
+         }))
```

#### 244. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L14426-L14448` → after: `L13297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R13297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L13297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L13297) · [Before (L14426-L14448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L14426-L14448)

```diff
-     const jT = {
-         ...mL([190, 255, 150]),
-         size: [.16, .26],
-         life: [.6, 1],
-         power: [1, 1.8],
-         count: 5
-       },
-       ZT = [
-         [1, 0, 0],
-         [-1, 0, 0],
-         [0, 1, 0],
-         [0, -1, 0],
-         [0, 0, 1],
-         [0, 0, -1]
-       ];
- 
- ... (7 more removed lines; see GitHub link above)
+     let wD = !1;
```

#### 245. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L14450-L14451` → after: `L13299-L13300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R13299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L13299-L13300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L13299-L13300) · [Before (L14450-L14451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L14450-L14451)

```diff
-     function kT(VV) {
-       return `${VV.ctrl.join(",")}:${VV.rot}:${VV.cu},${VV.cv}:${VV.w},${VV.h},${VV.d}`
+     function KD() {
+       wD || (wD = !0, zq.RegisterExtension(mD, (UU => new CD(UU))))
```

#### 246. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L14453-L14470` → after: `L13302-L13306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R13302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L13302-L13306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L13302-L13306) · [Before (L14453-L14470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L14453-L14470)

```diff
- 
-     function LT(VV, XV) {
-       const PV = XV.w - 2,
-         tV = XV.h - 2,
-         pV = XV.d - 2,
-         fV = [];
-       for (let IV = 0; IV < PV * tV * pV; IV++) {
-         const SV = IV % PV,
-           gV = Math.floor(IV / PV) % pV,
-           jV = Math.floor(IV / (PV * pV));
-         if (SV > 0 && SV < PV - 1 && gV > 0 && gV < pV - 1 && jV > 0 && jV < tV - 1) continue;
-         const ZV = hP(XV, NP(XV, IV)),
-           cV = ZL(VV, ZV);
-         if (null !== cV && "Fuel Rod" === YP(cV))
-           for (const XV of ZT) {
-             const PV = [ZV[0] + XV[0], ZV[1] + XV[1], ZV[2] + XV[2]];
- ... (2 more removed lines; see GitHub link above)
+     KD();
+     const FD = "KHR_materials_transmission";
+     class eD {
+       constructor(UU) {
+         this.name = FD, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._exporter = UU
```

#### 247. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L14472-L14487` → after: `L13308-L13358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R13308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L13308-L13358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L13308-L13358) · [Before (L14472-L14487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L14472-L14487)

```diff
-       return fV
-     }
- 
-     function TT(VV, XV) {
-       const {
-         lo: PV,
-         hi: tV
-       } = Zg(XV), pV = [];
-       for (let fV = PV[0]; fV < tV[0]; fV++)
-         for (let XV = PV[1]; XV < tV[1]; XV++) {
-           const IV = fV === PV[0] || fV === tV[0] - 1 || XV === PV[1] || XV === tV[1] - 1 ? 1 : Math.max(1, tV[2] - 1 - PV[2]);
-           for (let SV = PV[2]; SV < tV[2]; SV += IV) {
-             const IV = [fV, XV, SV];
-             if (!wT(VV, IV)) continue;
-             const gV = fV === PV[0] ? ZT[1] : fV === tV[0] - 1 ? ZT[0] : SV === PV[2] ? ZT[5] : SV === tV[2] - 1 ? ZT[4] : XV === PV[1] ? ZT[3] : ZT[2];
-             pV.push(nT(IV, gV))
+       dispose() {}
+       get wasUsed() {
+         return this._wasUsed
+       }
+       async postExportMaterialAdditionalTexturesAsync(UU, oU, yU) {
+         const qU = [];
+         if (yU instanceof vR) {
+           if (this._isExtensionEnabled(yU)) return yU.subSurface.refractionIntensityTexture && yU.subSurface.useGltfStyleTextures && qU.push(yU.subSurface.refractionIntensityTexture), qU
+         } else yU instanceof Uy && (yU.transmissionWeight > 0 && yU.transmissionWeightTexture && (qU.push(yU.transmissionWeightTexture), yU.transmissionColorTexture && qU.push(yU.transmissionColorTexture)), yU.subsurfaceWeight > 0 && yU.subsurfaceWeightTexture && qU.push(yU.subsu … [truncated]
+         return qU
+       }
+       _isExtensionEnabled(UU) {
+         if (UU instanceof Uy && !UU.unlit) return UU.transmissionWeight > 0 || UU.subsurfaceWeight > 0;
+         if (UU instanceof vR && !UU.unlit) {
+           const oU = UU.subSurface;
+           return oU.isRefractionEnabled && void 0 != oU.refractionIntensity && 0 != oU.refractionIntensity || null != oU.refractionIntensityTexture && oU.useGltfStyleTextures
+ ... (35 more added lines; see GitHub link above)
```

#### 248. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L14490-L14495` → after: `L13362-L13363`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R13362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L13362-L13363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L13362-L13363) · [Before (L14490-L14495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L14490-L14495)

```diff
-       return pV
-     }
- 
-     function wT(VV, XV) {
-       const PV = ZL(VV, XV);
-       return null !== PV && "Reactor Glass" === YP(PV)
+         return oU
+       }
```

#### 249. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L14498-L14502` → after: `L13367-L13368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R13367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L13367-L13368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L13367-L13368) · [Before (L14498-L14502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L14498-L14502)

```diff
-     function nT(VV, XV) {
-       return [
-         [VV[0] + .5 + .55 * XV[0], VV[1] + .5 + .55 * XV[1], VV[2] + .5 + .55 * XV[2]],
-         [0 === XV[0] ? .4 : .02, 0 === XV[1] ? .4 : .02, 0 === XV[2] ? .4 : .02]
-       ]
+     function sD() {
+       lD || (lD = !0, zq.RegisterExtension(FD, (UU => new eD(UU))))
```

#### 250. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L14506-L14557` → after: `L13375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R13375) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L13375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L13375) · [Before (L14506-L14557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L14506-L14557)

```diff
-         this.sparking = [], this.spots = new Map, this.emitter = null, this.lastFrame = -1
-       }
-       update(VV, XV, PV, tV) {
-         const pV = [],
-           fV = new Set;
-         for (const jV of XV) {
-           var IV, SV, gV;
-           const {
-             box: XV
-           } = jV;
-           if ("reactor" !== jV.kind || jV.level <= 0 || (XV.ctrl[0] - PV[0]) ** 2 + (XV.ctrl[1] - PV[1]) ** 2 + (XV.ctrl[2] - PV[2]) ** 2 > 576) continue;
-           const ZV = kT(XV);
-           fV.add(ZV);
-           let cV = this.spots.get(ZV);
-           if ((!cV || tV - cV.at > 3e3) && (cV = {
-               at: tV,
- ... (36 more removed lines; see GitHub link above)
+         this.name = aD, this.enabled = !0, this.required = !1, this._wasUsed = !1
```

#### 251. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L14559-L14561` → after: `L13377-L13378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R13377) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L13377-L13378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L13377-L13378) · [Before (L14559-L14561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L14559-L14561)

```diff
-       dispose() {
-         var VV;
-         null === (VV = this.emitter) || void 0 === VV || VV.dispose(), this.emitter = null, this.sparking = [], this.spots.clear()
+       get wasUsed() {
+         return this._wasUsed
```

#### 252. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L14563-L14568` → after: `L13380-L13385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R13380) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L13380-L13385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L13380-L13385) · [Before (L14563-L14568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L14563-L14568)

```diff
-       create(VV, XV, PV) {
-         const tV = Math.ceil(14 * jT.count * jT.life[1]) + jT.count;
-         return this.emitter = VV.createParticles(IT(jT, tV), {
-           pos: XV,
-           half: PV
-         }), this.emitter
+       dispose() {}
+       postExportMaterialAsync(UU, oU, yU) {
+         return new Promise((UU => {
+           let qU = !1;
+           yU instanceof vR ? qU = yU.unlit : yU instanceof rD.f && (qU = yU.disableLighting), qU && (this._wasUsed = !0, null == oU.extensions && (oU.extensions = {}), oU.extensions[aD] = {}), UU(oU)
+         }))
```

#### 253. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L14571-L14597` → after: `L13388-L13394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R13388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L13388-L13394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L13388-L13394) · [Before (L14571-L14597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L14571-L14597)

```diff
-     const sT = [2, 3.2],
-       YT = 1 / 3,
-       UT = 1 / .6,
-       CT = {
-         texture: pT,
-         yc: Math.ceil(18 * sT[1]) + 4,
-         minLifeTime: sT[0] / UT,
-         maxLifeTime: sT[1] / UT,
-         minEmitPower: 1,
-         maxEmitPower: 1.8333333333333335,
-         minSize: .5,
-         maxSize: .9,
-         emitRate: 0,
-         gravity: [0, .6944444444444445, 0],
-         dir1: [-.2, 1, -.2],
-         dir2: [.2, 1, .2],
- ... (11 more removed lines; see GitHub link above)
+     let JD = !1;
+ 
+     function GD() {
+       JD || (JD = !0, zq.RegisterExtension(aD, (() => new OD)))
+     }
+     GD();
+     const YD = "KHR_materials_volume";
```

#### 254. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L14600-L14611` → after: `L13397`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R13397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L13397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L13397) · [Before (L14600-L14611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L14600-L14611)

```diff
-         this.plans = VV, this.lastCheckMs = -1 / 0, this.outline = void 0, this.plumes = [], this.plumeBudget = 0, this.plumeCursor = 0, this.lastMs = 0, this.steam = null, this.hums = new Map, this.sparks = new eT, this.frame = 0, this.outline = new AL(VV)
-       }
-       onAfterRender(VV, XV, PV) {
-         const tV = performance.now(),
-           pV = 0 === this.lastMs ? 0 : Math.min(tV - this.lastMs, 250) / 1e3;
-         if (this.lastMs = tV, this.outline.fade(VV, tV), this.puff(VV, pV, PV), this.sparks.emit(VV, pV, this.frame++), tV - this.lastCheckMs < 150) return;
-         this.lastCheckMs = tV;
-         const fV = this.plans.all().filter((VV => VV.formed && ET(VV.box.ctrl, PV) <= 4096));
-         this.plumes = fV.filter((VV => "reactor" === VV.kind && VV.level > 0)).map((VV => ({
-           box: VV.box,
-           level: VV.level
-         }))), this.updateHums(VV, XV, fV, PV), this.sparks.update(VV, fV, PV, tV), this.chimeFormed(VV, XV, fV, tV)
+         this.name = YD, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._exporter = UU
```

#### 255. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L14613-L14624` → after: `L13399-L13401`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R13399) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L13399-L13401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L13399-L13401) · [Before (L14613-L14624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L14613-L14624)

```diff
-       dispose(VV) {
-         var XV;
-         this.outline.dispose(VV), null === (XV = this.steam) || void 0 === XV || XV.dispose(), this.steam = null, this.sparks.dispose();
-         for (const PV of this.hums.values()) PV.stop();
-         this.hums.clear()
-       }
-       chimeFormed(VV, XV, PV, tV) {
-         const pV = this.outline.check(VV, PV, tV);
-         pV && VV.playSound(XV, "exp_levelup", .6, 1, {
-           Cf: [pV.box.ctrl[0] + .5, pV.box.ctrl[1], pV.box.ctrl[2] + .5],
-           maxHearDist: 64
-         })
+       dispose() {}
+       get wasUsed() {
+         return this._wasUsed
```

#### 256. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L14626-L14638` → after: `L13403-L13471`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R13403) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L13403-L13471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L13403-L13471) · [Before (L14626-L14638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L14626-L14638)

```diff
-       puff(VV, XV, PV) {
-         const tV = this.plumes;
-         if (0 === tV.length || !VV.particlesEnabled()) return void(this.plumeBudget = 0);
-         const pV = tV.reduce(((VV, XV) => VV + 3 * XV.level), 0);
-         if (this.plumeBudget = Math.min(this.plumeBudget + pV * XV, 3), this.plumeBudget < 1) return;
-         this.plumeBudget--;
-         let fV = this.plumeCursor % (pV / 3);
-         this.plumeCursor++;
-         let IV = tV[0];
-         for (const cV of tV) {
-           if (fV < cV.level) {
-             IV = cV;
-             break
+       async postExportMaterialAdditionalTexturesAsync(UU, oU, yU) {
+         const qU = [];
+         if (yU instanceof vR) {
+           if (this._isExtensionEnabled(yU)) return yU.subSurface.thicknessTexture && qU.push(yU.subSurface.thicknessTexture), qU
+         } else yU instanceof Uy && (yU.transmissionWeight > 0 || yU.subsurfaceWeight > 0) && yU.geometryThicknessTexture && qU.push(yU.geometryThicknessTexture);
+         return qU
+       }
+       _isExtensionEnabled(UU) {
+         if (UU.unlit) return !1;
+         const oU = UU.subSurface;
+         return !(!oU.isRefractionEnabled && !oU.isTranslucencyEnabled) && (void 0 != oU.maximumThickness && 0 != oU.maximumThickness || void 0 != oU.tintColorAtDistance && oU.tintColorAtDistance != Number.POSITIVE_INFINITY || void 0 != oU.tintColor && oU.tintColor != dU.d.White() … [truncated]
+       }
+       _hasTexturesExtension(UU) {
+         return null != UU.subSurface.thicknessTexture
+       }
+       postExportMaterialAsync(UU, oU, yU) {
+ ... (53 more added lines; see GitHub link above)
```

#### 257. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L14640-L14674` → after: `L13473-L13474`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R13473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L13473-L13474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L13473-L13474) · [Before (L14640-L14674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L14640-L14674)

```diff
-           fV -= cV.level
-         }
-         const {
-           lo: SV,
-           hi: gV
-         } = Zg(IV.box);
-         if (function(VV, XV, PV) {
-             const tV = Math.max(VV[0] - PV[0], 0, PV[0] - XV[0]),
-               pV = Math.max(VV[2] - PV[2], 0, PV[2] - XV[2]);
-             return Math.hypot(tV, PV[1] - XV[1], pV)
-           }(SV, gV, PV) < 6 && Math.random() > YT) return;
-         const jV = [(SV[0] + gV[0]) / 2, gV[1] + .05, (SV[2] + gV[2]) / 2],
-           ZV = [(gV[0] - SV[0]) / 2 - .5, .05, (gV[2] - SV[2]) / 2 - .5];
-         this.steam ??= VV.createParticles(CT, {
-           pos: jV,
-           half: ZV
- ... (19 more removed lines; see GitHub link above)
+           UU(oU)
+         }))
```

#### 258. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L14678-L14679` → after: `L13479-L13480`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R13479) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L13479-L13480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L13479-L13480) · [Before (L14678-L14679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L14678-L14679)

```diff
-     function ET(VV, XV) {
-       return (VV[0] - XV[0]) ** 2 + (VV[1] - XV[1]) ** 2 + (VV[2] - XV[2]) ** 2
+     function HD() {
+       AD || (AD = !0, zq.RegisterExtension(YD, (UU => new QD(UU))))
```

#### 259. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L14682-L14719` → after: `L13485-L13486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R13485) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L13485-L13486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L13485-L13486) · [Before (L14682-L14719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L14682-L14719)

```diff
-       constructor() {
-         this.snapshot = {
-           fuse: null,
-           blast: null
-         }, this.listeners = new Set
-       }
-       Gw(VV, XV) {
-         let PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : performance.now();
-         const tV = [VV.baf2BombAt[0], VV.baf2BombAt[1], VV.baf2BombAt[2]],
-           pV = VV.baf2BombR;
-         if (VV.baf2BombBoom) {
-           const VV = Math.hypot(XV[0] - tV[0], XV[1] - tV[1], XV[2] - tV[2]);
-           this.mZ({
-             fuse: null,
-             blast: {
-               at: tV,
- ... (22 more removed lines; see GitHub link above)
+       constructor(UU) {
+         this.name = bD, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._exporter = UU
```

#### 260. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L14721-L14725` → after: `L13488-L13490`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R13488) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L13488-L13490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L13488-L13490) · [Before (L14721-L14725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L14721-L14725)

```diff
-       dispose() {
-         this.listeners.clear(), this.snapshot = {
-           fuse: null,
-           blast: null
-         }
+       dispose() {}
+       get wasUsed() {
+         return this._wasUsed
```

#### 261. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L14727-L14729` → after: `L13492-L13542`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R13492) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L13492-L13542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L13492-L13542) · [Before (L14727-L14729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L14727-L14729)

```diff
-       mZ(VV) {
-         this.snapshot = VV;
-         for (const XV of this.listeners) XV()
+       async postExportMaterialAdditionalTexturesAsync(UU, oU, yU) {
+         const qU = [];
+         return yU instanceof Uy && (yU.transmissionWeight > 0 && yU.transmissionScatterTexture && qU.push(yU.transmissionScatterTexture), yU.subsurfaceWeight > 0 && yU.subsurfaceColorTexture && qU.push(yU.subsurfaceColorTexture)), qU
+       }
+       _isExtensionEnabled(UU) {
+         if (UU.unlit) return !1;
+         const oU = UU.transmissionWeight > 0 && !UU.geometryThinWalled && UU.transmissionDepth > 0 && !UU.transmissionScatter.equals(dU.d.Black()),
+           yU = UU.subsurfaceWeight > 0 && !UU.geometryThinWalled;
+         return !(!oU && !yU)
+       }
+       postExportMaterialAsync(UU, oU, yU) {
+         return new Promise((UU => {
+           if (yU instanceof Uy && this._isExtensionEnabled(yU)) {
+             this._wasUsed = !0;
+             let UU = tU.q.Zero(),
+               qU = 0;
+ ... (35 more added lines; see GitHub link above)
```

#### 262. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L14732-L14782` → after: `L13545`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R13545) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L13545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L13545) · [Before (L14732-L14782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L14732-L14782)

```diff
-     const FT = (0, tV.memo)((function(VV) {
-       var XV;
-       let {
-         store: PV
-       } = VV;
-       const {
-         t: pV
-       } = (0, bp.F)(), [fV, IV] = (0, tV.useState)((() => PV.get())), [SV, gV] = (0, tV.useState)((() => performance.now()));
-       (0, tV.useEffect)((() => (IV(PV.get()), PV.subscribe((() => {
-         IV(PV.get()), gV(performance.now())
-       })))), [PV]);
-       const {
-         fuse: jV,
-         blast: ZV
-       } = fV;
-       (0, tV.useEffect)((() => {
- ... (35 more removed lines; see GitHub link above)
+     let ND = !1;
```

#### 263. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L14784-L14791` → after: `L13547-L13578`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R13547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L13547-L13578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L13547-L13578) · [Before (L14784-L14791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L14784-L14791)

```diff
-     function KT(VV) {
-       const XV = Math.min(4, Math.max(1, VV / 32));
-       return {
-         capHeight: Math.min(160, Math.max(40, 5 * VV / 4)),
-         capSpread: Math.min(5 * VV / 8, 24 * XV),
-         capThick: 6 * XV,
-         stemHalfWidth: 3 * XV,
-         puffScale: XV
+     function zD() {
+       ND || (ND = !0, zq.RegisterExtension(bD, (UU => new xD(UU)), 101))
+     }
+     zD();
+     const vD = "KHR_materials_diffuse_roughness";
+     class tD {
+       constructor(UU) {
+         this.name = vD, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._exporter = UU
+       }
+       dispose() {}
+       get wasUsed() {
+         return this._wasUsed
+       }
+       async postExportMaterialAdditionalTexturesAsync(UU, oU, yU) {
+         const qU = [];
+         if (yU instanceof ro) {
+ ... (16 more added lines; see GitHub link above)
```

#### 264. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L14796` → after: `L13590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R13590) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L13590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L13590) · [Before (L14796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L14796)

```diff
-         this.Zg = !1
+         this.name = ID, this.enabled = !0, this.required = !1, this._wasUsed = !1
```

#### 265. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L14798-L14799` → after: `L13592-L13594`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R13592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L13592-L13594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L13592-L13594) · [Before (L14798-L14799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L14798-L14799)

```diff
-       hold(VV) {
-         VV.getCameraFar() < 1e3 && (VV.setCameraFar(1e3), this.Zg = !0)
+       dispose() {}
+       get wasUsed() {
+         return this._wasUsed
```

#### 266. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L14801-L14802` → after: `L13596-L13599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R13596) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L13596-L13599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L13596-L13599) · [Before (L14801-L14802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L14801-L14802)

```diff
-       release(VV) {
-         this.Zg && (this.Zg = !1, VV.setCameraFar(null))
+       postExportMaterialAsync(UU, oU, yU) {
+         return new Promise((UU => {
+           yU instanceof Uy && (this._wasUsed = !0, oU.extensions = oU.extensions || {}, oU.extensions[ID] = {}), UU(oU)
+         }))
```

#### 267. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L14805-L14882` → after: `L13602-L13608`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R13602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L13602-L13608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L13602-L13608) · [Before (L14805-L14882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L14805-L14882)

```diff
-     const WT = 1 / .6,
-       dT = [.2, .1, .2],
-       aT = [
-         ["cannonFire1", 1, .3],
-         ["cannonFire2", .8, .25]
-       ],
-       iT = {
-         count: 200,
-         fromMs: 0,
-         toMs: 2e4,
-         life: [8, 10],
-         size: [3, 5],
-         blend: kS.g.Standard,
-         from: [
-           [255, 170, 60, .95],
-           [255, 120, 40, .9]
- ... (62 more removed lines; see GitHub link above)
+     let jD = !1;
+ 
+     function SD() {
+       jD || (jD = !0, zq.RegisterExtension(ID, (() => new BD)))
+     }
+     SD();
+     const dD = "KHR_texture_transform";
```

#### 268. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L14884-L14897` → after: `L13610-L13611`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R13610) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L13610-L13611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L13610-L13611) · [Before (L14884-L14897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L14884-L14897)

```diff
-       constructor(VV) {
-         this.store = VV, this.beacon = null, this.beaconBudget = 0, this.streams = [], this.cloud = null, this.shownBlast = null, this.lastMs = 0, this.ringAngle = 0, this.far = new rT, this.timers = []
-       }
-       onAfterRender(VV, XV) {
-         const PV = performance.now(),
-           tV = 0 === this.lastMs ? 0 : Math.min(PV - this.lastMs, 250) / 1e3;
-         this.lastMs = PV;
-         const {
-           fuse: pV,
-           blast: fV
-         } = this.store.get();
-         null !== fV && fV !== this.shownBlast && (this.shownBlast = fV, this.startBlast(VV, XV, fV, PV));
-         const IV = VV.particlesEnabled();
-         null !== pV && pV.endsAt > PV && IV ? this.emitBeacon(VV, pV, tV, PV) : this.beaconBudget = 0, null !== this.cloud && (PV - this.cloud.startMs > 33e3 ? this.disposeCloud(VV) : (this.far.hold(VV), IV && this.emitCloud(VV, tV, PV)))
+       constructor() {
+         this.name = dD, this.enabled = !0, this.required = !1, this._wasUsed = !1
```

#### 269. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L14899-L14938` → after: `L13613-L13615`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R13613) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L13613-L13615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L13613-L13615) · [Before (L14899-L14938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L14899-L14938)

```diff
-       dispose(VV) {
-         var XV;
-         null === (XV = this.beacon) || void 0 === XV || XV.dispose(), this.beacon = null, this.disposeCloud(VV);
-         for (const PV of this.timers) clearTimeout(PV);
-         this.timers.length = 0
-       }
-       emitBeacon(VV, XV, PV, tV) {
-         const pV = XV.endsAt - tV < 5e3 ? 350 : 1e3,
-           fV = .5 + .5 * Math.sin(2 * Math.PI * tV / pV);
-         if (this.beaconBudget = Math.min(this.beaconBudget + 40 * fV * PV, 4), this.beaconBudget < 1) return;
-         const IV = Math.floor(this.beaconBudget);
-         this.beaconBudget -= IV;
-         const [SV, gV, jV] = XV.at, ZV = [SV + .5, gV + 1.1, jV + .5];
-         this.beacon ??= VV.createParticles(vT, {
-           pos: ZV,
-           half: dT
- ... (24 more removed lines; see GitHub link above)
+       dispose() {}
+       get wasUsed() {
+         return this._wasUsed
```

#### 270. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L14940-L14973` → after: `L13617-L13635`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R13617) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L13617-L13635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L13617-L13635) · [Before (L14940-L14973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L14940-L14973)

```diff
-       emitCloud(VV, XV, PV) {
-         const {
-           blast: tV,
-           startMs: pV
-         } = this.cloud, fV = PV - pV, [IV, SV, gV] = tV.at, jV = KT(tV.r);
-         for (const ZV of this.streams) {
-           const {
-             spec: PV
-           } = ZV;
-           if (ZV.left <= 0 || fV < PV.fromMs) continue;
-           ZV.budget += ZV.rate * XV;
-           const pV = Math.min(Math.floor(ZV.budget), ZV.left);
-           if (pV < 1) continue;
-           ZV.budget -= pV, ZV.left -= pV;
-           const cV = ZV.particles ??= this.createStream(VV, PV, tV);
-           if (PV === iT) {
- ... (18 more removed lines; see GitHub link above)
+       postExportTexture(UU, oU, yU) {
+         if (yU.iW() || Oo.m.Warn(`${UU}: "scene" is not defined for Babylon texture ${yU.name}!`), (0 !== yU.uAng || 0 !== yU.vAng) && (Oo.m.Warn(`${UU}: Texture ${yU.name} with rotation in the u or v axis is not supported in glTF.`), 0 !== yU.uRotationCenter || 0 !== yU.vRotatio … [truncated]
+         const qU = {};
+         let RU = !1;
+         if (0 === yU.uOffset && 0 === yU.vOffset || (qU.offset = [yU.uOffset, yU.vOffset], RU = !0), 1 === yU.uScale && 1 === yU.vScale || (qU.scale = [yU.uScale, yU.vScale], RU = !0), 0 !== yU.wAng) {
+           if (0 !== yU.uRotationCenter || 0 !== yU.vRotationCenter) {
+             if (yU.homogeneousRotationInUVTransform && yU.uScale !== yU.vScale) return void Oo.m.Warn(`${UU}: Texture ${yU.name} with homogenousRotationInUVTransform, non-uniform scaling, and non-zero rotation cannot be exported with ${dD}.`);
+             Oo.m.Warn(`${UU}: Texture ${yU.name} with non-origin rotation center will be exported using an adjusted offset with ${dD}.`), qU.offset = function(UU) {
+               const {
+                 uOffset: oU,
+                 vOffset: yU,
+                 uRotationCenter: qU,
+                 vRotationCenter: RU,
+                 uScale: DU,
+                 vScale: VU,
+                 wAng: kU
+ ... (3 more added lines; see GitHub link above)
```

#### 271. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L14975-L15018` → after: `L13637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R13637) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L13637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L13637) · [Before (L14975-L15018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L14975-L15018)

```diff
-           cV.emit(pV)
-         }
-       }
-       createStream(VV, XV, PV) {
-         const {
-           r: tV
-         } = PV, pV = Math.max(XV.life[0], tV / 25), fV = XV === uT ? [.9 * pV, pV] : XV.life, IV = KT(tV), SV = XV === uT ? 1 : IV.puffScale, gV = {
-           texture: pT,
-           yc: XV.count + 4,
-           minLifeTime: fV[0] / WT,
-           maxLifeTime: fV[1] / WT,
-           minSize: XV.size[0] * SV,
-           maxSize: XV.size[1] * SV,
-           minEmitPower: 0,
-           maxEmitPower: 0,
-           emitRate: 0,
- ... (28 more removed lines; see GitHub link above)
+           qU.rotation = -yU.wAng, RU = !0
```

#### 272. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L15020` → after: `L13639`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R13639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L13639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L13639) · [Before (L15020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L15020)

```diff
-         this.streams = [], this.cloud = null, this.far.release(VV)
+         0 !== yU.coordinatesIndex && (qU.texCoord = yU.coordinatesIndex, RU = !0), RU && (this._wasUsed = !0, oU.extensions || (oU.extensions = {}), oU.extensions[dD] = qU)
```

#### 273. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L15024-L15033` → after: `L13644-L13645`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R13644) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L13644-L13645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L13644-L13645) · [Before (L15024-L15033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L15024-L15033)

```diff
-     function BT(VV, XV) {
-       return [(VV[0] + XV[0]) / 2, (VV[1] + XV[1]) / 2, (VV[2] + XV[2]) / 2, .75 * VV[3]]
-     }
- 
-     function QT(VV, XV, PV, tV, pV) {
-       try {
-         VV.playSound(XV, PV, tV, pV)
-       } catch (fV) {
-         console.error(fV)
-       }
+     function ED() {
+       XD || (XD = !0, zq.RegisterExtension(dD, (() => new uD)))
```

#### 274. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L15035-L15042` → after: `L13647-L13649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R13647) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L13647-L13649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L13647-L13649) · [Before (L15035-L15042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L15035-L15042)

```diff
-     const oT = {
-         yc: 720,
-         perS: 100
-       },
-       hT = {
-         yc: 320,
-         perS: 44
-       };
+     ED();
+     var WD = yU(43432);
+     const cD = "KHR_texture_basisu";
```

#### 275. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L15044-L15052` → after: `L13651-L13652`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R13651) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L13651-L13652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L13651-L13652) · [Before (L15044-L15052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L15044-L15052)

```diff
-       constructor() {
-         this.zone = null, this.endsAt = 0
-       }
-       start(VV, XV) {
-         this.zone = {
-           centre: [...VV.centre],
-           r: VV.r,
-           band: VV.band ? [VV.band[0], VV.band[1]] : void 0
-         }, this.endsAt = XV
+       get wasUsed() {
+         return this._wasUsed
```

#### 276. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L15054-L15055` → after: `L13654-L13655`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R13654) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L13654-L13655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L13654-L13655) · [Before (L15054-L15055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L15054-L15055)

```diff
-       stop() {
-         this.zone = null
+       constructor(UU) {
+         this.name = cD, this.enabled = !0, this.required = !0, this._wasUsed = !1, this._exporter = UU
```

#### 277. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L15057-L15074` → after: `L13657-L13665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R13657) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L13657-L13665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L13657-L13665) · [Before (L15057-L15074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L15057-L15074)

```diff
-       Gw(VV, XV) {
-         const {
-           baf2FalloutMs: PV,
-           baf2FalloutAt: tV,
-           baf2FalloutR: pV,
-           baf2FalloutY: fV
-         } = VV;
-         PV > 0 && tV && void 0 !== pV ? this.start({
-           centre: tV,
-           r: pV,
-           band: fV
-         }, XV + PV) : this.stop()
-       }
-       perS(VV, XV, PV) {
-         const tV = this.zone;
-         if (!tV) return 0;
- ... (2 more removed lines; see GitHub link above)
+       dispose() {}
+       postExportTexture(UU, oU) {
+         const yU = this._exporter._textures[oU.index],
+           qU = yU.source;
+         if (void 0 === qU) return;
+         const RU = this._exporter._images[qU];
+         "image/ktx2" === (RU.mimeType || (0, WD.h)(RU.uri)) && (yU.source = void 0, yU.extensions || (yU.extensions = {}), yU.extensions[cD] = {
+           source: qU
+         }, this._wasUsed = !0)
```

#### 278. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L15077-L15087` → after: `L13668-L13674`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R13668) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L13668-L13674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L13668-L13674) · [Before (L15077-L15087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L15077-L15087)

```diff
-     const GT = [5, 7],
-       JT = [24, 8, 24],
-       NT = .5,
-       RT = 1 / .6,
-       MT = [{
-         rgba: [150, 150, 140, .85],
-         share: .7
-       }, {
-         rgba: [120, 225, 90, .9],
-         share: .3
-       }];
+     let fD = !1;
+ 
+     function UV() {
+       fD || (fD = !0, zq.RegisterExtension(cD, (UU => new iD(UU))))
+     }
+     UV();
+     const oV = "EXT_texture_webp";
```

#### 279. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L15089-L15093` → after: `L13676-L13677`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R13676) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L13676-L13677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L13676-L13677) · [Before (L15089-L15093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L15089-L15093)

```diff
-       constructor() {
-         let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, cS.isMobile)();
-         this.state = new qT, this.tier = void 0, this.systems = null, this.budget = 0, this.lastMs = 0, this.at = [0, 0, 0], this.amounts = [0, 0], this.tier = function(VV) {
-           return VV ? hT : oT
-         }(VV)
+       get wasUsed() {
+         return this._wasUsed
```

#### 280. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L15095-L15096` → after: `L13679-L13680`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R13679) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L13679-L13680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L13679-L13680) · [Before (L15095-L15096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L15095-L15096)

```diff
-       startFallout(VV, XV) {
-         this.state.start(VV, XV)
+       constructor(UU) {
+         this.name = oV, this.enabled = !0, this.required = !0, this._wasUsed = !1, this._exporter = UU
```

#### 281. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L15098-L15099` → after: `L13682-L13690`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R13682) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L13682-L13690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L13682-L13690) · [Before (L15098-L15099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L15098-L15099)

```diff
-       stopFallout() {
-         this.state.stop()
+       dispose() {}
+       postExportTexture(UU, oU) {
+         const yU = this._exporter._textures[oU.index],
+           qU = yU.source;
+         if (void 0 === qU) return;
+         const RU = this._exporter._images[qU];
+         "image/webp" === (RU.mimeType || (0, WD.h)(RU.uri)) && (yU.source = void 0, yU.extensions || (yU.extensions = {}), yU.extensions[oV] = {
+           source: qU
+         }, this._wasUsed = !0)
```

#### 282. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L15101-L15102` → after: `L13692-L13702`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R13692) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L13692-L13702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L13692-L13702) · [Before (L15101-L15102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L15101-L15102)

```diff
-       Gw(VV) {
-         this.state.Gw(VV, performance.now())
+     }
+     let qV = !1;
+ 
+     function RV() {
+       qV || (qV = !0, zq.RegisterExtension(oV, (UU => new yV(UU))))
+     }
+     RV();
+     const DV = "EXT_texture_avif";
+     class VV {
+       get wasUsed() {
+         return this._wasUsed
```

#### 283. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L15104-L15121` → after: `L13704-L13705`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R13704) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L13704-L13705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L13704-L13705) · [Before (L15104-L15121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L15104-L15121)

```diff
-       onAfterRender(VV, XV) {
-         var PV;
-         const tV = performance.now(),
-           pV = 0 === this.lastMs ? 0 : Math.min(tV - this.lastMs, 250) / 1e3;
-         this.lastMs = tV;
-         const fV = this.state.perS(tV, XV, this.tier);
-         if (fV <= 0 || !VV.particlesEnabled()) return void(this.budget = 0);
-         this.budget = Math.min(this.budget + fV * pV, fV / 4);
-         const IV = Math.floor(this.budget);
-         if (IV < 1) return;
-         this.budget -= IV;
-         const SV = this.at;
-         SV[0] = XV[0], SV[1] = XV[1] + 12, SV[2] = XV[2];
-         const gV = null !== (PV = this.systems) && void 0 !== PV ? PV : this.create(VV, SV),
-           jV = this.amounts;
-         jV[0] = 0, jV[1] = 0;
- ... (2 more removed lines; see GitHub link above)
+       constructor(UU) {
+         this.name = DV, this.enabled = !0, this.required = !0, this._wasUsed = !1, this._exporter = UU
```

#### 284. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L15123-L15128` → after: `L13707-L13715`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R13707) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L13707-L13715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L13707-L13715) · [Before (L15123-L15128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L15123-L15128)

```diff
-       dispose() {
-         for (const XV of null !== (VV = this.systems) && void 0 !== VV ? VV : []) {
-           var VV;
-           XV.dispose()
-         }
-         this.systems = null, this.state.stop()
+       dispose() {}
+       postExportTexture(UU, oU) {
+         const yU = this._exporter._textures[oU.index],
+           qU = yU.source;
+         if (void 0 === qU) return;
+         const RU = this._exporter._images[qU];
+         "image/avif" === (RU.mimeType || (0, WD.h)(RU.uri)) && (yU.source = void 0, yU.extensions || (yU.extensions = {}), yU.extensions[DV] = {
+           source: qU
+         }, this._wasUsed = !0)
```

#### 285. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L15130-L15162` → after: `L13717-L13760`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R13717) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L13717-L13760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L13717-L13760) · [Before (L15130-L15162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L15130-L15162)

```diff
-       create(VV, XV) {
-         return this.systems = MT.map((PV => {
-           let {
-             rgba: [tV, pV, fV, IV],
-             share: SV
-           } = PV;
-           const gV = {
-             texture: "square_particle",
-             yc: Math.ceil(this.tier.yc * SV),
-             minLifeTime: GT[0] / RT,
-             maxLifeTime: GT[1] / RT,
-             minEmitPower: 1.3333333333333335,
-             maxEmitPower: 1.3333333333333335,
-             minSize: .16,
-             maxSize: .36,
-             emitRate: 0,
- ... (17 more removed lines; see GitHub link above)
+     }
+     let kV = !1;
+ 
+     function MV() {
+       kV || (kV = !0, zq.RegisterExtension(DV, (UU => new VV(UU))))
+     }
+     MV();
+     class ZV {
+       static CreateSTL(UU) {
+         let oU = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
+           yU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "stlmesh",
+           RU = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
+           DU = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
+           VU = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
+           kU = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
+           MU = arguments.length > 7 && void 0 !== arguments[7] && arguments[7];
+ ... (28 more added lines; see GitHub link above)
```

#### 286. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L15164-L15168` → after: `L13762-L13791`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R13762) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L13762-L13791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L13762-L13791) · [Before (L15164-L15168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L15164-L15168)

```diff
-           return VV.createParticles(gV, {
-             pos: XV,
-             half: JT
-           })
-         })), this.systems
+         kU && (VU = !0);
+         let mU = "",
+           CU = 0,
+           wU = 0;
+         if (RU) {
+           for (let yU = 0; yU < UU.length; yU++) {
+             const oU = UU[yU].IVU();
+             CU += oU ? oU.length / 3 : 0
+           }
+           const oU = new ArrayBuffer(84 + 50 * CU);
+           mU = new DataView(oU), wU += 80, mU.setUint32(wU, CU, DU), wU += 4
+         } else MU || (mU = "solid stlmesh\r\n");
+         for (let qU = 0; qU < UU.length; qU++) {
+           const oU = UU[qU];
+           !RU && MU && (mU += "solid " + oU.name + "\r\n"), !VU && oU instanceof Tq.d && oU.bakeCurrentTransformIntoVertices();
+           const yU = pU(oU),
+ ... (14 more added lines; see GitHub link above)
```

#### 287. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L15178-L15180` → after: `L13795-L13805`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R13795) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L13795-L13805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L13795-L13805) · [Before (L15178-L15180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L15178-L15180)

```diff
-     function xT(VV) {
-       const XV = /\|rot(\d)/.exec(VV);
-       return yT[XV ? Number(XV[1]) : 1]
+     function nV(UU, oU) {
+       let yU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 3,
+         qU = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
+       const RU = [];
+       for (let DU = 0; DU < UU.length / yU; DU++) {
+         const VU = UU[DU * yU] * (qU ? -1 : 1),
+           kU = UU[DU * yU + 1],
+           MU = UU[DU * yU + 2];
+         RU.push(`(${VU.toPrecision(oU.precision)}, ${kU.toPrecision(oU.precision)}, ${MU.toPrecision(oU.precision)})`)
+       }
+       return RU.join(", ")
```

#### 288. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L15186-L15189` → after: `L13808-L13829`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R13808) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L13808-L13829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L13808-L13829) · [Before (L15186-L15189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L15186-L15189)

```diff
-     function Xw(VV) {
-       if (-2 !== VV.count) return null;
-       const XV = xV(VV.item);
-       return null !== XV && Vw.has(XV) ? XV : null
+     function TV(UU, oU) {
+       const yU = [];
+       for (let qU = 0; qU < UU.length / 2; qU++) {
+         const RU = UU[2 * qU],
+           DU = UU[2 * qU + 1];
+         yU.push(`(${RU.toPrecision(oU.precision)}, ${(1-DU).toPrecision(oU.precision)})`)
+       }
+       return yU.join(", ")
+     }
+ 
+     function hV(UU, oU, yU, qU) {
+       const RU = UU.getVerticesData(nU.d.PositionKind),
+         DU = UU.getVerticesData(nU.d.NormalKind);
+       if (RU && DU) return `\n\tdef Mesh "Geometry"\n\t{\n        uniform token orientation = "${yU}"\n\t\tint[] faceVertexCounts = [${function(UU){const oU=UU.IVU()?.length?UU.getTotalIndices():UU.getTotalVertices();return Array(oU/3).fill(3).join(", ")}(UU)}]\n\t\tint[] faceVer … [truncated]
+       n\ tcolor3f[] primvars: displayColor = [$ {
+         nV(qU, oU, qU.length / UU.getTotalVertices())
+ ... (6 more added lines; see GitHub link above)
```

#### 289. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L15193-L15197` → after: `L13833-L13834`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R13833) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L13833-L13834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L13833-L13834) · [Before (L15193-L15197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L15193-L15197)

```diff
-       const {
-         width: XV,
-         height: PV
-       } = (0, mT.c)(VV).hitBoxDimensions;
-       return .55 / Math.max(XV, PV)
+       let oU = '#usda 1.0\n    (\n        customLayerData = {\n            string creator = "Babylon.js USDZExportAsync"\n        }\n        defaultPrim = "Root"\n        metersPerUnit = 1\n        upAxis = "Y"\n    )';
+       return oU += UU, fflate.strToU8(oU)
```

#### 290. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L15200-L15205` → after: `L13837-L13839`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R13837) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L13837-L13839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L13837-L13839) · [Before (L15200-L15205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L15200-L15205)

```diff
-     function tw(VV, XV, PV) {
-       if (!PV) return !1;
-       const tV = VV[0] + .5 - XV[0],
-         pV = VV[1] + .5 - XV[1],
-         fV = VV[2] + .5 - XV[2];
-       return tV * tV + pV * pV + fV * fV <= 576
+     function mV(UU) {
+       const oU = UU.m;
+       return `( ${CV(oU,0)}, ${CV(oU,4)}, ${CV(oU,8)}, ${CV(oU,12)} )`
```

#### 291. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L15209` → after: `L13843`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R13843) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L13843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L13843) · [Before (L15209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L15209)

```diff
-       return Math.atan2(VV[0], VV[2]) + Math.PI + XV
+       return `(${UU[oU+0]}, ${UU[oU+1]}, ${UU[oU+2]}, ${UU[oU+3]})`
```

#### 292. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L15213-L15214` → after: `L13847-L13849`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R13847) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L13847-L13849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L13847-L13849) · [Before (L15213-L15214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L15213-L15214)

```diff
-       const PV = 2 * Math.PI;
-       return (VV + PV * XV / 1e4) % PV
+       const yU = "Object_" + UU.uniqueId,
+         qU = mV(oU);
+       return `def Xform "${yU}" (\n\tprepend references = @./geometries/Geometry_${UU.geometry.uniqueId}.usda@</Geometry>\n\tprepend apiSchemas = ["MaterialBindingAPI"]\n)\n{\n\tmatrix4d xformOp:transform = ${qU}\n\tuniform token[] xformOpOrder = ["xformOp:transform"]\t\n\n    re … [truncated]
```

#### 293. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L15216-L15257` → after: `L13851-L13860`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R13851) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L13851-L13860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L13851-L13860) · [Before (L15216-L15257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L15216-L15257)

```diff
-     class Iw {
-       constructor(VV) {
-         let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => performance.now();
-         this.labels = VV, this.now = XV, this.farms = new Map, this.unsubscribe = void 0, this.checkedMs = -1 / 0, this.frameMs = NaN, this.unsubscribe = VV.subscribe((() => {
-           this.sync()
-         }))
-       }
-       onAfterRender(VV, XV) {
-         if (0 === this.farms.size) return;
-         const PV = this.now(),
-           tV = Number.isNaN(this.frameMs) ? 0 : Math.min(PV - this.frameMs, 100);
-         this.frameMs = PV, PV - this.checkedMs >= 1e3 && (this.checkedMs = PV, this.check(VV, XV));
-         for (const pV of this.farms.values()) pV.shown && pV.running && null !== pV.model && tV > 0 && (pV.spin = fw(pV.spin, tV), pV.model.setPose(pV.feet, pw(pV.front, pV.spin)))
-       }
-       dispose() {
-         this.unsubscribe();
- ... (26 more removed lines; see GitHub link above)
+ 
+     function KV(UU) {
+       switch (UU) {
+         case rU.d.TEXTURE_CLAMP_ADDRESSMODE:
+           return "clamp";
+         case rU.d.TEXTURE_MIRROR_ADDRESSMODE:
+           return "mirror";
+         case rU.d.TEXTURE_WRAP_ADDRESSMODE:
+         default:
+           return "repeat"
```

#### 294. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L15259-L15262` → after: `L13862-L13995`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R13862) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L13862-L13995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L13862-L13995) · [Before (L15259-L15262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L15259-L15262)

```diff
-       check(VV, XV) {
-         for (const PV of this.farms.values()) {
-           const [tV, pV, fV] = PV.pos, IV = ZL(VV, PV.pos);
-           null !== IV && YP(IV) === GV && tw(PV.pos, XV, "Air" === ZL(VV, [tV, pV + 1, fV])) ? (PV.running = IV.endsWith("|Running"), PV.front = xT(IV), null === PV.model && (PV.model = VV.createMobModel(PV.mob, Pw(PV.mob)), null === PV.model) || (PV.model.setPose(PV.feet, pw(PV. … [truncated]
+     }
+ 
+     function FV(UU) {
+       return `(${UU.x}, ${UU.y})`
+     }
+ 
+     function eV(UU) {
+       return `(${UU.r}, ${UU.g}, ${UU.b})`
+     }
+ 
+     function lV(UU) {
+       return "image/jpeg" === UU || "image/png" === UU
+     }
+ 
+     function sV(UU, oU, yU, RU, DU, VU) {
+       const kU = UU.getInternalTexture().uniqueId + "_" + UU.invertY,
+ ... (118 more added lines; see GitHub link above)
```

#### 295. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L15265-L15267` → after: `L13999-L14002`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R13999) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L13999-L14002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L13999-L14002) · [Before (L15265-L15267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L15265-L15267)

```diff
-       drop(VV) {
-         var XV;
-         null === (XV = VV.model) || void 0 === XV || XV.dispose(), VV.model = null, VV.shown = !1
+       return oU.determinant() < 0 && RU.Tools.Warn(`Mesh ${UU.name} has a negative scale, which may look incorrect in destinations like QuickLook.`), {
+         matrix: oU,
+         windingOrder: qU === DU.d.ClockWiseSideOrientation ? "leftHanded" : "rightHanded",
+         convertToRightHanded: VU
```

#### 296. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L15270-L15295` → after: `L14005-L14043`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R14005) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L14005-L14043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L14005-L14043) · [Before (L15270-L15295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L15270-L15295)

```diff
-     class Sw {
-       constructor() {
-         this.island = null, this.islandSite = null, this.views = [], this.status = null, this.openHeld = null, this.beamsVersion = 0, this.listeners = new Set
-       }
-       onBeams(VV) {
-         var XV;
-         this.island = VV.baf2ColIsland, this.islandSite = (XV = VV.baf2ColSite) && 8 === XV.length ? {
-           spawnXZ: [XV[0], XV[1]],
-           coreXZ: [XV[2], XV[3]],
-           minXZ: [XV[4], XV[5]],
-           maxXZ: [XV[6], XV[7]]
-         } : null, this.views = VV.baf2ColList.map((VV => ({
-           entry: ZX(VV)
-         }))), this.beamsVersion++, this.emit()
-       }
-       onStatus(VV) {
- ... (10 more removed lines; see GitHub link above)
+     async function OV(UU, oU, yU) {
+       const DU = {
+         fflateUrl: "https://unpkg.com/fflate@0.8.2",
+         includeAnchoringProperties: !0,
+         anchoringType: "plane",
+         planeAnchoringAlignment: "horizontal",
+         modelFileName: "model.usda",
+         precision: 5,
+         exportCamera: !1,
+         cameraSensorWidth: 35,
+         ...oU
+       };
+       "undefined" === typeof fflate && await RU.Tools.LoadScriptAsync(DU.fflateUrl);
+       const VU = {};
+       VU[DU.modelFileName] = null;
+       let kU = '#usda 1.0\n    (\n        customLayerData = {\n            string creator = "Babylon.js USDZExportAsync"\n        }\n        defaultPrim = "Root"\n        metersPerUnit = 1\n        upAxis = "Y"\n    )';
+ ... (23 more added lines; see GitHub link above)
```

#### 297. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L15297-L15298` → after: `L14045-L14076`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R14045) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L14045-L14076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L14045-L14076) · [Before (L15297-L15298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L15297-L15298)

```diff
-       colliders() {
-         return this.views
+       UU.activeCamera && DU.exportCamera && (kU += function(UU, oU) {
+         const yU = "Camera_" + UU.uniqueId,
+           RU = mV(qU.Matrix.RotationY(Math.PI).multiply(UU.getWorldMatrix()));
+         if (UU.mode === rU.d.ORTHOGRAPHIC_CAMERA) return `def Camera "${yU}"\n\t\t{\n\t\t\tmatrix4d xformOp:transform = ${RU}\n\t\t\tuniform token[] xformOpOrder = ["xformOp:transform"]\n\n\t\t\tfloat2 clippingRange = (${UU.minZ.toPrecision(oU.precision)}, ${UU.maxZ.toPrecision(o … [truncated]
+         {
+           const qU = UU.Ep().getAspectRatio(UU),
+             DU = oU.cameraSensorWidth || 35;
+           return `def Camera "${yU}"\n\t\t{\n\t\t\tmatrix4d xformOp:transform = ${RU}\n\t\t\tuniform token[] xformOpOrder = ["xformOp:transform"]\n\n\t\t\tfloat2 clippingRange = (${UU.minZ.toPrecision(oU.precision)}, ${UU.maxZ.toPrecision(oU.precision)})\n\t\t\tfloat focalLength  … [truncated]
+         }
+       }(UU.activeCamera, DU)), kU += "\n            }\n        }";
+       const ZU = {};
+       kU += function(UU, oU, yU) {
+         const qU = [];
+         for (const RU in UU) {
+           const DU = UU[RU];
+           qU.push(rV(DU, oU, yU))
+ ... (16 more added lines; see GitHub link above)
```

#### 298. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L15300-L15301` → after: `L14078-L14092`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R14078) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L14078-L14092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L14078-L14092) · [Before (L15300-L15301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L15300-L15301)

```diff
-       entries() {
-         return this.views.map((VV => VV.entry))
+       let nU = 0;
+       for (const qU in VU) {
+         const UU = VU[qU];
+         if (!UU) continue;
+         nU += 34 + qU.length;
+         const oU = 63 & nU;
+         if (4 !== oU) {
+           const yU = new Uint8Array(64 - oU);
+           VU[qU] = [UU, {
+             extra: {
+               12345: yU
+             }
+           }]
+         }
+         nU = UU.length
```

#### 299. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L15303-L15310` → after: `L14094-L14118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R14094) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L14094-L14118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L14094-L14118) · [Before (L15303-L15310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L15303-L15310)

```diff
-       entryAtRoot(VV) {
-         var XV;
-         return null === (XV = this.views.find((XV => {
-           let {
-             entry: PV
-           } = XV;
-           return PV.focus[0] === VV[0] && PV.focus[1] === VV[1] + 1 && PV.focus[2] === VV[2]
-         }))) || void 0 === XV ? void 0 : XV.entry
+       return fflate.zipSync(VU, {
+         level: 0
+       })
+     }
+     var JV = yU(44462);
+     class GV {
+       static Export(UU) {
+         let oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [],
+           yU = arguments.length > 2 ? arguments[2] : void 0;
+         if (!UU || 0 === UU.bones.length) throw new Error("Invalid or empty skeleton provided");
+         let qU = oU;
+         oU && 0 !== oU.length || (qU = UU.animations.map((UU => UU.name)));
+         let RU = null;
+         for (const ZU of qU) {
+           const oU = UU.getAnimationRange(ZU);
+           oU && (RU = RU ? new JV.d("animation-range", Math.min(RU.from, oU.from), Math.max(RU.to, oU.to)) : oU)
+ ... (9 more added lines; see GitHub link above)
```

#### 300. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L15312-L15313` → after: `L14120-L14143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R14120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L14120-L14143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L14120-L14143) · [Before (L15312-L15313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L15312-L15313)

```diff
-       getStatus() {
-         return this.status
+       static _BuildBoneHierarchy(UU, oU) {
+         const yU = new Map,
+           qU = [];
+         for (const RU of UU.bones) {
+           const UU = {
+             bone: RU,
+             children: [],
+             hasPositionChannels: !1,
+             hasRotationChannels: !1,
+             positionKeys: [],
+             rotationKeys: []
+           };
+           yU.set(RU, UU)
+         }
+         for (const RU of UU.bones) {
+           const UU = yU.get(RU);
+ ... (8 more added lines; see GitHub link above)
```

#### 301. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L15315-L15316` → after: `L14145-L14162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R14145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L14145-L14162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L14145-L14162) · [Before (L15315-L15316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L15315-L15316)

```diff
-       version() {
-         return this.beamsVersion
+       static _ExportHierarchy(UU, oU) {
+         let yU = "";
+         const qU = "    ".repeat(oU);
+         for (const RU of UU) {
+           const UU = RU.bone;
+           if (this._IsEndSite(RU)) {
+             yU += `${qU}End Site\n`, yU += `${qU}{\n`;
+             const oU = this._GetBoneOffset(UU);
+             yU += `${qU}    OFFSET ${oU.x.toFixed(6)} ${oU.y.toFixed(6)} ${oU.z.toFixed(6)}\n`, yU += `${qU}}\n`
+           } else {
+             yU += `${0===oU?"ROOT":`${qU}JOINT`} ${UU.name}\n`, yU += `${qU}{\n`;
+             const DU = this._GetBoneOffset(UU);
+             yU += `${qU}    OFFSET ${DU.x.toFixed(6)} ${DU.y.toFixed(6)} ${DU.z.toFixed(6)}\n`;
+             const VU = [];
+             RU.hasPositionChannels && VU.push("Xposition", "Yposition", "Zposition"), RU.hasRotationChannels && VU.push("Zrotation", "Xrotation", "Yrotation"), VU.length > 0 && (yU += `${qU}    CHANNELS ${VU.length} ${VU.join(" ")}\n`), RU.children.length > 0 && (yU += this._Expo … [truncated]
+           }
+ ... (2 more added lines; see GitHub link above)
```

#### 302. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L15318-L15319` → after: `L14164-L14165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R14164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L14164-L14165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L14164-L14165) · [Before (L15318-L15319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L15318-L15319)

```diff
-       lookLine(VV, XV) {
-         return wg(this.entries(), VV, XV)
+       static _IsEndSite(UU) {
+         return 0 === UU.children.length
```

#### 303. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L15321-L15325` → after: `L14167-L14172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R14167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L14167-L14172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L14167-L14172) · [Before (L15321-L15325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L15321-L15325)

```diff
-       lookSource() {
-         return {
-           handles: VV => Pt(VV) >= 0 || tt(VV),
-           line: (VV, XV) => this.lookLine(VV, XV),
-           version: () => this.beamsVersion
+       static _GetBoneOffset(UU) {
+         try {
+           if (!UU.getParent()) return UU.getRestMatrix().getTranslation();
+           return UU.getLocalMatrix().getTranslation()
+         } catch (oU) {
+           return qU.cp.Zero()
```

#### 304. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L15328-L15330` → after: `L14175-L14179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R14175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L14175-L14179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L14175-L14179) · [Before (L15328-L15330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L15328-L15330)

```diff
-       subscribe(VV) {
-         return this.listeners.add(VV), () => {
-           this.listeners.delete(VV)
+       static _ExportMotionData(UU, oU, yU, qU) {
+         let RU = "";
+         for (let DU = 0; DU < oU; DU++) {
+           const oU = [];
+           this._CollectFrameValues(UU, DU + yU, oU, qU), RU += oU.map((UU => UU.toFixed(6))).join(" ") + "\n"
```

#### 305. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L15333-L15334` → after: `L14183-L14196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R14183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L14183-L14196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L14183-L14196) · [Before (L15333-L15334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L15333-L15334)

```diff
-       dispose() {
-         this.listeners.clear(), this.island = null, this.views = [], this.status = null, this.openHeld = null
+       static _CollectFrameValues(UU, oU, yU, qU) {
+         for (const RU of UU)
+           if (!this._IsEndSite(RU)) {
+             if (RU.hasPositionChannels) {
+               const UU = this._GetPositionAtFrameIndex(RU.positionKeys, oU);
+               yU.push(UU.x, UU.y, UU.z)
+             }
+             if (RU.hasRotationChannels) {
+               const UU = this._GetRotationAtFrameIndex(RU.rotationKeys, oU),
+                 qU = this._QuaternionToEuler(UU);
+               yU.push(qU.z, qU.x, qU.y)
+             }
+             RU.children.length > 0 && this._CollectFrameValues(RU.children, oU, yU, qU)
+           }
```

#### 306. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L15336-L15337` → after: `L14198-L14212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R14198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L14198-L14212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L14198-L14212) · [Before (L15336-L15337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L15336-L15337)

```diff
-       emit() {
-         for (const VV of this.listeners) VV()
+       static _GetPositionAtFrameIndex(UU, oU) {
+         if (0 === UU.length) return qU.cp.Zero();
+         return UU[Math.max(0, Math.min(oU, UU.length - 1))].value.clone()
+       }
+       static _GetRotationAtFrameIndex(UU, oU) {
+         if (0 === UU.length) return qU.Quaternion.Identity();
+         return UU[Math.max(0, Math.min(oU, UU.length - 1))].value.clone()
+       }
+       static _QuaternionToEuler(UU) {
+         const oU = new qU.Matrix;
+         UU.toRotationMatrix(oU);
+         const yU = oU.m;
+         let DU, VU, kU;
+         const MU = Math.sqrt(yU[0] * yU[0] + yU[1] * yU[1]);
+         return MU > Ny.b ? (DU = Math.atan2(yU[6], yU[10]), VU = Math.atan2(-yU[2], MU), kU = Math.atan2(yU[1], yU[0])) : (DU = Math.atan2(-yU[9], yU[5]), VU = Math.atan2(-yU[2], MU), kU = 0), new qU.cp(RU.Tools.ToDegrees(DU), RU.Tools.ToDegrees(VU), RU.Tools.ToDegrees(kU))
```

#### 307. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L15345-L15357` → after: `L14216-L14228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R14216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L14216-L14228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L14216-L14228) · [Before (L15345-L15357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L15345-L15357)

```diff
-     function jw(VV, XV, PV, tV, pV, fV, IV) {
-       let SV = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0;
-       const gV = Math.cos(SV),
-         jV = Math.sin(SV),
-         ZV = VV.positions.length / 3,
-         {
-           positions: cV,
-           indices: bV
-         } = gw;
-       for (let kV = 0; kV < cV.length; kV += 3) {
-         const SV = cV[kV] * pV,
-           ZV = cV[kV + 2] * IV;
-         VV.positions.push(XV + SV * gV + ZV * jV, PV + cV[kV + 1] * fV, tV - SV * jV + ZV * gV)
+     function YV(UU) {
+       return "string" === typeof UU?.name
+     }
+     const QV = Symbol("__xml:meta$__"),
+       AV = Symbol("__xml:name$__");
+ 
+     function HV(UU, oU) {
+       Object.prototype.hasOwnProperty.call(UU.metadata, QV) || (UU.metadata[QV] = []), UU.metadata[QV].push(oU)
+     }
+ 
+     function bV(UU) {
+       return (oU, yU) => {
+         oU[AV] = UU
```

#### 308. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L15359` → after: `L14230-L14272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R14230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L14230-L14272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L14230-L14272) · [Before (L15359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L15359)

```diff
-       for (const kV of bV) VV.indices.push(ZV + kV)
+     }
+ 
+     function xV() {
+       return (UU, oU) => HV(oU, {
+         kind: "none",
+         prop: String(oU.name),
+         ignore: !0
+       })
+     }
+ 
+     function NV(UU) {
+       return (oU, yU) => HV(yU, {
+         kind: "attr",
+         prop: String(yU.name),
+         ...UU
+       })
+ ... (27 more added lines; see GitHub link above)
```

#### 309. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L15363-L15366` → after: `L14276-L14292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R14276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L14276-L14292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L14276-L14292) · [Before (L15363-L15366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L15363-L15366)

```diff
-       let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
-       return XV < 1 ? {
-         rgb: VV,
-         alpha: XV
+       if (YV(UU)) return UU;
+       const oU = (UU ?? "").trim();
+       if (!oU) return {
+         name: ""
+       };
+       const yU = oU.indexOf(":");
+       if (-1 === yU) return {
+         name: oU
+       };
+       if (-1 !== oU.indexOf(":", yU + 1)) return {
+         name: oU
+       };
+       const qU = oU.slice(0, yU),
+         RU = oU.slice(yU + 1);
+       return gV(qU) && gV(RU) ? {
+         ns: qU,
+ ... (1 more added lines; see GitHub link above)
```

#### 310. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L15368-L15370` → after: `L14294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R14294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L14294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L14294) · [Before (L15368-L15370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L15368-L15370)

```diff
-         rgb: VV,
-         alpha: 1,
-         opaque: !0
+         name: oU
```

#### 311. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L15373-L15418` → after: `L14297-L14322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R14297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L14297-L14322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L14297-L14322) · [Before (L15373-L15418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L15373-L15418)

```diff
-     class bw {
-       constructor(VV, XV) {
-         this.style = VV, this.perSource = XV, this.particles = null, this.sources = [], this.budget = 0, this.cursor = 0
-       }
-       setSources(VV) {
-         this.sources = VV, 0 === VV.length && (this.budget = 0)
-       }
-       rc(VV, XV, PV) {
-         const tV = this.sources.length;
-         if (0 !== tV) {
-           var pV, fV;
-           this.budget = Math.min(this.budget + (pV = tV, fV = this.perSource, Math.min(pV * fV, dg) * XV), 2);
-           for (let XV = 0; XV < tV && this.budget >= 1; XV++) {
-             const XV = this.sources[this.cursor % tV];
-             this.cursor = (this.cursor + 1) % tV;
-             if (!(Math.max(Math.abs(XV.x - PV[0]), Math.abs(XV.y - PV[1]), Math.abs(XV.z - PV[2])) > 32)) return this.puff(VV, XV), void this.budget--
- ... (30 more removed lines; see GitHub link above)
+ 
+     function IV(UU, oU) {
+       return oU ? `${oU}:${UU}` : UU
+     }
+     const BV = Object.freeze({
+         eps: 1e-6,
+         maxDecimalsCap: 15,
+         trimTrailingZeros: !0,
+         allowScientific: !1,
+         snapNearZero: !0
+       }),
+       jV = Object.freeze({
+         number: BV
+       });
+ 
+     function SV(UU) {
+ ... (10 more added lines; see GitHub link above)
```

#### 312. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L15421-L15467` → after: `L14325-L14328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R14325) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L14325-L14328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L14325-L14328) · [Before (L15421-L15467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L15421-L15467)

```diff
-     const kw = [
-       [1, 0, 0],
-       [-1, 0, 0],
-       [0, 0, 1],
-       [0, 0, -1],
-       [0, 1, 0]
-     ];
-     class Lw {
-       constructor() {
-         this.green = new bw(ig.green, rg), this.pink = new bw(ig.pink, Wg), this.colliders = [], this.lastMs = 0
-       }
-       setSources(VV) {
-         this.colliders = VV;
-         const XV = [],
-           PV = [];
-         for (const tV of VV) {
- ... (31 more removed lines; see GitHub link above)
+ 
+     function dV(UU) {
+       return {
+         number: SV(UU?.number)
```

#### 313. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L15475-L15525` → after: `L14333-L14347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R14333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L14333-L14347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L14333-L14347) · [Before (L15475-L15525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L15475-L15525)

```diff
-         this.store = VV, this.meshes = [], this.beams = [], this.builtVersion = -1, this.glow = new Lw
-       }
-       onAfterRender(VV) {
-         this.store.version() !== this.builtVersion && this.rebuild(VV);
-         const XV = performance.now();
-         for (const PV of this.beams) {
-           const tV = 1 + .35 * Math.sin(XV / 700 * Math.PI * 2 + PV.phase);
-           VV.setGameMesh(PV.mesh, {
-             scale: [PV.alongX ? 1 : tV, tV, PV.alongX ? tV : 1]
-           })
-         }
-         this.glow.onAfterRender(VV)
-       }
-       dispose(VV) {
-         this.clear(VV), this.glow.dispose(), this.builtVersion = -1
-       }
- ... (35 more removed lines; see GitHub link above)
+         if (this.o = UU, this._o = UU.number, !Number.isFinite(this._o.eps) || this._o.eps <= 0) throw new Error("opts.eps must be a finite, positive number")
+       }
+       toString(UU) {
+         if (!Number.isFinite(UU)) throw new Error(`Cannot format non-finite number: ${UU}`);
+         const oU = this._o,
+           yU = this._clampInt(oU.maxDecimalsCap ?? 15, 0, 20),
+           qU = oU.trimTrailingZeros ?? !0,
+           RU = oU.snapNearZero ?? !0,
+           DU = oU.zeroThreshold ?? oU.eps,
+           VU = 1 / oU.eps;
+         let kU, MU = Math.round(UU * VU) / VU;
+         if (Object.is(MU, -0) && (MU = 0), RU && Math.abs(MU) <= DU && (MU = 0), kU = void 0 !== oU.fixedDecimals ? this._clampInt(oU.fixedDecimals, 0, yU) : this._clampInt(Math.ceil(-Math.log10(oU.eps)), 0, yU), oU.allowScientific, 0 === kU) return String(Math.trunc(MU));
+         let ZU = MU.toFixed(kU);
+         if (qU && void 0 === oU.fixedDecimals && (ZU = ZU.replace(/(\.\d*?[1-9])0+$/, "$1").replace(/\.0+$/, "").replace(/\.$/, "")), /[eE]/.test(ZU)) throw new Error(`Scientific notation not allowed in XML output: ${ZU}`);
+         return ZU
```

#### 314. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L15527-L15529` → after: `L14349-L14350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R14349) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L14349-L14350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L14349-L14350) · [Before (L15527-L15529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L15527-L15529)

```diff
-       clear(VV) {
-         for (const XV of this.meshes) VV.disposeGameMesh(XV);
-         this.meshes = [], this.beams = []
+       _clampInt(UU, oU, yU) {
+         return Number.isFinite(UU) ? (UU = Math.trunc(UU), Math.max(oU, Math.min(yU, UU))) : oU
```

#### 315. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L15538-L15544` → after: `L14354-L14355`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R14354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L14354-L14355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L14354-L14355) · [Before (L15538-L15544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L15538-L15544)

```diff
-     function Ew(VV, XV, PV, tV) {
-       let pV = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : .9,
-         fV = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : .05;
-       const IV = pV / 2,
-         SV = pV + fV;
-       for (const gV of [-IV, IV])
-         for (const pV of [-IV, IV]) jw(VV, XV, PV + gV, tV + pV, SV, fV, fV), jw(VV, XV + gV, PV, tV + pV, fV, SV, fV), jw(VV, XV + gV, PV + pV, tV, fV, fV, SV)
+     function XV(UU) {
+       return UU instanceof Date
```

#### 316. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L15548` → after: `L14359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R14359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L14359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L14359) · [Before (L15548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L15548)

```diff
-       return XV => VV.isBlockInLoadedChunk(XV[0], XV[1], XV[2]) && 0 === VV.getBlockId(XV[0], XV[1], XV[2])
+       return "string" === typeof UU
```

#### 317. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L15552-L15560` → after: `L14363`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R14363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L14363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L14363) · [Before (L15552-L15560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L15552-L15560)

```diff
-       return VV.map((VV => {
-         let {
-           free: XV,
-           blocked: PV,
-           gaps: tV,
-           supports: pV
-         } = VV;
-         return `${XV.join(";")}|${PV.join(";")}|${tV.join(";")}|${pV.join(";")}`
-       })).join("/")
+       return "string" === typeof UU || "number" === typeof UU || "boolean" === typeof UU || "bigint" === typeof UU || XV(UU)
```

#### 318. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L15563-L15572` → after: `L14366-L14367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R14366) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L14366-L14367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L14366-L14367) · [Before (L15563-L15572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L15563-L15572)

```diff
-     function Kw(VV, XV, PV) {
-       let tV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : .9,
-         pV = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : .05;
-       const fV = XV[0],
-         IV = {
-           positions: [],
-           indices: []
-         };
-       for (const [SV, gV, jV] of XV) Ew(IV, SV - fV[0] + .5, gV - fV[1] + .5, jV - fV[2] + .5, tV, pV);
-       return VV.createGameMesh(IV, PV, fV)
+     function cV(UU) {
+       return "number" === typeof UU || "boolean" === typeof UU || "bigint" === typeof UU || XV(UU)
```

#### 319. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L15575-L15576` → after: `L14370-L14371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R14370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L14370-L14371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L14370-L14371) · [Before (L15575-L15576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L15575-L15576)

```diff
-       constructor(VV) {
-         this.store = VV, this.meshes = [], this.pulses = [], this.shownKey = "", this.lastCheckMs = -1 / 0
+       constructor(UU, oU) {
+         this._ns = new Map, this._prefixCount = 0, this._builder = UU, this._format = dV(oU), this._nFmt = new uV(this._format)
```

#### 320. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L15578-L15589` → after: `L14373-L14376`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R14373) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L14373-L14376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L14373-L14376) · [Before (L15578-L15589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L15578-L15589)

```diff
-       onAfterRender(VV, XV, PV) {
-         var tV;
-         const pV = null === (tV = VV.HtV(XV)) || void 0 === tV ? void 0 : tV.name;
-         if (pV !== HP && pV !== xP) return void("" !== this.shownKey && this.show(VV, "", []));
-         const fV = performance.now();
-         if (fV - this.lastCheckMs >= 200 && (this.lastCheckMs = fV, pV === HP ? this.check(VV, PV) : this.preview(VV, PV)), this.pulses.length > 0) {
-           const XV = 1 + .12 * Math.sin(fV / 1e3 * 1.25 * Math.PI * 2),
-             PV = [XV, XV, XV];
-           for (const tV of this.pulses) VV.setGameMesh(tV, {
-             scale: PV
-           })
-         }
+       withNamespace() {
+         for (var UU = arguments.length, oU = new Array(UU), yU = 0; yU < UU; yU++) oU[yU] = arguments[yU];
+         for (const qU of oU) this._assignNamespace(qU);
+         return this
```

#### 321. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L15591-L15592` → after: `L14378-L14384`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R14378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L14378-L14384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L14378-L14384) · [Before (L15591-L15592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L15591-L15592)

```diff
-       dispose(VV) {
-         this.clear(VV), this.shownKey = ""
+       serialize(UU, oU) {
+         if (!(oU = oU ?? tV(UU))) throw new Error("can not find name for given object");
+         const yU = LV(oU);
+         yU.ns && this._assignNamespace(yU.ns, "xmlns"), this._gatherNamespaces(UU, new WeakSet);
+         const qU = this._builder.ele(null, yU.name);
+         for (const [RU, DU] of Array.from(this._ns.entries())) qU.att("xmlns", DU, RU);
+         this._writeObjectContent(qU, UU, (new WeakSet).add(UU)), this._builder.end()
```

#### 322. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L15594-L15601` → after: `L14386-L14390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R14386) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L14386-L14390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L14386-L14390) · [Before (L15594-L15601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L15594-L15601)

```diff
-       check(VV, XV) {
-         const PV = Ow(VV),
-           tV = [];
-         for (const {
-             entry: fV
-           }
-           of this.store.colliders()) {
-           fV.focus.every(((VV, PV) => Math.abs(VV + .5 - XV[PV]) <= yP.GHOST_REACH)) && tV.push(Fg(fV, PV))
+       _writeObject(UU, oU, yU) {
+         if (yU.has(oU)) return;
+         if (yU.add(oU), Array.isArray(oU)) {
+           for (const qU of oU) cV(qU) || (EV(qU) ? this._builder.text(qU) : this._writeObject(UU, qU, yU));
+           return
```

#### 323. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L15604-L15626` → after: `L14393-L14438`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R14393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L14393-L14438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L14393-L14438) · [Before (L15604-L15626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L15604-L15626)

```diff
-         pV !== this.shownKey && this.show(VV, pV, tV)
-       }
-       preview(VV, XV) {
-         const PV = VV.getTargetedBlock(),
-           tV = PV ? [PV.kw[0], PV.kw[1], PV.kw[2]] : null,
-           pV = null !== tV && tV.every(((VV, PV) => Math.abs(VV + .5 - XV[PV]) <= 8)),
-           fV = this.store.site(),
-           IV = pV && fV ? function(VV, XV, PV) {
-             const tV = pt(VV);
-             if (!tV.every(XV)) return null;
-             const pV = jt(VV, PV);
-             return {
-               column: tV,
-               spots: Fg({
-                 focus: tV[1],
-                 lasers: [!1, !1, !1, !1],
- ... (7 more removed lines; see GitHub link above)
+         if (!qU) return;
+         const RU = LV(qU),
+           DU = this._getPrefix(RU),
+           VU = IV(RU.name, DU);
+         UU.ele(null, VU), this._writeObjectContent(UU, oU, yU), this._builder.end()
+       }
+       _getPrefix(UU) {
+         if (UU.ns) {
+           const oU = this._ns.get(UU.ns.toLowerCase());
+           if ("xmlns" !== oU) return oU
+         }
+       }
+       _writeObjectContent(UU, oU, yU) {
+         const qU = vV(oU) ?? [],
+           RU = new Map;
+         for (const VU of qU) {
+ ... (30 more added lines; see GitHub link above)
```

#### 324. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L15628-L15652` → after: `L14440-L14464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R14440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L14440-L14464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L14440-L14464) · [Before (L15628-L15652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L15628-L15652)

```diff
-           }(tV, Ow(VV), fV) : null,
-           SV = IV ? [IV.spots] : [],
-           gV = IV ? `preview ${tV.join(",")}|${IV.fits}|${Fw(SV)}` : "";
-         var jV, ZV;
-         gV !== this.shownKey && this.show(VV, gV, SV, null !== (jV = null === IV || void 0 === IV ? void 0 : IV.column) && void 0 !== jV ? jV : [], null === (ZV = null === IV || void 0 === IV ? void 0 : IV.fits) || void 0 === ZV || ZV)
-       }
-       show(VV, XV, PV) {
-         let tV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [],
-           pV = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4];
-         this.clear(VV), this.shownKey = XV, tV.length > 0 && this.meshes.push(Kw(VV, tV, Zw(pV ? Cw : Uw)));
-         for (const {
-             free: fV,
-             blocked: IV,
-             gaps: SV,
-             supports: gV
-           }
- ... (9 more removed lines; see GitHub link above)
+           } else cV(qU) || (EV(qU) ? this._builder.text(qU) : this._writeObject(UU, qU, yU))
+         }
+       }
+       _gatherNamespaces(UU, oU) {
+         if (oU.has(UU)) return;
+         if (oU.add(UU), Array.isArray(UU)) {
+           for (const yU of UU) WV(yU) || this._gatherNamespaces(yU, oU);
+           return
+         }
+         const yU = tV(UU);
+         yU && this._assignNamespace(yU);
+         const qU = vV(UU) ?? [],
+           RU = new Map;
+         for (const VU of qU) {
+           const UU = RU.get(VU.prop) ?? [];
+           UU.push(VU), RU.set(VU.prop, UU)
+ ... (9 more added lines; see GitHub link above)
```

#### 325. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L15654` → after: `L14466-L14477`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R14466) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L14466-L14477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L14466-L14477) · [Before (L15654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L15654)

```diff
-           IV.length > 0 && this.meshes.push(Kw(VV, IV, Zw(Yw))), SV.length > 0 && this.meshes.push(Kw(VV, SV, Zw(Uw), 1.06, .07)), gV.length > 0 && this.meshes.push(Kw(VV, gV, Zw(lw)))
+           DU.push(oU)
+         }
+         for (const VU of DU) WV(VU) || this._gatherNamespaces(VU, oU)
+       }
+       _assignNamespace(UU, oU) {
+         const yU = LV(UU);
+         if (yU?.ns) {
+           const UU = yU.ns.toLowerCase();
+           this._ns.get(UU) || this._ns.set(UU, oU ?? this._buildNsPrefix(UU))
+         } else if ("xmlns" === oU) {
+           const UU = yU.name.toLowerCase();
+           this._ns.get(UU) || this._ns.set(UU, oU ?? this._buildNsPrefix(UU))
```

#### 326. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L15657-L15659` → after: `L14480-L14490`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R14480) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L14480-L14490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L14480-L14490) · [Before (L15657-L15659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L15657-L15659)

```diff
-       clear(VV) {
-         for (const XV of this.meshes) VV.disposeGameMesh(XV);
-         this.meshes = [], this.pulses = []
+       _buildNsPrefix(UU) {
+         let oU, yU = !1;
+         do {
+           oU = "ns" + this._prefixCount++;
+           for (const UU of Array.from(this._ns.values()))
+             if (UU === oU) {
+               yU = !0;
+               break
+             }
+         } while (yU);
+         return oU
```

#### 327. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L15663-L15717` → after: `L14500-L14517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R14500) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L14500-L14517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L14500-L14517) · [Before (L15663-L15717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L15663-L15717)

```diff
-       constructor() {
-         this.stored = new Map, this.Zg = new Map, this.pending = [], this.order = [], this.recents = [], this.seq = 0, this.silos = 0, this.readOnly = !0, this.pocket = !1, this.listeners = new Set, this.version = 0
-       }
-       apply(VV) {
-         if (!VV.baf2TermOpen) return !1;
-         VV.baf2TermReset && (this.stored.clear(), this.pending = []);
-         for (const [XV, PV] of VV.baf2TermItems) PV > 0 ? this.stored.set(XV, PV) : this.stored.delete(XV);
-         if (VV.baf2TermHeld && (this.Zg = new Map(VV.baf2TermHeld)), this.pending = this.pending.filter((XV => XV.seq > VV.baf2TermAcked)), this.silos = VV.baf2TermSilos, this.readOnly = VV.baf2TermReadOnly, this.pocket = !0 === VV.baf2TermPocket, VV.baf2TermReset) this.resort();
-         else {
-           const VV = new Set(this.order);
-           for (const XV of this.stored.keys()) VV.has(XV) || this.order.push(XV)
-         }
-         return this.changed(), !0
-       }
-       resort() {
-         this.order = [...this.stored.keys()].sort(((VV, XV) => this.amount(XV) - this.amount(VV) || VV.localeCompare(XV))), this.changed()
- ... (39 more removed lines; see GitHub link above)
+       constructor(UU) {
+         this._ctxStack = [], this._d = 0, this._w = UU
+       }
+       dec(UU, oU, yU) {
+         return this._w.write(fV.Dec), this._writeAttStr(fV.VersionKeyword, UU), oU && this._writeAttStr(fV.EncodingKeyword, oU), void 0 !== yU && this._writeAttStr(fV.StandaloneKeyword, yU ? "yes" : "no"), this._w.write(fV.Question, fV.CloseTag), this
+       }
+       att(UU, oU, yU) {
+         const qU = this._peekContext();
+         if (!qU) throw new Error("att() without open element");
+         if (qU.closed) throw new Error(`att() after start tag closed for <${qU.name}>`);
+         if (this._isXmlnsDecl(UU, oU)) {
+           if (oU === fV.Xmlns) qU.defaultNs = yU, this._registerNamespace(qU, "", yU), this._writeAttStr(fV.Xmlns, yU);
+           else if (UU) this._registerNamespace(qU, oU, yU), this._writeAttStr(`${UU}:${oU}`, yU);
+           else {
+             const UU = oU.slice(6);
+             this._registerNamespace(qU, UU, yU), this._writeAttStr(oU, yU)
+ ... (2 more added lines; see GitHub link above)
```

#### 328. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L15720-L15740` → after: `L14525-L14532`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R14525) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L14525-L14532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L14525-L14532) · [Before (L15720-L15740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L15720-L15740)

```diff
-       amount(VV) {
-         var XV;
-         let PV = null !== (XV = this.stored.get(VV)) && void 0 !== XV ? XV : 0;
-         for (const tV of this.pending) tV.item === VV && (PV += tV.put ? tV.amount : -tV.amount);
-         return Math.max(0, PV)
-       }
-       heldAmount(VV) {
-         var XV;
-         let PV = null !== (XV = this.Zg.get(VV)) && void 0 !== XV ? XV : 0;
-         for (const tV of this.pending) tV.put && tV.item === VV && (PV -= tV.amount);
-         return Math.max(0, PV)
-       }
-       heldItems() {
-         let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
-         return this.order.filter((XV => XV === VV || this.heldAmount(XV) > 0))
-       }
- ... (5 more removed lines; see GitHub link above)
+       ele(UU, oU) {
+         const yU = this._peekContext();
+         yU && this._closeOpenTagIfNeeded(yU);
+         let qU = oU;
+         if (UU) {
+           qU = `${this._lookupPrefix(UU)??UU}:${oU}`
+         }
+         return this._pushContext(qU, ++this._d), this._w.write(fV.OpenTag, qU), this
```

#### 329. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L15742-L15743` → after: `L14534-L14537`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R14534) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L14534-L14537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L14534-L14537) · [Before (L15742-L15743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L15742-L15743)

```diff
-       siloCount() {
-         return this.silos
+       text(UU) {
+         const oU = this._peekContext();
+         if (!oU) throw new Error("text() without open element");
+         return this._closeOpenTagIfNeeded(oU), oU.lastToken = Uk.Text, this._w.write(this._escText(UU)), this
```

#### 330. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L15745-L15746` → after: `L14539-L14541`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R14539) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L14539-L14541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L14539-L14541) · [Before (L15745-L15746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L15745-L15746)

```diff
-       isReadOnly() {
-         return this.readOnly
+       end() {
+         const UU = this._popContext();
+         return UU && (this._d--, UU.closed ? this._w.write(fV.OpenTag, fV.Slash, UU.name, fV.CloseTag) : this._w.write(fV.Slash, fV.CloseTag)), this
```

#### 331. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L15748-L15749` → after: `L14543-L14545`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R14543) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L14543-L14545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L14543-L14545) · [Before (L15748-L15749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L15748-L15749)

```diff
-       isPocket() {
-         return this.pocket
+       _pushContext(UU, oU) {
+         const yU = new yk.Context(UU, oU);
+         return this._ctxStack.push(yU), yU
```

#### 332. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L15751-L15754` → after: `L14547-L14548`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R14547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L14547-L14548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L14547-L14548) · [Before (L15751-L15754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L15751-L15754)

```diff
-       subscribe(VV) {
-         return this.listeners.add(VV), () => {
-           this.listeners.delete(VV)
-         }
+       _popContext() {
+         return this._ctxStack.pop()
```

#### 333. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L15756-L15758` → after: `L14550-L14551`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R14550) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L14550-L14551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L14550-L14551) · [Before (L15756-L15758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L15756-L15758)

```diff
-       changed() {
-         this.version++;
-         for (const VV of this.listeners) VV()
+       _peekContext() {
+         return this._ctxStack[this._ctxStack.length - 1]
```

#### 334. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L15760-L15790` → after: `L14553-L14554`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R14553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L14553-L14554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L14553-L14554) · [Before (L15760-L15790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L15760-L15790)

```diff
-     }
-     var dw = PV(41345);
-     const aw = {
-       isBlock: VV => void 0 !== KV.j[VV],
-       harvestType: VV => {
-         var XV;
-         return null === (XV = KV.j[VV]) || void 0 === XV ? void 0 : XV.harvestType
-       },
-       harvestLevel: VV => {
-         var XV;
-         return null === (XV = KV.j[VV]) || void 0 === XV ? void 0 : XV.harvestLevel
-       },
-       dropsNothing: VV => {
-         var XV;
-         return null === (null === (XV = KV.j[VV]) || void 0 === XV ? void 0 : XV.drops)
-       },
- ... (15 more removed lines; see GitHub link above)
+       get _contextDepth() {
+         return this._ctxStack.length
```

#### 335. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L15792-L15866` → after: `L14556-L14557`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R14556) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L14556-L14557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L14556-L14557) · [Before (L15792-L15866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L15792-L15866)

```diff
-     };
- 
-     function iw(VV, XV, PV) {
-       return function(VV, XV, PV, tV) {
-         var pV, fV;
-         const IV = XV.split("|")[0],
-           SV = VV.isBlock(XV) ? XV : VV.isBlock(IV) ? IV : null;
-         if (null === SV || "rock" !== VV.harvestType(SV) || VV.dropsNothing(SV) && !Ot.has(IV)) return null;
-         const gV = PV && "rock" === VV.harvests(PV) ? null !== (pV = VV.level(PV)) && void 0 !== pV ? pV : 0 : null,
-           jV = null !== (fV = null !== tV && void 0 !== tV ? tV : VV.harvestLevel(SV)) && void 0 !== fV ? fV : 0;
-         return (null !== gV ? jV <= gV : 0 === VV.harvestLevel(SV)) ? null : wt(VV, jV)
-       }(aw, VV, XV, PV)
-     }
- 
-     function zw(VV, XV) {
-       return function(VV, XV, PV) {
- ... (59 more removed lines; see GitHub link above)
+       _writeAttStr(UU, oU) {
+         this._w.write(fV.Space, UU, fV.Equal, fV.Quote, this._escAttr(oU), fV.Quote)
```

#### 336. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L15868-L15977` → after: `L14559-L14566`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R14559) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L14559-L14566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L14559-L14566) · [Before (L15868-L15977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L15868-L15977)

```diff
-       onAfterRender(VV, XV, PV) {
-         var tV, pV, fV;
-         let IV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
-         const SV = null !== (tV = null === (pV = VV.HtV(XV)) || void 0 === pV ? void 0 : pV.name) && void 0 !== tV ? tV : null,
-           gV = VV.isPlayerCrouching(XV),
-           jV = 0 === PV ? null : this.resolve(VV, PV),
-           ZV = null !== jV && null !== IV && qw.has(jV.rootName) && function(VV, XV) {
-             return Gw.some((PV => {
-               let [tV, pV] = PV;
-               const fV = VV.getBlockId(XV[0] + tV, XV[1], XV[2] + pV);
-               return 0 !== fV && "Express Belt" === VV.getMetaInfo(fV).rootName
-             }))
-           }(VV, IV),
-           cV = this.updatePlan(0 === PV ? null : IV),
-           bV = this.tierOf(),
-           kV = null === IV ? null : (0, dw.h)(PV),
- ... (94 more removed lines; see GitHub link above)
+       _lookupPrefix(UU) {
+         let oU = this._ctxStack.length - 1;
+         if (oU >= 0)
+           do {
+             const yU = this._ctxStack[oU--],
+               qU = yU.ns2prefix?.get(UU);
+             if (qU) return qU
+           } while (oU >= 0)
```

#### 337. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L15979-L15980` → after: `L14568-L14569`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R14568) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L14568-L14569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L14568-L14569) · [Before (L15979-L15980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L15979-L15980)

```diff
-       get() {
-         return this.snapshot
+       _escText(UU) {
+         return UU.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
```

#### 338. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L15982-L15985` → after: `L14571-L14572`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R14571) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L14571-L14572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L14571-L14572) · [Before (L15982-L15985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L15982-L15985)

```diff
-       subscribe(VV) {
-         return this.listeners.add(VV), () => {
-           this.listeners.delete(VV)
-         }
+       _escAttr(UU) {
+         return this._escText(UU).replace(/"/g, "&quot;").replace(/'/g, "&apos;")
```

#### 339. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L15987-L15988` → after: `L14574-L14578`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R14574) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L14574-L14578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L14574-L14578) · [Before (L15987-L15988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L15987-L15988)

```diff
-       dispose() {
-         this.listeners.clear(), this.byRootId.clear(), this.besideMakerById.clear(), this.missesMaker = !1, this.afloatByRoot.clear(), this.afloat = !1, this.afloatKey = "", this.afloatAt = -1 / 0, this.rowsByKey.clear(), this.snapshot = ow, this.rS = 0, this.Zg = null, this.expr … [truncated]
+       _isXmlnsDecl(UU, oU) {
+         if (UU) return UU === fV.Xmlns;
+         const yU = oU.length,
+           qU = fV.Xmlns.length;
+         return yU >= qU && (oU.startsWith(fV.Xmlns) && (oU.length == qU || oU[qU] == fV.Semicolon))
```

#### 340. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L15990-L16004` → after: `L14580-L14584`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R14580) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L14580-L14584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L14580-L14584) · [Before (L15990-L16004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L15990-L16004)

```diff
-       readAfloat(VV, XV, PV) {
-         if (null === PV || 0 === XV || !SV() || !Dw(this.resolve(VV, XV).rootName)) return !1;
-         const tV = `${PV[0]},${PV[1]},${PV[2]},${XV}`,
-           pV = performance.now();
-         return tV === this.afloatKey && pV - this.afloatAt < Nw ? this.afloat : (this.afloatKey = tV, this.afloatAt = pV, function(VV, XV) {
-           for (const [PV, tV, pV] of vw) {
-             const fV = XV(VV[0] + PV, VV[1] + tV, VV[2] + pV);
-             if (void 0 === fV || null !== fV && !Dw(fV)) return !1
-           }
-           return !0
-         }(PV, ((XV, PV, tV) => function(VV, XV, PV, tV) {
-           if (!VV.isBlockInLoadedChunk(XV, PV, tV)) return;
-           const pV = VV.getBlockId(XV, PV, tV);
-           return 0 === pV ? null : VV.getMetaInfo(pV).rootName
-         }(VV, XV, PV, tV))))
+       _registerNamespace(UU, oU, yU) {
+         if (oU === fV.Xml || oU === fV.Xmlns) throw new Error(`reserved prefix '${oU}'`);
+         const qU = UU.prefix2ns.get(oU);
+         if (qU && qU !== yU) throw new Error(`prefix '${oU}' already bound to a different namespace`);
+         UU.ns2prefix.get(yU) || UU.ns2prefix.set(yU, oU), UU.prefix2ns.set(oU, yU)
```

#### 341. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L16006-L16034` → after: `L14586-L14590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R14586) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L14586-L14590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L14586-L14590) · [Before (L16006-L16034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L16006-L16034)

```diff
-       liveMoved(VV) {
-         var XV;
-         const {
-           livePos: PV
-         } = this;
-         return null === VV || VV[0] !== PV[0] || VV[1] !== PV[1] || VV[2] !== PV[2] || (null === (XV = this.live) || void 0 === XV ? void 0 : XV.version()) !== this.liveVersion
-       }
-       updatePlan(VV) {
-         const XV = null === VV ? "" : VV.join(","),
-           PV = performance.now();
-         if (XV === this.planPos && PV - this.planMs < 250) return !1;
-         this.planPos = XV, this.planMs = PV;
-         const tV = null === VV ? null : this.planAt([VV[0], VV[1], VV[2]]),
-           pV = !UL(tV, this.plan);
-         return this.plan = tV, pV
-       }
- ... (13 more removed lines; see GitHub link above)
+       _allocPrefix(UU) {
+         let oU = 1;
+         for (;;) {
+           const yU = "ns" + oU++;
+           if (!UU.prefix2ns.has(yU)) return yU
```

#### 342. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L16038-L16079` → after: `L14593-L14598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R14593) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L14593-L14598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L14593-L14598) · [Before (L16038-L16079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L16038-L16079)

```diff
-       hanging(VV) {
-         let {
-           info: XV,
-           rootName: PV
-         } = VV;
-         if (null === XV) return null;
-         let tV = this.afloatByRoot.get(PV);
-         return void 0 === tV && (tV = {
-           ...XV,
-           detail: `${hw}lookOreAfloat`,
-           detailItem: null
-         }, this.afloatByRoot.set(PV, tV)), tV
-       }
-       rowsOf(VV, XV) {
-         if (null === XV) return Qw;
-         const PV = `${VV}|${XV}`;
- ... (26 more removed lines; see GitHub link above)
+       _ensurePrefixDeclared(UU, oU) {
+         const yU = this._lookupPrefix(oU);
+         if (yU) return yU;
+         if (UU.closed) throw new Error(`can not declare namespace after start tag closed for <${UU.name}>`);
+         const qU = this._allocPrefix(UU);
+         return this._writeAttStr(`${fV.Xmlns}:${qU}`, oU), this._registerNamespace(UU, qU, oU), qU
```

#### 343. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L16081-L16100` → after: `L14600-L14601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R14600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L14600-L14601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L14600-L14601) · [Before (L16081-L16100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L16081-L16100)

```diff
-       resolve(VV, XV) {
-         const {
-           rootId: PV,
-           rootName: tV
-         } = VV.getMetaInfo(XV), pV = (0, pP.o)(tV) ? XV : PV;
-         let fV = this.byRootId.get(pV);
-         const IV = SV();
-         if (void 0 === fV || fV.nuclear !== IV) {
-           var gV;
-           const PV = function(VV) {
-             return lt(aw, VV, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : VV)
-           }(tV, VV.blockIdToBlockName(XV));
-           fV = {
-             info: PV,
-             rootName: tV,
-             live: null !== PV && !0 === (null === (gV = this.live) || void 0 === gV ? void 0 : gV.handles(tV)),
- ... (4 more removed lines; see GitHub link above)
+       _closeOpenTagIfNeeded(UU) {
+         UU.closed || (this._w.write(fV.CloseTag), UU.closed = !0)
```

#### 344. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L16103-L16225` → after: `L14604-L14608`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R14604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L14604-L14608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L14604-L14608) · [Before (L16103-L16225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L16103-L16225)

```diff
-     const Nw = 500;
-     const Rw = (0, tV.memo)((function(VV) {
-       var XV, PV;
-       let {
-         store: pV
-       } = VV;
-       const {
-         t: fV
-       } = (0, bp.F)(), [IV, SV] = (0, tV.useState)((() => pV.get()));
-       (0, tV.useEffect)((() => (SV(pV.get()), pV.subscribe((() => {
-         SV(pV.get())
-       })))), [pV]);
-       const {
-         openInGameMenuName: gV,
-         openEverythingMenuName: jV,
-         isTouchScreen: ZV
- ... (107 more removed lines; see GitHub link above)
+     yk.Context = class {
+       constructor(UU, oU) {
+         this.name = "", this.closed = !1, this.lastToken = null, this.ns2prefix = new Map, this.prefix2ns = new Map, this.defaultNs = null, this.name = UU, this.depth = oU
+       }
+     };
```

#### 345. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L16228-L16298` → after: `L14611`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R14611) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L14611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L14611) · [Before (L16228-L16298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L16228-L16298)

```diff
-         this.offsetsIndexById = new Uint8Array(65536), this.indexed = !1, this.offsetsList = [], this.hits = [], this.chunks = new Map, this.cellChunks = new Map, this.lastCheckMs = -1 / 0, this.checks = 0, this.scanFrom = 0, this.shownKey = "", this.meshes = []
-       }
-       index(VV) {
-         this.indexed = !0;
-         for (const XV of nX)
-           for (const PV of xw(XV)) {
-             const XV = VV.blockNameToBlockId(PV, !0),
-               tV = Vn(PV);
-             null !== XV && tV.length > 0 && (this.offsetsList.push(tV), this.offsetsIndexById[XV] = this.offsetsList.length)
-           }
-       }
-       onAfterRender(VV, XV) {
-         this.indexed || this.index(VV);
-         const PV = performance.now();
-         if (PV - this.lastCheckMs < 100) return;
-         this.lastCheckMs = PV, this.checks++;
- ... (55 more removed lines; see GitHub link above)
+         this.count = 0, this._chunks = []
```

#### 346. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L16300-L16355` → after: `L14613-L14617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R14613) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L14613-L14617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L14613-L14617) · [Before (L16300-L16355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L16300-L16355)

```diff
-       scan(VV, XV, PV) {
-         let [tV, pV, fV] = PV;
-         const IV = Gk.e.wc,
-           SV = this.hits;
-         SV.length = 0;
-         const gV = VV.scanBlocks(tV, pV, fV, tV + IV, pV + IV, fV + IV, this.offsetsIndexById, SV),
-           jV = [];
-         for (let ZV = 0; ZV < SV.length; ZV += 4) jV.push({
-           pos: [SV[ZV], SV[ZV + 1], SV[ZV + 2]],
-           offsets: this.offsetsList[this.offsetsIndexById[SV[ZV + 3]] - 1]
-         });
-         return XV.machines = jV, XV.cellChunks = function(VV, XV) {
-           const PV = new Set,
-             tV = [];
-           for (const {
-               pos: pV,
- ... (40 more removed lines; see GitHub link above)
+       write() {
+         for (var UU = arguments.length, oU = new Array(UU), yU = 0; yU < UU; yU++) oU[yU] = arguments[yU];
+         if (0 === oU.length) return this;
+         const qU = oU.join("");
+         return this._chunks.push(qU), this.count += qU.length, this
```

#### 347. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L16357-L16368` → after: `L14619-L14620`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R14619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L14619-L14620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L14619-L14620) · [Before (L16357-L16368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L16357-L16368)

```diff
-       build(VV, XV, PV) {
-         const tV = XV[0],
-           pV = [],
-           fV = [];
-         for (const [IV, SV, gV] of XV)(0, Mw.c)(pV, fV, [IV - tV[0] + .5, SV - tV[1] + .5, gV - tV[2] + .5], Xn, PV);
-         return VV.createGameMesh({
-           positions: pV,
-           indices: fV
-         }, {
-           rgb: PV ? tn : Pn,
-           alpha: .4
-         }, tV)
+       toString() {
+         return this._chunks.join("")
```

#### 348. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L16370-L16372` → after: `L14622-L14623`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R14622) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L14622-L14623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L14622-L14623) · [Before (L16370-L16372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L16370-L16372)

```diff
-       clearMeshes(VV) {
-         for (const XV of this.meshes) VV.disposeGameMesh(XV);
-         this.meshes = []
+       clear() {
+         this._chunks = [], this.count = 0
```

#### 349. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L16397-L16402` → after: `L14627-L14638`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R14627) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L14627-L14638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L14627-L14638) · [Before (L16397-L16402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L16397-L16402)

```diff
-       constructor() {
-         let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Sn;
-         this.style = VV, this.particles = null, this.points = new Float32Array(800), this.budget = In, this.lastMs = 0
-       }
-       static blade() {
-         return new Zn(gn)
+       constructor(UU) {
+         let oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
+         this._sink = UU, this._opts = oU, this.count = 0, this._encoder = new TextEncoder, this._pending = "", this._pendingChars = 0
+       }
+       write() {
+         for (var UU = arguments.length, oU = new Array(UU), yU = 0; yU < UU; yU++) oU[yU] = arguments[yU];
+         if (0 === oU.length) return this;
+         const qU = oU.join("");
+         if (0 === qU.length) return this;
+         this._pending += qU, this._pendingChars += qU.length;
+         const RU = this._opts.flushChars ?? 65536;
+         return this._pendingChars >= RU && this.flush(), this
```

#### 350. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L16404-L16406` → after: `L14640-L14643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R14640) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L14640-L14643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L14640-L14643) · [Before (L16404-L16406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L16404-L16406)

```diff
-       Gw(VV, XV) {
-         const PV = Math.min(XV.arcStruck, XV.arcPoints.length);
-         this.draw(VV, [XV.arcFrom, ...XV.arcPoints], XV.arcPoints.slice(0, PV))
+       flush() {
+         if (0 === this._pendingChars) return this;
+         const UU = this._encoder.encode(this._pending);
+         return this._sink.push(UU), this.count += UU.length, this._pending = "", this._pendingChars = 0, this
```

#### 351. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L16408-L16414` → after: `L14645-L14646`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R14645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L14645-L14646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L14645-L14646) · [Before (L16408-L16414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L16408-L16414)

```diff
-       onBlade(VV, XV) {
-         const [PV, tV, pV] = XV.bladeCentre, [fV, IV] = XV.bladeFacing, SV = PV - 1.5 * fV, gV = pV - 1.5 * IV, jV = Math.atan2(IV, fV), ZV = [];
-         for (let cV = 0; cV <= 8; cV++) {
-           const VV = jV - jn / 2 + jn * cV / 8;
-           ZV.push([SV + 2.5 * Math.cos(VV), tV, gV + 2.5 * Math.sin(VV)])
-         }
-         this.draw(VV, ZV, XV.bladeStruck)
+       finish() {
+         this.flush(), this._sink.push(new Uint8Array(0), !0)
```

#### 352. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L16416-L16418` → after: `L14648-L14674`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R14648) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L14648-L14674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L14648-L14674) · [Before (L16416-L16418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L16416-L16418)

```diff
-       dispose() {
-         var VV;
-         null === (VV = this.particles) || void 0 === VV || VV.stop(), this.particles = null
+       clear() {
+         this._pending = "", this._pendingChars = 0, this.count = 0
+       }
+     }
+     const Dk = "http://schemas.microsoft.com/3dmanufacturing/core/2015/02",
+       Vk = "http://schemas.microsoft.com/3dmanufacturing/trianglesets/2021/07";
+     var kk, Mk;
+     ! function(UU) {
+       UU.micron = "micron", UU.millimeter = "millimeter", UU.centimeter = "centimeter", UU.inch = "inch", UU.foot = "foot", UU.meter = "meter"
+     }(kk || (kk = {})),
+     function(UU) {
+       UU.model = "model", UU.solidsupport = "solidsupport", UU.support = "support", UU.surface = "surface", UU.other = "other"
+     }(Mk || (Mk = {}));
+     const Zk = "http://schemas.openxmlformats.org/package/2006/content-types",
+       nk = "http://schemas.openxmlformats.org/package/2006/relationships";
+     var Tk;
+ ... (11 more added lines; see GitHub link above)
```

#### 353. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L16420-L16441` → after: `L14676-L14690`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R14676) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L14676-L14690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L14676-L14690) · [Before (L16420-L16441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L16420-L16441)

```diff
-       draw(VV, XV, PV) {
-         if (!VV.particlesEnabled() || XV.length < 2) return;
-         const tV = performance.now();
-         this.budget = Math.min(In, this.budget + (tV - this.lastMs) / 1e3 * In), this.lastMs = tV;
-         const pV = [];
-         let fV = 0,
-           IV = XV[0];
-         for (const nV of XV.slice(1)) {
-           const VV = Math.min(48, Math.round(Math.hypot(nV[0] - IV[0], nV[1] - IV[1], nV[2] - IV[2]) * this.style.perBlock));
-           pV.push([IV, nV, VV]), fV += VV, IV = nV
-         }
-         const SV = PV.length;
-         fV += 10 * SV;
-         const gV = fV > this.budget ? this.budget / fV : 1;
-         if (0 === fV || gV * fV < 1) return;
-         const jV = XV[0],
- ... (6 more removed lines; see GitHub link above)
+       static IsThreeDimModel(UU) {
+         return UU === wk.ThreeDimModel
+       }
+     }
+     wk.ThreeDimModel = "http://schemas.microsoft.com/3dmanufacturing/2013/01/3dmodel", wk.Thumbnail = "http://schemas.openxmlformats.org/package/2006/relationships/metadata/thumbnail", wk.PrintTicket = "http://schemas.microsoft.com/3dmanufacturing/2013/01/printticket", wk.MustPre … [truncated]
+     let Kk = (() => {
+         let UU, oU, yU = [bV({
+             ns: Zk,
+             name: "Types"
+           })],
+           qU = [];
+         oU = class {
+           constructor() {
+             this.items = []
+           }
```

#### 354. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L16443-L16450` → after: `L14692-L14720`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R14692) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L14692-L14720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L14692-L14720) · [Before (L16443-L16450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L16443-L16450)

```diff
-         pV.forEach(((VV, XV) => {
-           let [PV, tV, pV] = VV;
-           const fV = Math.min(Math.floor(pV * gV), In - LV),
-             IV = Math.hypot(tV[0] - PV[0], tV[1] - PV[1], tV[2] - PV[2]),
-             SV = 0 === XV && IV > 0 ? Math.min(.5, .1 * IV) / IV : 0;
-           for (let gV = 0; gV < fV; gV++) {
-             const VV = SV + (gV + .5) / fV * (1 - SV);
-             TV(PV[0] + (tV[0] - PV[0]) * VV, PV[1] + (tV[1] - PV[1]) * VV, PV[2] + (tV[2] - PV[2]) * VV, .15)
+         return (0, OU.m)(oU, "ThreeMfContentTypes"), (() => {
+           const RU = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
+           (0, OU.g)(null, UU = {
+             value: oU
+           }, yU, {
+             kind: "class",
+             name: oU.name,
+             metadata: RU
+           }, null, qU), oU = UU.value, RU && Object.defineProperty(oU, Symbol.metadata, {
+             enumerable: !0,
+             configurable: !0,
+             writable: !0,
+             value: RU
+           }), (0, OU.j)(oU, qU)
+         })(), oU
+       })(),
+ ... (13 more added lines; see GitHub link above)
```

#### 355. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L16452-L16479` → after: `L14722-L14783`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R14722) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L14722-L14783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L14722-L14783) · [Before (L16452-L16479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L16452-L16479)

```diff
-         }));
-         const wV = Math.floor(10 * gV);
-         for (let nV = 0; nV < SV; nV++) {
-           const [VV, XV, tV] = PV[nV];
-           for (let PV = 0; PV < wV && LV < In; PV++) TV(VV, XV, tV, 2.5)
-         }
-         this.budget -= LV, this.particles ??= VV.createParticles(function(VV) {
-           const [XV, PV] = VV.colours;
-           return {
-             texture: "square_particle",
-             yc: 400,
-             minLifeTime: VV.life[0] / fn,
-             maxLifeTime: VV.life[1] / fn,
-             minSize: VV.size[0],
-             maxSize: VV.size[1],
-             minEmitPower: 1,
- ... (12 more removed lines; see GitHub link above)
+         };
+         return (0, OU.m)(oU, "ThreeMfContentType"), (() => {
+           const nU = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
+           yU = [NV({
+             name: {
+               ns: Zk,
+               name: "Extension"
+             }
+           })], qU = [NV({
+             name: {
+               ns: Zk,
+               name: "ContentType"
+             }
+           })], (0, OU.g)(null, null, yU, {
+             kind: "field",
+             name: "ext",
+ ... (46 more added lines; see GitHub link above)
```

#### 356. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L16481-L16494` → after: `L14785-L14879`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R14785) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L14785-L14879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L14785-L14879) · [Before (L16481-L16494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L16481-L16494)

```diff
-         }(this.style), {
-           pos: jV
-         }), this.particles.emitPoints(jV, kV, LV)
-       }
-     }
-     const cn = new Set(["Sky Spring"]);
- 
-     function bn(VV, XV, PV) {
-       const tV = VV.split("|")[0];
-       return "Air" !== XV || PV || ! function(VV) {
-         const XV = VV.split("|")[0];
-         return void 0 !== yX[XV] || cn.has(XV)
-       }(tV) ? null : VV
-     }
+         };
+         return (0, OU.m)(oU, "ThreeMfRelationships"), (() => {
+           const RU = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
+           (0, OU.g)(null, UU = {
+             value: oU
+           }, yU, {
+             kind: "class",
+             name: oU.name,
+             metadata: RU
+           }, null, qU), oU = UU.value, RU && Object.defineProperty(oU, Symbol.metadata, {
+             enumerable: !0,
+             configurable: !0,
+             writable: !0,
+             value: RU
+           }), (0, OU.j)(oU, qU)
+         })(), oU
+ ... (79 more added lines; see GitHub link above)
```

#### 357. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L16496-L16501` → after: `L14881-L14882`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R14881) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L14881-L14882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L14881-L14882) · [Before (L16496-L16501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L16496-L16501)

```diff
-       constructor() {
-         this.lastTapAt = -1 / 0
-       }
-       isNewPress(VV) {
-         const XV = VV - this.lastTapAt >= 300;
-         return this.lastTapAt = VV, XV
+       constructor(UU, oU, yU) {
+         this.contentTypes = UU, this.relationships = oU, this.model = yU
```

#### 358. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L16505-L16506` → after: `L14886-L14887`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R14886) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L14886-L14887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L14886-L14887) · [Before (L16505-L16506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L16505-L16506)

```diff
-       constructor() {
-         this.presses = new kn, this.predicted = null
+       static Zero() {
+         return new rk([0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0])
```

#### 359. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L16508-L16513` → after: `L14889-L14890`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R14889) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L14889-L14890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L14889-L14890) · [Before (L16508-L16513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L16508-L16513)

```diff
-       tap(VV, XV) {
-         const PV = this.presses.isNewPress(XV);
-         return PV && (this.predicted = {
-           station: VV,
-           at: XV
-         }), PV
+       constructor(UU) {
+         this.values = UU
```

#### 360. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L16515-L16517` → after: `L14892-L14893`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R14892) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L14892-L14893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L14892-L14893) · [Before (L16515-L16517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L16515-L16517)

```diff
-       consumeServerOpen(VV, XV) {
-         const PV = this.predicted;
-         return !(null === PV || PV.station !== VV || XV - PV.at > 2e3) && (this.predicted = null, !0)
+       toString() {
+         return this.values.join(" ")
```

#### 361. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L16521-L16522` → after: `L14897-L14898`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R14897) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L14897-L14898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L14897-L14898) · [Before (L16521-L16522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L16521-L16522)

```diff
-       constructor() {
-         this.thrustAt = -1 / 0
+       constructor(UU) {
+         this.o = UU, this._f = new uV(UU)
```

#### 362. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L16524-L16525` → after: `L14900-L14901`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R14900) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L14900-L14901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L14900-L14901) · [Before (L16524-L16525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L16524-L16525)

```diff
-       lit(VV, XV) {
-         return VV && (this.thrustAt = XV), XV - this.thrustAt < 200
+       toString(UU) {
+         return UU.values.map((UU => this._f.toString(UU))).join(" ")
```

#### 363. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L16528-L16552` → after: `L14904-L15868`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R14904) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L14904-L15868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L14904-L15868) · [Before (L16528-L16552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L16528-L16552)

```diff
-     const wn = [.1, .05, .1],
-       nn = {
-         texture: "effect_5",
-         yc: Math.ceil(48),
-         minLifeTime: .35,
-         maxLifeTime: .8,
-         minEmitPower: 1,
-         maxEmitPower: 2,
-         minSize: .2,
-         maxSize: .45,
-         emitRate: 0,
-         gravity: [0, -2, 0],
-         dir1: [-.15, -1, -.15],
-         dir2: [.15, -1, .15],
-         colorGradients: [{
-           timeFraction: 0,
- ... (9 more removed lines; see GitHub link above)
+     let Ok = (() => {
+         let UU, oU, yU, qU, RU, DU = [bV({
+             ns: Dk,
+             name: "model"
+           })],
+           VU = [],
+           kU = [],
+           MU = [],
+           ZU = [],
+           nU = [],
+           TU = [],
+           hU = [];
+         oU = class {
+           constructor() {
+             this.unit = (0, OU.j)(this, kU, kk.millimeter), this.requiredextensions = ((0, OU.j)(this, MU), (0, OU.j)(this, ZU, void 0)), this.recommendedextensions = ((0, OU.j)(this, nU), (0, OU.j)(this, TU, void 0)), this.metadata = (0, OU.j)(this, hU)
+           }
+ ... (949 more added lines; see GitHub link above)
```

#### 364. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L16554-L16555` → after: `L15870-L15871`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R15870) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L15870-L15871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L15870-L15871) · [Before (L16554-L16555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L16554-L16555)

```diff
-       constructor() {
-         this.flames = new Map, this.lit = new Set, this.hold = new Tn, this.pos = [0, 0, 0], this.camera = [0, 0, 0], this.at = [0, 0, 0]
+       constructor(UU, oU) {
+         this._object = new Qk(UU, oU)
```

#### 365. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L16557-L16558` → after: `L15873-L15874`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R15873) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L15873-L15874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L15873-L15874) · [Before (L16557-L16558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L16557-L16558)

```diff
-       Gw(VV, XV) {
-         for (const [PV, tV] of XV.baf2JetFlames) VV.isLocalPlayer(PV) || (tV ? this.lit.add(PV) : this.lit.delete(PV))
+       withName(UU) {
+         return this._object.name = UU, this
```

#### 366. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L16560-L16565` → after: `L15876-L15877`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R15876) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L15876-L15877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L15876-L15877) · [Before (L16560-L16565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L16560-L16565)

```diff
-       onAfterRender(VV, XV) {
-         const PV = performance.now(),
-           tV = this.hold.lit(this.selfThrusting(VV, XV), PV);
-         for (const [pV, fV] of this.flames)(pV === XV ? tV : this.lit.has(pV)) || this.setEmitting(fV, !1), pV === XV || VV.getPositionView(pV) ? !fV.emitting && PV - fV.offAt >= 1300 && (fV.particles.stop(), this.flames.delete(pV)) : (fV.particles.dispose(), this.flames.delete(p … [truncated]
-         tV && this.draw(VV, XV, XV);
-         for (const pV of this.lit) this.draw(VV, XV, pV)
+       withThumbnail(UU) {
+         return this._object.thumbnail = UU, this
```

#### 367. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L16567-L16569` → after: `L15879-L15881`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R15879) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L15879-L15881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L15879-L15881) · [Before (L16567-L16569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L16567-L16569)

```diff
-       dispose() {
-         for (const VV of this.flames.values()) VV.particles.dispose();
-         this.flames.clear(), this.lit.clear()
+       withProperty(UU) {
+         let oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
+         return this._object.pid = UU, this._object.id = oU, this
```

#### 368. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L16571-L16580` → after: `L15883-L15884`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R15883) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L15883-L15884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L15883-L15884) · [Before (L16571-L16580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L16571-L16580)

```diff
-       selfThrusting(VV, XV) {
-         var PV;
-         const tV = VV.getLocalPlayerMovement();
-         return !!tV && (null !== (pV = {
-           option: null !== (PV = VV.getClientOption(XV, "jumpHoldThrust")) && void 0 !== PV ? PV : null,
-           jumping: tV.jumpHeld,
-           onGround: tV.onGround,
-           alive: VV.isAlive(XV)
-         }).option && pV.option.maxUpSpeed >= 0 && pV.jumping && !pV.onGround && pV.alive);
-         var pV
+       build() {
+         return this._object
```

#### 369. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L16582-L16594` → after: `L15886-L15887`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R15886) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L15886-L15887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L15886-L15887) · [Before (L16582-L16594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L16582-L16594)

```diff
-       draw(VV, XV, PV) {
-         var tV, pV;
-         const fV = this.pos;
-         if (!VV.readDrawnPosition(PV, fV)) return;
-         const IV = VV.readDrawnPosition(XV, this.camera) ? this.camera : fV;
-         if (!((fV[0] - IV[0]) ** 2 + (fV[1] - IV[1]) ** 2 + (fV[2] - IV[2]) ** 2 < 1600) || !VV.particlesEnabled()) {
-           const VV = this.flames.get(PV);
-           return void(VV && this.setEmitting(VV, !1))
-         }
-         const SV = null !== (tV = this.flames.get(PV)) && void 0 !== tV ? tV : this.create(VV, PV, fV),
-           gV = null !== (pV = VV.getDrawnHeading(PV)) && void 0 !== pV ? pV : 0,
-           jV = this.at;
-         jV[0] = fV[0] - .35 * Math.sin(gV), jV[1] = fV[1] + 1.05, jV[2] = fV[2] - .35 * Math.cos(gV), SV.particles.moveTo(jV), this.setEmitting(SV, !0)
+       reset(UU, oU) {
+         this._object = new Qk(UU, oU)
```

#### 370. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L16596-L16597` → after: `L15889-L15892`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R15889) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L15889-L15892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L15889-L15892) · [Before (L16596-L16597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L16596-L16597)

```diff
-       setEmitting(VV, XV) {
-         VV.emitting !== XV && (VV.emitting = XV, XV || (VV.offAt = performance.now()), VV.particles.setEmitRate(XV ? 60 : 0))
+     }
+     class jk extends Bk {
+       constructor(UU) {
+         super(UU, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Mk.model), this._object.content = new zk
```

#### 371. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L16599-L16608` → after: `L15894-L15895`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R15894) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L15894-L15895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L15894-L15895) · [Before (L16599-L16608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L16599-L16608)

```diff
-       create(VV, XV, PV) {
-         const tV = {
-           particles: VV.createParticles(nn, {
-             pos: PV,
-             half: wn
-           }),
-           emitting: !1,
-           offAt: performance.now()
-         };
-         return this.flames.set(XV, tV), tV
+       withComponent(UU, oU) {
+         return this._object.content.component.push(new vk(UU, oU)), this
```

#### 372. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L16611-L16633` → after: `L15898-L15926`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R15898) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L15898-L15926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L15898-L15926) · [Before (L16611-L16633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L16611-L16633)

```diff
- 
-     function sn(VV) {
-       return "Reactor Frame" === RP("reactor", VV)
-     }
- 
-     function Yn(VV) {
-       return KP("reactor", VV) && !sn(VV) && (VV.startsWith("Reactor Glass") || VV.startsWith("Reactor Port"))
-     }
-     const Un = "baf2Goal";
-     class Cn {
-       constructor() {
-         this.goal = null, this.open = null, this.checkedAt = -1 / 0, this.subs = [ep.j.subscribe("setDirectionArrow", (VV => {
-           let {
-             id: XV,
-             position: PV
-           } = VV;
- ... (7 more removed lines; see GitHub link above)
+     class Sk extends Bk {
+       constructor(UU) {
+         super(UU, Mk.model)
+       }
+       withPostProcessHandlers(UU, oU) {
+         return this._vh = UU, this._th = oU, this
+       }
+       withData(UU) {
+         return this._object.content = this._buildMesh(UU), this
+       }
+       withMaterial(UU, oU) {
+         return this._object.pid = UU, this._object.pindex = oU, this
+       }
+       _buildMesh(UU) {
+         const oU = this._buildVertices(UU.positions),
+           yU = this._buildTriangle(UU.indices);
+ ... (13 more added lines; see GitHub link above)
```

#### 373. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L16635-L16651` → after: `L15928-L15936`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R15928) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L15928-L15936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L15928-L15936) · [Before (L16635-L16651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L16635-L16651)

```diff
-       dispose() {
-         for (const VV of this.subs) ep.j.unsubscribe(VV)
-       }
-       sideOf(VV, XV, PV, tV) {
-         const pV = this.goal;
-         if (!pV) return 0;
-         PV - this.checkedAt > 1e3 && (this.checkedAt = PV, this.open = function(VV, XV) {
-           const [PV, tV, pV] = VV.map(Math.floor);
-           if (!Yn(XV(PV, tV, pV))) return null;
-           for (const [fV, IV] of [
-               [1, 0],
-               [0, 1]
-             ]) {
-             const VV = XV(PV + fV, tV, pV + IV),
-               SV = XV(PV - fV, tV, pV - IV);
-             if (sn(SV) && Yn(VV)) return [fV, 0, IV];
- ... (1 more removed lines; see GitHub link above)
+       _buildTriangle(UU) {
+         const oU = new xk;
+         if (UU)
+           for (let yU = 0; yU < UU.length;) {
+             const qU = UU[yU++],
+               RU = UU[yU++],
+               DU = UU[yU++];
+             let VU = new Nk(qU, RU, DU);
+             this._th && (VU = this._th(VU)), oU.triangle.push(VU)
```

#### 374. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L16653-L16660` → after: `L15938`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R15938) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L15938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L15938) · [Before (L16653-L16660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L16653-L16660)

```diff
-           return null
-         }(pV, ((XV, PV, tV) => VV.blockIdToBlockName(VV.getBlockId(XV, PV, tV)))));
-         const fV = this.open;
-         if (!fV) return 0;
-         const IV = tV(pV);
-         if (Math.abs(IV.x - XV.x) > .05 || Math.abs(IV.y - XV.y) > .05) return 0;
-         const SV = tV([pV[0] + fV[0], pV[1], pV[2] + fV[2]]).x - IV.x;
-         return Math.abs(SV) < .3 ? 0 : SV > 0 ? 1 : -1
+         return oU
```

#### 375. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L16664-L16677` → after: `L15942-L15943`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R15942) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L15942-L15943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L15942-L15943) · [Before (L16664-L16677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L16664-L16677)

```diff
-       constructor() {
-         this.arrows = document.getElementsByClassName("DirectionArrow"), this.trackers = document.getElementsByClassName("Baf2QuestTracker"), this.statBars = document.getElementsByClassName("BottomScreenStatBarList"), this.toasts = document.getElementsByClassName("Baf2Toast"), th … [truncated]
-           this.boxStale = !0
-         }, this.innerWidth = window.innerWidth, this.innerHeight = window.innerHeight, this.AY = () => {
-           this.boxStale = !0, this.barsStale = !0, this.innerWidth = window.innerWidth, this.innerHeight = window.innerHeight
-         }, this.sizes = new ResizeObserver((VV => {
-           for (const XV of VV) XV.target === this.tracker ? this.boxStale = !0 : this.halfWidths.set(XV.target, XV.borderBoxSize[0].inlineSize / 2)
-         })), this.hudStyle = new MutationObserver(this.onChange), this.run = () => {
-           this.queued = !1, this.KL || this.clear()
-         }, window.addEventListener("resize", this.AY)
-       }
-       onAfterRender(VV, XV) {
-         var PV;
-         this.api = VV, this.project = null !== (PV = null === XV || void 0 === XV ? void 0 : XV.projectWorldPosToScreenPos) && void 0 !== PV ? PV : null, this.queued || this.KL || (this.queued = !0, queueMicrotask(this.run))
+       constructor(UU) {
+         this._m = new tk(UU)
```

#### 376. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L16679-L16684` → after: `L15945-L15948`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R15945) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L15945-L15948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L15945-L15948) · [Before (L16679-L16684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L16679-L16684)

```diff
-       dispose() {
-         this.KL = !0;
-         for (const VV of this.moved.keys()) VV.style.transform = "";
-         this.moved.clear();
-         for (const VV of this.sideLabels.keys()) VV.style.transform = "";
-         this.sideLabels.clear(), this.side.dispose(), this.watch(null), this.sizes.disconnect(), window.removeEventListener("resize", this.AY)
+       withColor(UU, oU) {
+         this._m.base = this._m.base ?? [];
+         let yU = this._m.base.find((oU => oU.name.toLowerCase() === UU.toLowerCase()));
+         return yU ? (yU.displaycolor = this._rgbaToHex(oU), this) : (yU = new gk(UU, this._rgbaToHex(oU)), this._m.base.push(yU), this)
```

#### 377. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L16686-L16726` → after: `L15950-L15951`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R15950) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L15950-L15951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L15950-L15951) · [Before (L16686-L16726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L16686-L16726)

```diff
-       clear() {
-         for (const fV of this.moved.keys()) fV.isConnected || this.moved.delete(fV);
-         for (const fV of this.sideLabels.keys()) fV.isConnected || this.sideLabels.delete(fV);
-         if (0 === this.arrows.length) return;
-         const VV = performance.now(),
-           XV = VV - this.refreshedAt > 1e3;
-         XV && (this.refreshedAt = VV, this.boxStale = !0, this.barsStale = !0, this.forgetGoneLabels());
-         const PV = this.trackerBox(),
-           tV = this.barsBox(),
-           pV = this.toastBox(XV);
-         (PV || tV || pV) && XV && (this.em = parseFloat(getComputedStyle(this.arrows[0]).fontSize) || this.em);
-         for (let fV = 0; fV < this.arrows.length; fV++) {
-           const XV = this.arrows[fV];
-           this.labelOffsets.set(XV, this.runLabelAside(XV, VV));
-           const IV = (PV ? this.shiftLeftOf(XV, PV) : 0) || this.shiftOnScreen(XV),
-             SV = Math.min(tV ? this.liftAbove(XV, tV, IV) : 0, pV ? this.liftAbove(XV, pV, IV) : 0),
- ... (25 more removed lines; see GitHub link above)
+       build() {
+         return this._m
```

#### 378. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L16728-L16738` → after: `L15953-L15959`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R15953) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L15953-L15959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L15953-L15959) · [Before (L16728-L16738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L16728-L16738)

```diff
-       barsBox() {
-         if (this.barsStale) {
-           var VV;
-           this.barsStale = !1;
-           const XV = null === (VV = this.statBars[0]) || void 0 === VV ? void 0 : VV.getBoundingClientRect();
-           this.bars = XV && XV.width > 0 && XV.height > 0 ? {
-             left: XV.left,
-             top: XV.top,
-             right: XV.right,
-             bottom: XV.bottom
-           } : null
+       _rgbaToHex(UU) {
+         const oU = UU => Math.round(Math.min(255, Math.max(0, 255 * Math.pow(UU, 1 / 2.2)))),
+           yU = oU(UU.r).toString(16).padStart(2, "0").toUpperCase(),
+           qU = oU(UU.g).toString(16).padStart(2, "0").toUpperCase(),
+           RU = oU(UU.b).toString(16).padStart(2, "0").toUpperCase();
+         if ("number" === typeof UU.a) {
+           return `#${yU}${qU}${RU}${Math.round(Math.min(255,Math.max(0,255*UU.a))).toString(16).padStart(2,"0").toUpperCase()}`
```

#### 379. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L16740` → after: `L15961`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R15961) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L15961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L15961) · [Before (L16740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L16740)

```diff
-         return this.bars
+         return `#${yU}${qU}${RU}`
```

#### 380. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L16742-L16755` → after: `L15963-L15966`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R15963) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L15963-L15966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L15963-L15966) · [Before (L16742-L16755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L16742-L16755)

```diff
-       toastBox(VV) {
-         var XV;
-         const PV = null !== (XV = this.toasts[0]) && void 0 !== XV ? XV : null;
-         if (PV !== this.toastEl || VV && PV) {
-           this.toastEl = PV;
-           const VV = null === PV || void 0 === PV ? void 0 : PV.getBoundingClientRect();
-           this.toast = VV && VV.width > 0 && VV.height > 0 ? {
-             left: VV.left,
-             top: VV.top,
-             right: VV.right,
-             bottom: VV.bottom
-           } : null
-         }
-         return this.toast
+     }
+     class uk {
+       constructor() {
+         this._model = new Ok, this._objects = new Map
```

#### 381. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L16757-L16776` → after: `L15968-L15969`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R15968) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L15968-L15969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L15968-L15969) · [Before (L16757-L16776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L16757-L16776)

```diff
-       liftAbove(VV, XV, PV) {
-         var tV;
-         const pV = this.anchorOf(VV);
-         if (!pV) return 0;
-         const fV = pV.x + PV + (null !== (tV = this.labelOffsets.get(VV)) && void 0 !== tV ? tV : 0),
-           {
-             halfWidth: IV,
-             labelled: SV
-           } = this.extentOf(VV),
-           gV = pV.y + this.em * (SV ? 6.2 : 3);
-         return gV < XV.top - 6 || fV + IV < XV.left - 6 || fV - IV > XV.right + 6 ? 0 : XV.top - 6 - gV
-       }
-       watch(VV) {
-         var XV, PV;
-         this.tracker && this.sizes.unobserve(this.tracker), null === (XV = this.hud) || void 0 === XV || XV.removeEventListener("scroll", this.onChange), this.hudStyle.disconnect(), this.tracker = VV, this.hud = null !== (PV = null === VV || void 0 === VV ? void 0 : VV.closest(". … [truncated]
-           passive: !0
- ... (4 more removed lines; see GitHub link above)
+       withMetaData(UU, oU, yU, qU) {
+         return this._model.metadata || (this._model.metadata = new Array), this._model.metadata.push(new Jk(UU, oU, yU, qU)), this
```

#### 382. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L16778-L16797` → after: `L15971-L15972`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R15971) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L15971-L15972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L15971-L15972) · [Before (L16778-L16797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L16778-L16797)

```diff
-       shiftLeftOf(VV, XV) {
-         var PV;
-         const tV = this.anchorOf(VV);
-         if (!tV) return 0;
-         const {
-           y: pV
-         } = tV, fV = tV.x + (null !== (PV = this.labelOffsets.get(VV)) && void 0 !== PV ? PV : 0), IV = this.em, {
-           halfWidth: SV,
-           labelled: gV
-         } = this.extentOf(VV), jV = pV - IV, ZV = fV + SV;
-         return pV + IV * (gV ? 6.2 : 3) < XV.top || jV > XV.bottom || ZV < XV.left - 6 || fV - SV > XV.right ? 0 : Math.max(XV.left - 6 - ZV, 6 - (fV - SV))
-       }
-       shiftOnScreen(VV) {
-         var XV;
-         const PV = this.anchorOf(VV);
-         if (!PV) return 0;
- ... (4 more removed lines; see GitHub link above)
+       withMaterial(UU) {
+         return UU instanceof dk && (UU = UU.build()), UU && (this._model.resources = this._model.resources ?? new Yk, this._model.resources.basematerials = this._model.resources.basematerials ?? [], this._model.resources.basematerials.push(UU)), this
```

#### 383. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L16799-L16822` → after: `L15974-L15975`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R15974) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L15974-L15975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L15974-L15975) · [Before (L16799-L16822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L16799-L16822)

```diff
-       runLabelAside(VV, XV) {
-         var PV;
-         let tV = null;
-         for (let IV = 0; IV < VV.children.length; IV++) VV.children[IV].classList.contains("DirectionArrowLabel") && (tV = VV.children[IV]);
-         if (!tV) return 0;
-         const pV = VV.classList.contains("DirectionArrowOnScreen") && this.project ? this.anchorOf(VV) : null,
-           fV = (pV && this.api ? this.side.sideOf(this.api, {
-             x: pV.x / this.innerWidth * 100,
-             y: pV.y / this.innerHeight * 100
-           }, XV, this.project) : 0) * this.halfWidthOf(tV);
-         return fV !== (null !== (PV = this.sideLabels.get(tV)) && void 0 !== PV ? PV : 0) && (tV.style.transform = 0 === fV ? "" : `translateX(-50%) translateX(${fV}px)`, 0 === fV ? this.sideLabels.delete(tV) : this.sideLabels.set(tV, fV)), fV
-       }
-       extentOf(VV) {
-         let XV = this.em,
-           PV = !1;
-         for (let tV = 0; tV < VV.children.length; tV++) {
- ... (8 more removed lines; see GitHub link above)
+       withMesh(UU) {
+         return UU instanceof Sk && (UU = UU.build()), this._model.resources = this._model.resources ?? new Yk, this._model.resources.object.push(UU), this
```

#### 384. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L16824-L16826` → after: `L15977-L15978`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R15977) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L15977-L15978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L15977-L15978) · [Before (L16824-L16826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L16824-L16826)

```diff
-       halfWidthOf(VV) {
-         let XV = this.halfWidths.get(VV);
-         return void 0 === XV && (XV = VV.offsetWidth / 2, this.halfWidths.set(VV, XV), this.sizes.observe(VV), this.labels.add(VV)), XV
+       withComponents(UU) {
+         return UU instanceof jk && (UU = UU.build()), this._model.resources = this._model.resources ?? new Yk, this._model.resources.object.push(UU), this
```

#### 385. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L16828-L16829` → after: `L15980-L15981`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R15980) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L15980-L15981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L15980-L15981) · [Before (L16828-L16829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L16828-L16829)

```diff
-       forgetGoneLabels() {
-         for (const VV of this.labels) VV.isConnected || (this.sizes.unobserve(VV), this.halfWidths.delete(VV), this.labels.delete(VV))
+       withBuild(UU, oU, yU) {
+         return this._model.build = this._model.build ?? new Lk, this._model.build.item?.push(new Ik(UU, oU, yU)), this
```

#### 386. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L16831-L16844` → after: `L15983-L15984`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R15983) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L15983-L15984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L15983-L15984) · [Before (L16831-L16844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L16831-L16844)

```diff
-       anchorOf(VV) {
-         const XV = VV.style.translate,
-           PV = this.anchors.get(VV);
-         if (PV && PV.translate === XV && PV.innerWidth === this.innerWidth && PV.innerHeight === this.innerHeight) return PV;
-         const tV = /^(-?[\d.]+)vw (-?[\d.]+)vh$/.exec(XV);
-         if (!tV) return null;
-         const pV = {
-           translate: XV,
-           x: parseFloat(tV[1]) / 100 * this.innerWidth,
-           y: parseFloat(tV[2]) / 100 * this.innerHeight,
-           innerWidth: this.innerWidth,
-           innerHeight: this.innerHeight
-         };
-         return this.anchors.set(VV, pV), pV
+       withUnit(UU) {
+         return this._model.unit = UU, this
```

#### 387. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L16846-L16869` → after: `L15986-L15987`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R15986) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L15986-L15987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L15986-L15987) · [Before (L16846-L16869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L16846-L16869)

```diff
-     }
-     const On = "Baf2ArrowText";
- 
-     function Fn(VV, XV) {
-       const PV = VV.rows.find((VV => VV.current));
-       return WV(VV.tutorial) && null !== PV && void 0 !== PV && PV.item && Wp(PV) && OV(PV.item).includes(XV) ? PV.item : null
-     }
-     const Kn = new class {
-       constructor(VV) {
-         this.select = VV, this.picks = new Map
-       }
-       open(VV, XV, PV) {
-         const tV = Fn(XV, VV);
-         null !== tV && this.sk(VV, tV, PV)
-       }
-       follow(VV, XV) {
- ... (8 more removed lines; see GitHub link above)
+       reset() {
+         return this._model = new Ok, this._objects = new Map, this
```

#### 388. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L16871-L16872` → after: `L15989-L15992`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R15989) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L15989-L15992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L15989-L15992) · [Before (L16871-L16872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L16871-L16872)

```diff
-       clear() {
-         this.picks.clear()
+       build() {
+         if (!this._model.resources?.object?.length) throw new Error("Invalid state: resources MUST be defined ");
+         if (!this._model.build?.item?.length) throw new Error("Invalid state: Build MUST be defined ");
+         return this._model
```

#### 389. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L16874-L16878` → after: `L15994-L16000`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R15994) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L15994-L16000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/288.js#L15994-L16000) · [Before (L16874-L16878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/288.js#L16874-L16878)

```diff
-       sk(VV, XV, PV) {
-         this.picks.set(VV, {
-           item: XV,
-           had: PV(XV)
-         }), this.select(VV, XV)
+     }
+     uk.KnownMetaSet = new Set(Ok.KnownMeta.map((UU => UU.toLowerCase())));
+     class Xk {
+       withContentType(UU) {
+         this._cts || (this._cts = new Kk);
+         const oU = this._cts.items;
+         return oU.some((oU => oU.ext === UU.ext && oU.ct === UU.ct)) || oU.push(UU), this
```
