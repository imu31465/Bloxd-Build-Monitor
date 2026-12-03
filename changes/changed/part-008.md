# Changed — Bundle Modifications Report (Part 008 / 090)

- **Updated at**: `2026-12-04T01:06 JST`
- **Part**: `8 / 90` (**281** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 007](part-007.md) · [Part 009 →](part-009.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/136.js` (rnibpp.06cc369f → gn1nl.b9ab5dee · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/136.js` (52 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00)

#### 12. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L19633-L19637` → after: `L281-L302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L281-L302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/136.js#L281-L302) · [Before (L19633-L19637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/136.js#L19633-L19637)

```diff
-       return lU = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(UU) {
-         return typeof UU
-       } : function(UU) {
-         return UU && "function" == typeof Symbol && UU.constructor === Symbol && UU !== Symbol.prototype ? "symbol" : typeof UU
-       }, lU(UU)
+       let {
+         label: uU,
+         options: FU,
+         value: tU,
+         onChange: aU,
+         circleInfoText: gU
+       } = UU;
+       return (0, KU.jsxs)("div", {
+         className: "SettingBox SegmentedSettingRow",
+         children: [(0, KU.jsxs)("div", {
+           className: "SliderText",
+           children: [uU, gU && (0, KU.jsx)(pU.b, {
+             className: "SettingsTextInputCircleInfo",
+             hoverInfo: gU
+           })]
+         }), (0, KU.jsx)(nU.b, {
+ ... (6 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L19639-L19666` → after: `L304-L336`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L304-L336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/136.js#L304-L336) · [Before (L19639-L19666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/136.js#L19639-L19666)

```diff
-     var sU = {
-         click: "onClick",
-         mousedown: "onMouseDown",
-         mouseup: "onMouseUp",
-         mouseover: "onMouseOver",
-         mousemove: "onMouseMove",
-         mouseout: "onMouseOut",
-         mouseenter: "onMouseEnter",
-         mouseleave: "onMouseLeave",
-         touchcancel: "onTouchCancel",
-         touchend: "onTouchEnd",
-         touchmove: "onTouchMove",
-         touchstart: "onTouchStart",
-         contextmenu: "onContextMenu",
-         dblclick: "onDoubleClick"
-       },
- ... (12 more removed lines; see GitHub link above)
+   },
+   8325: (UU, uU, FU) => {
+     FU.r(uU), FU.d(uU, {
+       default: () => VU
+     });
+     var tU = FU(55),
+       aU = FU(1872),
+       gU = FU(8242),
+       pU = FU(1471),
+       nU = FU(384),
+       NU = FU(1889),
+       dU = FU(1811),
+       AU = FU(1862),
+       oU = FU(1796),
+       WU = FU(1679),
+       KU = FU(1972),
+ ... (17 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L19668-L19675` → after: `L338-L499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L338-L499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/136.js#L338-L499) · [Before (L19668-L19675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/136.js#L19668-L19675)

```diff
-     function GU(UU, oU) {
-       var yU = [],
-         qU = [];
-       return qU = Array.isArray(oU) ? oU.map((function(UU) {
-         return rU(UU)
-       })) : [rU(oU)], JU(UU).forEach((function(UU) {
-         var oU = RU()(UU, "type.displayName") || RU()(UU, "type.name"); - 1 !== qU.indexOf(oU) && yU.push(UU)
-       })), yU
+     function zU(UU) {
+       let {
+         details: uU,
+         owner: FU,
+         onChanged: aU
+       } = UU;
+       const {
+         t: pU
+       } = (0, vU.C)(), nU = (0, AU.useNavigatePreserveSearch)(), {
+         userContext: NU
+       } = (0, bU.b)(), [WU, KU] = (0, tU.useState)(!1), [xU, LU] = (0, tU.useState)(null), [eU, CU] = (0, tU.useState)(!1), {
+         packId: iU,
+         name: sU,
+         description: zU,
+         live: JU
+       } = uU;
+ ... (146 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L19678-L19680` → after: `L510-L584`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R510) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L510-L584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/136.js#L510-L584) · [Before (L19678-L19680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/136.js#L19678-L19680)

```diff
-     function YU(UU, oU) {
-       var yU = GU(UU, oU);
-       return yU && yU[0]
+     function BU(UU) {
+       let {
+         item: uU
+       } = UU;
+       const {
+         t: FU
+       } = (0, vU.C)(), [aU] = (0, rU.h)(), [pU, nU] = (0, tU.useState)(aU), [NU, dU] = (0, tU.useState)(!1), [AU, oU] = (0, tU.useState)(!1), {
+         s3Url: WU
+       } = QU.clientSideServerUrls, {
+         width: KU,
+         height: xU
+       } = gU.y.large, LU = (0, gU.z)(WU, uU, pU, "large"), {
+         renderVersion: eU
+       } = uU;
+       return (0, yU.jsxs)("div", {
+         className: "ShaderPackPreviews",
+ ... (59 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L19682-L19720` → after: `L586-L597`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R586) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L586-L597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/136.js#L586-L597) · [Before (L19682-L19720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/136.js#L19682-L19720)

```diff
-     var QU = function(UU) {
-         if (!UU || !UU.props) return !1;
-         var oU = UU.props,
-           yU = oU.width,
-           qU = oU.height;
-         return !(!(0, mU.x)(yU) || yU <= 0 || !(0, mU.x)(qU) || qU <= 0)
-       },
-       AU = ["a", "altGlyph", "altGlyphDef", "altGlyphItem", "animate", "animateColor", "animateMotion", "animateTransform", "circle", "clipPath", "color-profile", "cursor", "defs", "desc", "ellipse", "feBlend", "feColormatrix", "feComponentTransfer", "feComposite", "feConvolveMat … [truncated]
-       HU = function(UU) {
-         return UU && UU.type && MU()(UU.type) && AU.indexOf(UU.type) >= 0
-       },
-       bU = function(UU) {
-         return UU && "object" === lU(UU) && "clipDot" in UU
-       },
-       xU = function(UU, oU, yU) {
-         if (!UU || "function" === typeof UU || "boolean" === typeof UU) return null;
- ... (23 more removed lines; see GitHub link above)
+ 
+     function MU(UU) {
+       let {
+         fullUrl: uU,
+         largeUrl: FU,
+         alt: aU,
+         onClose: gU
+       } = UU;
+       const pU = (0, tU.useRef)(null);
+       return (0, ZU.v)("popup", pU, gU), (0, tU.useEffect)((() => {
+         function UU(UU) {
+           "Escape" === UU.key && (UU.stopPropagation(), gU())
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L19722-L19733` → after: `L599-L600`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L599-L600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/136.js#L599-L600) · [Before (L19722-L19733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/136.js#L19722-L19733)

```diff
-         return !0
-       },
-       zU = function(UU, oU) {
-         if (VU()(UU) && VU()(oU)) return !0;
-         if (!VU()(UU) && !VU()(oU)) {
-           var yU = UU.props || {},
-             qU = yU.children,
-             RU = eU(yU, KU),
-             DU = oU.props || {},
-             kU = DU.children,
-             MU = eU(DU, FU);
-           return qU && kU ? (0, CU.e)(RU, MU) && NU(qU, kU) : !qU && !kU && (0, CU.e)(RU, MU)
+         return window.addEventListener("keydown", UU, !0), () => {
+           window.removeEventListener("keydown", UU, !0)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L19735-L19750` → after: `L602-L612`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L602-L612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/136.js#L602-L612) · [Before (L19735-L19750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/136.js#L19735-L19750)

```diff
-         return !1
-       },
-       vU = function(UU, oU) {
-         var yU = [],
-           qU = {};
-         return JU(UU).forEach((function(UU, RU) {
-           if (HU(UU)) yU.push(UU);
-           else if (UU) {
-             var DU = rU(UU.type),
-               VU = oU[DU] || {},
-               kU = VU.handler,
-               MU = VU.once;
-             if (kU && (!MU || !qU[DU])) {
-               var ZU = kU(UU, DU, RU);
-               yU.push(ZU), qU[DU] = !0
-             }
+       }), [gU]), (0, JU.createPortal)((0, yU.jsxs)("div", {
+         ref: pU,
+         className: "ShaderPackFullSize",
+         onClick: gU,
+         children: [(0, yU.jsx)("img", {
+           className: "ShaderPackFullSizeImage",
+           src: uU,
+           alt: aU,
+           draggable: !1,
+           style: {
+             backgroundImage: `url(${FU})`
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L19752-L19768` → after: `L614-L618`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L614-L618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/136.js#L614-L618) · [Before (L19752-L19768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/136.js#L19752-L19768)

```diff
-         })), yU
-       },
-       tU = function(UU) {
-         var oU = UU && UU.type;
-         return oU && sU[oU] ? sU[oU] : null
-       },
-       gU = function(UU, oU) {
-         return JU(oU).indexOf(UU)
-       }
-   },
-   6922: (UU, oU, yU) => {
-     function qU(UU, oU) {
-       for (var yU in UU)
-         if ({}.hasOwnProperty.call(UU, yU) && (!{}.hasOwnProperty.call(oU, yU) || UU[yU] !== oU[yU])) return !1;
-       for (var qU in oU)
-         if ({}.hasOwnProperty.call(oU, qU) && !{}.hasOwnProperty.call(UU, qU)) return !1;
- ... (1 more removed lines; see GitHub link above)
+         }), (0, yU.jsx)(oU.n, {
+           className: "ShaderPackFullSizeClose",
+           onClick: gU
+         })]
+       }), document.body)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L19770-L19780` → after: `L620`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R620) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/136.js#L620) · [Before (L19770-L19780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/136.js#L19770-L19780)

```diff
-     yU.d(oU, {
-       e: () => qU
-     })
-   },
-   7677: (UU, oU, yU) => {
-     yU.d(oU, {
-       c: () => nU
-     });
-     var qU = yU(7525),
-       RU = yU(7606),
-       DU = yU(6904);
+     const XU = 5;
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L19783-L19788` → after: `L623-L633`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R623) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L623-L633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/136.js#L623-L633) · [Before (L19783-L19788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/136.js#L19783-L19788)

```diff
-       return VU = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(UU) {
-         return typeof UU
-       } : function(UU) {
-         return UU && "function" == typeof Symbol && UU.constructor === Symbol && UU !== Symbol.prototype ? "symbol" : typeof UU
-       }, VU(UU)
-     }
+       let {
+         item: uU,
+         packUrl: FU,
+         baselineUrl: aU
+       } = UU;
+       const {
+         t: pU
+       } = (0, vU.C)(), [nU, NU] = (0, tU.useState)(50), dU = (0, tU.useRef)(!1), AU = (0, tU.useRef)(null), {
+         width: oU,
+         height: WU
+       } = gU.y.large;
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L19790-L19796` → after: `L635-L636`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R635) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L635-L636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/136.js#L635-L636) · [Before (L19790-L19796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/136.js#L19790-L19796)

```diff
-     function kU(UU, oU) {
-       var yU = Object.keys(UU);
-       if (Object.getOwnPropertySymbols) {
-         var qU = Object.getOwnPropertySymbols(UU);
-         oU && (qU = qU.filter((function(oU) {
-           return Object.getOwnPropertyDescriptor(UU, oU).enumerable
-         }))), yU.push.apply(yU, qU)
+       function KU(UU) {
+         NU((uU => (0, SU.i)(uU + UU, 0, 100)))
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L19801-L19808` → after: `L639-L641`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L639-L641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/136.js#L639-L641) · [Before (L19801-L19808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/136.js#L19801-L19808)

```diff
-     function MU(UU) {
-       for (var oU = 1; oU < arguments.length; oU++) {
-         var yU = null != arguments[oU] ? arguments[oU] : {};
-         oU % 2 ? kU(Object(yU), !0).forEach((function(oU) {
-           ZU(UU, oU, yU[oU])
-         })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(UU, Object.getOwnPropertyDescriptors(yU)) : kU(Object(yU)).forEach((function(oU) {
-           Object.defineProperty(UU, oU, Object.getOwnPropertyDescriptor(yU, oU))
-         }))
+       function xU(UU) {
+         const uU = UU.currentTarget.getBoundingClientRect();
+         NU((0, SU.i)((UU.clientX - uU.left) / uU.width * 100, 0, 100))
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L19810-L19871` → after: `L643-L703`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R643) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L643-L703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/136.js#L643-L703) · [Before (L19810-L19871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/136.js#L19810-L19871)

```diff
-       return UU
-     }
- 
-     function ZU(UU, oU, yU) {
-       return (oU = function(UU) {
-         var oU = function(UU, oU) {
-           if ("object" != VU(UU) || !UU) return UU;
-           var yU = UU[Symbol.toPrimitive];
-           if (void 0 !== yU) {
-             var qU = yU.call(UU, oU || "default");
-             if ("object" != VU(qU)) return qU;
-             throw new TypeError("@@toPrimitive must return a primitive value.")
-           }
-           return ("string" === oU ? String : Number)(UU)
-         }(UU, "string");
-         return "symbol" == VU(oU) ? oU : oU + ""
- ... (46 more removed lines; see GitHub link above)
+       return (0, jU.f)(AU, {
+         adjust: UU => {
+           KU(UU * XU)
+         },
+         setFraction: UU => {
+           NU(100 * UU)
+         },
+         endDrag: () => {}
+       }), (0, yU.jsxs)("div", {
+         ref: AU,
+         className: "ShaderPackCompare",
+         "data-pad-slider": "",
+         "data-pad-focusable": "",
+         role: "slider",
+         tabIndex: 0,
+         "aria-label": pU("shaderPackListing:compare"),
+ ... (45 more added lines; see GitHub link above)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L19901-L19905` → after: `L708-L721`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R708) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L708-L721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/136.js#L708-L721) · [Before (L19901-L19905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/136.js#L19901-L19905)

```diff
-       return VU = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(UU) {
-         return typeof UU
-       } : function(UU) {
-         return UU && "function" == typeof Symbol && UU.constructor === Symbol && UU !== Symbol.prototype ? "symbol" : typeof UU
-       }, VU(UU)
+       let {
+         side: uU,
+         onClick: FU,
+         children: tU
+       } = UU;
+       return (0, yU.jsx)("button", {
+         type: "button",
+         className: `ShaderPackStageButton ${uU}`,
+         onClick: FU,
+         children: (0, yU.jsx)("span", {
+           className: "ShaderPackStageButtonFace SmallTextBold",
+           children: tU
+         })
+       })
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L19907-L19953` → after: `L723-L734`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R723) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L723-L734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/136.js#L723-L734) · [Before (L19907-L19953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/136.js#L19907-L19953)

```diff
-     var kU = ["aria-activedescendant", "aria-atomic", "aria-autocomplete", "aria-busy", "aria-checked", "aria-colcount", "aria-colindex", "aria-colspan", "aria-controls", "aria-current", "aria-describedby", "aria-details", "aria-disabled", "aria-errormessage", "aria-expanded", "a … [truncated]
-       MU = ["points", "pathLength"],
-       ZU = {
-         svg: ["viewBox", "children"],
-         polygon: MU,
-         polyline: MU
-       },
-       nU = ["dangerouslySetInnerHTML", "onCopy", "onCopyCapture", "onCut", "onCutCapture", "onPaste", "onPasteCapture", "onCompositionEnd", "onCompositionEndCapture", "onCompositionStart", "onCompositionStartCapture", "onCompositionUpdate", "onCompositionUpdateCapture", "onFocus" … [truncated]
-       TU = function(UU, oU) {
-         if (!UU || "function" === typeof UU || "boolean" === typeof UU) return null;
-         var yU = UU;
-         if ((0, qU.isValidElement)(UU) && (yU = UU.props), !DU()(yU)) return null;
-         var RU = {};
-         return Object.keys(yU).forEach((function(UU) {
-           nU.includes(UU) && (RU[UU] = oU || function(oU) {
-             return yU[UU](yU, oU)
- ... (31 more removed lines; see GitHub link above)
+     var lU = FU(6617),
+       OU = FU(359),
+       TU = FU(853),
+       HU = FU(4616);
+     const mU = {
+       compiler: "shaderPack:compilerUnavailable",
+       download: "shaderPackListing:useDownloadFailed",
+       apiVersion: "shaderPackListing:useOtherApiVersion",
+       invalid: "shaderPackListing:useInvalid",
+       errors: "shaderPackListing:useFailsHere",
+       save: "shaderPack:saveFailed"
+     };
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L19956-L19978` → after: `L737-L777`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R737) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L737-L777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/136.js#L737-L777) · [Before (L19956-L19978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/136.js#L19956-L19978)

```diff
-       if ("object" === typeof UU && null !== UU) {
-         var oU = UU.$$typeof;
-         switch (oU) {
-           case qU:
-             switch (UU = UU.type) {
-               case DU:
-               case kU:
-               case VU:
-               case hU:
-               case PU:
-                 return UU;
-               default:
-                 switch (UU = UU && UU.$$typeof) {
-                   case nU:
-                   case ZU:
-                   case TU:
- ... (7 more removed lines; see GitHub link above)
+       const {
+         userContext: uU
+       } = (0, bU.b)(), [aU, gU] = (0, tU.useState)(null), [pU, nU] = (0, tU.useState)(!1), [NU, dU] = (0, tU.useState)(!1), [AU, oU] = (0, tU.useState)(null), WU = null === UU || void 0 === UU ? void 0 : UU.packId, KU = null === UU || void 0 === UU ? void 0 : UU.sourceHash;
+       return (0, tU.useEffect)((() => {
+         if (nU(!1), oU(null), void 0 === WU) return;
+         let UU = !1;
+         return Promise.all([(0, CU.hasUsableWebGpuAdapter)(), (0, HU.g)()]).then((uU => {
+           let [FU, tU] = uU;
+           var aU;
+           UU || (gU(FU), nU((null === tU || void 0 === tU || null === (aU = tU.listing) || void 0 === aU ? void 0 : aU.packId) === WU && tU.listing.sourceHash === KU))
+         })).catch((uU => {
+           console.error("Failed to check whether this shader pack can be used", uU), UU || gU(!1)
+         })), () => {
+           UU = !0
+         }
+       }), [WU, KU]), {
+ ... (25 more added lines; see GitHub link above)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L19980-L19981` → after: `L779`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R779) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/136.js#L779) · [Before (L19980-L19981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/136.js#L19980-L19981)

```diff
-           case RU:
-             return oU
+           }(UU)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L19985-L19992` → after: `L783`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R783) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/136.js#L783) · [Before (L19985-L19992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/136.js#L19985-L19992)

```diff
-     yU = Symbol.for("react.module.reference"), oU.isFragment = function(UU) {
-       return wU(UU) === DU
-     }
-   },
-   6911: (UU, oU, yU) => {
-     UU.exports = yU(6916)
-   },
-   6577: (UU, oU, yU) => {
+ 
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L19994-L20009` → after: `L785-L816`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R785) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L785-L816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/136.js#L785-L816) · [Before (L19994-L20009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/136.js#L19994-L20009)

```diff
-       var oU, yU, RU = "";
-       if ("string" == typeof UU || "number" == typeof UU) RU += UU;
-       else if ("object" == typeof UU)
-         if (Array.isArray(UU)) {
-           var DU = UU.length;
-           for (oU = 0; oU < DU; oU++) UU[oU] && (yU = qU(UU[oU])) && (RU && (RU += " "), RU += yU)
-         } else
-           for (yU in UU) UU[yU] && (RU && (RU += " "), RU += yU);
-       return RU
-     }
-     yU.d(oU, {
-       e: () => RU
-     });
-     const RU = function() {
-       for (var UU, oU, yU = 0, RU = "", DU = arguments.length; yU < DU; yU++)(UU = arguments[yU]) && (oU = qU(UU)) && (RU && (RU += " "), RU += oU);
-       return RU
+       let {
+         packUse: uU
+       } = UU;
+       const {
+         t: FU
+       } = (0, vU.C)(), {
+         webGpuUsable: tU,
+         inUse: aU,
+         busy: gU,
+         errorKey: pU,
+         use: nU
+       } = uU, NU = (0, TU.d)(), dU = aU && !NU;
+       return (0, yU.jsxs)("div", {
+         className: "ShaderPackUse",
+         children: [(0, yU.jsxs)(oU.r, {
+           disabled: !0 !== tU || aU || NU,
+ ... (16 more added lines; see GitHub link above)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L20021-L20029` → after: `L820-L828`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R820) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L820-L828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/136.js#L820-L828) · [Before (L20021-L20029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/136.js#L20021-L20029)

```diff
-       var UU, oU, yU = (0, RU.c)().unknown(void 0),
-         VU = yU.domain,
-         kU = yU.range,
-         MU = 0,
-         ZU = 1,
-         nU = !1,
-         TU = 0,
-         hU = 0,
-         PU = .5;
+       var UU;
+       const {
+         t: uU
+       } = (0, vU.C)(), FU = (0, AU.useNavigatePreserveSearch)(), {
+         packId: gU
+       } = (0, aU.D)(), {
+         userContext: pU,
+         isUserContextUpdating: nU
+       } = (0, bU.b)(), [WU, xU] = (0, tU.useState)(null), [LU, CU] = (0, tU.useState)(null), [iU, sU] = (0, tU.useState)(0), GU = (0, tU.useRef)(0);
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L20032-L20068` → after: `L831-L892`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R831) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L831-L892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/136.js#L831-L892) · [Before (L20032-L20068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/136.js#L20032-L20068)

```diff
-         var yU = VU().length,
-           qU = ZU < MU,
-           RU = qU ? ZU : MU,
-           DU = qU ? MU : ZU;
-         UU = (DU - RU) / Math.max(1, yU - TU + 2 * hU), nU && (UU = Math.floor(UU)), RU += (DU - RU - UU * (yU - TU)) * PU, oU = UU * (1 - TU), nU && (RU = Math.round(RU), oU = Math.round(oU));
-         var pU = function(UU, oU, yU) {
-           UU = +UU, oU = +oU, yU = (RU = arguments.length) < 2 ? (oU = UU, UU = 0, 1) : RU < 3 ? 1 : +yU;
-           for (var qU = -1, RU = 0 | Math.max(0, Math.ceil((oU - UU) / yU)), DU = new Array(RU); ++qU < RU;) DU[qU] = UU + qU * yU;
-           return DU
-         }(yU).map((function(oU) {
-           return RU + UU * oU
-         }));
-         return kU(qU ? pU.reverse() : pU)
-       }
-       return delete yU.unknown, yU.domain = function(UU) {
-         return arguments.length ? (VU(UU), pU()) : VU()
- ... (21 more removed lines; see GitHub link above)
+         var UU;
+         null !== (UU = (0, AU.getPreviousLocation)()) && void 0 !== UU && UU.startsWith(EU.eb) ? FU(-1) : FU(EU.eb)
+       }(0, eU.e)(PU), (0, rU.d)(), (0, tU.useEffect)((() => {
+         if (nU || void 0 === gU) return;
+         const UU = ++GU.current;
+         CU(null), qU.e.getShaderPack(pU, gU).then((uU => {
+           GU.current === UU && xU(uU)
+         })).catch((uU => {
+           GU.current === UU && (console.error("Failed to get the shader pack", uU), xU(null), CU({
+             error: uU
+           }))
+         }))
+       }), [gU, pU, nU, iU]);
+       const hU = () => {
+           sU((UU => UU + 1))
+         },
+ ... (46 more added lines; see GitHub link above)
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L20148-L20149` → after: `L897-L899`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R897) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L897-L899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/136.js#L897-L899) · [Before (L20148-L20149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/136.js#L20148-L20149)

```diff
-         _intern: yU,
-         _key: qU
+         item: uU,
+         favourites: FU,
+         packUse: tU
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L20151-L20152` → after: `L901-L914`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R901) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L901-L914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/136.js#L901-L914) · [Before (L20151-L20152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/136.js#L20151-L20152)

```diff
-       const RU = qU(oU);
-       return yU.has(RU) ? yU.get(RU) : oU
+       const aU = FU.isFavourite(uU.packId);
+       return (0, yU.jsxs)("div", {
+         className: "ShaderPackInformationActions",
+         children: [CU.featureFlags.settings.canUseShaderPacks && (0, yU.jsx)(YU, {
+           packUse: tU
+         }), (0, yU.jsx)(oU.F, {
+           className: "ShaderPackInformationLike",
+           onClick: () => {
+             FU.toggle(uU.packId)
+           },
+           isLiked: !0 === aU,
+           isLoading: null === aU
+         })]
+       })
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L20155` → after: `L917`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R917) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/136.js#L917) · [Before (L20155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/136.js#L20155)

```diff
-     function DU(UU, oU) {
+     function Uu(UU) {
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L20157-L20158` → after: `L919-L922`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R919) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L919-L922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/136.js#L919-L922) · [Before (L20157-L20158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/136.js#L20157-L20158)

```diff
-         _intern: yU,
-         _key: qU
+         item: uU,
+         ownerPreview: FU,
+         bloxdhubSlug: tU,
+         actions: aU
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L20160-L20161` → after: `L924-L1006`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R924) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L924-L1006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/136.js#L924-L1006) · [Before (L20160-L20161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/136.js#L20160-L20161)

```diff
-       const RU = qU(oU);
-       return yU.has(RU) ? yU.get(RU) : (yU.set(RU, oU), oU)
+       const {
+         t: nU
+       } = (0, vU.C)(), NU = (0, LU.r)(), dU = null === tU ? null : (0, gU.h)(tU);
+       return (0, yU.jsxs)("div", {
+         className: "ShaderPackFacts",
+         children: [uU.description && (0, yU.jsx)("p", {
+           className: "ShaderPackDescription",
+           children: uU.description
+         }), (0, yU.jsxs)("div", {
+           className: "ShaderPackFeatureList",
+           children: [(null !== FU || null !== dU) && (0, yU.jsx)("div", {
+             className: "ShaderPackAuthor",
+             children: null !== FU ? (0, yU.jsxs)(yU.Fragment, {
+               children: [(0, yU.jsx)(xU.d, {
+                 playerSocialPreview: FU,
+                 showLocation: !1,
+ ... (67 more added lines; see GitHub link above)
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L20164` → after: `L1009`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R1009) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L1009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/136.js#L1009) · [Before (L20164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/136.js#L20164)

```diff
-     function VU(UU, oU) {
+     function uu(UU) {
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L20166-L20167` → after: `L1011-L1013`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R1011) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L1011-L1013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/136.js#L1011-L1013) · [Before (L20166-L20167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/136.js#L20166-L20167)

```diff
-         _intern: yU,
-         _key: qU
+         label: uU,
+         time: FU,
+         now: tU
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L20169-L20191` → after: `L1015-L1024`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R1015) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L1015-L1024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/136.js#L1015-L1024) · [Before (L20169-L20191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/136.js#L20169-L20191)

```diff
-       const RU = qU(oU);
-       return yU.has(RU) && (oU = yU.get(RU), yU.delete(RU)), oU
-     }
- 
-     function kU(UU) {
-       return null !== UU && "object" === typeof UU ? UU.valueOf() : UU
-     }
-     var MU = yU(7619);
-     const ZU = Symbol("implicit");
- 
-     function nU() {
-       var UU = new qU,
-         oU = [],
-         yU = [],
-         RU = ZU;
- 
- ... (7 more removed lines; see GitHub link above)
+       const {
+         t: aU,
+         selectedLanguage: gU
+       } = (0, vU.C)(), pU = new Date(FU);
+       let NU = pU.toLocaleDateString();
+       if (tU - FU <= 30 * nU.g) {
+         const UU = (0, vU.o)(gU.code, "shaderPackListing:timeAgo");
+         NU = aU("shaderPackListing:timeAgo", {
+           time: (0, nU.cb)(UU, FU, tU)
+         })
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L20193-L20204` → after: `L1026-L1035`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R1026) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L1026-L1035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/136.js#L1026-L1035) · [Before (L20193-L20204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/136.js#L20193-L20204)

```diff
-       return DU.domain = function(yU) {
-         if (!arguments.length) return oU.slice();
-         oU = [], UU = new qU;
-         for (const qU of yU) UU.has(qU) || UU.set(qU, oU.push(qU) - 1);
-         return DU
-       }, DU.range = function(UU) {
-         return arguments.length ? (yU = Array.from(UU), DU) : yU.slice()
-       }, DU.unknown = function(UU) {
-         return arguments.length ? (RU = UU, DU) : RU
-       }, DU.copy = function() {
-         return nU(oU, yU).unknown(RU)
-       }, MU.e.apply(DU, arguments), DU
+       return (0, yU.jsx)(WU.e, {
+         tooltipInner: pU.toLocaleString(),
+         children: (0, yU.jsxs)("div", {
+           children: [(0, yU.jsx)("dt", {
+             children: uU
+           }), (0, yU.jsx)("dd", {
+             children: NU
+           })]
+         })
+       })
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L20207` → after: `L1038`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R1038) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L1038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/136.js#L1038) · [Before (L20207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/136.js#L20207)

```diff
-   7685: (UU, oU, yU) => {
+   8245: (UU, uU, FU) => {
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L20209` → after: `L1040`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R1040) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L1040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/136.js#L1040) · [Before (L20209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/136.js#L20209)

```diff
-       c: () => qU
+       d: () => nU
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L20211` → after: `L1042-L1045`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R1042) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L1042-L1045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/136.js#L1042-L1045) · [Before (L20211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/136.js#L20211)

```diff
-     Array.prototype.slice;
+     var tU = FU(1331),
+       aU = FU.n(tU),
+       gU = FU(1424),
+       pU = FU(1548);
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L20214-L20221` → after: `L1048-L1060`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R1048) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L1048-L1060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/136.js#L1048-L1060) · [Before (L20214-L20221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/136.js#L20214-L20221)

```diff
-       return "object" === typeof UU && "length" in UU ? UU : Array.from(UU)
-     }
-   },
-   7575: (UU, oU, yU) => {
-     function qU(UU) {
-       return function() {
-         return UU
-       }
+       let {
+         item: uU,
+         className: FU
+       } = UU;
+       const {
+         t: tU
+       } = (0, gU.C)();
+       return null === uU.renderId || uU.previewsOutdated ? (0, pU.jsx)("div", {
+         className: aU()("ShaderPackPreviewsNotice", FU),
+         children: (0, pU.jsx)("span", {
+           children: tU(null === uU.renderId ? "shaderPackListing:screenshotsNotGenerated" : "shaderPackListing:screenshotsNotRegenerated")
+         })
+       }) : null
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L20227` → after: `L1063`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R1063) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L1063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/136.js#L1063) · [Before (L20227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/136.js#L20227)

```diff
-   7577: (UU, oU, yU) => {
+   8265: (UU, uU, FU) => {
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L20229` → after: `L1065`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R1065) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L1065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/136.js#L1065) · [Before (L20229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/136.js#L20229)

```diff
-       d: () => ZU
+       c: () => dU
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L20231-L20309` → after: `L1067-L1072`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R1067) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L1067-L1072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/136.js#L1067-L1072) · [Before (L20231-L20309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/136.js#L20231-L20309)

```diff
-     const qU = Math.PI,
-       RU = 2 * qU,
-       DU = 1e-6,
-       VU = RU - DU;
- 
-     function kU(UU) {
-       this._ += UU[0];
-       for (let oU = 1, yU = UU.length; oU < yU; ++oU) this._ += arguments[oU] + UU[oU]
-     }
-     class MU {
-       constructor(UU) {
-         this._x0 = this._y0 = this._x1 = this._y1 = null, this._ = "", this._append = null == UU ? kU : function(UU) {
-           let oU = Math.floor(UU);
-           if (!(oU >= 0)) throw new Error(`invalid digits: ${UU}`);
-           if (oU > 15) return kU;
-           const yU = 10 ** oU;
- ... (63 more removed lines; see GitHub link above)
+     var tU = FU(1331),
+       aU = FU.n(tU),
+       gU = FU(8242),
+       pU = FU(1424),
+       nU = FU(8237),
+       NU = FU(1548);
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L20312-L20322` → after: `L1075-L1107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R1075) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L1075-L1107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/136.js#L1075-L1107) · [Before (L20312-L20322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/136.js#L20312-L20322)

```diff
-       let oU = 3;
-       return UU.digits = function(yU) {
-         if (!arguments.length) return oU;
-         if (null == yU) oU = null;
-         else {
-           const UU = Math.floor(yU);
-           if (!(UU >= 0)) throw new RangeError(`invalid digits: ${yU}`);
-           oU = UU
-         }
-         return UU
-       }, () => new MU(oU)
+       let {
+         selected: uU,
+         onSelect: FU,
+         imageUrl: tU
+       } = UU;
+       const {
+         t: dU
+       } = (0, pU.C)();
+       return (0, NU.jsx)("div", {
+         className: "ShaderPackViewPicker",
+         children: gU.F.map((UU => {
+           const gU = tU(UU);
+           return (0, NU.jsxs)("button", {
+             type: "button",
+             "aria-pressed": UU === uU,
+             className: aU()("ShaderPackViewOption", {
+ ... (17 more added lines; see GitHub link above)
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L20326` → after: `L1110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R1110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L1110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/136.js#L1110) · [Before (L20326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/136.js#L20326)

```diff
-   7433: (UU, oU, yU) => {
+   6641: (UU, uU, FU) => {
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L20328` → after: `L1112-L1113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R1112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L1112-L1113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/136.js#L1112-L1113) · [Before (L20328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/136.js#L20328)

```diff
-       b: () => DU
+       d: () => gU,
+       f: () => pU
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L20330-L20338` → after: `L1115-L1138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R1115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L1115-L1138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/136.js#L1115-L1138) · [Before (L20330-L20338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/136.js#L20330-L20338)

```diff
-     var qU = !0,
-       RU = "Invariant failed";
- 
-     function DU(UU, oU) {
-       if (!UU) {
-         if (qU) throw new Error(RU);
-         var yU = "function" === typeof oU ? oU() : oU,
-           DU = yU ? "".concat(RU, ": ").concat(yU) : RU;
-         throw new Error(DU)
+     var tU = FU(55);
+     const aU = new WeakMap,
+       gU = UU => {
+         var uU;
+         const FU = UU.closest("[data-pad-slider]");
+         return FU && null !== (uU = aU.get(FU)) && void 0 !== uU ? uU : null
+       },
+       pU = (UU, uU) => {
+         const FU = (0, tU.useRef)(uU);
+         FU.current = uU, (0, tU.useEffect)((() => {
+           if (UU.current) return ((UU, uU) => (aU.set(UU, uU), () => {
+             aU.get(UU) === uU && aU.delete(UU)
+           }))(UU.current, {
+             adjust: UU => {
+               FU.current.adjust(UU)
+             },
+ ... (8 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/137.js` (rnibpp.06cc369f → gn1nl.b9ab5dee)

- **File**: `bundles/preprod.bloxd.io/chunks/js/137.js` (26 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4)

#### 1. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L5-L316` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/137.js#L4-L7) · [Before (L5-L316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/137.js#L5-L316)

```diff
-   7908: (UU, oU, yU) => {
-     yU.r(oU), yU.d(oU, {
-       Graph: () => LU,
-       debug: () => Hy,
-       default: () => xy,
-       graphlib: () => DU,
-       layout: () => my,
-       util: () => by,
-       version: () => Do
-     });
-     var qU = Object.defineProperty,
-       RU = (UU, oU, yU) => ((UU, oU, yU) => oU in UU ? qU(UU, oU, {
-         enumerable: !0,
-         configurable: !0,
-         writable: !0,
-         value: yU
- ... (296 more removed lines; see GitHub link above)
+   6655: (UU, uU, FU) => {
+     FU.d(uU, {
+       e: () => AU,
+       g: () => dU
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L318-L335` → after: `L9-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L9-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/137.js#L9-L14) · [Before (L318-L335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/137.js#L318-L335)

```diff
-     var wU = {};
-     kU(wU, {
-       CycleException: () => QU,
-       bellmanFord: () => FU,
-       components: () => eU,
-       dijkstra: () => rU,
-       dijkstraAll: () => aU,
-       findCycles: () => JU,
-       floydWarshall: () => YU,
-       isAcyclic: () => HU,
-       postorder: () => zU,
-       preorder: () => vU,
-       prim: () => tU,
-       shortestPaths: () => gU,
-       tarjan: () => OU,
-       topsort: () => AU
- ... (2 more removed lines; see GitHub link above)
+     var tU = FU(55),
+       aU = FU(1796),
+       gU = FU(1424),
+       pU = FU(101),
+       nU = FU(5112),
+       NU = FU(1548);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L337-L378` → after: `L16-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R16) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L16-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/137.js#L16-L17) · [Before (L337-L378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/137.js#L337-L378)

```diff
-     function FU(UU, oU, yU, qU) {
-       return function(UU, oU, yU, qU) {
-         let RU, DU = {},
-           VU = 0,
-           kU = UU.nodes(),
-           MU = function(UU) {
-             let oU = DU[UU.v],
-               qU = DU[UU.w];
-             if (!oU || !qU) return;
-             let VU = yU(UU);
-             oU.distance + VU < qU.distance && (DU[UU.w] = {
-               distance: oU.distance + VU,
-               predecessor: UU.v
-             }, RU = !0)
-           },
-           ZU = function() {
- ... (26 more removed lines; see GitHub link above)
+     function dU() {
+       return !(0, pU.isMobile)()
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L382-L423` → after: `L21-L39`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L21-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/137.js#L21-L39) · [Before (L382-L423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/137.js#L382-L423)

```diff
-       let oU, yU = {},
-         qU = [];
- 
-       function RU(qU) {
-         var DU, VU;
-         qU in yU || (yU[qU] = !0, oU.push(qU), null == (DU = UU.successors(qU)) || DU.forEach(RU), null == (VU = UU.predecessors(qU)) || VU.forEach(RU))
-       }
-       return UU.nodes().forEach((function(UU) {
-         oU = [], RU(UU), oU.length && qU.push(oU)
-       })), qU
-     }
-     var lU = class {
-         constructor() {
-           this._arr = [], this._keyIndices = {}
-         }
-         size() {
- ... (26 more removed lines; see GitHub link above)
+       let {
+         disabled: uU,
+         openFolderPicker: FU,
+         onFiles: pU
+       } = UU;
+       const {
+         t: AU
+       } = (0, gU.C)(), oU = (0, tU.useRef)(null);
+       return (0, NU.jsxs)("div", {
+         className: "PackPickButtons",
+         "data-pad-mouse-only": !0,
+         children: [(0, NU.jsx)("input", {
+           ref: oU,
+           type: "file",
+           accept: ".zip,application/zip",
+           hidden: !0,
+ ... (3 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L425-L585` → after: `L41-L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L41-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/137.js#L41-L51) · [Before (L425-L585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/137.js#L425-L585)

```diff
-           return !1
-         }
-         removeMin() {
-           if (0 === this.size()) throw new Error("Queue underflow");
-           this._swap(0, this._arr.length - 1);
-           let UU = this._arr.pop();
-           return delete this._keyIndices[UU.key], this._heapify(0), UU.key
-         }
-         decrease(UU, oU) {
-           let yU = this._keyIndices[UU];
-           if (void 0 === yU) throw new Error(`Key not found: ${UU}`);
-           let qU = this._arr[yU].priority;
-           if (oU > qU) throw new Error(`New priority is greater than current priority. Key: ${UU} Old: ${qU} New: ${oU}`);
-           this._arr[yU].priority = oU, this._decrease(yU)
-         }
-         _heapify(UU) {
- ... (145 more removed lines; see GitHub link above)
+         }), dU() && (0, NU.jsx)(aU.f, {
+           disabled: uU,
+           onClick: FU,
+           children: AU("general:chooseFolder")
+         }), (0, NU.jsx)(aU.f, {
+           disabled: uU,
+           onClick: () => {
+             (0, nU.d)(oU.current)
+           },
+           children: AU("general:chooseZip")
+         })]
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L588-L591` → after: `L54-L67`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R54) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L54-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/137.js#L54-L67) · [Before (L588-L591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/137.js#L588-L591)

```diff
-     var QU = class extends Error {
-       constructor(UU) {
-         super(UU), this.name = "CycleException"
-       }
+   },
+   8276: (UU, uU, FU) => {
+     FU.d(uU, {
+       b: () => pU
+     });
+     var tU = FU(6653),
+       aU = FU(1548);
+     const gU = {
+       strict: "shaderPack:variantStrict",
+       nonStrict: "shaderPack:variantNonStrict",
+       terrain: "shaderPack:variantTerrain",
+       liquid: "shaderPack:variantLiquid",
+       model: "shaderPack:variantModel",
+       sky: "shaderPack:variantSky"
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L595-L704` → after: `L71-L100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R71) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L71-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/137.js#L71-L100) · [Before (L595-L704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/137.js#L595-L704)

```diff
-       let oU = {},
-         yU = {},
-         qU = [];
-       if (UU.sinks().forEach((function RU(DU) {
-           var VU;
-           if (DU in yU) throw new QU;
-           DU in oU || (yU[DU] = !0, oU[DU] = !0, null == (VU = UU.predecessors(DU)) || VU.forEach(RU), delete yU[DU], qU.push(DU))
-         })), Object.keys(oU).length !== UU.nodeCount()) throw new QU;
-       return qU
-     }
- 
-     function HU(UU) {
-       try {
-         AU(UU)
-       } catch (oU) {
-         if (oU instanceof QU) return !1;
- ... (94 more removed lines; see GitHub link above)
+       let {
+         diagnostics: uU,
+         more: FU = 0,
+         t: pU
+       } = UU;
+       return (0, aU.jsxs)("ul", {
+         className: "ShaderPackDiagnostics",
+         children: [uU.map(((UU, uU) => {
+           const FU = (0, tU.h)(UU),
+             nU = function(UU, uU) {
+               const FU = (0, tU.e)(null !== UU && void 0 !== UU ? UU : []);
+               if (0 === FU.length) return null;
+               return FU.map((UU => UU.map((UU => uU(gU[UU]))).join(", "))).join("; ")
+             }(UU.variants, pU);
+           return (0, aU.jsxs)("li", {
+             children: [FU && (0, aU.jsx)("span", {
+ ... (14 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L707-L844` → after: `L103-L120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L103-L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/137.js#L103-L120) · [Before (L707-L844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/137.js#L707-L844)

```diff
-     var LU = MU;
- 
-     function IU(UU, oU, yU, qU) {
-       let RU = qU;
-       for (; UU.hasNode(RU);) RU = fU(qU);
-       return yU.dummy = oU, UU.setNode(RU, yU), RU
-     }
- 
-     function BU(UU) {
-       let oU = new LU({
-         multigraph: UU.isMultigraph()
-       }).setGraph(UU.graph());
-       return UU.nodes().forEach((yU => {
-         UU.children(yU).length || oU.setNode(yU, UU.node(yU))
-       })), UU.edges().forEach((yU => {
-         oU.setEdge(yU, UU.edge(yU))
- ... (122 more removed lines; see GitHub link above)
+   },
+   8278: (UU, uU, FU) => {
+     FU.d(uU, {
+       d: () => LU,
+       f: () => eU
+     });
+     var tU = FU(55),
+       aU = FU(1331),
+       gU = FU.n(aU),
+       pU = FU(6583),
+       nU = FU(1811),
+       NU = FU(1712),
+       dU = FU(1424),
+       AU = FU(8281),
+       oU = FU(5154),
+       WU = FU(6653),
+ ... (2 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L847-L888` → after: `L123-L146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L123-L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/137.js#L123-L146) · [Before (L847-L888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/137.js#L847-L888)

```diff
-       UU._prev._next = UU._next, UU._next._prev = UU._prev, delete UU._next, delete UU._prev
-     }
- 
-     function ko(UU, oU) {
-       if ("_next" !== UU && "_prev" !== UU) return oU
-     }
-     var Mo = class {
-         constructor() {
-           RU(this, "_sentinel");
-           let UU = {};
-           UU._next = UU._prev = UU, this._sentinel = UU
-         }
-         dequeue() {
-           let UU = this._sentinel,
-             oU = UU._prev;
-           if (oU !== UU) return Vo(oU), oU
- ... (26 more removed lines; see GitHub link above)
+       let {
+         busy: uU,
+         disabled: FU,
+         onFiles: tU
+       } = UU;
+       const {
+         t: aU
+       } = (0, dU.C)(), {
+         getRootProps: AU,
+         getInputProps: oU,
+         isDragActive: WU,
+         open: LU
+       } = (0, pU.e)({
+         onDrop: tU,
+         noClick: !0,
+         noKeyboard: !0,
+ ... (8 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L1040-L1085` → after: `L149-L151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L149-L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/137.js#L149-L151) · [Before (L1040-L1085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/137.js#L1040-L1085)

```diff
-         yU = UU.nodes();
-       if (0 === yU.length) throw new Error("Graph must have at least one node");
-       let qU, RU, DU = yU[0],
-         VU = UU.nodeCount();
-       for (oU.setNode(DU, {}); Ko(oU, UU) < VU && (qU = Fo(oU, UU), qU);) RU = oU.hasNode(qU.v) ? Co(UU, qU) : -Co(UU, qU), eo(oU, UU, RU);
-       return oU
-     };
- 
-     function Ko(UU, oU) {
-       return UU.nodes().forEach((function yU(qU) {
-         let RU = oU.nodeEdges(qU);
-         RU && RU.forEach((RU => {
-           let DU = RU.v,
-             VU = qU === DU ? RU.w : DU;
-           !UU.hasNode(VU) && !Co(oU, RU) && (UU.setNode(VU, {}), UU.setEdge(qU, VU, {}), yU(VU))
-         }))
- ... (30 more removed lines; see GitHub link above)
+         children: [(0, xU.jsx)("input", {
+           ...oU({
+             webkitdirectory: "true"
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L1087-L1172` → after: `L153-L168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L153-L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/137.js#L153-L168) · [Before (L1087-L1172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/137.js#L1087-L1172)

```diff
-         })), oU
-       }(UU), mo(UU);
-       let oU, yU, qU = wo(UU);
-       for (Yo(qU), Jo(qU, UU); oU = Ao(qU);) yU = Ho(qU, UU, oU), bo(qU, UU, oU, yU)
-     }
- 
-     function Jo(UU, oU) {
-       let yU = ro(UU, UU.nodes());
-       yU = yU.slice(0, yU.length - 1), yU.forEach((yU => function(UU, oU, yU) {
-         let qU = UU.node(yU).parent,
-           RU = UU.edge(yU, qU);
-         RU.cutvalue = Go(UU, oU, yU)
-       }(UU, oU, yU)))
-     }
- 
-     function Go(UU, oU, yU) {
- ... (70 more removed lines; see GitHub link above)
+         }), uU && (0, xU.jsx)(nU.d, {}), !uU && (0, xU.jsxs)(xU.Fragment, {
+           children: [(0, xU.jsx)("div", {
+             className: "ShaderPackDropZoneIcon",
+             children: (0, xU.jsx)(NU.c, {
+               name: "up-from-bracket"
+             })
+           }), (0, xU.jsx)("div", {
+             className: "ShaderPackDropZoneInstructions",
+             children: aU((0, KU.g)() ? "shaderPack:dropHere" : "shaderPack:chooseZipInstructions")
+           }), (0, xU.jsx)(KU.e, {
+             disabled: FU,
+             openFolderPicker: LU,
+             onFiles: tU
+           })]
+         })]
+       })
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L1196-L1207` → after: `L172-L187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L172-L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/137.js#L172-L187) · [Before (L1196-L1207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/137.js#L1196-L1207)

```diff
-       ao(UU)
-     }
-     var to = function(UU) {
-       let oU = function(UU) {
-           let oU = {},
-             yU = 0;
- 
-           function qU(RU) {
-             let DU = yU;
-             UU.children(RU).forEach(qU), oU[RU] = {
-               low: DU,
-               lim: yU++
+       const {
+         t: uU
+       } = (0, dU.C)(), [FU, aU] = (0, tU.useState)(!1), [gU, pU] = (0, tU.useState)(null), nU = (0, tU.useRef)(!1);
+       return {
+         loading: FU,
+         error: gU,
+         setError: pU,
+         onFiles: async function(FU) {
+           if (!nU.current) {
+             nU.current = !0, aU(!0), pU(null);
+             try {
+               await UU(await (0, AU.e)(FU))
+             } catch (tU) {
+               tU instanceof oU.d ? pU((0, WU.j)(uU, tU.translationKey, tU.params)) : (console.error("Failed to load the shader pack", tU), pU(uU("shaderPack:unexpectedError")))
+             } finally {
+               nU.current = !1, aU(!1)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L1252-L1350` → after: `L191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/137.js#L191) · [Before (L1252-L1350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/137.js#L1252-L1350)

```diff
-       }))
-     };
- 
-     function go(UU) {
-       let oU = IU(UU, "root", {}, "_root"),
-         yU = function(UU) {
-           let oU = {};
- 
-           function yU(qU, RU) {
-             let DU = UU.children(qU);
-             DU && DU.length && DU.forEach((UU => yU(UU, RU + 1))), oU[qU] = RU
-           }
-           return UU.children(qo).forEach((UU => yU(UU, 1))), oU
-         }(UU),
-         qU = Object.values(yU),
-         RU = XU(Math.max, qU) - 1,
- ... (83 more removed lines; see GitHub link above)
+       }
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L1353-L1354` → after: `L203-L207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L203-L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/137.js#L203-L207) · [Before (L1353-L1354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/137.js#L1353-L1354)

```diff
-     function So(UU) {
-       UU.nodes().forEach((oU => uo(UU.node(oU)))), UU.edges().forEach((oU => uo(UU.edge(oU))))
+     function gU(UU, uU) {
+       let FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
+       const tU = {};
+       for (const aU in FU) tU[aU] = `\0${aU}\0`;
+       return UU(uU, tU).replace(/\0(\w+)\0/g, ((UU, uU) => FU[uU]))
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L1358-L1359` → after: `L211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/137.js#L211) · [Before (L1358-L1359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/137.js#L1358-L1359)

```diff
-       let oU = UU.width;
-       UU.width = UU.height, UU.height = oU
+       return null === UU.file ? null : UU.line > 0 ? `${UU.file}:${UU.line}` : UU.file
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L1363` → after: `L215-L218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L215-L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/137.js#L215-L218) · [Before (L1363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/137.js#L1363)

```diff
-       UU.y = -UU.y
+       const uU = new Map(UU.map((UU => [NU(UU).join("."), UU])));
+       if (0 === uU.size) return [];
+       const FU = AU([...uU.values()]);
+       return 0 === FU[0].length ? [] : FU
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L1367-L1368` → after: `L222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/137.js#L222) · [Before (L1367-L1368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/137.js#L1367-L1368)

```diff
-       let oU = UU.x;
-       UU.x = UU.y, UU.y = oU
+       return aU.map((uU => uU(UU)))
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L1372-L1501` → after: `L227-L235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L227-L235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/137.js#L227-L235) · [Before (L1372-L1501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/137.js#L1372-L1501)

```diff
-       let oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
-         yU = {},
-         qU = UU.nodes().filter((oU => !UU.children(oU).length)),
-         RU = qU.map((oU => UU.node(oU).rank)),
-         DU = Uo(XU(Math.max, RU) + 1).map((() => []));
-       return qU.sort(((oU, yU) => UU.node(oU).rank - UU.node(yU).rank)).forEach((function qU(RU) {
-         if (yU[RU]) return;
-         yU[RU] = !0;
-         let VU = UU.node(RU);
-         DU[VU.rank].push(RU);
-         let kU = UU.successors(RU);
-         kU && [...kU].sort(((yU, qU) => function(yU, qU) {
-           let RU = UU.node(yU),
-             DU = UU.node(qU);
-           return Ro(oU, RU, DU)
-         }(yU, qU))).forEach(qU)
- ... (114 more removed lines; see GitHub link above)
+       const uU = aU.map((uU => new Set(UU.map(uU)))),
+         FU = uU.reduce(((UU, uU) => UU * uU.size), 1),
+         tU = uU.every(((UU, uU) => 1 === UU.size || UU.size === dU[uU]));
+       if (FU === UU.length && tU) return [aU.filter(((UU, FU) => 1 === uU[FU].size)).map((uU => uU(UU[0])))];
+       let gU = null;
+       for (let pU = 0; pU < aU.length; pU++) {
+         if (1 === uU[pU].size) continue;
+         const FU = oU(UU, aU[pU]).flatMap(AU);
+         (null === gU || FU.length < gU.length) && (gU = FU)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L1703-L1806` → after: `L241-L242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L241-L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/137.js#L241-L242) · [Before (L1703-L1806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/137.js#L1703-L1806)

```diff
-       Object.values(oU).forEach((oU => oU.forEach(((oU, yU) => UU.node(oU).order = yU))))
-     }
- 
-     function My(UU, oU, yU) {
-       if (oU > yU) {
-         let UU = oU;
-         oU = yU, yU = UU
-       }
-       let qU = UU[oU];
-       qU || (UU[oU] = qU = {}), qU[yU] = !0
-     }
- 
-     function Zy(UU, oU, yU) {
-       if (oU > yU) {
-         let UU = oU;
-         oU = yU, yU = UU
- ... (88 more removed lines; see GitHub link above)
+       const FU = new Map;
+       for (const aU of UU) {
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L1808-L2014` → after: `L244-L245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L244-L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/137.js#L244-L245) · [Before (L1808-L2014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/137.js#L1808-L2014)

```diff
-         let qU = yU[UU];
-         void 0 !== qU && (DU[UU] = null != (oU = DU[qU]) ? oU : 0)
-       })), DU
-     }
- 
-     function Ty(UU, oU) {
-       let yU, qU = SU(UU),
-         RU = Object.assign(function(UU, oU) {
-           let yU = {};
-           return oU.length && oU.reduce((function(oU, qU) {
-             let RU = 0,
-               DU = 0,
-               VU = oU.length,
-               kU = qU[qU.length - 1];
-             return qU.forEach(((oU, MU) => {
-               let ZU = function(UU, oU) {
- ... (191 more removed lines; see GitHub link above)
+         const UU = uU(aU);
+         FU.set(UU, [...null !== (tU = FU.get(UU)) && void 0 !== tU ? tU : [], aU])
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L2018-L2227` → after: `L271-L299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L271-L299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/137.js#L271-L299) · [Before (L2018-L2227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/137.js#L2018-L2227)

```diff
-     function wy(UU, oU, yU) {
-       var qU;
-       let RU = UU.nodes().filter((oU => UU.children(oU).length)),
-         DU = {};
-       RU.forEach((qU => {
-         let RU = UU.node(qU);
-         if (RU && RU.rankdir) {
-           let VU = new LU({
-             multigraph: !0,
-             compound: !0
-           });
-           VU.setGraph({
-             rankdir: RU.rankdir
-           });
-           let kU = UU.children(qU);
-           kU.forEach((oU => {
- ... (194 more removed lines; see GitHub link above)
+     function CU(UU) {
+       var uU, FU, oU;
+       let {
+         existing: CU,
+         onPublished: iU
+       } = UU;
+       const {
+         t: GU
+       } = (0, xU.C)(), {
+         userContext: PU,
+         isUserContextUpdating: hU
+       } = (0, AU.b)(), [EU, yU] = (0, tU.useState)(null), [cU, zU] = (0, tU.useState)(0), [JU, SU] = (0, tU.useState)(null !== (uU = null === CU || void 0 === CU ? void 0 : CU.name) && void 0 !== uU ? uU : ""), ZU = (0, tU.useRef)(JU), jU = (0, tU.useRef)(""), QU = UU => {
+         ZU.current = UU, SU(UU)
+       }, [rU, IU] = (0, tU.useState)(null !== (FU = null === CU || void 0 === CU ? void 0 : CU.description) && void 0 !== FU ? FU : ""), kU = (0, tU.useRef)(rU), BU = (0, tU.useRef)(""), MU = UU => {
+         kU.current = UU, IU(UU)
+       }, [XU, RU] = (0, tU.useState)(!1), {
+ ... (13 more added lines; see GitHub link above)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L2229-L2239` → after: `L301-L319`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L301-L319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/137.js#L301-L319) · [Before (L2229-L2239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/137.js#L2229-L2239)

```diff
-           let RU = UU.edge(yU);
-           RU.minlen *= 2, "c" !== (null != (qU = RU.labelpos) ? qU : "r").toLowerCase() && ("TB" === oU.rankdir || "BT" === oU.rankdir ? RU.width += RU.labeloffset : RU.height += RU.labeloffset)
-         }))
-       }(UU))), oU("    removeSelfEdges", (() => function(UU) {
-         UU.edges().forEach((oU => {
-           if (oU.v === oU.w) {
-             let yU = UU.node(oU.v);
-             yU.selfEdges || (yU.selfEdges = []), yU.selfEdges.push({
-               e: oU,
-               label: UU.edge(oU)
-             }), UU.removeEdge(oU)
+           if ("" !== ZU.current.trim() && ZU.current !== jU.current || (jU.current = (0, aU.S)(UU.manifest.name.trim(), aU.D), QU(jU.current)), "" === kU.current.trim() || kU.current === BU.current) BU.current = (0, aU.S)((null !== (tU = UU.manifest.description) && void 0 !== tU  … [truncated]
+           zU((UU => UU + 1))
+         }
+       })), HU = !hU && !PU.isLoggedIn() && !gU.b.offlineMode, mU = JU.trim(), wU = mU.length < aU.E, YU = null !== EU && !1 !== (null === (oU = EU.validation) || void 0 === oU ? void 0 : oU.ok) && !fU && !wU && !HU && !hU;
+       return (0, qU.jsxs)("div", {
+         className: "ShaderPackPublishForm",
+         children: [(0, qU.jsx)("p", {
+           className: "ShaderPackPublishIntro",
+           children: CU ? GU("shaderPackListing:uploadIntro", {
+             minutes: String(aU.J / 6e4)
+           }) : GU("shaderPackListing:publishIntro")
+         }), (0, qU.jsx)(sU, {}), HU && (0, qU.jsx)("div", {
+           className: "ShaderPackPublishNote Warning",
+           children: GU("shaderPackListing:publishNeedsLogin")
+         }), (0, qU.jsx)(WU.d, {
+           busy: fU,
+ ... (3 more added lines; see GitHub link above)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L2241-L2249` → after: `L321-L387`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R321) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L321-L387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/137.js#L321-L387) · [Before (L2241-L2249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/137.js#L2241-L2249)

```diff
-         }))
-       }(UU))), oU("    acyclic", (() => Po(UU, kU))), oU("    nestingGraph.run", (() => go(UU))), oU("    rank", (() => No(BU(UU)))), oU("    injectEdgeLabelProxies", (() => function(UU) {
-         UU.edges().forEach((oU => {
-           let yU = UU.edge(oU);
-           if (yU.width && yU.height) {
-             let yU = UU.node(oU.v),
-               qU = {
-                 rank: (UU.node(oU.w).rank - yU.rank) / 2 + yU.rank,
-                 e: oU
+         }), EU && (0, qU.jsxs)("div", {
+           className: "ShaderPackPublishSummary",
+           children: [(0, qU.jsx)("div", {
+             className: "ShaderPackPublishPackName",
+             children: EU.pack.manifest.name
+           }), (0, qU.jsxs)("div", {
+             className: "ShaderPackPublishPackSize",
+             children: [GU("shaderPackListing:sizeValue", {
+               kilobytes: String((0, bU.bb)(EU.sourceBytes))
+             }), " \xb7", " ", GU("shaderPackListing:filesValue", {
+               files: String(EU.pack.files.length)
+             })]
+           }), (0, qU.jsx)(vU, {
+             picked: EU
+           })]
+         }), !CU && (0, qU.jsxs)(qU.Fragment, {
+ ... (51 more added lines; see GitHub link above)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L2251-L2553` → after: `L389-L408`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R389) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L389-L408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/137.js#L389-L408) · [Before (L2251-L2553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/137.js#L2251-L2553)

```diff
-             IU(UU, "edge-proxy", qU, "_ep")
-           }
-         }))
-       }(UU))), oU("    removeEmptyRanks", (() => function(UU) {
-         let oU = UU.nodes().map((oU => UU.node(oU).rank)).filter((UU => void 0 !== UU)),
-           yU = XU(Math.min, oU),
-           qU = [];
-         UU.nodes().forEach((oU => {
-           let RU = UU.node(oU).rank - yU;
-           qU[RU] || (qU[RU] = []), qU[RU].push(oU)
-         }));
-         let RU = 0,
-           DU = UU.graph().nodeRankFactor;
-         Array.from(qU).forEach(((oU, yU) => {
-           void 0 === oU && yU % DU !== 0 ? --RU : void 0 !== oU && RU && oU.forEach((oU => UU.node(oU).rank += RU))
-         }))
- ... (287 more removed lines; see GitHub link above)
+               if ((new TextEncoder).encode(JSON.stringify(tU)).byteLength > 1024 * aU.R) OU(GU("shaderPackListing:publishTooBig", {
+                 kilobytes: String(aU.R)
+               }));
+               else {
+                 RU(!0), OU(null);
+                 try {
+                   iU(await KU.e.publishShaderPack(PU, tU))
+                 } catch (gU) {
+                   console.error("Failed to publish the shader pack", gU), OU((0, bU.D)(gU, GU, "shaderPackListing:publishFailed"))
+                 } finally {
+                   RU(!1)
+                 }
+               }
+             }()
+           },
+           children: [(0, qU.jsx)(nU.c, {
+ ... (4 more added lines; see GitHub link above)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L2557-L2561` → after: `L412-L451`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R412) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L412-L451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/137.js#L412-L451) · [Before (L2557-L2561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/137.js#L2557-L2561)

```diff
-       let oU = {};
-       return UU && Object.entries(UU).forEach((UU => {
-         let [yU, qU] = UU;
-         "string" == typeof yU && (yU = yU.toLowerCase()), oU[yU] = qU
-       })), oU
+       let {
+         picked: uU
+       } = UU;
+       const {
+         t: FU
+       } = (0, xU.C)(), {
+         validation: tU
+       } = uU;
+       return null === tU ? (0, qU.jsx)("div", {
+         className: "ShaderPackPublishNote",
+         children: FU("shaderPackListing:publishUnchecked")
+       }) : tU.ok ? (0, qU.jsxs)(qU.Fragment, {
+         children: [(0, qU.jsxs)("div", {
+           className: "ShaderPackPublishNote Ready",
+           children: [(0, qU.jsx)(nU.c, {
+             name: "circle-check"
+ ... (24 more added lines; see GitHub link above)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L2563-L2581` → after: `L453-L470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L453-L470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/137.js#L453-L470) · [Before (L2563-L2581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/137.js#L2563-L2581)

```diff
- 
-     function Hy(UU) {
-       let oU = SU(UU),
-         yU = new LU({
-           compound: !0,
-           multigraph: !0
-         }).setGraph({});
-       return UU.nodes().forEach((oU => {
-         yU.setNode(oU, {
-           label: oU
-         }), yU.setParent(oU, "layer" + UU.node(oU).rank)
-       })), UU.edges().forEach((UU => yU.setEdge(UU.v, UU.w, {}, UU.name))), oU.forEach(((UU, oU) => {
-         let qU = "layer" + oU;
-         yU.setNode(qU, {
-           rank: "same"
-         }), UU.reduce(((UU, oU) => (yU.setEdge(UU, oU, {
- ... (3 more removed lines; see GitHub link above)
+     const iU = "\0";
+ 
+     function sU() {
+       const {
+         t: UU
+       } = (0, xU.C)(), [uU, FU] = UU("shaderPackListing:bloxdhubHelp", {
+         site: iU
+       }).split(iU);
+       return (0, qU.jsxs)("p", {
+         className: "ShaderPackPublishIntro",
+         children: [uU, (0, qU.jsx)("a", {
+           className: "ShaderPackPublishLink",
+           href: aU.k,
+           target: "_blank",
+           rel: "noopener noreferrer",
+           children: aU.e
+ ... (2 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/138.js` (rnibpp.06cc369f → gn1nl.b9ab5dee)

- **File**: `bundles/preprod.bloxd.io/chunks/js/138.js` (258 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad)

#### 1. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L4-L6` → after: `L5-L443`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L5-L443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/138.js#L5-L443) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/138.js#L4-L6)

```diff
-   39584: (UU, oU, yU) => {
-     function qU(UU, oU, yU, qU) {
-       return !(yU && !UU.aimable) && (!oU || UU.gun && "head" !== qU)
+   7883: function(UU, uU, FU) {
+     var tU;
+     ! function() {
+       var aU, gU = 1e9,
+         pU = {
+           precision: 20,
+           rounding: 4,
+           toExpNeg: -7,
+           toExpPos: 21,
+           LN10: "2.302585092994045684017991454684364207601101488628772976033327900967572609677352480235997205089598298341967784042286"
+         },
+         nU = !0,
+         NU = "[DecimalError] ",
+         dU = NU + "Invalid argument: ",
+         AU = NU + "Exponent out of range: ",
+         oU = Math.floor,
+ ... (423 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L10` → after: `L455-L460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR455) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L455-L460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/138.js#L455-L460) · [Before (L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/138.js#L10)

```diff
-       return Math.max(.1 * UU, 1)
+       var uU = -1,
+         FU = null == UU ? 0 : UU.length;
+       for (this.clear(); ++uU < FU;) {
+         var tU = UU[uU];
+         this.set(tU[0], tU[1])
+       }
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L13-L14` → after: `L475-L481`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L475-L481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/138.js#L475-L481) · [Before (L13-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/138.js#L13-L14)

```diff
-     function DU(UU, oU) {
-       return !UU && oU
+     function NU(UU) {
+       var uU = -1,
+         FU = null == UU ? 0 : UU.length;
+       for (this.clear(); ++uU < FU;) {
+         var tU = UU[uU];
+         this.set(tU[0], tU[1])
+       }
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L16-L20` → after: `L483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/138.js#L483) · [Before (L16-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/138.js#L16-L20)

```diff
-     yU.d(oU, {
-       d: () => DU,
-       h: () => RU,
-       l: () => qU
-     })
+     NU.prototype.clear = tU, NU.prototype.delete = aU, NU.prototype.get = gU, NU.prototype.has = pU, NU.prototype.set = nU, UU.exports = NU
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L22-L46` → after: `L485-L496`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR485) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L485-L496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/138.js#L485-L496) · [Before (L22-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/138.js#L22-L46)

```diff
-   39586: (UU, oU, yU) => {
-     yU.d(oU, {
-       c: () => kU,
-       g: () => VU
-     });
-     let qU = null;
-     const RU = {
-         crosshairAccuracy: [],
-         turnDamageIndicators: [],
-         turnSoundCues: []
-       },
-       DU = {
-         crosshairAccuracy: UU => {
-           const oU = RU.crosshairAccuracy.at(-1);
-           oU ? oU.hook(UU) : qU = UU
-         },
- ... (9 more removed lines; see GitHub link above)
+   7434: (UU, uU, FU) => {
+     var tU = FU(6891)(FU(6738), "Promise");
+     UU.exports = tU
+   },
+   7442: (UU, uU, FU) => {
+     var tU = FU(6891)(FU(6738), "Set");
+     UU.exports = tU
+   },
+   7267: (UU, uU, FU) => {
+     var tU = FU(6869),
+       aU = FU(7271),
+       gU = FU(7273);
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L48-L55` → after: `L498-L541`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L498-L541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/138.js#L498-L541) · [Before (L48-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/138.js#L48-L55)

```diff
-     function VU(UU, oU) {
-       const yU = {
-           hook: oU
-         },
-         VU = RU[UU];
-       if (VU.push(yU), "crosshairAccuracy" === UU && null !== qU) {
-         const UU = qU;
-         qU = null, DU.crosshairAccuracy(UU)
+     function pU(UU) {
+       var uU = -1,
+         FU = null == UU ? 0 : UU.length;
+       for (this.__data__ = new tU; ++uU < FU;) this.add(UU[uU])
+     }
+     pU.prototype.add = pU.prototype.push = aU, pU.prototype.has = gU, UU.exports = pU
+   },
+   7218: (UU, uU, FU) => {
+     var tU = FU(6950),
+       aU = FU(7223),
+       gU = FU(7226),
+       pU = FU(7228),
+       nU = FU(7234),
+       NU = FU(7241);
+ 
+     function dU(UU) {
+ ... (28 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L57-L58` → after: `L543-L557`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR543) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L543-L557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/138.js#L543-L557) · [Before (L57-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/138.js#L57-L58)

```diff
-       return () => {
-         const UU = VU.indexOf(yU); - 1 !== UU && VU.splice(UU, 1)
+       return UU.apply(uU, FU)
+     }
+   },
+   7935: UU => {
+     UU.exports = function(UU, uU) {
+       for (var FU = -1, tU = null == UU ? 0 : UU.length; ++FU < tU;)
+         if (!uU(UU[FU], FU, UU)) return !1;
+       return !0
+     }
+   },
+   7324: UU => {
+     UU.exports = function(UU, uU) {
+       for (var FU = -1, tU = null == UU ? 0 : UU.length, aU = 0, gU = []; ++FU < tU;) {
+         var pU = UU[FU];
+         uU(pU, FU, UU) && (gU[aU++] = pU)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L61-L62` → after: `L561-L591`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR561) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L561-L591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/138.js#L561-L591) · [Before (L61-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/138.js#L61-L62)

```diff
- 
-     function kU() {
+   },
+   7656: (UU, uU, FU) => {
+     var tU = FU(7664);
+     UU.exports = function(UU, uU) {
+       return !!(null == UU ? 0 : UU.length) && tU(UU, uU, 0) > -1
+     }
+   },
+   7683: UU => {
+     UU.exports = function(UU, uU, FU) {
+       for (var tU = -1, aU = null == UU ? 0 : UU.length; ++tU < aU;)
+         if (FU(uU, UU[tU])) return !0;
+       return !1
+     }
+   },
+   7345: (UU, uU, FU) => {
+     var tU = FU(7352),
+ ... (15 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L66-L74` → after: `L595-L598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L595-L598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/138.js#L595-L598) · [Before (L66-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/138.js#L66-L74)

```diff
-   36374: (UU, oU, yU) => {
-     yU.d(oU, {
-       d: () => DU,
-       f: () => RU
-     });
-     var qU = yU(21);
- 
-     function RU(UU, oU) {
-       return UU && !oU
+   7049: UU => {
+     UU.exports = function(UU, uU) {
+       for (var FU = -1, tU = null == UU ? 0 : UU.length, aU = Array(tU); ++FU < tU;) aU[FU] = uU(UU[FU], FU, UU);
+       return aU
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L76-L78` → after: `L600-L604`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L600-L604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/138.js#L600-L604) · [Before (L76-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/138.js#L76-L78)

```diff
- 
-     function DU() {
-       return RU(qU.e.get("isTouchScreen"), qU.e.get("clientEscMenuOptions").touchActionButtons)
+   },
+   7176: UU => {
+     UU.exports = function(UU, uU) {
+       for (var FU = -1, tU = uU.length, aU = UU.length; ++FU < tU;) UU[aU + FU] = uU[FU];
+       return UU
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L81-L1219` → after: `L607-L2504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR607) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L607-L2504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/138.js#L607-L2504) · [Before (L81-L1219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/138.js#L81-L1219)

```diff
-   40721: (UU, oU, yU) => {
-     yU.d(oU, {
-       c: () => TU,
-       f: () => VU
-     });
-     var qU = yU(11146),
-       RU = yU(11120),
-       DU = yU(411);
-     const VU = {
-       "Maple Door": {
-         positions: [{
-           block: "Maple Door",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
- ... (1123 more removed lines; see GitHub link above)
+   7276: UU => {
+     UU.exports = function(UU, uU) {
+       for (var FU = -1, tU = null == UU ? 0 : UU.length; ++FU < tU;)
+         if (uU(UU[FU], FU, UU)) return !0;
+       return !1
+     }
+   },
+   7752: UU => {
+     UU.exports = function(UU) {
+       return UU.split("")
+     }
+   },
+   6961: (UU, uU, FU) => {
+     var tU = FU(6966);
+     UU.exports = function(UU, uU) {
+       for (var FU = UU.length; FU--;)
+ ... (1882 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L1221-L1232` → after: `L2506-L2807`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR2506) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L2506-L2807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/138.js#L2506-L2807) · [Before (L1221-L1232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/138.js#L1221-L1232)

```diff
-       "Mango Door|meta|rot4|open": {
-         positions: [{
-           block: "Mango Door|meta|rot4|open",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Mango Door Top|meta|rot4|open",
-           x: 0,
-           y: 1,
-           z: 0
-         }]
+       jU = Object.prototype.toString;
+ 
+     function QU(UU) {
+       let {
+         areArrayBuffersEqual: uU,
+         areArraysEqual: FU,
+         areDataViewsEqual: tU,
+         areDatesEqual: aU,
+         areErrorsEqual: gU,
+         areFunctionsEqual: pU,
+         areMapsEqual: nU,
+         areNumbersEqual: NU,
+         areObjectsEqual: dU,
+         arePrimitiveWrappersEqual: AU,
+         areRegExpsEqual: oU,
+         areSetsEqual: WU,
+ ... (286 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L1234-L1245` → after: `L2809-L2812`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR2809) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L2809-L2812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/138.js#L2809-L2812) · [Before (L1234-L1245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/138.js#L1234-L1245)

```diff
-       "White Bed": {
-         positions: [{
-           block: "White Bed",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_White Bed Head",
-           x: 0,
-           y: 0,
-           z: -1
-         }]
+       mU = function(UU, uU) {
+         return Object.keys(uU).reduce((function(FU, tU) {
+           return OU(OU({}, FU), {}, TU({}, tU, UU(tU, uU[tU])))
+         }), {})
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L1247-L1258` → after: `L2814-L2879`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR2814) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L2814-L2879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/138.js#L2814-L2879) · [Before (L1247-L1258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/138.js#L1247-L1258)

```diff
-       "White Bed|meta|rot2": {
-         positions: [{
-           block: "White Bed|meta|rot2",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_White Bed Head|meta|rot2",
-           x: -1,
-           y: 0,
-           z: 0
-         }]
+       wU = function(UU, uU, FU) {
+         return UU.map((function(UU) {
+           return "".concat((tU = UU, tU.replace(/([A-Z])/g, (function(UU) {
+             return "-".concat(UU.toLowerCase())
+           }))), " ").concat(uU, "ms ").concat(FU);
+           var tU
+         })).join(",")
+       };
+ 
+     function YU(UU, uU) {
+       return function(UU) {
+         if (Array.isArray(UU)) return UU
+       }(UU) || function(UU, uU) {
+         var FU = null == UU ? null : "undefined" != typeof Symbol && UU[Symbol.iterator] || UU["@@iterator"];
+         if (null != FU) {
+           var tU, aU, gU, pU, nU = [],
+ ... (50 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L1260-L1271` → after: `L2881-L2886`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR2881) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L2881-L2886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/138.js#L2881-L2886) · [Before (L1260-L1271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/138.js#L1260-L1271)

```diff
-       "White Bed|meta|rot3": {
-         positions: [{
-           block: "White Bed|meta|rot3",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_White Bed Head|meta|rot3",
-           x: 0,
-           y: 0,
-           z: 1
-         }]
+       tu = function(UU, uU) {
+         return UU.map((function(UU, FU) {
+           return UU * Math.pow(uU, FU)
+         })).reduce((function(UU, uU) {
+           return UU + uU
+         }))
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L1273-L1284` → after: `L2888-L2892`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR2888) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L2888-L2892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/138.js#L2888-L2892) · [Before (L1273-L1284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/138.js#L1273-L1284)

```diff
-       "White Bed|meta|rot4": {
-         positions: [{
-           block: "White Bed|meta|rot4",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_White Bed Head|meta|rot4",
-           x: 1,
-           y: 0,
-           z: 0
-         }]
+       au = function(UU, uU) {
+         return function(FU) {
+           var tU = Fu(UU, uU);
+           return tu(tU, FU)
+         }
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L1286-L1297` → after: `L2894-L2945`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR2894) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L2894-L2945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/138.js#L2894-L2945) · [Before (L1286-L1297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/138.js#L1286-L1297)

```diff
-       "Orange Bed": {
-         positions: [{
-           block: "Orange Bed",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Orange Bed Head",
-           x: 0,
-           y: 0,
-           z: -1
-         }]
+       gu = function() {
+         for (var UU = arguments.length, uU = new Array(UU), FU = 0; FU < UU; FU++) uU[FU] = arguments[FU];
+         var tU = uU[0],
+           aU = uU[1],
+           gU = uU[2],
+           pU = uU[3];
+         if (1 === uU.length) switch (uU[0]) {
+           case "linear":
+             tU = 0, aU = 0, gU = 1, pU = 1;
+             break;
+           case "ease":
+             tU = .25, aU = .1, gU = .25, pU = 1;
+             break;
+           case "ease-in":
+             tU = .42, aU = 0, gU = 1, pU = 1;
+             break;
+ ... (36 more added lines; see GitHub link above)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L1299-L1310` → after: `L2947-L3086`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR2947) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L2947-L3086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/138.js#L2947-L3086) · [Before (L1299-L1310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/138.js#L1299-L1310)

```diff
-       "Orange Bed|meta|rot2": {
-         positions: [{
-           block: "Orange Bed|meta|rot2",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Orange Bed Head|meta|rot2",
-           x: -1,
-           y: 0,
-           z: 0
-         }]
+       pu = function() {
+         for (var UU = arguments.length, uU = new Array(UU), FU = 0; FU < UU; FU++) uU[FU] = arguments[FU];
+         var tU = uU[0];
+         if ("string" === typeof tU) switch (tU) {
+           case "ease":
+           case "ease-in-out":
+           case "ease-out":
+           case "ease-in":
+           case "linear":
+             return gu(tU);
+           case "spring":
+             return function() {
+               var UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
+                 uU = UU.stiff,
+                 FU = void 0 === uU ? 100 : uU,
+                 tU = UU.damping,
+ ... (124 more added lines; see GitHub link above)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L1312-L1323` → after: `L3088-L3089`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR3088) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L3088-L3089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/138.js#L3088-L3089) · [Before (L1312-L1323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/138.js#L1312-L1323)

```diff
-       "Orange Bed|meta|rot3": {
-         positions: [{
-           block: "Orange Bed|meta|rot3",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Orange Bed Head|meta|rot3",
-           x: 0,
-           y: 0,
-           z: 1
-         }]
+       eu = function(UU) {
+         return UU.from !== UU.to
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L1325-L1336` → after: `L3091-L5126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR3091) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L3091-L5126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/138.js#L3091-L5126) · [Before (L1325-L1336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/138.js#L1325-L1336)

```diff
-       "Orange Bed|meta|rot4": {
-         positions: [{
-           block: "Orange Bed|meta|rot4",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Orange Bed Head|meta|rot4",
-           x: 1,
-           y: 0,
-           z: 0
-         }]
+       bu = function UU(uU, FU, tU) {
+         var aU = mU((function(UU, FU) {
+           if (eu(FU)) {
+             var tU = Wu(uU(FU.from, FU.to, FU.Re), 2),
+               aU = tU[0],
+               gU = tU[1];
+             return Au(Au({}, FU), {}, {
+               from: aU,
+               Re: gU
+             })
+           }
+           return FU
+         }), FU);
+         return tU < 1 ? mU((function(UU, uU) {
+           return eu(uU) ? Au(Au({}, uU), {}, {
+             Re: Lu(uU.Re, aU[UU].Re, tU),
+ ... (2020 more added lines; see GitHub link above)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L1338-L1349` → after: `L5128-L5417`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR5128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L5128-L5417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/138.js#L5128-L5417) · [Before (L1338-L1349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/138.js#L1338-L1349)

```diff
-       "Magenta Bed": {
-         positions: [{
-           block: "Magenta Bed",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Magenta Bed Head",
-           x: 0,
-           y: 0,
-           z: -1
-         }]
+       orientation: "bottom",
+       ticks: [],
+       stroke: "#666",
+       tickLine: !0,
+       axisLine: !0,
+       Bo: !0,
+       mirror: !1,
+       minTickGap: 5,
+       tickSize: 6,
+       tickMargin: 2,
+       interval: "preserveEnd"
+     })
+   },
+   8075: (UU, uU, FU) => {
+     FU.d(uU, {
+       d: () => JU
+ ... (274 more added lines; see GitHub link above)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L1351-L1362` → after: `L5419-L5432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR5419) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L5419-L5432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/138.js#L5419-L5432) · [Before (L1351-L1362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/138.js#L1351-L1362)

```diff
-       "Magenta Bed|meta|rot2": {
-         positions: [{
-           block: "Magenta Bed|meta|rot2",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Magenta Bed Head|meta|rot2",
-           x: -1,
-           y: 0,
-           z: 0
-         }]
+       cU = function(UU, uU) {
+         var FU = UU.yAxis,
+           tU = UU.width,
+           aU = UU.height,
+           gU = UU.offset;
+         return (0, dU.G)((0, AU.e)(bU(bU(bU({}, oU.b.defaultProps), FU), {}, {
+           ticks: (0, dU.U)(FU, !0),
+           viewBox: {
+             x: 0,
+             y: 0,
+             width: tU,
+             height: aU
+           }
+         })), gU.top, gU.top + gU.height, uU)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L1364-L1371` → after: `L5434-L6770`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR5434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L5434-L6770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/138.js#L5434-L6770) · [Before (L1364-L1371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/138.js#L1364-L1371)

```diff
-       "Magenta Bed|meta|rot3": {
-         positions: [{
-           block: "Magenta Bed|meta|rot3",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Magenta Bed Head|meta|rot3",
+       zU = {
+         horizontal: !0,
+         vertical: !0,
+         horizontalPoints: [],
+         verticalPoints: [],
+         stroke: "#ccc",
+         fill: "none",
+         verticalFill: [],
+         horizontalFill: []
+       };
+ 
+     function JU(UU) {
+       var uU, FU, aU, NU, dU, AU, oU = (0, WU.j)(),
+         KU = (0, WU.g)(),
+         xU = (0, WU.o)(),
+         eU = bU(bU({}, UU), {}, {
+ ... (1321 more added lines; see GitHub link above)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L1374-L1375` → after: `L6773-L6820`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR6773) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L6773-L6820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/138.js#L6773-L6820) · [Before (L1374-L1375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/138.js#L1374-L1375)

```diff
-           z: 1
-         }]
+           width: FU,
+           height: NU
+         },
+         ticksGenerator: function(UU) {
+           return (0, nU.U)(UU, !0)
+         }
+       }))
+     }
+     var qU = function(UU) {
+       function uU() {
+         return function(UU, uU) {
+           if (!(UU instanceof uU)) throw new TypeError("Cannot call a class as a function")
+         }(this, uU), AU(this, uU, arguments)
+       }
+       return function(UU, uU) {
+         if ("function" !== typeof uU && null !== uU) throw new TypeError("Super expression must either be null or a function");
+ ... (32 more added lines; see GitHub link above)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L1377-L1388` → after: `L6822-L6934`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR6822) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L6822-L6934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/138.js#L6822-L6934) · [Before (L1377-L1388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/138.js#L1377-L1388)

```diff
-       "Magenta Bed|meta|rot4": {
-         positions: [{
-           block: "Magenta Bed|meta|rot4",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Magenta Bed Head|meta|rot4",
-           x: 1,
-           y: 0,
-           z: 0
-         }]
+       allowDataOverflow: !1,
+       scale: "auto",
+       reversed: !1,
+       allowDuplicatedCategory: !0
+     })
+   },
+   8070: (UU, uU, FU) => {
+     FU.d(uU, {
+       d: () => qU
+     });
+     var tU = FU(55),
+       aU = FU(6704),
+       gU = FU(8011),
+       pU = FU(8059),
+       nU = FU(7814);
+ 
+ ... (97 more added lines; see GitHub link above)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L1390-L1401` → after: `L6936-L6976`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR6936) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L6936-L6976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/138.js#L6936-L6976) · [Before (L1390-L1401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/138.js#L1390-L1401)

```diff
-       "Light Blue Bed": {
-         positions: [{
-           block: "Light Blue Bed",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Light Blue Bed Head",
-           x: 0,
-           y: 0,
-           z: -1
-         }]
+       qU = function(UU) {
+         function uU() {
+           return function(UU, uU) {
+             if (!(UU instanceof uU)) throw new TypeError("Cannot call a class as a function")
+           }(this, uU), AU(this, uU, arguments)
+         }
+         return function(UU, uU) {
+           if ("function" !== typeof uU && null !== uU) throw new TypeError("Super expression must either be null or a function");
+           UU.prototype = Object.create(uU && uU.prototype, {
+             constructor: {
+               value: UU,
+               writable: !0,
+               configurable: !0
+             }
+           }), Object.defineProperty(UU, "prototype", {
+             writable: !1
+ ... (25 more added lines; see GitHub link above)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L1403-L1414` → after: `L6978-L8052`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR6978) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L6978-L8052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/138.js#L6978-L8052) · [Before (L1403-L1414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/138.js#L1403-L1414)

```diff
-       "Light Blue Bed|meta|rot2": {
-         positions: [{
-           block: "Light Blue Bed|meta|rot2",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Light Blue Bed Head|meta|rot2",
-           x: -1,
-           y: 0,
-           z: 0
-         }]
+       allowDataOverflow: !1,
+       scale: "auto",
+       reversed: !1
+     })
+   },
+   8066: (UU, uU, FU) => {
+     FU.d(uU, {
+       e: () => LU
+     });
+     var tU = FU(6898),
+       aU = FU.n(tU),
+       gU = FU(6805),
+       pU = FU(7806),
+       nU = FU(7634),
+       NU = FU(7913);
+ 
+ ... (1059 more added lines; see GitHub link above)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L1416-L1421` → after: `L8054-L8114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR8054) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L8054-L8114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/138.js#L8054-L8114) · [Before (L1416-L1421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/138.js#L1416-L1421)

```diff
-       "Light Blue Bed|meta|rot3": {
-         positions: [{
-           block: "Light Blue Bed|meta|rot3",
-           x: 0,
-           y: 0,
-           z: 0
+       HU = function(UU) {
+         function uU(UU) {
+           var FU;
+           return function(UU, uU) {
+             if (!(UU instanceof uU)) throw new TypeError("Cannot call a class as a function")
+           }(this, uU), lU(FU = MU(this, uU, [UU]), "handleDrag", (function(UU) {
+             FU.leaveTimer && (clearTimeout(FU.leaveTimer), FU.leaveTimer = null), FU.state.isTravellerMoving ? FU.handleTravellerMove(UU) : FU.state.isSlideMoving && FU.handleSlideDrag(UU)
+           })), lU(FU, "handleTouchMove", (function(UU) {
+             null != UU.changedTouches && UU.changedTouches.length > 0 && FU.handleDrag(UU.changedTouches[0])
+           })), lU(FU, "handleDragEnd", (function() {
+             FU.setState({
+               isTravellerMoving: !1,
+               isSlideMoving: !1
+             }, (function() {
+               var UU = FU.props,
+                 uU = UU.endIndex,
+ ... (45 more added lines; see GitHub link above)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L1423-L1434` → after: `L8116-L8132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR8116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L8116-L8132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/138.js#L8116-L8132) · [Before (L1423-L1434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/138.js#L1423-L1434)

```diff
-           block: "_Light Blue Bed Head|meta|rot3",
-           x: 0,
-           y: 0,
-           z: 1
-         }]
-       },
-       "Light Blue Bed|meta|rot4": {
-         positions: [{
-           block: "Light Blue Bed|meta|rot4",
-           x: 0,
-           y: 0,
-           z: 0
+           key: "getIndex",
+           value: function(UU) {
+             var FU = UU.startX,
+               tU = UU.endX,
+               aU = this.state.scaleValues,
+               gU = this.props,
+               pU = gU.gap,
+               nU = gU.data.length - 1,
+               NU = Math.min(FU, tU),
+               dU = Math.max(FU, tU),
+               AU = uU.getIndexInRange(aU, NU),
+               oU = uU.getIndexInRange(aU, dU);
+             return {
+               startIndex: AU - AU % pU,
+               endIndex: oU === nU ? nU : oU - oU % pU
+             }
+ ... (1 more added lines; see GitHub link above)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L1436-L1447` → after: `L8134-L8142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR8134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L8134-L8142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/138.js#L8134-L8142) · [Before (L1436-L1447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/138.js#L1436-L1447)

```diff
-           block: "_Light Blue Bed Head|meta|rot4",
-           x: 1,
-           y: 0,
-           z: 0
-         }]
-       },
-       "Yellow Bed": {
-         positions: [{
-           block: "Yellow Bed",
-           x: 0,
-           y: 0,
-           z: 0
+           key: "getTextOfTick",
+           value: function(UU) {
+             var uU = this.props,
+               FU = uU.data,
+               tU = uU.tickFormatter,
+               aU = uU.dataKey,
+               gU = (0, yU.ab)(FU[UU], aU, UU);
+             return nU()(tU) ? tU(gU, UU) : gU
+           }
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L1449-L1460` → after: `L8144-L8147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR8144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L8144-L8147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/138.js#L8144-L8147) · [Before (L1449-L1460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/138.js#L1449-L1460)

```diff
-           block: "_Yellow Bed Head",
-           x: 0,
-           y: 0,
-           z: -1
-         }]
-       },
-       "Yellow Bed|meta|rot2": {
-         positions: [{
-           block: "Yellow Bed|meta|rot2",
-           x: 0,
-           y: 0,
-           z: 0
+           key: "attachDragEndListener",
+           value: function() {
+             window.addEventListener("mouseup", this.handleDragEnd, !0), window.addEventListener("touchend", this.handleDragEnd, !0), window.addEventListener("mousemove", this.handleDrag, !0)
+           }
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L1462-L1473` → after: `L8149-L8152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR8149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L8149-L8152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/138.js#L8149-L8152) · [Before (L1462-L1473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/138.js#L1462-L1473)

```diff
-           block: "_Yellow Bed Head|meta|rot2",
-           x: -1,
-           y: 0,
-           z: 0
-         }]
-       },
-       "Yellow Bed|meta|rot3": {
-         positions: [{
-           block: "Yellow Bed|meta|rot3",
-           x: 0,
-           y: 0,
-           z: 0
+           key: "detachDragEndListener",
+           value: function() {
+             window.removeEventListener("mouseup", this.handleDragEnd, !0), window.removeEventListener("touchend", this.handleDragEnd, !0), window.removeEventListener("mousemove", this.handleDrag, !0)
+           }
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L1475-L1486` → after: `L8154-L8178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR8154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L8154-L8178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/138.js#L8154-L8178) · [Before (L1475-L1486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/138.js#L1475-L1486)

```diff
-           block: "_Yellow Bed Head|meta|rot3",
-           x: 0,
-           y: 0,
-           z: 1
-         }]
-       },
-       "Yellow Bed|meta|rot4": {
-         positions: [{
-           block: "Yellow Bed|meta|rot4",
-           x: 0,
-           y: 0,
-           z: 0
+           key: "handleSlideDrag",
+           value: function(UU) {
+             var uU = this.state,
+               FU = uU.slideMoveStartX,
+               tU = uU.startX,
+               aU = uU.endX,
+               gU = this.props,
+               pU = gU.x,
+               nU = gU.width,
+               NU = gU.travellerWidth,
+               dU = gU.startIndex,
+               AU = gU.endIndex,
+               oU = gU.onChange,
+               WU = UU.pageX - FU;
+             WU > 0 ? WU = Math.min(WU, pU + nU - NU - aU, pU + nU - NU - tU) : WU < 0 && (WU = Math.max(WU, pU - tU, pU - aU));
+             var KU = this.getIndex({
+ ... (9 more added lines; see GitHub link above)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L1488-L1499` → after: `L8180-L8189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR8180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L8180-L8189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/138.js#L8180-L8189) · [Before (L1488-L1499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/138.js#L1488-L1499)

```diff
-           block: "_Yellow Bed Head|meta|rot4",
-           x: 1,
-           y: 0,
-           z: 0
-         }]
-       },
-       "Lime Bed": {
-         positions: [{
-           block: "Lime Bed",
-           x: 0,
-           y: 0,
-           z: 0
+           key: "handleTravellerDragStart",
+           value: function(UU, uU) {
+             var FU = TU(uU) ? uU.changedTouches[0] : uU;
+             this.setState({
+               isSlideMoving: !1,
+               isTravellerMoving: !0,
+               movingTravellerId: UU,
+               brushMoveStartX: FU.pageX
+             }), this.attachDragEndListener()
+           }
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L1501-L1512` → after: `L8191-L8221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR8191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L8191-L8221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/138.js#L8191-L8221) · [Before (L1501-L1512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/138.js#L1501-L1512)

```diff
-           block: "_Lime Bed Head",
-           x: 0,
-           y: 0,
-           z: -1
-         }]
-       },
-       "Lime Bed|meta|rot2": {
-         positions: [{
-           block: "Lime Bed|meta|rot2",
-           x: 0,
-           y: 0,
-           z: 0
+           key: "handleTravellerMove",
+           value: function(UU) {
+             var uU = this.state,
+               FU = uU.brushMoveStartX,
+               tU = uU.movingTravellerId,
+               aU = uU.endX,
+               gU = uU.startX,
+               pU = this.state[tU],
+               nU = this.props,
+               NU = nU.x,
+               dU = nU.width,
+               AU = nU.travellerWidth,
+               oU = nU.onChange,
+               WU = nU.gap,
+               KU = nU.data,
+               xU = {
+ ... (15 more added lines; see GitHub link above)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L1514-L1525` → after: `L8223-L8244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR8223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L8223-L8244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/138.js#L8223-L8244) · [Before (L1514-L1525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/138.js#L1514-L1525)

```diff
-           block: "_Lime Bed Head|meta|rot2",
-           x: -1,
-           y: 0,
-           z: 0
-         }]
-       },
-       "Lime Bed|meta|rot3": {
-         positions: [{
-           block: "Lime Bed|meta|rot3",
-           x: 0,
-           y: 0,
-           z: 0
+           key: "handleTravellerMoveKeyboard",
+           value: function(UU, uU) {
+             var FU = this,
+               tU = this.state,
+               aU = tU.scaleValues,
+               gU = tU.startX,
+               pU = tU.endX,
+               nU = this.state[uU],
+               NU = aU.indexOf(nU);
+             if (-1 !== NU) {
+               var dU = NU + UU;
+               if (!(-1 === dU || dU >= aU.length)) {
+                 var AU = aU[dU];
+                 "startX" === uU && AU >= pU || "endX" === uU && AU <= gU || this.setState(lU({}, uU, AU), (function() {
+                   FU.props.onChange(FU.getIndex({
+                     startX: FU.state.startX,
+ ... (6 more added lines; see GitHub link above)
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L1527-L1538` → after: `L8246-L8263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR8246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L8246-L8263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/138.js#L8246-L8263) · [Before (L1527-L1538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/138.js#L1527-L1538)

```diff
-           block: "_Lime Bed Head|meta|rot3",
-           x: 0,
-           y: 0,
-           z: 1
-         }]
-       },
-       "Lime Bed|meta|rot4": {
-         positions: [{
-           block: "Lime Bed|meta|rot4",
-           x: 0,
-           y: 0,
-           z: 0
+           key: "renderBackground",
+           value: function() {
+             var UU = this.props,
+               uU = UU.x,
+               FU = UU.y,
+               aU = UU.width,
+               gU = UU.height,
+               pU = UU.fill,
+               nU = UU.stroke;
+             return tU.createElement("rect", {
+               stroke: nU,
+               fill: pU,
+               x: uU,
+               y: FU,
+               width: aU,
+               height: gU
+ ... (2 more added lines; see GitHub link above)
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L1540-L1551` → after: `L8265-L8285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR8265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L8265-L8285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/138.js#L8265-L8285) · [Before (L1540-L1551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/138.js#L1540-L1551)

```diff
-           block: "_Lime Bed Head|meta|rot4",
-           x: 1,
-           y: 0,
-           z: 0
-         }]
-       },
-       "Pink Bed": {
-         positions: [{
-           block: "Pink Bed",
-           x: 0,
-           y: 0,
-           z: 0
+           key: "renderPanorama",
+           value: function() {
+             var UU = this.props,
+               uU = UU.x,
+               FU = UU.y,
+               aU = UU.width,
+               gU = UU.height,
+               pU = UU.data,
+               nU = UU.children,
+               NU = UU.padding,
+               dU = tU.Children.only(nU);
+             return dU ? tU.cloneElement(dU, {
+               x: uU,
+               y: FU,
+               width: aU,
+               height: gU,
+ ... (5 more added lines; see GitHub link above)
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L1553-L1564` → after: `L8287-L8334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR8287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L8287-L8334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/138.js#L8287-L8334) · [Before (L1553-L1564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/138.js#L1553-L1564)

```diff
-           block: "_Pink Bed Head",
-           x: 0,
-           y: 0,
-           z: -1
-         }]
-       },
-       "Pink Bed|meta|rot2": {
-         positions: [{
-           block: "Pink Bed|meta|rot2",
-           x: 0,
-           y: 0,
-           z: 0
+           key: "renderTravellerLayer",
+           value: function(UU, FU) {
+             var aU, gU, pU = this,
+               nU = this.props,
+               NU = nU.y,
+               dU = nU.travellerWidth,
+               AU = nU.height,
+               oU = nU.traveller,
+               WU = nU.ariaLabel,
+               KU = nU.data,
+               xU = nU.startIndex,
+               LU = nU.endIndex,
+               eU = Math.max(UU, this.props.x),
+               bU = kU(kU({}, (0, PU.e)(this.props, !1)), {}, {
+                 x: eU,
+                 y: NU,
+ ... (32 more added lines; see GitHub link above)
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L1566-L1577` → after: `L8336-L8362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR8336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L8336-L8362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/138.js#L8336-L8362) · [Before (L1566-L1577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/138.js#L1566-L1577)

```diff
-           block: "_Pink Bed Head|meta|rot2",
-           x: -1,
-           y: 0,
-           z: 0
-         }]
-       },
-       "Pink Bed|meta|rot3": {
-         positions: [{
-           block: "Pink Bed|meta|rot3",
-           x: 0,
-           y: 0,
-           z: 0
+           key: "renderSlide",
+           value: function(UU, uU) {
+             var FU = this.props,
+               aU = FU.y,
+               gU = FU.height,
+               pU = FU.stroke,
+               nU = FU.travellerWidth,
+               NU = Math.min(UU, uU) + nU,
+               dU = Math.max(Math.abs(uU - UU) - nU, 0);
+             return tU.createElement("rect", {
+               className: "recharts-brush-slide",
+               onMouseEnter: this.handleEnterSlideOrTraveller,
+               onMouseLeave: this.handleLeaveSlideOrTraveller,
+               onMouseDown: this.handleSlideDragStart,
+               onTouchStart: this.handleSlideDragStart,
+               style: {
+ ... (11 more added lines; see GitHub link above)
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L1579-L1590` → after: `L8364-L8393`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR8364) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L8364-L8393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/138.js#L8364-L8393) · [Before (L1579-L1590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/138.js#L1579-L1590)

```diff
-           block: "_Pink Bed Head|meta|rot3",
-           x: 0,
-           y: 0,
-           z: 1
-         }]
-       },
-       "Pink Bed|meta|rot4": {
-         positions: [{
-           block: "Pink Bed|meta|rot4",
-           x: 0,
-           y: 0,
-           z: 0
+           key: "renderText",
+           value: function() {
+             var UU = this.props,
+               uU = UU.startIndex,
+               FU = UU.endIndex,
+               aU = UU.y,
+               gU = UU.height,
+               pU = UU.travellerWidth,
+               nU = UU.stroke,
+               NU = this.state,
+               dU = NU.startX,
+               AU = NU.endX,
+               oU = {
+                 pointerEvents: "none",
+                 fill: nU
+               };
+ ... (14 more added lines; see GitHub link above)
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L1592-L1603` → after: `L8395-L8464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR8395) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L8395-L8464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/138.js#L8395-L8464) · [Before (L1592-L1603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/138.js#L1592-L1603)

```diff
-           block: "_Pink Bed Head|meta|rot4",
-           x: 1,
-           y: 0,
-           z: 0
-         }]
-       },
-       "Gray Bed": {
-         positions: [{
-           block: "Gray Bed",
-           x: 0,
-           y: 0,
-           z: 0
+           key: "render",
+           value: function() {
+             var UU = this.props,
+               uU = UU.data,
+               FU = UU.className,
+               aU = UU.children,
+               gU = UU.x,
+               pU = UU.y,
+               nU = UU.width,
+               NU = UU.height,
+               dU = UU.alwaysShowText,
+               AU = this.state,
+               oU = AU.startX,
+               WU = AU.endX,
+               KU = AU.isTextActive,
+               xU = AU.isSlideMoving,
+ ... (54 more added lines; see GitHub link above)
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L1605-L1616` → after: `L8466-L8469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR8466) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L8466-L8469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/138.js#L8466-L8469) · [Before (L1605-L1616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/138.js#L1605-L1616)

```diff
-           block: "_Gray Bed Head",
-           x: 0,
-           y: 0,
-           z: -1
-         }]
-       },
-       "Gray Bed|meta|rot2": {
-         positions: [{
-           block: "Gray Bed|meta|rot2",
-           x: 0,
-           y: 0,
-           z: 0
+           key: "renderTraveller",
+           value: function(UU, FU) {
+             return tU.isValidElement(UU) ? tU.cloneElement(UU, FU) : nU()(UU) ? UU(FU) : uU.renderDefaultTraveller(FU)
+           }
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L1618-L1629` → after: `L8471-L8537`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR8471) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L8471-L8537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/138.js#L8471-L8537) · [Before (L1618-L1629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/138.js#L1618-L1629)

```diff
-           block: "_Gray Bed Head|meta|rot2",
-           x: -1,
-           y: 0,
-           z: 0
-         }]
-       },
-       "Gray Bed|meta|rot3": {
-         positions: [{
-           block: "Gray Bed|meta|rot3",
-           x: 0,
-           y: 0,
-           z: 0
+           key: "getDerivedStateFromProps",
+           value: function(UU, uU) {
+             var FU = UU.data,
+               tU = UU.width,
+               aU = UU.x,
+               gU = UU.travellerWidth,
+               pU = UU.updateId,
+               nU = UU.startIndex,
+               NU = UU.endIndex;
+             if (FU !== uU.prevData || pU !== uU.prevUpdateId) return kU({
+               prevData: FU,
+               prevTravellerWidth: gU,
+               prevUpdateId: pU,
+               prevX: aU,
+               prevWidth: tU
+             }, FU && FU.length ? function(UU) {
+ ... (51 more added lines; see GitHub link above)
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L1631-L1635` → after: `L8539-L8562`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR8539) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L8539-L8562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/138.js#L8539-L8562) · [Before (L1631-L1635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/138.js#L1631-L1635)

```diff
-           block: "_Gray Bed Head|meta|rot3",
-           x: 0,
-           y: 0,
-           z: 1
-         }]
+           key: "getIndexInRange",
+           value: function(UU, uU) {
+             for (var FU = 0, tU = UU.length - 1; tU - FU > 1;) {
+               var aU = Math.floor((FU + tU) / 2);
+               UU[aU] > uU ? tU = aU : FU = aU
+             }
+             return uU >= UU[tU] ? tU : FU
+           }
+         }], aU && BU(FU.prototype, aU), gU && BU(FU, gU), Object.defineProperty(FU, "prototype", {
+           writable: !1
+         }), FU;
+         var FU, aU, gU
+       }(tU.PureComponent);
+     lU(HU, "displayName", "Brush"), lU(HU, "defaultProps", {
+       height: 40,
+       travellerWidth: 5,
+ ... (8 more added lines; see GitHub link above)
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L1637-L1648` → after: `L8564-L9015`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR8564) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L8564-L9015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/138.js#L8564-L9015) · [Before (L1637-L1648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/138.js#L1637-L1648)

```diff
-       "Gray Bed|meta|rot4": {
-         positions: [{
-           block: "Gray Bed|meta|rot4",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Gray Bed Head|meta|rot4",
-           x: 1,
-           y: 0,
-           z: 0
-         }]
+       leaveTimeOut: 1e3,
+       alwaysShowText: !1
+     });
+     var mU = FU(7806),
+       wU = FU(7891),
+       YU = FU(7902),
+       VU = FU(7910),
+       DU = FU(7913),
+       Uu = FU(7070);
+ 
+     function uu() {
+       return uu = Object.assign ? Object.assign.bind() : function(UU) {
+         for (var uU = 1; uU < arguments.length; uU++) {
+           var FU = arguments[uU];
+           for (var tU in FU) Object.prototype.hasOwnProperty.call(FU, tU) && (UU[tU] = FU[tU])
+         }
+ ... (436 more added lines; see GitHub link above)
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L1650-L1661` → after: `L9017-L9201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR9017) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L9017-L9201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/138.js#L9017-L9201) · [Before (L1650-L1661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/138.js#L1650-L1661)

```diff
-       "Light Gray Bed": {
-         positions: [{
-           block: "Light Gray Bed",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Light Gray Bed Head",
-           x: 0,
-           y: 0,
-           z: -1
-         }]
+       zu = FU(7907),
+       Ju = FU(7096),
+       Su = FU(30),
+       Zu = new(FU.n(Su)()),
+       ju = "recharts.syncMouseEvents",
+       Qu = FU(7101);
+ 
+     function ru(UU) {
+       return ru = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(UU) {
+         return typeof UU
+       } : function(UU) {
+         return UU && "function" == typeof Symbol && UU.constructor === Symbol && UU !== Symbol.prototype ? "symbol" : typeof UU
+       }, ru(UU)
+     }
+ 
+     function Iu(UU, uU) {
+ ... (169 more added lines; see GitHub link above)
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L1663-L1674` → after: `L9203-L9568`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR9203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L9203-L9568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/138.js#L9203-L9568) · [Before (L1663-L1674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/138.js#L1663-L1674)

```diff
-       "Light Gray Bed|meta|rot2": {
-         positions: [{
-           block: "Light Gray Bed|meta|rot2",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Light Gray Bed Head|meta|rot2",
-           x: -1,
-           y: 0,
-           z: 0
-         }]
+       Yu = function(UU) {
+         var uU = UU.x,
+           FU = void 0 === uU ? 0 : uU,
+           aU = UU.y,
+           gU = void 0 === aU ? 0 : aU,
+           pU = UU.top,
+           nU = void 0 === pU ? 0 : pU,
+           NU = UU.left,
+           dU = void 0 === NU ? 0 : NU,
+           AU = UU.width,
+           oU = void 0 === AU ? 0 : AU,
+           WU = UU.height,
+           KU = void 0 === WU ? 0 : WU,
+           xU = UU.className,
+           LU = function(UU) {
+             for (var uU = 1; uU < arguments.length; uU++) {
+ ... (350 more added lines; see GitHub link above)
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L1676-L1687` → after: `L9570-L9572`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR9570) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L9570-L9572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/138.js#L9570-L9572) · [Before (L1676-L1687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/138.js#L1676-L1687)

```diff
-       "Light Gray Bed|meta|rot3": {
-         positions: [{
-           block: "Light Gray Bed|meta|rot3",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Light Gray Bed Head|meta|rot3",
-           x: 0,
-           y: 0,
-           z: 1
-         }]
+       EF = {
+         width: "100%",
+         height: "100%"
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L1689-L1700` → after: `L9574-L9607`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR9574) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L9574-L9607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/138.js#L9574-L9607) · [Before (L1689-L1700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/138.js#L1689-L1700)

```diff
-       "Light Gray Bed|meta|rot4": {
-         positions: [{
-           block: "Light Gray Bed|meta|rot4",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Light Gray Bed Head|meta|rot4",
-           x: 1,
-           y: 0,
-           z: 0
-         }]
+       yF = {
+         x: 0,
+         y: 0
+       };
+ 
+     function cF(UU) {
+       return UU
+     }
+     var zF = function(UU, uU) {
+       var FU = uU.graphicalItems,
+         tU = uU.dataStartIndex,
+         aU = uU.dataEndIndex,
+         gU = (null !== FU && void 0 !== FU ? FU : []).reduce((function(UU, uU) {
+           var FU = uU.props.data;
+           return FU && FU.length ? [].concat(qF(UU), qF(FU)) : UU
+         }), []);
+ ... (18 more added lines; see GitHub link above)
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L1702-L1713` → after: `L9609-L9661`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR9609) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L9609-L9661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/138.js#L9609-L9661) · [Before (L1702-L1713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/138.js#L1702-L1713)

```diff
-       "Cyan Bed": {
-         positions: [{
-           block: "Cyan Bed",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Cyan Bed Head",
-           x: 0,
-           y: 0,
-           z: -1
-         }]
+       ZF = function(UU, uU, FU, tU) {
+         var aU = tU || {
+             x: UU.chartX,
+             y: UU.chartY
+           },
+           gU = function(UU, uU) {
+             return "horizontal" === uU ? UU.x : "vertical" === uU ? UU.y : "centric" === uU ? UU.angle : UU.radius
+           }(aU, FU),
+           pU = UU.orderedTooltipTicks,
+           nU = UU.tooltipAxis,
+           NU = UU.tooltipTicks,
+           dU = (0, yU.h)(gU, pU, NU, nU);
+         if (dU >= 0 && NU) {
+           var AU = NU[dU] && NU[dU].value,
+             oU = SF(UU, uU, dU, AU),
+             WU = function(UU, uU, FU, tU) {
+ ... (37 more added lines; see GitHub link above)
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L1715-L1726` → after: `L9663-L9747`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR9663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L9663-L9747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/138.js#L9663-L9747) · [Before (L1715-L1726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/138.js#L1715-L1726)

```diff
-       "Cyan Bed|meta|rot2": {
-         positions: [{
-           block: "Cyan Bed|meta|rot2",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Cyan Bed Head|meta|rot2",
-           x: -1,
-           y: 0,
-           z: 0
-         }]
+       jF = function(UU, uU) {
+         var FU = uU.axes,
+           tU = uU.graphicalItems,
+           aU = uU.axisType,
+           pU = uU.axisIdKey,
+           nU = uU.stackGroups,
+           NU = uU.dataStartIndex,
+           AU = uU.dataEndIndex,
+           oU = UU.layout,
+           WU = UU.children,
+           KU = UU.stackOffset,
+           xU = (0, yU.cb)(oU, aU);
+         return FU.reduce((function(uU, FU) {
+           var LU, eU = void 0 !== FU.type.defaultProps ? sF(sF({}, FU.type.defaultProps), FU.props) : FU.props,
+             bU = eU.type,
+             qU = eU.dataKey,
+ ... (69 more added lines; see GitHub link above)
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L1728-L1739` → after: `L9749-L9813`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR9749) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L9749-L9813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/138.js#L9749-L9813) · [Before (L1728-L1739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/138.js#L1728-L1739)

```diff
-       "Cyan Bed|meta|rot3": {
-         positions: [{
-           block: "Cyan Bed|meta|rot3",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Cyan Bed Head|meta|rot3",
-           x: 0,
-           y: 0,
-           z: 1
-         }]
+       QF = function(UU, uU) {
+         var FU = uU.axisType,
+           tU = void 0 === FU ? "xAxis" : FU,
+           aU = uU.AxisComp,
+           gU = uU.graphicalItems,
+           pU = uU.stackGroups,
+           nU = uU.dataStartIndex,
+           NU = uU.dataEndIndex,
+           AU = UU.children,
+           WU = "".concat(tU, "Id"),
+           KU = (0, PU.f)(AU, aU),
+           xU = {};
+         return KU && KU.length ? xU = jF(UU, {
+           axes: KU,
+           graphicalItems: gU,
+           axisType: tU,
+ ... (49 more added lines; see GitHub link above)
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L1741-L1752` → after: `L9815-L9828`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR9815) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L9815-L9828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/138.js#L9815-L9828) · [Before (L1741-L1752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/138.js#L1741-L1752)

```diff
-       "Cyan Bed|meta|rot4": {
-         positions: [{
-           block: "Cyan Bed|meta|rot4",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Cyan Bed Head|meta|rot4",
-           x: 1,
-           y: 0,
-           z: 0
-         }]
+       rF = function(UU) {
+         var uU = UU.children,
+           FU = UU.defaultShowTooltip,
+           tU = (0, PU.g)(uU, HU),
+           aU = 0,
+           gU = 0;
+         return UU.data && 0 !== UU.data.length && (gU = UU.data.length - 1), tU && tU.props && (tU.props.startIndex >= 0 && (aU = tU.props.startIndex), tU.props.endIndex >= 0 && (gU = tU.props.endIndex)), {
+           chartX: 0,
+           chartY: 0,
+           dataStartIndex: aU,
+           dataEndIndex: gU,
+           activeTooltipIndex: -1,
+           isTooltipActive: Boolean(FU)
+         }
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L1754-L1765` → after: `L9830-L9843`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR9830) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L9830-L9843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/138.js#L9830-L9843) · [Before (L1754-L1765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/138.js#L1754-L1765)

```diff
-       "Purple Bed": {
-         positions: [{
-           block: "Purple Bed",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Purple Bed Head",
-           x: 0,
-           y: 0,
-           z: -1
-         }]
+       IF = function(UU) {
+         return "horizontal" === UU ? {
+           numericAxisName: "yAxis",
+           cateAxisName: "xAxis"
+         } : "vertical" === UU ? {
+           numericAxisName: "xAxis",
+           cateAxisName: "yAxis"
+         } : "centric" === UU ? {
+           numericAxisName: "radiusAxis",
+           cateAxisName: "angleAxis"
+         } : {
+           numericAxisName: "angleAxis",
+           cateAxisName: "radiusAxis"
+         }
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L1767-L1778` → after: `L9845-L9846`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR9845) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L9845-L9846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/138.js#L9845-L9846) · [Before (L1767-L1778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/138.js#L1767-L1778)

```diff
-       "Purple Bed|meta|rot2": {
-         positions: [{
-           block: "Purple Bed|meta|rot2",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Purple Bed Head|meta|rot2",
-           x: -1,
-           y: 0,
-           z: 0
-         }]
+       kF = function(UU, uU) {
+         return "xAxis" === uU ? UU[uU].width : "yAxis" === uU ? UU[uU].height : void 0
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L1780-L1791` → after: `L9848-L11140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR9848) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L9848-L11140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/138.js#L9848-L11140) · [Before (L1780-L1791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/138.js#L1780-L1791)

```diff
-       "Purple Bed|meta|rot3": {
-         positions: [{
-           block: "Purple Bed|meta|rot3",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Purple Bed Head|meta|rot3",
-           x: 0,
-           y: 0,
-           z: 1
-         }]
+       BF = function(UU) {
+         var uU = UU.chartName,
+           FU = UU.GraphicalChild,
+           aU = UU.defaultTooltipEventType,
+           pU = void 0 === aU ? "axis" : aU,
+           NU = UU.validateTooltipEventTypes,
+           dU = void 0 === NU ? ["axis"] : NU,
+           AU = UU.axisComponents,
+           WU = UU.legendContent,
+           xU = UU.formatAxisMap,
+           hU = UU.defaultProps,
+           EU = function(UU, uU) {
+             var FU = uU.graphicalItems,
+               tU = uU.stackGroups,
+               aU = uU.offset,
+               pU = uU.updateId,
+ ... (1277 more added lines; see GitHub link above)
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L1793-L1804` → after: `L11142-L11173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR11142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L11142-L11173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/138.js#L11142-L11173) · [Before (L1793-L1804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/138.js#L1793-L1804)

```diff
-       "Purple Bed|meta|rot4": {
-         positions: [{
-           block: "Purple Bed|meta|rot4",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Purple Bed Head|meta|rot4",
-           x: 1,
-           y: 0,
-           z: 0
-         }]
+       hU = function(UU, uU, FU) {
+         var aU, pU, nU = UU.position,
+           NU = UU.viewBox,
+           dU = UU.offset,
+           oU = UU.className,
+           WU = NU,
+           LU = WU.cx,
+           eU = WU.cy,
+           bU = WU.innerRadius,
+           qU = WU.outerRadius,
+           CU = WU.startAngle,
+           vU = WU.endAngle,
+           iU = WU.clockWise,
+           sU = (bU + qU) / 2,
+           PU = function(UU, uU) {
+             return (0, KU.E)(uU - UU) * Math.min(Math.abs(uU - UU), 360)
+ ... (16 more added lines; see GitHub link above)
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L1806-L1817` → after: `L11175-L11220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR11175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L11175-L11220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/138.js#L11175-L11220) · [Before (L1806-L1817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/138.js#L1806-L1817)

```diff
-       "Blue Bed": {
-         positions: [{
-           block: "Blue Bed",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Blue Bed Head",
-           x: 0,
-           y: 0,
-           z: -1
-         }]
+       EU = function(UU) {
+         var uU = UU.viewBox,
+           FU = UU.offset,
+           tU = UU.position,
+           aU = uU,
+           gU = aU.cx,
+           pU = aU.cy,
+           nU = aU.innerRadius,
+           NU = aU.outerRadius,
+           dU = (aU.startAngle + aU.endAngle) / 2;
+         if ("outside" === tU) {
+           var AU = (0, xU.i)(gU, pU, NU + FU, dU),
+             oU = AU.x;
+           return {
+             x: oU,
+             y: AU.y,
+ ... (30 more added lines; see GitHub link above)
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L1819-L1830` → after: `L11222-L11336`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR11222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L11222-L11336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/138.js#L11222-L11336) · [Before (L1819-L1830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/138.js#L1819-L1830)

```diff
-       "Blue Bed|meta|rot2": {
-         positions: [{
-           block: "Blue Bed|meta|rot2",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Blue Bed Head|meta|rot2",
-           x: -1,
-           y: 0,
-           z: 0
-         }]
+       yU = function(UU) {
+         var uU = UU.viewBox,
+           FU = UU.parentViewBox,
+           tU = UU.offset,
+           aU = UU.position,
+           gU = uU,
+           pU = gU.x,
+           nU = gU.y,
+           NU = gU.width,
+           AU = gU.height,
+           oU = AU >= 0 ? 1 : -1,
+           WU = oU * tU,
+           xU = oU > 0 ? "end" : "start",
+           LU = oU > 0 ? "start" : "end",
+           eU = NU >= 0 ? 1 : -1,
+           bU = eU * tU,
+ ... (99 more added lines; see GitHub link above)
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L1832-L1837` → after: `L11338-L11816`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR11338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L11338-L11816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/138.js#L11338-L11816) · [Before (L1832-L1837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/138.js#L1832-L1837)

```diff
-       "Blue Bed|meta|rot3": {
-         positions: [{
-           block: "Blue Bed|meta|rot3",
-           x: 0,
-           y: 0,
-           z: 0
+       cU = function(UU) {
+         return "cx" in UU && (0, KU.y)(UU.cx)
+       };
+ 
+     function zU(UU) {
+       var uU, FU = UU.offset,
+         aU = iU({
+           offset: void 0 === FU ? 5 : FU
+         }, CU(UU, eU)),
+         pU = aU.viewBox,
+         NU = aU.position,
+         dU = aU.value,
+         KU = aU.children,
+         xU = aU.content,
+         LU = aU.className,
+         bU = void 0 === LU ? "" : LU,
+ ... (463 more added lines; see GitHub link above)
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L1839-L1843` → after: `L11818-L12461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR11818) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L11818-L12461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/138.js#L11818-L12461) · [Before (L1839-L1843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/138.js#L1839-L1843)

```diff
-           block: "_Blue Bed Head|meta|rot3",
-           x: 0,
-           y: 0,
-           z: 1
-         }]
+           key: "renderItems",
+           value: function() {
+             var UU = this,
+               uU = this.props,
+               FU = uU.payload,
+               aU = uU.iconSize,
+               dU = uU.layout,
+               oU = uU.formatter,
+               KU = uU.inactiveColor,
+               xU = {
+                 x: 0,
+                 y: 0,
+                 width: iU,
+                 height: iU
+               },
+               LU = {
+ ... (628 more added lines; see GitHub link above)
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L1845-L1856` → after: `L12463-L12658`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR12463) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L12463-L12658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/138.js#L12463-L12658) · [Before (L1845-L1856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/138.js#L1845-L1856)

```diff
-       "Blue Bed|meta|rot4": {
-         positions: [{
-           block: "Blue Bed|meta|rot4",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Blue Bed Head|meta|rot4",
-           x: 1,
-           y: 0,
-           z: 0
-         }]
+       iU = Object.keys(vU),
+       sU = "NaN";
+     var GU = function() {
+       function UU(uU, FU) {
+         ! function(UU, uU) {
+           if (!(UU instanceof uU)) throw new TypeError("Cannot call a class as a function")
+         }(this, UU), this.num = uU, this.unit = FU, this.num = uU, this.unit = FU, Number.isNaN(uU) && (this.unit = ""), "" === FU || qU.test(FU) || (this.num = NaN, this.unit = ""), iU.includes(FU) && (this.num = function(UU, uU) {
+           return UU * vU[uU]
+         }(uU, FU), this.unit = "px")
+       }
+       return uU = UU, tU = [{
+         key: "parse",
+         value: function(uU) {
+           var FU, tU = WU(null !== (FU = CU.exec(uU)) && void 0 !== FU ? FU : [], 3),
+             aU = tU[1],
+             gU = tU[2];
+ ... (180 more added lines; see GitHub link above)
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L1858-L1868` → after: `L12660-L12662`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR12660) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L12660-L12662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/138.js#L12660-L12662) · [Before (L1858-L1868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/138.js#L1858-L1868)

```diff
-       "Brown Bed": {
-         positions: [{
-           block: "Brown Bed",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Brown Bed Head",
-           x: 0,
-           y: 0,
-           z: -1
+       IU = function(UU) {
+         return [{
+           words: gU()(UU) ? [] : UU.toString().split(QU)
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L1871-L1882` → after: `L12665-L12737`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR12665) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L12665-L12737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/138.js#L12665-L12737) · [Before (L1871-L1882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/138.js#L1871-L1882)

```diff
-       "Brown Bed|meta|rot2": {
-         positions: [{
-           block: "Brown Bed|meta|rot2",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Brown Bed Head|meta|rot2",
-           x: -1,
-           y: 0,
-           z: 0
-         }]
+       kU = function(UU) {
+         var uU = UU.width,
+           FU = UU.scaleToFit,
+           tU = UU.children,
+           aU = UU.style,
+           gU = UU.breakAll,
+           pU = UU.maxLines;
+         if ((uU || FU) && !NU.b.isSsr) {
+           var dU = rU({
+             breakAll: gU,
+             children: tU,
+             style: aU
+           });
+           return dU ? function(UU, uU, FU, tU, aU) {
+             var gU = UU.maxLines,
+               pU = UU.children,
+ ... (57 more added lines; see GitHub link above)
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L1884-L1889` → after: `L12739-L13226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR12739) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L12739-L13226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/138.js#L12739-L13226) · [Before (L1884-L1889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/138.js#L1884-L1889)

```diff
-       "Brown Bed|meta|rot3": {
-         positions: [{
-           block: "Brown Bed|meta|rot3",
-           x: 0,
-           y: 0,
-           z: 0
+       BU = "#808080",
+       MU = function(UU) {
+         var uU = UU.x,
+           FU = void 0 === uU ? 0 : uU,
+           aU = UU.y,
+           gU = void 0 === aU ? 0 : aU,
+           NU = UU.lineHeight,
+           AU = void 0 === NU ? "1em" : NU,
+           oU = UU.capHeight,
+           WU = void 0 === oU ? "0.71em" : oU,
+           KU = UU.scaleToFit,
+           xU = void 0 !== KU && KU,
+           LU = UU.textAnchor,
+           eU = void 0 === LU ? "start" : LU,
+           bU = UU.verticalAnchor,
+           qU = void 0 === bU ? "end" : bU,
+ ... (472 more added lines; see GitHub link above)
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L1891-L1902` → after: `L13228-L13231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR13228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L13228-L13231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/138.js#L13228-L13231) · [Before (L1891-L1902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/138.js#L1891-L1902)

```diff
-           block: "_Brown Bed Head|meta|rot3",
-           x: 0,
-           y: 0,
-           z: 1
-         }]
-       },
-       "Brown Bed|meta|rot4": {
-         positions: [{
-           block: "Brown Bed|meta|rot4",
-           x: 0,
-           y: 0,
-           z: 0
+           key: "componentDidMount",
+           value: function() {
+             document.addEventListener("keydown", this.handleKeyDown), this.updateBBox()
+           }
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L1904-L1915` → after: `L13233-L13236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR13233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L13233-L13236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/138.js#L13233-L13236) · [Before (L1904-L1915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/138.js#L1904-L1915)

```diff
-           block: "_Brown Bed Head|meta|rot4",
-           x: 1,
-           y: 0,
-           z: 0
-         }]
-       },
-       "Green Bed": {
-         positions: [{
-           block: "Green Bed",
-           x: 0,
-           y: 0,
-           z: 0
+           key: "componentWillUnmount",
+           value: function() {
+             document.removeEventListener("keydown", this.handleKeyDown)
+           }
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L1917-L1921` → after: `L13238-L13516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR13238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L13238-L13516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/138.js#L13238-L13516) · [Before (L1917-L1921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/138.js#L1917-L1921)

```diff
-           block: "_Green Bed Head",
-           x: 0,
-           y: 0,
-           z: -1
-         }]
+           key: "componentDidUpdate",
+           value: function() {
+             var UU, uU;
+             this.props.active && this.updateBBox(), this.state.dismissed && ((null === (UU = this.props.coordinate) || void 0 === UU ? void 0 : UU.x) === this.state.dismissedAtCoordinate.x && (null === (uU = this.props.coordinate) || void 0 === uU ? void 0 : uU.y) === this.state. … [truncated]
+           }
+         }, {
+           key: "render",
+           value: function() {
+             var UU = this,
+               uU = this.props,
+               FU = uU.active,
+               aU = uU.allowEscapeViewBox,
+               gU = uU.animationDuration,
+               pU = uU.animationEasing,
+               nU = uU.children,
+               NU = uU.coordinate,
+ ... (263 more added lines; see GitHub link above)
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L1923-L1934` → after: `L13518-L13523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR13518) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L13518-L13523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/138.js#L13518-L13523) · [Before (L1923-L1934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/138.js#L1923-L1934)

```diff
-       "Green Bed|meta|rot2": {
-         positions: [{
-           block: "Green Bed|meta|rot2",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Green Bed Head|meta|rot2",
-           x: -1,
-           y: 0,
-           z: 0
-         }]
+       animationDuration: 400,
+       animationEasing: "ease",
+       contentStyle: {},
+       coordinate: {
+         x: 0,
+         y: 0
```

#### 71. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L1936-L1947` → after: `L13525-L13534`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR13525) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L13525-L13534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/138.js#L13525-L13534) · [Before (L1936-L1947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/138.js#L1936-L1947)

```diff
-       "Green Bed|meta|rot3": {
-         positions: [{
-           block: "Green Bed|meta|rot3",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Green Bed Head|meta|rot3",
-           x: 0,
-           y: 0,
-           z: 1
-         }]
+       cursor: !0,
+       cursorStyle: {},
+       filterNull: !0,
+       isAnimationActive: !IU.b.isSsr,
+       itemStyle: {},
+       labelStyle: {},
+       offset: 10,
+       reverseDirection: {
+         x: !1,
+         y: !1
```

#### 72. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L1949-L1960` → after: `L13536-L13543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR13536) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L13536-L13543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/138.js#L13536-L13543) · [Before (L1949-L1960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/138.js#L1949-L1960)

```diff
-       "Green Bed|meta|rot4": {
-         positions: [{
-           block: "Green Bed|meta|rot4",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Green Bed Head|meta|rot4",
-           x: 1,
-           y: 0,
-           z: 0
-         }]
+       separator: " : ",
+       trigger: "hover",
+       useTranslate3d: !1,
+       viewBox: {
+         x: 0,
+         y: 0,
+         height: 0,
+         width: 0
```

#### 73. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L1962-L1973` → after: `L13545-L13721`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR13545) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L13545-L13721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/138.js#L13545-L13721) · [Before (L1962-L1973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/138.js#L1962-L1973)

```diff
-       "Red Bed": {
-         positions: [{
-           block: "Red Bed",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Red Bed Head",
-           x: 0,
-           y: 0,
-           z: -1
-         }]
+       wrapperStyle: {}
+     })
+   },
+   7623: (UU, uU, FU) => {
+     FU.d(uU, {
+       d: () => dU
+     });
+     var tU = FU(55),
+       aU = FU(6704),
+       gU = FU(7076),
+       pU = ["children", "className"];
+ 
+     function nU() {
+       return nU = Object.assign ? Object.assign.bind() : function(UU) {
+         for (var uU = 1; uU < arguments.length; uU++) {
+           var FU = arguments[uU];
+ ... (161 more added lines; see GitHub link above)
```

#### 74. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L1975-L1986` → after: `L13723-L13730`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR13723) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L13723-L13730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/138.js#L13723-L13730) · [Before (L1975-L1986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/138.js#L1975-L1986)

```diff
-       "Red Bed|meta|rot2": {
-         positions: [{
-           block: "Red Bed|meta|rot2",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Red Bed Head|meta|rot2",
-           x: -1,
-           y: 0,
-           z: 0
-         }]
+       vU = function() {
+         return (0, tU.useContext)(eU)
+       };
+     var iU = function(UU) {
+         var uU = (0, tU.useContext)(WU);
+         null == uU && (0, aU.b)(!1);
+         var FU = uU[UU];
+         return null == FU && (0, aU.b)(!1), FU
```

#### 75. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L1988-L1999` → after: `L13732-L13734`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR13732) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L13732-L13734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/138.js#L13732-L13734) · [Before (L1988-L1999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/138.js#L1988-L1999)

```diff
-       "Red Bed|meta|rot3": {
-         positions: [{
-           block: "Red Bed|meta|rot3",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Red Bed Head|meta|rot3",
-           x: 0,
-           y: 0,
-           z: 1
-         }]
+       sU = function() {
+         var UU = (0, tU.useContext)(WU);
+         return (0, oU.k)(UU)
```

#### 76. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L2001-L2012` → after: `L13736-L13740`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR13736) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L13736-L13740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/138.js#L13736-L13740) · [Before (L2001-L2012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/138.js#L2001-L2012)

```diff
-       "Red Bed|meta|rot4": {
-         positions: [{
-           block: "Red Bed|meta|rot4",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Red Bed Head|meta|rot4",
-           x: 1,
-           y: 0,
-           z: 0
-         }]
+       GU = function() {
+         var UU = (0, tU.useContext)(KU);
+         return pU()(UU, (function(UU) {
+           return NU()(UU.domain, Number.isFinite)
+         })) || (0, oU.k)(UU)
```

#### 77. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L2014-L2025` → after: `L13742-L13746`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR13742) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L13742-L13746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/138.js#L13742-L13746) · [Before (L2014-L2025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/138.js#L2014-L2025)

```diff
-       "Black Bed": {
-         positions: [{
-           block: "Black Bed",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Black Bed Head",
-           x: 0,
-           y: 0,
-           z: -1
-         }]
+       PU = function(UU) {
+         var uU = (0, tU.useContext)(KU);
+         null == uU && (0, aU.b)(!1);
+         var FU = uU[UU];
+         return null == FU && (0, aU.b)(!1), FU
```

#### 78. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L2027-L2038` → after: `L13748-L13749`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR13748) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L13748-L13749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/138.js#L13748-L13749) · [Before (L2027-L2038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/138.js#L2027-L2038)

```diff
-       "Black Bed|meta|rot2": {
-         positions: [{
-           block: "Black Bed|meta|rot2",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Black Bed Head|meta|rot2",
-           x: -1,
-           y: 0,
-           z: 0
-         }]
+       hU = function() {
+         return (0, tU.useContext)(xU)
```

#### 79. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L2040-L2051` → after: `L13751-L13752`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR13751) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L13751-L13752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/138.js#L13751-L13752) · [Before (L2040-L2051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/138.js#L2040-L2051)

```diff
-       "Black Bed|meta|rot3": {
-         positions: [{
-           block: "Black Bed|meta|rot3",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Black Bed Head|meta|rot3",
-           x: 0,
-           y: 0,
-           z: 1
-         }]
+       EU = function() {
+         return (0, tU.useContext)(LU)
```

#### 80. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L2053-L2064` → after: `L13754-L13755`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR13754) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L13754-L13755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/138.js#L13754-L13755) · [Before (L2053-L2064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/138.js#L2053-L2064)

```diff
-       "Black Bed|meta|rot4": {
-         positions: [{
-           block: "Black Bed|meta|rot4",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Black Bed Head|meta|rot4",
-           x: 1,
-           y: 0,
-           z: 0
-         }]
+       yU = function() {
+         return (0, tU.useContext)(qU)
```

#### 81. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L2066-L2077` → after: `L13757-L13786`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR13757) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L13757-L13786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/138.js#L13757-L13786) · [Before (L2066-L2077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/138.js#L2066-L2077)

```diff
-       "Tall Grass": {
-         positions: [{
-           block: "Tall Grass",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "Tall Grass|Top",
-           x: 0,
-           y: 1,
-           z: 0
-         }]
+       cU = function() {
+         return (0, tU.useContext)(bU)
+       }
+   },
+   8032: (UU, uU, FU) => {
+     FU.d(uU, {
+       e: () => wU
+     });
+     var tU = FU(55);
+ 
+     function aU() {}
+ 
+     function gU(UU, uU, FU) {
+       UU._context.bezierCurveTo((2 * UU._x0 + UU._x1) / 3, (2 * UU._y0 + UU._y1) / 3, (UU._x0 + 2 * UU._x1) / 3, (UU._y0 + 2 * UU._y1) / 3, (UU._x0 + 4 * UU._x1 + uU) / 6, (UU._y0 + 4 * UU._y1 + FU) / 6)
+     }
+ 
+ ... (14 more added lines; see GitHub link above)
```

#### 82. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L2079-L2090` → after: `L13788-L13789`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR13788) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L13788-L13789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/138.js#L13788-L13789) · [Before (L2079-L2090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/138.js#L2079-L2090)

```diff
-       "Jungle Tall Grass": {
-         positions: [{
-           block: "Jungle Tall Grass",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "Jungle Tall Grass|Top",
-           x: 0,
-           y: 1,
-           z: 0
-         }]
+       areaEnd: function() {
+         this._line = NaN
```

#### 83. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L2092-L2103` → after: `L13791-L13792`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR13791) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L13791-L13792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/138.js#L13791-L13792) · [Before (L2092-L2103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/138.js#L2092-L2103)

```diff
-       "White Strongbed": {
-         positions: [{
-           block: "White Strongbed",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_White Strongbed Head",
-           x: 0,
-           y: 0,
-           z: -1
-         }]
+       lineStart: function() {
+         this._x0 = this._x1 = this._y0 = this._y1 = NaN, this._point = 0
```

#### 84. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L2105-L2116` → after: `L13794-L13800`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR13794) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L13794-L13800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/138.js#L13794-L13800) · [Before (L2105-L2116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/138.js#L2105-L2116)

```diff
-       "White Strongbed|meta|rot2": {
-         positions: [{
-           block: "White Strongbed|meta|rot2",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_White Strongbed Head|meta|rot2",
-           x: -1,
-           y: 0,
-           z: 0
-         }]
+       lineEnd: function() {
+         switch (this._point) {
+           case 3:
+             gU(this, this._x1, this._y1);
+           case 2:
+             this._context.lineTo(this._x1, this._y1)
+         }(this._line || 0 !== this._line && 1 === this._point) && this._context.closePath(), this._line = 1 - this._line
```

#### 85. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L2118-L2129` → after: `L13802-L13821`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR13802) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L13802-L13821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/138.js#L13802-L13821) · [Before (L2118-L2129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/138.js#L2118-L2129)

```diff
-       "White Strongbed|meta|rot3": {
-         positions: [{
-           block: "White Strongbed|meta|rot3",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_White Strongbed Head|meta|rot3",
-           x: 0,
-           y: 0,
-           z: 1
-         }]
+       point: function(UU, uU) {
+         switch (UU = +UU, uU = +uU, this._point) {
+           case 0:
+             this._point = 1, this._line ? this._context.lineTo(UU, uU) : this._context.moveTo(UU, uU);
+             break;
+           case 1:
+             this._point = 2;
+             break;
+           case 2:
+             this._point = 3, this._context.lineTo((5 * this._x0 + this._x1) / 6, (5 * this._y0 + this._y1) / 6);
+           default:
+             gU(this, UU, uU)
+         }
+         this._x0 = this._x1, this._x1 = UU, this._y0 = this._y1, this._y1 = uU
+       }
+     }, nU.prototype = {
+ ... (4 more added lines; see GitHub link above)
```

#### 86. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L2131-L2142` → after: `L13823-L13833`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR13823) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L13823-L13833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/138.js#L13823-L13833) · [Before (L2131-L2142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/138.js#L2131-L2142)

```diff
-       "White Strongbed|meta|rot4": {
-         positions: [{
-           block: "White Strongbed|meta|rot4",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_White Strongbed Head|meta|rot4",
-           x: 1,
-           y: 0,
-           z: 0
-         }]
+       lineEnd: function() {
+         switch (this._point) {
+           case 1:
+             this._context.moveTo(this._x2, this._y2), this._context.closePath();
+             break;
+           case 2:
+             this._context.moveTo((this._x2 + 2 * this._x3) / 3, (this._y2 + 2 * this._y3) / 3), this._context.lineTo((this._x3 + 2 * this._x2) / 3, (this._y3 + 2 * this._y2) / 3), this._context.closePath();
+             break;
+           case 3:
+             this.point(this._x2, this._y2), this.point(this._x3, this._y3), this.point(this._x4, this._y4)
+         }
```

#### 87. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L2144-L2155` → after: `L13835-L13853`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR13835) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L13835-L13853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/138.js#L13835-L13853) · [Before (L2144-L2155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/138.js#L2144-L2155)

```diff
-       "Orange Strongbed": {
-         positions: [{
-           block: "Orange Strongbed",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Orange Strongbed Head",
-           x: 0,
-           y: 0,
-           z: -1
-         }]
+       point: function(UU, uU) {
+         switch (UU = +UU, uU = +uU, this._point) {
+           case 0:
+             this._point = 1, this._x2 = UU, this._y2 = uU;
+             break;
+           case 1:
+             this._point = 2, this._x3 = UU, this._y3 = uU;
+             break;
+           case 2:
+             this._point = 3, this._x4 = UU, this._y4 = uU, this._context.moveTo((this._x0 + 4 * this._x1 + UU) / 6, (this._y0 + 4 * this._y1 + uU) / 6);
+             break;
+           default:
+             gU(this, UU, uU)
+         }
+         this._x0 = this._x1, this._x1 = UU, this._y0 = this._y1, this._y1 = uU
+       }
+ ... (3 more added lines; see GitHub link above)
```

#### 88. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L2157-L2168` → after: `L13855-L13856`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR13855) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L13855-L13856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/138.js#L13855-L13856) · [Before (L2157-L2168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/138.js#L2157-L2168)

```diff
-       "Orange Strongbed|meta|rot2": {
-         positions: [{
-           block: "Orange Strongbed|meta|rot2",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Orange Strongbed Head|meta|rot2",
-           x: -1,
-           y: 0,
-           z: 0
-         }]
+       areaEnd: function() {
+         this._line = NaN
```

#### 89. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L2170-L2181` → after: `L13858-L13859`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR13858) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L13858-L13859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/138.js#L13858-L13859) · [Before (L2170-L2181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/138.js#L2170-L2181)

```diff
-       "Orange Strongbed|meta|rot3": {
-         positions: [{
-           block: "Orange Strongbed|meta|rot3",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Orange Strongbed Head|meta|rot3",
-           x: 0,
-           y: 0,
-           z: 1
-         }]
+       lineStart: function() {
+         this._x0 = this._x1 = this._y0 = this._y1 = NaN, this._point = 0
```

#### 90. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L2183-L2194` → after: `L13861-L13862`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR13861) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L13861-L13862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/138.js#L13861-L13862) · [Before (L2183-L2194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/138.js#L2183-L2194)

```diff
-       "Orange Strongbed|meta|rot4": {
-         positions: [{
-           block: "Orange Strongbed|meta|rot4",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Orange Strongbed Head|meta|rot4",
-           x: 1,
-           y: 0,
-           z: 0
-         }]
+       lineEnd: function() {
+         (this._line || 0 !== this._line && 3 === this._point) && this._context.closePath(), this._line = 1 - this._line
```

#### 91. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L2196-L2207` → after: `L13864-L13990`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR13864) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L13864-L13990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/138.js#L13864-L13990) · [Before (L2196-L2207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/138.js#L2196-L2207)

```diff
-       "Magenta Strongbed": {
-         positions: [{
-           block: "Magenta Strongbed",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Magenta Strongbed Head",
-           x: 0,
-           y: 0,
-           z: -1
-         }]
+       point: function(UU, uU) {
+         switch (UU = +UU, uU = +uU, this._point) {
+           case 0:
+             this._point = 1;
+             break;
+           case 1:
+             this._point = 2;
+             break;
+           case 2:
+             this._point = 3;
+             var FU = (this._x0 + 4 * this._x1 + UU) / 6,
+               tU = (this._y0 + 4 * this._y1 + uU) / 6;
+             this._line ? this._context.lineTo(FU, tU) : this._context.moveTo(FU, tU);
+             break;
+           case 3:
+             this._point = 4;
+ ... (111 more added lines; see GitHub link above)
```

#### 92. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L2209-L2220` → after: `L13992-L13993`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR13992) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L13992-L13993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/138.js#L13992-L13993) · [Before (L2209-L2220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/138.js#L2209-L2220)

```diff
-       "Magenta Strongbed|meta|rot2": {
-         positions: [{
-           block: "Magenta Strongbed|meta|rot2",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Magenta Strongbed Head|meta|rot2",
-           x: -1,
-           y: 0,
-           z: 0
-         }]
+       lineEnd: function() {
+         this._point && this._context.closePath()
```

#### 93. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L2222-L2233` → after: `L13995-L14000`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR13995) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L13995-L14000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/138.js#L13995-L14000) · [Before (L2222-L2233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/138.js#L2222-L2233)

```diff
-       "Magenta Strongbed|meta|rot3": {
-         positions: [{
-           block: "Magenta Strongbed|meta|rot3",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Magenta Strongbed Head|meta|rot3",
-           x: 0,
-           y: 0,
-           z: 1
-         }]
+       point: function(UU, uU) {
+         UU = +UU, uU = +uU, this._point ? this._context.lineTo(UU, uU) : (this._point = 1, this._context.moveTo(UU, uU))
+       }
+     }, oU.prototype = {
+       areaStart: function() {
+         this._line = 0
```

#### 94. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L2235-L2246` → after: `L14002-L14003`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR14002) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L14002-L14003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/138.js#L14002-L14003) · [Before (L2235-L2246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/138.js#L2235-L2246)

```diff
-       "Magenta Strongbed|meta|rot4": {
-         positions: [{
-           block: "Magenta Strongbed|meta|rot4",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Magenta Strongbed Head|meta|rot4",
-           x: 1,
-           y: 0,
-           z: 0
-         }]
+       areaEnd: function() {
+         this._line = NaN
```

#### 95. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L2248-L2259` → after: `L14005-L14006`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR14005) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L14005-L14006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/138.js#L14005-L14006) · [Before (L2248-L2259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/138.js#L2248-L2259)

```diff
-       "Light Blue Strongbed": {
-         positions: [{
-           block: "Light Blue Strongbed",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Light Blue Strongbed Head",
-           x: 0,
-           y: 0,
-           z: -1
-         }]
+       lineStart: function() {
+         this._point = 0
```

#### 96. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L2261-L2272` → after: `L14008-L14009`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR14008) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L14008-L14009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/138.js#L14008-L14009) · [Before (L2261-L2272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/138.js#L2261-L2272)

```diff
-       "Light Blue Strongbed|meta|rot2": {
-         positions: [{
-           block: "Light Blue Strongbed|meta|rot2",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Light Blue Strongbed Head|meta|rot2",
-           x: -1,
-           y: 0,
-           z: 0
-         }]
+       lineEnd: function() {
+         (this._line || 0 !== this._line && 1 === this._point) && this._context.closePath(), this._line = 1 - this._line
```

#### 97. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L2274-L2285` → after: `L14011-L14024`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR14011) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L14011-L14024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/138.js#L14011-L14024) · [Before (L2274-L2285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/138.js#L2274-L2285)

```diff
-       "Light Blue Strongbed|meta|rot3": {
-         positions: [{
-           block: "Light Blue Strongbed|meta|rot3",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Light Blue Strongbed Head|meta|rot3",
-           x: 0,
-           y: 0,
-           z: 1
-         }]
+       point: function(UU, uU) {
+         switch (UU = +UU, uU = +uU, this._point) {
+           case 0:
+             this._point = 1, this._line ? this._context.lineTo(UU, uU) : this._context.moveTo(UU, uU);
+             break;
+           case 1:
+             this._point = 2;
+           default:
+             this._context.lineTo(UU, uU)
+         }
+       }
+     }, bU.prototype = {
+       areaStart: function() {
+         this._line = 0
```

#### 98. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L2287-L2298` → after: `L14026-L14027`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR14026) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L14026-L14027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/138.js#L14026-L14027) · [Before (L2287-L2298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/138.js#L2287-L2298)

```diff
-       "Light Blue Strongbed|meta|rot4": {
-         positions: [{
-           block: "Light Blue Strongbed|meta|rot4",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Light Blue Strongbed Head|meta|rot4",
-           x: 1,
-           y: 0,
-           z: 0
-         }]
+       areaEnd: function() {
+         this._line = NaN
```

#### 99. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L2300-L2311` → after: `L14029-L14030`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR14029) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L14029-L14030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/138.js#L14029-L14030) · [Before (L2300-L2311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/138.js#L2300-L2311)

```diff
-       "Yellow Strongbed": {
-         positions: [{
-           block: "Yellow Strongbed",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Yellow Strongbed Head",
-           x: 0,
-           y: 0,
-           z: -1
-         }]
+       lineStart: function() {
+         this._x0 = this._x1 = this._y0 = this._y1 = this._t0 = NaN, this._point = 0
```

#### 100. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L2313-L2324` → after: `L14032-L14039`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR14032) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L14032-L14039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/138.js#L14032-L14039) · [Before (L2313-L2324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/138.js#L2313-L2324)

```diff
-       "Yellow Strongbed|meta|rot2": {
-         positions: [{
-           block: "Yellow Strongbed|meta|rot2",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Yellow Strongbed Head|meta|rot2",
-           x: -1,
-           y: 0,
-           z: 0
-         }]
+       lineEnd: function() {
+         switch (this._point) {
+           case 2:
+             this._context.lineTo(this._x1, this._y1);
+             break;
+           case 3:
+             eU(this, this._t0, LU(this, this._t0))
+         }(this._line || 0 !== this._line && 1 === this._point) && this._context.closePath(), this._line = 1 - this._line
```

#### 101. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L2326-L2337` → after: `L14041-L14064`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR14041) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L14041-L14064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/138.js#L14041-L14064) · [Before (L2326-L2337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/138.js#L2326-L2337)

```diff
-       "Yellow Strongbed|meta|rot3": {
-         positions: [{
-           block: "Yellow Strongbed|meta|rot3",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Yellow Strongbed Head|meta|rot3",
-           x: 0,
-           y: 0,
-           z: 1
-         }]
+       point: function(UU, uU) {
+         var FU = NaN;
+         if (uU = +uU, (UU = +UU) !== this._x1 || uU !== this._y1) {
+           switch (this._point) {
+             case 0:
+               this._point = 1, this._line ? this._context.lineTo(UU, uU) : this._context.moveTo(UU, uU);
+               break;
+             case 1:
+               this._point = 2;
+               break;
+             case 2:
+               this._point = 3, eU(this, LU(this, FU = xU(this, UU, uU)), FU);
+               break;
+             default:
+               eU(this, this._t0, FU = xU(this, UU, uU))
+           }
+ ... (8 more added lines; see GitHub link above)
```

#### 102. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L2339-L2350` → after: `L14066-L14067`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR14066) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L14066-L14067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/138.js#L14066-L14067) · [Before (L2339-L2350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/138.js#L2339-L2350)

```diff
-       "Yellow Strongbed|meta|rot4": {
-         positions: [{
-           block: "Yellow Strongbed|meta|rot4",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Yellow Strongbed Head|meta|rot4",
-           x: 1,
-           y: 0,
-           z: 0
-         }]
+       closePath: function() {
+         this._context.closePath()
```

#### 103. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L2352-L2363` → after: `L14069-L14070`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR14069) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L14069-L14070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/138.js#L14069-L14070) · [Before (L2352-L2363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/138.js#L2352-L2363)

```diff
-       "Lime Strongbed": {
-         positions: [{
-           block: "Lime Strongbed",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Lime Strongbed Head",
-           x: 0,
-           y: 0,
-           z: -1
-         }]
+       lineTo: function(UU, uU) {
+         this._context.lineTo(uU, UU)
```

#### 104. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L2365-L2376` → after: `L14072-L14077`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR14072) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L14072-L14077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/138.js#L14072-L14077) · [Before (L2365-L2376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/138.js#L2365-L2376)

```diff
-       "Lime Strongbed|meta|rot2": {
-         positions: [{
-           block: "Lime Strongbed|meta|rot2",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Lime Strongbed Head|meta|rot2",
-           x: -1,
-           y: 0,
-           z: 0
-         }]
+       bezierCurveTo: function(UU, uU, FU, tU, aU, gU) {
+         this._context.bezierCurveTo(uU, UU, tU, FU, gU, aU)
+       }
+     }, vU.prototype = {
+       areaStart: function() {
+         this._line = 0
```

#### 105. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L2378-L2389` → after: `L14079-L14080`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR14079) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L14079-L14080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/138.js#L14079-L14080) · [Before (L2378-L2389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/138.js#L2378-L2389)

```diff
-       "Lime Strongbed|meta|rot3": {
-         positions: [{
-           block: "Lime Strongbed|meta|rot3",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Lime Strongbed Head|meta|rot3",
-           x: 0,
-           y: 0,
-           z: 1
-         }]
+       areaEnd: function() {
+         this._line = NaN
```

#### 106. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L2391-L2402` → after: `L14082-L14083`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR14082) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L14082-L14083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/138.js#L14082-L14083) · [Before (L2391-L2402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/138.js#L2391-L2402)

```diff
-       "Lime Strongbed|meta|rot4": {
-         positions: [{
-           block: "Lime Strongbed|meta|rot4",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Lime Strongbed Head|meta|rot4",
-           x: 1,
-           y: 0,
-           z: 0
-         }]
+       lineStart: function() {
+         this._x = [], this._y = []
```

#### 107. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L2404-L2415` → after: `L14085-L14093`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR14085) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L14085-L14093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/138.js#L14085-L14093) · [Before (L2404-L2415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/138.js#L2404-L2415)

```diff
-       "Pink Strongbed": {
-         positions: [{
-           block: "Pink Strongbed",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Pink Strongbed Head",
-           x: 0,
-           y: 0,
-           z: -1
-         }]
+       lineEnd: function() {
+         var UU = this._x,
+           uU = this._y,
+           FU = UU.length;
+         if (FU)
+           if (this._line ? this._context.lineTo(UU[0], uU[0]) : this._context.moveTo(UU[0], uU[0]), 2 === FU) this._context.lineTo(UU[1], uU[1]);
+           else
+             for (var tU = iU(UU), aU = iU(uU), gU = 0, pU = 1; pU < FU; ++gU, ++pU) this._context.bezierCurveTo(tU[0][gU], aU[0][gU], tU[1][gU], aU[1][gU], UU[pU], uU[pU]);
+         (this._line || 0 !== this._line && 1 === FU) && this._context.closePath(), this._line = 1 - this._line, this._x = this._y = null
```

#### 108. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L2417-L2428` → after: `L14095-L14100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR14095) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L14095-L14100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/138.js#L14095-L14100) · [Before (L2417-L2428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/138.js#L2417-L2428)

```diff
-       "Pink Strongbed|meta|rot2": {
-         positions: [{
-           block: "Pink Strongbed|meta|rot2",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Pink Strongbed Head|meta|rot2",
-           x: -1,
-           y: 0,
-           z: 0
-         }]
+       point: function(UU, uU) {
+         this._x.push(+UU), this._y.push(+uU)
+       }
+     }, sU.prototype = {
+       areaStart: function() {
+         this._line = 0
```

#### 109. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L2430-L2441` → after: `L14102-L14103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR14102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L14102-L14103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/138.js#L14102-L14103) · [Before (L2430-L2441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/138.js#L2430-L2441)

```diff
-       "Pink Strongbed|meta|rot3": {
-         positions: [{
-           block: "Pink Strongbed|meta|rot3",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Pink Strongbed Head|meta|rot3",
-           x: 0,
-           y: 0,
-           z: 1
-         }]
+       areaEnd: function() {
+         this._line = NaN
```

#### 110. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L2443-L2454` → after: `L14105-L14106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR14105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L14105-L14106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/138.js#L14105-L14106) · [Before (L2443-L2454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/138.js#L2443-L2454)

```diff
-       "Pink Strongbed|meta|rot4": {
-         positions: [{
-           block: "Pink Strongbed|meta|rot4",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Pink Strongbed Head|meta|rot4",
-           x: 1,
-           y: 0,
-           z: 0
-         }]
+       lineStart: function() {
+         this._x = this._y = NaN, this._point = 0
```

#### 111. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L2456-L2467` → after: `L14108-L14109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR14108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L14108-L14109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/138.js#L14108-L14109) · [Before (L2456-L2467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/138.js#L2456-L2467)

```diff
-       "Gray Strongbed": {
-         positions: [{
-           block: "Gray Strongbed",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Gray Strongbed Head",
-           x: 0,
-           y: 0,
-           z: -1
-         }]
+       lineEnd: function() {
+         0 < this._t && this._t < 1 && 2 === this._point && this._context.lineTo(this._x, this._y), (this._line || 0 !== this._line && 1 === this._point) && this._context.closePath(), this._line >= 0 && (this._t = 1 - this._t, this._line = 1 - this._line)
```

#### 112. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L2469-L2480` → after: `L14111-L14326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR14111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L14111-L14326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/138.js#L14111-L14326) · [Before (L2469-L2480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/138.js#L2469-L2480)

```diff
-       "Gray Strongbed|meta|rot2": {
-         positions: [{
-           block: "Gray Strongbed|meta|rot2",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Gray Strongbed Head|meta|rot2",
-           x: -1,
-           y: 0,
-           z: 0
-         }]
+       point: function(UU, uU) {
+         switch (UU = +UU, uU = +uU, this._point) {
+           case 0:
+             this._point = 1, this._line ? this._context.lineTo(UU, uU) : this._context.moveTo(UU, uU);
+             break;
+           case 1:
+             this._point = 2;
+           default:
+             if (this._t <= 0) this._context.lineTo(this._x, uU), this._context.lineTo(UU, uU);
+             else {
+               var FU = this._x * (1 - this._t) + UU * this._t;
+               this._context.lineTo(FU, this._y), this._context.lineTo(FU, uU)
+             }
+         }
+         this._x = UU, this._y = uU
+       }
+ ... (200 more added lines; see GitHub link above)
```

#### 113. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L2482-L2493` → after: `L14328-L14329`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR14328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L14328-L14329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/138.js#L14328-L14329) · [Before (L2482-L2493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/138.js#L2482-L2493)

```diff
-       "Gray Strongbed|meta|rot3": {
-         positions: [{
-           block: "Gray Strongbed|meta|rot3",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Gray Strongbed Head|meta|rot3",
-           x: 0,
-           y: 0,
-           z: 1
-         }]
+       OU = function(UU) {
+         return UU.x === +UU.x && UU.y === +UU.y
```

#### 114. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L2495-L2506` → after: `L14331-L14332`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR14331) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L14331-L14332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/138.js#L14331-L14332) · [Before (L2495-L2506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/138.js#L2495-L2506)

```diff
-       "Gray Strongbed|meta|rot4": {
-         positions: [{
-           block: "Gray Strongbed|meta|rot4",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Gray Strongbed Head|meta|rot4",
-           x: 1,
-           y: 0,
-           z: 0
-         }]
+       TU = function(UU) {
+         return UU.x
```

#### 115. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L2508-L2519` → after: `L14334-L14335`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR14334) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L14334-L14335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/138.js#L14334-L14335) · [Before (L2508-L2519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/138.js#L2508-L2519)

```diff
-       "Light Gray Strongbed": {
-         positions: [{
-           block: "Light Gray Strongbed",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Light Gray Strongbed Head",
-           x: 0,
-           y: 0,
-           z: -1
-         }]
+       HU = function(UU) {
+         return UU.y
```

#### 116. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L2521-L2532` → after: `L14337-L14369`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR14337) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L14337-L14369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/138.js#L14337-L14369) · [Before (L2521-L2532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/138.js#L2521-L2532)

```diff
-       "Light Gray Strongbed|meta|rot2": {
-         positions: [{
-           block: "Light Gray Strongbed|meta|rot2",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Light Gray Strongbed Head|meta|rot2",
-           x: -1,
-           y: 0,
-           z: 0
-         }]
+       mU = function(UU) {
+         var uU, FU = UU.type,
+           tU = void 0 === FU ? "linear" : FU,
+           aU = UU.points,
+           gU = void 0 === aU ? [] : aU,
+           pU = UU.baseLine,
+           nU = UU.layout,
+           NU = UU.connectNulls,
+           dU = void 0 !== NU && NU,
+           AU = function(UU, uU) {
+             if (jU()(UU)) return UU;
+             var FU = "curve".concat(SU()(UU));
+             return "curveMonotone" !== FU && "curveBump" !== FU || !uU ? lU[FU] || WU : lU["".concat(FU).concat("vertical" === uU ? "Y" : "X")]
+           }(tU, nU),
+           oU = dU ? gU.filter((function(UU) {
+             return OU(UU)
+ ... (17 more added lines; see GitHub link above)
```

#### 117. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L2534-L2545` → after: `L14371-L14544`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR14371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L14371-L14544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/138.js#L14371-L14544) · [Before (L2534-L2545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/138.js#L2534-L2545)

```diff
-       "Light Gray Strongbed|meta|rot3": {
-         positions: [{
-           block: "Light Gray Strongbed|meta|rot3",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Light Gray Strongbed Head|meta|rot3",
-           x: 0,
-           y: 0,
-           z: 1
-         }]
+       wU = function(UU) {
+         var uU = UU.className,
+           FU = UU.points,
+           aU = UU.path,
+           gU = UU.pathRef;
+         if ((!FU || !FU.length) && !aU) return null;
+         var pU = FU && FU.length ? mU(UU) : aU;
+         return tU.createElement("path", MU({}, (0, IU.e)(UU, !1), (0, rU.i)(UU), {
+           className: (0, QU.c)("recharts-curve", uU),
+           d: pU,
+           ref: gU
+         }))
+       }
+   },
+   7783: (UU, uU, FU) => {
+     FU.d(uU, {
+ ... (158 more added lines; see GitHub link above)
```

#### 118. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L2547-L2558` → after: `L14546-L14561`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR14546) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L14546-L14561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/138.js#L14546-L14561) · [Before (L2547-L2558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/138.js#L2547-L2558)

```diff
-       "Light Gray Strongbed|meta|rot4": {
-         positions: [{
-           block: "Light Gray Strongbed|meta|rot4",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Light Gray Strongbed Head|meta|rot4",
-           x: 1,
-           y: 0,
-           z: 0
-         }]
+       LU = function(UU, uU) {
+         if (!UU || !uU) return !1;
+         var FU = UU.x,
+           tU = UU.y,
+           aU = uU.x,
+           gU = uU.y,
+           pU = uU.width,
+           nU = uU.height;
+         if (Math.abs(pU) > 0 && Math.abs(nU) > 0) {
+           var NU = Math.min(aU, aU + pU),
+             dU = Math.max(aU, aU + pU),
+             AU = Math.min(gU, gU + nU),
+             oU = Math.max(gU, gU + nU);
+           return FU >= NU && FU <= dU && tU >= AU && tU <= oU
+         }
+         return !1
```

#### 119. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L2560-L2571` → after: `L14563-L14573`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR14563) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L14563-L14573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/138.js#L14563-L14573) · [Before (L2560-L2571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/138.js#L2560-L2571)

```diff
-       "Cyan Strongbed": {
-         positions: [{
-           block: "Cyan Strongbed",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Cyan Strongbed Head",
-           x: 0,
-           y: 0,
-           z: -1
-         }]
+       eU = {
+         x: 0,
+         y: 0,
+         width: 0,
+         height: 0,
+         radius: 0,
+         isAnimationActive: !1,
+         isUpdateAnimationActive: !1,
+         animationBegin: 0,
+         animationDuration: 1500,
+         animationEasing: "ease"
```

#### 120. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L2573-L2584` → after: `L14575-L14731`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR14575) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L14575-L14731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/138.js#L14575-L14731) · [Before (L2573-L2584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/138.js#L2573-L2584)

```diff
-       "Cyan Strongbed|meta|rot2": {
-         positions: [{
-           block: "Cyan Strongbed|meta|rot2",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Cyan Strongbed Head|meta|rot2",
-           x: -1,
-           y: 0,
-           z: 0
-         }]
+       bU = function(UU) {
+         var uU = WU(WU({}, eU), UU),
+           FU = (0, tU.useRef)(),
+           nU = dU((0, tU.useState)(-1), 2),
+           AU = nU[0],
+           oU = nU[1];
+         (0, tU.useEffect)((function() {
+           if (FU.current && FU.current.getTotalLength) try {
+             var UU = FU.current.getTotalLength();
+             UU && oU(UU)
+           } catch (uU) {}
+         }), []);
+         var KU = uU.x,
+           LU = uU.y,
+           bU = uU.width,
+           qU = uU.height,
+ ... (141 more added lines; see GitHub link above)
```

#### 121. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L2586-L2597` → after: `L14733-L14751`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR14733) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L14733-L14751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/138.js#L14733-L14751) · [Before (L2586-L2597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/138.js#L2586-L2597)

```diff
-       "Cyan Strongbed|meta|rot3": {
-         positions: [{
-           block: "Cyan Strongbed|meta|rot3",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Cyan Strongbed Head|meta|rot3",
-           x: 0,
-           y: 0,
-           z: 1
-         }]
+       xU = function(UU) {
+         var uU = UU.cx,
+           FU = UU.cy,
+           tU = UU.innerRadius,
+           aU = UU.outerRadius,
+           gU = UU.startAngle,
+           NU = function(UU, uU) {
+             return (0, nU.E)(uU - UU) * Math.min(Math.abs(uU - UU), 359.999)
+           }(gU, UU.endAngle),
+           dU = gU + NU,
+           AU = (0, pU.i)(uU, FU, aU, gU),
+           oU = (0, pU.i)(uU, FU, aU, dU),
+           WU = "M ".concat(AU.x, ",").concat(AU.y, "\n    A ").concat(aU, ",").concat(aU, ",0,\n    ").concat(+(Math.abs(NU) > 180), ",").concat(+(gU > dU), ",\n    ").concat(oU.x, ",").concat(oU.y, "\n  ");
+         if (tU > 0) {
+           var KU = (0, pU.i)(uU, FU, tU, gU),
+             xU = (0, pU.i)(uU, FU, tU, dU);
+ ... (3 more added lines; see GitHub link above)
```

#### 122. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L2599-L2610` → after: `L14753-L14762`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR14753) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L14753-L14762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/138.js#L14753-L14762) · [Before (L2599-L2610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/138.js#L2599-L2610)

```diff
-       "Cyan Strongbed|meta|rot4": {
-         positions: [{
-           block: "Cyan Strongbed|meta|rot4",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Cyan Strongbed Head|meta|rot4",
-           x: 1,
-           y: 0,
-           z: 0
-         }]
+       LU = {
+         cx: 0,
+         cy: 0,
+         innerRadius: 0,
+         outerRadius: 0,
+         startAngle: 0,
+         endAngle: 0,
+         cornerRadius: 0,
+         forceCornerRadius: !1,
+         cornerIsExternal: !1
```

#### 123. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L2612-L2623` → after: `L14764-L14898`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR14764) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L14764-L14898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/138.js#L14764-L14898) · [Before (L2612-L2623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/138.js#L2612-L2623)

```diff
-       "Purple Strongbed": {
-         positions: [{
-           block: "Purple Strongbed",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Purple Strongbed Head",
-           x: 0,
-           y: 0,
-           z: -1
-         }]
+       eU = function(UU) {
+         var uU = oU(oU({}, LU), UU),
+           FU = uU.cx,
+           pU = uU.cy,
+           NU = uU.innerRadius,
+           AU = uU.outerRadius,
+           WU = uU.cornerRadius,
+           eU = uU.forceCornerRadius,
+           bU = uU.cornerIsExternal,
+           qU = uU.startAngle,
+           CU = uU.endAngle,
+           vU = uU.className;
+         if (AU < NU || qU === CU) return null;
+         var iU, sU = (0, aU.c)("recharts-sector", vU),
+           GU = AU - NU,
+           PU = (0, nU.m)(WU, GU, 0, !0);
+ ... (119 more added lines; see GitHub link above)
```

#### 124. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L2625-L2636` → after: `L14900-L14904`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR14900) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L14900-L14904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/138.js#L14900-L14904) · [Before (L2625-L2636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/138.js#L2625-L2636)

```diff
-       "Purple Strongbed|meta|rot2": {
-         positions: [{
-           block: "Purple Strongbed|meta|rot2",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Purple Strongbed Head|meta|rot2",
-           x: -1,
-           y: 0,
-           z: 0
-         }]
+       WU = {
+         draw(UU, uU) {
+           const FU = NU(uU / 5) / 2;
+           UU.moveTo(-3 * FU, -FU), UU.lineTo(-FU, -FU), UU.lineTo(-FU, -3 * FU), UU.lineTo(FU, -3 * FU), UU.lineTo(FU, -FU), UU.lineTo(3 * FU, -FU), UU.lineTo(3 * FU, FU), UU.lineTo(FU, FU), UU.lineTo(FU, 3 * FU), UU.lineTo(-FU, 3 * FU), UU.lineTo(-FU, FU), UU.lineTo(-3 * FU, FU) … [truncated]
+         }
```

#### 125. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L2638-L2649` → after: `L14906-L14913`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR14906) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L14906-L14913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/138.js#L14906-L14913) · [Before (L2638-L2649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/138.js#L2638-L2649)

```diff
-       "Purple Strongbed|meta|rot3": {
-         positions: [{
-           block: "Purple Strongbed|meta|rot3",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Purple Strongbed Head|meta|rot3",
-           x: 0,
-           y: 0,
-           z: 1
-         }]
+       KU = NU(1 / 3),
+       xU = 2 * KU,
+       LU = {
+         draw(UU, uU) {
+           const FU = NU(uU / xU),
+             tU = FU * KU;
+           UU.moveTo(0, -FU), UU.lineTo(tU, 0), UU.lineTo(0, FU), UU.lineTo(-tU, 0), UU.closePath()
+         }
```

#### 126. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L2651-L2662` → after: `L14915-L14920`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR14915) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L14915-L14920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/138.js#L14915-L14920) · [Before (L2651-L2662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/138.js#L2651-L2662)

```diff
-       "Purple Strongbed|meta|rot4": {
-         positions: [{
-           block: "Purple Strongbed|meta|rot4",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Purple Strongbed Head|meta|rot4",
-           x: 1,
-           y: 0,
-           z: 0
-         }]
+       eU = {
+         draw(UU, uU) {
+           const FU = NU(uU),
+             tU = -FU / 2;
+           UU.rect(tU, tU, FU, FU)
+         }
```

#### 127. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L2664-L2675` → after: `L14922-L14938`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR14922) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L14922-L14938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/138.js#L14922-L14938) · [Before (L2664-L2675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/138.js#L2664-L2675)

```diff
-       "Blue Strongbed": {
-         positions: [{
-           block: "Blue Strongbed",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Blue Strongbed Head",
-           x: 0,
-           y: 0,
-           z: -1
-         }]
+       bU = nU(dU / 10) / nU(7 * dU / 10),
+       qU = nU(AU / 10) * bU,
+       CU = -pU(AU / 10) * bU,
+       vU = {
+         draw(UU, uU) {
+           const FU = NU(.8908130915292852 * uU),
+             tU = qU * FU,
+             aU = CU * FU;
+           UU.moveTo(0, -FU), UU.lineTo(tU, aU);
+           for (let gU = 1; gU < 5; ++gU) {
+             const uU = AU * gU / 5,
+               NU = pU(uU),
+               dU = nU(uU);
+             UU.lineTo(dU * FU, -NU * FU), UU.lineTo(NU * tU - dU * aU, dU * tU + NU * aU)
+           }
+           UU.closePath()
+ ... (1 more added lines; see GitHub link above)
```

#### 128. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L2677-L2688` → after: `L14940-L14945`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR14940) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L14940-L14945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/138.js#L14940-L14945) · [Before (L2677-L2688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/138.js#L2677-L2688)

```diff
-       "Blue Strongbed|meta|rot2": {
-         positions: [{
-           block: "Blue Strongbed|meta|rot2",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Blue Strongbed Head|meta|rot2",
-           x: -1,
-           y: 0,
-           z: 0
-         }]
+       iU = NU(3),
+       sU = {
+         draw(UU, uU) {
+           const FU = -NU(uU / (3 * iU));
+           UU.moveTo(0, 2 * FU), UU.lineTo(-iU * FU, -FU), UU.lineTo(iU * FU, -FU), UU.closePath()
+         }
```

#### 129. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L2690-L2701` → after: `L14947-L15056`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR14947) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L14947-L15056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/138.js#L14947-L15056) · [Before (L2690-L2701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/138.js#L2690-L2701)

```diff
-       "Blue Strongbed|meta|rot3": {
-         positions: [{
-           block: "Blue Strongbed|meta|rot3",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Blue Strongbed Head|meta|rot3",
-           x: 0,
-           y: 0,
-           z: 1
-         }]
+       GU = -.5,
+       PU = NU(3) / 2,
+       hU = 1 / NU(12),
+       EU = 3 * (hU / 2 + 1),
+       yU = {
+         draw(UU, uU) {
+           const FU = NU(uU / EU),
+             tU = FU / 2,
+             aU = FU * hU,
+             gU = tU,
+             pU = FU * hU + FU,
+             nU = -gU,
+             dU = pU;
+           UU.moveTo(tU, aU), UU.lineTo(gU, pU), UU.lineTo(nU, dU), UU.lineTo(GU * tU - PU * aU, PU * tU + GU * aU), UU.lineTo(GU * gU - PU * pU, PU * gU + GU * pU), UU.lineTo(GU * nU - PU * dU, PU * nU + GU * dU), UU.lineTo(GU * tU + PU * aU, GU * aU - PU * tU), UU.lineTo(GU * gU … [truncated]
+         }
+       };
+ ... (94 more added lines; see GitHub link above)
```

#### 130. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L2703-L2714` → after: `L15058-L15255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR15058) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L15058-L15255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/138.js#L15058-L15255) · [Before (L2703-L2714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/138.js#L2703-L2714)

```diff
-       "Blue Strongbed|meta|rot4": {
-         positions: [{
-           block: "Blue Strongbed|meta|rot4",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Blue Strongbed Head|meta|rot4",
-           x: 1,
-           y: 0,
-           z: 0
-         }]
+       XU = Math.PI / 180,
+       RU = function(UU) {
+         var uU = UU.type,
+           FU = void 0 === uU ? "circle" : uU,
+           aU = UU.size,
+           pU = void 0 === aU ? 64 : aU,
+           nU = UU.sizeType,
+           NU = void 0 === nU ? "area" : nU,
+           dU = IU(IU({}, BU(UU, jU)), {}, {
+             type: FU,
+             size: pU,
+             sizeType: NU
+           }),
+           AU = dU.className,
+           WU = dU.cx,
+           KU = dU.cy,
+ ... (182 more added lines; see GitHub link above)
```

#### 131. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L2716-L2727` → after: `L15257-L15266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR15257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L15257-L15266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/138.js#L15257-L15266) · [Before (L2716-L2727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/138.js#L2716-L2727)

```diff
-       "Brown Strongbed": {
-         positions: [{
-           block: "Brown Strongbed",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Brown Strongbed Head",
-           x: 0,
-           y: 0,
-           z: -1
-         }]
+       PU = {
+         x: 0,
+         y: 0,
+         upperWidth: 0,
+         lowerWidth: 0,
+         height: 0,
+         isUpdateAnimationActive: !1,
+         animationBegin: 0,
+         animationDuration: 1500,
+         animationEasing: "ease"
```

#### 132. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L2729-L2740` → after: `L15268-L15333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR15268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L15268-L15333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/138.js#L15268-L15333) · [Before (L2729-L2740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/138.js#L2729-L2740)

```diff
-       "Brown Strongbed|meta|rot2": {
-         positions: [{
-           block: "Brown Strongbed|meta|rot2",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Brown Strongbed Head|meta|rot2",
-           x: -1,
-           y: 0,
-           z: 0
-         }]
+       hU = function(UU) {
+         var uU = iU(iU({}, PU), UU),
+           FU = (0, tU.useRef)(),
+           aU = qU((0, tU.useState)(-1), 2),
+           gU = aU[0],
+           pU = aU[1];
+         (0, tU.useEffect)((function() {
+           if (FU.current && FU.current.getTotalLength) try {
+             var UU = FU.current.getTotalLength();
+             UU && pU(UU)
+           } catch (uU) {}
+         }), []);
+         var nU = uU.x,
+           NU = uU.y,
+           dU = uU.upperWidth,
+           AU = uU.lowerWidth,
+ ... (50 more added lines; see GitHub link above)
```

#### 133. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L2742-L2753` → after: `L15335-L15660`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR15335) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L15335-L15660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/138.js#L15335-L15660) · [Before (L2742-L2753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/138.js#L2742-L2753)

```diff
-       "Brown Strongbed|meta|rot3": {
-         positions: [{
-           block: "Brown Strongbed|meta|rot3",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Brown Strongbed Head|meta|rot3",
-           x: 0,
-           y: 0,
-           z: 1
-         }]
+       EU = FU(7991),
+       yU = FU(7623),
+       cU = FU(7711),
+       zU = ["option", "shapeType", "propTransformer", "activeClassName", "isActive"];
+ 
+     function JU(UU) {
+       return JU = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(UU) {
+         return typeof UU
+       } : function(UU) {
+         return UU && "function" == typeof Symbol && UU.constructor === Symbol && UU !== Symbol.prototype ? "symbol" : typeof UU
+       }, JU(UU)
+     }
+ 
+     function SU(UU, uU) {
+       if (null == UU) return {};
+       var FU, tU, aU = function(UU, uU) {
+ ... (310 more added lines; see GitHub link above)
```

#### 134. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L2755-L2766` → after: `L15662-L15672`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR15662) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L15662-L15672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/138.js#L15662-L15672) · [Before (L2755-L2766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/138.js#L2755-L2766)

```diff
-       "Brown Strongbed|meta|rot4": {
-         positions: [{
-           block: "Brown Strongbed|meta|rot4",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Brown Strongbed Head|meta|rot4",
-           x: 1,
-           y: 0,
-           z: 0
-         }]
+       qU = function(UU, uU) {
+         var FU = UU.x,
+           tU = UU.y,
+           aU = uU.x,
+           gU = uU.y;
+         return {
+           x: Math.min(FU, aU),
+           y: Math.min(tU, gU),
+           width: Math.abs(aU - FU),
+           height: Math.abs(gU - tU)
+         }
```

#### 135. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L2768-L2773` → after: `L15674-L15681`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR15674) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L15674-L15681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/138.js#L15674-L15681) · [Before (L2768-L2773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/138.js#L2768-L2773)

```diff
-       "Green Strongbed": {
-         positions: [{
-           block: "Green Strongbed",
-           x: 0,
-           y: 0,
-           z: 0
+       CU = function(UU) {
+         var uU = UU.x1,
+           FU = UU.y1,
+           tU = UU.x2,
+           aU = UU.y2;
+         return qU({
+           x: uU,
+           y: FU
```

#### 136. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L2775-L2779` → after: `L15683-L15685`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR15683) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L15683-L15685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/138.js#L15683-L15685) · [Before (L2775-L2779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/138.js#L2775-L2779)

```diff
-           block: "_Green Strongbed Head",
-           x: 0,
-           y: 0,
-           z: -1
-         }]
+           x: tU,
+           y: aU
+         })
```

#### 137. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L2781-L2786` → after: `L15687-L15697`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR15687) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L15687-L15697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/138.js#L15687-L15697) · [Before (L2781-L2786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/138.js#L2781-L2786)

```diff
-       "Green Strongbed|meta|rot2": {
-         positions: [{
-           block: "Green Strongbed|meta|rot2",
-           x: 0,
-           y: 0,
-           z: 0
+       vU = function() {
+         function UU(uU) {
+           ! function(UU, uU) {
+             if (!(UU instanceof uU)) throw new TypeError("Cannot call a class as a function")
+           }(this, UU), this.scale = uU
+         }
+         return uU = UU, FU = [{
+           key: "domain",
+           get: function() {
+             return this.scale.domain
+           }
```

#### 138. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L2788-L2799` → after: `L15699-L15702`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR15699) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L15699-L15702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/138.js#L15699-L15702) · [Before (L2788-L2799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/138.js#L2788-L2799)

```diff
-           block: "_Green Strongbed Head|meta|rot2",
-           x: -1,
-           y: 0,
-           z: 0
-         }]
-       },
-       "Green Strongbed|meta|rot3": {
-         positions: [{
-           block: "Green Strongbed|meta|rot3",
-           x: 0,
-           y: 0,
-           z: 0
+           key: "range",
+           get: function() {
+             return this.scale.range
+           }
```

#### 139. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L2801-L2812` → after: `L15704-L15707`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR15704) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L15704-L15707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/138.js#L15704-L15707) · [Before (L2801-L2812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/138.js#L2801-L2812)

```diff
-           block: "_Green Strongbed Head|meta|rot3",
-           x: 0,
-           y: 0,
-           z: 1
-         }]
-       },
-       "Green Strongbed|meta|rot4": {
-         positions: [{
-           block: "Green Strongbed|meta|rot4",
-           x: 0,
-           y: 0,
-           z: 0
+           key: "rangeMin",
+           get: function() {
+             return this.range()[0]
+           }
```

#### 140. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L2814-L2825` → after: `L15709-L15712`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR15709) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L15709-L15712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/138.js#L15709-L15712) · [Before (L2814-L2825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/138.js#L2814-L2825)

```diff
-           block: "_Green Strongbed Head|meta|rot4",
-           x: 1,
-           y: 0,
-           z: 0
-         }]
-       },
-       "Red Strongbed": {
-         positions: [{
-           block: "Red Strongbed",
-           x: 0,
-           y: 0,
-           z: 0
+           key: "rangeMax",
+           get: function() {
+             return this.range()[1]
+           }
```

#### 141. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L2827-L2838` → after: `L15714-L15717`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR15714) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L15714-L15717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/138.js#L15714-L15717) · [Before (L2827-L2838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/138.js#L2827-L2838)

```diff
-           block: "_Red Strongbed Head",
-           x: 0,
-           y: 0,
-           z: -1
-         }]
-       },
-       "Red Strongbed|meta|rot2": {
-         positions: [{
-           block: "Red Strongbed|meta|rot2",
-           x: 0,
-           y: 0,
-           z: 0
+           key: "bandwidth",
+           get: function() {
+             return this.scale.bandwidth
+           }
```

#### 142. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L2840-L2851` → after: `L15719-L15742`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR15719) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L15719-L15742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/138.js#L15719-L15742) · [Before (L2840-L2851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/138.js#L2840-L2851)

```diff
-           block: "_Red Strongbed Head|meta|rot2",
-           x: -1,
-           y: 0,
-           z: 0
-         }]
-       },
-       "Red Strongbed|meta|rot3": {
-         positions: [{
-           block: "Red Strongbed|meta|rot3",
-           x: 0,
-           y: 0,
-           z: 0
+           key: "apply",
+           value: function(UU) {
+             var uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
+               FU = uU.bandAware,
+               tU = uU.position;
+             if (void 0 !== UU) {
+               if (tU) switch (tU) {
+                 case "start":
+                 default:
+                   return this.scale(UU);
+                 case "middle":
+                   var aU = this.bandwidth ? this.bandwidth() / 2 : 0;
+                   return this.scale(UU) + aU;
+                 case "end":
+                   var gU = this.bandwidth ? this.bandwidth() : 0;
+                   return this.scale(UU) + gU
+ ... (8 more added lines; see GitHub link above)
```

#### 143. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L2853-L2857` → after: `L15744-L16227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR15744) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L15744-L16227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/138.js#L15744-L16227) · [Before (L2853-L2857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/138.js#L2853-L2857)

```diff
-           block: "_Red Strongbed Head|meta|rot3",
-           x: 0,
-           y: 0,
-           z: 1
-         }]
+           key: "isInRange",
+           value: function(UU) {
+             var uU = this.range(),
+               FU = uU[0],
+               tU = uU[uU.length - 1];
+             return FU <= tU ? UU >= FU && UU <= tU : UU >= tU && UU <= FU
+           }
+         }], tU = [{
+           key: "create",
+           value: function(uU) {
+             return new UU(uU)
+           }
+         }], FU && WU(uU.prototype, FU), tU && WU(uU, tU), Object.defineProperty(uU, "prototype", {
+           writable: !1
+         }), uU;
+         var uU, FU, tU
+ ... (468 more added lines; see GitHub link above)
```

#### 144. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L2859-L2870` → after: `L16229-L16230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR16229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L16229-L16230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/138.js#L16229-L16230) · [Before (L2859-L2870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/138.js#L2859-L2870)

```diff
-       "Red Strongbed|meta|rot4": {
-         positions: [{
-           block: "Red Strongbed|meta|rot4",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Red Strongbed Head|meta|rot4",
-           x: 1,
-           y: 0,
-           z: 0
-         }]
+       displayable() {
+         return this.rgb().displayable()
```

#### 145. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L2872-L2883` → after: `L16232-L16235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR16232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L16232-L16235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/138.js#L16232-L16235) · [Before (L2872-L2883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/138.js#L2872-L2883)

```diff
-       "Black Strongbed": {
-         positions: [{
-           block: "Black Strongbed",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Black Strongbed Head",
-           x: 0,
-           y: 0,
-           z: -1
-         }]
+       hex: IU,
+       formatHex: IU,
+       formatHex8: function() {
+         return this.rgb().formatHex8()
```

#### 146. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L2885-L2896` → after: `L16237-L16238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR16237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L16237-L16238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/138.js#L16237-L16238) · [Before (L2885-L2896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/138.js#L2885-L2896)

```diff
-       "Black Strongbed|meta|rot2": {
-         positions: [{
-           block: "Black Strongbed|meta|rot2",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Black Strongbed Head|meta|rot2",
-           x: -1,
-           y: 0,
-           z: 0
-         }]
+       formatHsl: function() {
+         return YU(this).formatHsl()
```

#### 147. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L2898-L2909` → after: `L16240-L16244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR16240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L16240-L16244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/138.js#L16240-L16244) · [Before (L2898-L2909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/138.js#L2898-L2909)

```diff
-       "Black Strongbed|meta|rot3": {
-         positions: [{
-           block: "Black Strongbed|meta|rot3",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Black Strongbed Head|meta|rot3",
-           x: 0,
-           y: 0,
-           z: 1
-         }]
+       formatRgb: kU,
+       toString: kU
+     }), vU(fU, RU, iU(sU, {
+       brighter(UU) {
+         return UU = null == UU ? PU : Math.pow(PU, UU), new fU(this.r * UU, this.g * UU, this.b * UU, this.opacity)
```

#### 148. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L2911-L2922` → after: `L16246-L16247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR16246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L16246-L16247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/138.js#L16246-L16247) · [Before (L2911-L2922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/138.js#L2911-L2922)

```diff
-       "Black Strongbed|meta|rot4": {
-         positions: [{
-           block: "Black Strongbed|meta|rot4",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Black Strongbed Head|meta|rot4",
-           x: 1,
-           y: 0,
-           z: 0
-         }]
+       darker(UU) {
+         return UU = null == UU ? GU : Math.pow(GU, UU), new fU(this.r * UU, this.g * UU, this.b * UU, this.opacity)
```

#### 149. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L2924-L2935` → after: `L16249-L16250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR16249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L16249-L16250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/138.js#L16249-L16250) · [Before (L2924-L2935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/138.js#L2924-L2935)

```diff
-       "Leaf Bed": {
-         positions: [{
-           block: "Leaf Bed",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Leaf Bed Head",
-           x: 0,
-           y: 0,
-           z: -1
-         }]
+       rgb() {
+         return this
```

#### 150. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L2937-L2948` → after: `L16252-L16253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR16252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L16252-L16253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/138.js#L16252-L16253) · [Before (L2937-L2948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/138.js#L2937-L2948)

```diff
-       "Leaf Bed|meta|rot2": {
-         positions: [{
-           block: "Leaf Bed|meta|rot2",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Leaf Bed Head|meta|rot2",
-           x: -1,
-           y: 0,
-           z: 0
-         }]
+       clamp() {
+         return new fU(HU(this.r), HU(this.g), HU(this.b), TU(this.opacity))
```

#### 151. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L2950-L2961` → after: `L16255-L16256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR16255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L16255-L16256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/138.js#L16255-L16256) · [Before (L2950-L2961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/138.js#L2950-L2961)

```diff
-       "Leaf Bed|meta|rot3": {
-         positions: [{
-           block: "Leaf Bed|meta|rot3",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Leaf Bed Head|meta|rot3",
-           x: 0,
-           y: 0,
-           z: 1
-         }]
+       displayable() {
+         return -.5 <= this.r && this.r < 255.5 && -.5 <= this.g && this.g < 255.5 && -.5 <= this.b && this.b < 255.5 && 0 <= this.opacity && this.opacity <= 1
```

#### 152. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L2963-L2974` → after: `L16258-L16261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR16258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L16258-L16261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/138.js#L16258-L16261) · [Before (L2963-L2974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/138.js#L2963-L2974)

```diff
-       "Leaf Bed|meta|rot4": {
-         positions: [{
-           block: "Leaf Bed|meta|rot4",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Leaf Bed Head|meta|rot4",
-           x: 1,
-           y: 0,
-           z: 0
-         }]
+       hex: lU,
+       formatHex: lU,
+       formatHex8: function() {
+         return `#${mU(this.r)}${mU(this.g)}${mU(this.b)}${mU(255*(isNaN(this.opacity)?1:this.opacity))}`
```

#### 153. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L2976-L2987` → after: `L16263-L16269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR16263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L16263-L16269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/138.js#L16263-L16269) · [Before (L2976-L2987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/138.js#L2976-L2987)

```diff
-       "Vending Machine": {
-         positions: [{
-           block: "Vending Machine",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Vending Machine Top",
-           x: 0,
-           y: 1,
-           z: 0
-         }]
+       formatRgb: OU,
+       toString: OU
+     })), vU(VU, (function(UU, uU, FU, tU) {
+       return 1 === arguments.length ? YU(UU) : new VU(UU, uU, FU, null == tU ? 1 : tU)
+     }), iU(sU, {
+       brighter(UU) {
+         return UU = null == UU ? PU : Math.pow(PU, UU), new VU(this.h, this.s, this.l * UU, this.opacity)
```

#### 154. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L2989-L3000` → after: `L16271-L16272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR16271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L16271-L16272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/138.js#L16271-L16272) · [Before (L2989-L3000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/138.js#L2989-L3000)

```diff
-       "Vending Machine|meta|rot2": {
-         positions: [{
-           block: "Vending Machine|meta|rot2",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Vending Machine Top|meta|rot2",
-           x: 0,
-           y: 1,
-           z: 0
-         }]
+       darker(UU) {
+         return UU = null == UU ? GU : Math.pow(GU, UU), new VU(this.h, this.s, this.l * UU, this.opacity)
```

#### 155. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L3002-L3013` → after: `L16274-L16280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR16274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L16274-L16280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/138.js#L16274-L16280) · [Before (L3002-L3013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/138.js#L3002-L3013)

```diff
-       "Vending Machine|meta|rot3": {
-         positions: [{
-           block: "Vending Machine|meta|rot3",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Vending Machine Top|meta|rot3",
-           x: 0,
-           y: 1,
-           z: 0
-         }]
+       rgb() {
+         var UU = this.h % 360 + 360 * (this.h < 0),
+           uU = isNaN(UU) || isNaN(this.s) ? 0 : this.s,
+           FU = this.l,
+           tU = FU + (FU < .5 ? FU : 1 - FU) * uU,
+           aU = 2 * FU - tU;
+         return new fU(uu(UU >= 240 ? UU - 240 : UU + 120, aU, tU), uu(UU, aU, tU), uu(UU < 120 ? UU + 240 : UU - 120, aU, tU), this.opacity)
```

#### 156. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L3015-L3026` → after: `L16282-L16283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR16282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L16282-L16283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/138.js#L16282-L16283) · [Before (L3015-L3026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/138.js#L3015-L3026)

```diff
-       "Vending Machine|meta|rot4": {
-         positions: [{
-           block: "Vending Machine|meta|rot4",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Vending Machine Top|meta|rot4",
-           x: 0,
-           y: 1,
-           z: 0
-         }]
+       clamp() {
+         return new VU(DU(this.h), Uu(this.s), Uu(this.l), TU(this.opacity))
```

#### 157. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L3028-L3100` → after: `L16285-L16286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR16285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L16285-L16286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/138.js#L16285-L16286) · [Before (L3028-L3100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/138.js#L3028-L3100)

```diff
-       ...kU("White"),
-       ...kU("Orange"),
-       ...kU("Magenta"),
-       ...kU("Light Blue"),
-       ...kU("Yellow"),
-       ...kU("Lime"),
-       ...kU("Pink"),
-       ...kU("Gray"),
-       ...kU("Light Gray"),
-       ...kU("Cyan"),
-       ...kU("Purple"),
-       ...kU("Blue"),
-       ...kU("Brown"),
-       ...kU("Green"),
-       ...kU("Red"),
-       ...kU("Black"),
- ... (57 more removed lines; see GitHub link above)
+       displayable() {
+         return (0 <= this.s && this.s <= 1 || isNaN(this.s)) && 0 <= this.l && this.l <= 1 && 0 <= this.opacity && this.opacity <= 1
```

#### 158. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L3102-L3128` → after: `L16288-L16590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR16288) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L16288-L16590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/138.js#L16288-L16590) · [Before (L3102-L3128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/138.js#L3102-L3128)

```diff
-       "Auto Miner|meta|rot2": {
-         positions: [{
-           block: "Auto Miner|meta|rot2",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Auto Miner Body|meta|rot2",
-           x: -1,
-           y: 1,
-           z: 0
-         }, {
-           block: "_Auto Miner Drill Front|meta|rot2",
-           x: -2,
-           y: 1,
-           z: 0
- ... (11 more removed lines; see GitHub link above)
+       formatHsl() {
+         const UU = TU(this.opacity);
+         return `${1===UU?"hsl(":"hsla("}${DU(this.h)}, ${100*Uu(this.s)}%, ${100*Uu(this.l)}%${1===UU?")":`, ${UU})`}`
+       }
+     }));
+     const tu = UU => () => UU;
+ 
+     function au(UU, uU) {
+       return function(FU) {
+         return UU + FU * uU
+       }
+     }
+ 
+     function gu(UU) {
+       return 1 === (UU = +UU) ? pu : function(uU, FU) {
+         return FU - uU ? function(UU, uU, FU) {
+ ... (287 more added lines; see GitHub link above)
```

#### 159. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L3130-L3156` → after: `L16592-L16605`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR16592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L16592-L16605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/138.js#L16592-L16605) · [Before (L3130-L3156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/138.js#L3130-L3156)

```diff
-       "Auto Miner|meta|rot3": {
-         positions: [{
-           block: "Auto Miner|meta|rot3",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Auto Miner Body|meta|rot3",
-           x: 0,
-           y: 1,
-           z: 1
-         }, {
-           block: "_Auto Miner Drill Front|meta|rot3",
-           x: 0,
-           y: 1,
-           z: 2
- ... (11 more removed lines; see GitHub link above)
+       e: (UU, uU) => UU.toExponential(uU),
+       f: (UU, uU) => UU.toFixed(uU),
+       g: (UU, uU) => UU.toPrecision(uU),
+       o: UU => Math.round(UU).toString(8),
+       p: (UU, uU) => ru(100 * UU, uU),
+       r: ru,
+       s: function(UU, uU) {
+         var FU = ju(UU, uU);
+         if (!FU) return cu = void 0, UU.toPrecision(uU);
+         var tU = FU[0],
+           aU = FU[1],
+           gU = aU - (cu = 3 * Math.max(-8, Math.min(8, Math.floor(aU / 3)))) + 1,
+           pU = tU.length;
+         return gU === pU ? tU : gU > pU ? tU + new Array(gU - pU + 1).join("0") : gU > 0 ? tU.slice(0, gU) + "." + tU.slice(gU) : "0." + new Array(1 - gU).join("0") + ju(UU, Math.max(0, uU + gU - 1))[0]
```

#### 160. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L3158-L3184` → after: `L16607-L17392`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR16607) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L16607-L17392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/138.js#L16607-L17392) · [Before (L3158-L3184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/138.js#L3158-L3184)

```diff
-       "Auto Miner|meta|rot4": {
-         positions: [{
-           block: "Auto Miner|meta|rot4",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Auto Miner Body|meta|rot4",
-           x: 1,
-           y: 1,
-           z: 0
-         }, {
-           block: "_Auto Miner Drill Front|meta|rot4",
-           x: 2,
-           y: 1,
-           z: 0
- ... (11 more removed lines; see GitHub link above)
+       X: UU => Math.round(UU).toString(16).toUpperCase(),
+       x: UU => Math.round(UU).toString(16)
+     };
+ 
+     function ku(UU) {
+       return UU
+     }
+     var Bu, Mu, Xu, Ru = Array.prototype.map,
+       fu = ["y", "z", "a", "f", "p", "n", "\xb5", "m", "", "k", "M", "G", "T", "P", "E", "Z", "Y"];
+ 
+     function lu(UU) {
+       var uU, FU, tU = void 0 === UU.grouping || void 0 === UU.thousands ? ku : (uU = Ru.call(UU.grouping, Number), FU = UU.thousands + "", function(UU, tU) {
+           for (var aU = UU.length, gU = [], pU = 0, nU = uU[0], NU = 0; aU > 0 && nU > 0 && (NU + nU + 1 > tU && (nU = Math.max(1, tU - NU)), gU.push(UU.substring(aU -= nU, aU + nU)), !((NU += nU + 1) > tU));) nU = uU[pU = (pU + 1) % uU.length];
+           return gU.reverse().join(FU)
+         }),
+         aU = void 0 === UU.currency ? "" : UU.currency[0] + "",
+ ... (770 more added lines; see GitHub link above)
```

#### 161. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L3186-L3243` → after: `L17394-L17975`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR17394) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L17394-L17975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/138.js#L17394-L17975) · [Before (L3186-L3243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/138.js#L3186-L3243)

```diff
-       ... function() {
-         const UU = "Lunite Auto Miner";
-         return {
-           [UU]: {
-             positions: [{
-               block: UU,
-               x: 0,
-               y: 0,
-               z: 0
-             }, {
-               block: "_Lunite Auto Miner Body",
-               x: 0,
-               y: 1,
-               z: -1
-             }, {
-               block: "_Lunite Auto Miner Drill Front",
- ... (42 more removed lines; see GitHub link above)
+       zt = /^\s*\d+/,
+       Jt = /^%/,
+       St = /[\\^$*+?|[\]().{}]/g;
+ 
+     function Zt(UU, uU, FU) {
+       var tU = UU < 0 ? "-" : "",
+         aU = (tU ? -UU : UU) + "",
+         gU = aU.length;
+       return tU + (gU < FU ? new Array(FU - gU + 1).join(uU) + aU : aU)
+     }
+ 
+     function jt(UU) {
+       return UU.replace(St, "\\$&")
+     }
+ 
+     function Qt(UU) {
+ ... (566 more added lines; see GitHub link above)
```

#### 162. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L3245-L3271` → after: `L17977-L18021`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR17977) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L17977-L18021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/138.js#L17977-L18021) · [Before (L3245-L3271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/138.js#L3245-L3271)

```diff
-           [`${UU}|meta|rot3`]: {
-             positions: [{
-               block: `${UU}|meta|rot3`,
-               x: 0,
-               y: 0,
-               z: 0
-             }, {
-               block: "_Lunite Auto Miner Body|meta|rot3",
-               x: 0,
-               y: 1,
-               z: 1
-             }, {
-               block: "_Lunite Auto Miner Drill Front|meta|rot3",
-               x: 0,
-               y: 1,
-               z: 2
- ... (11 more removed lines; see GitHub link above)
+           vU = {
+             a: function(UU) {
+               return pU[UU.getUTCDay()]
+             },
+             A: function(UU) {
+               return gU[UU.getUTCDay()]
+             },
+             b: function(UU) {
+               return NU[UU.getUTCMonth()]
+             },
+             B: function(UU) {
+               return nU[UU.getUTCMonth()]
+             },
+             c: null,
+             d: Pa,
+             e: Pa,
+ ... (29 more added lines; see GitHub link above)
```

#### 163. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L3273-L3299` → after: `L18023-L18100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR18023) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L18023-L18100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/138.js#L18023-L18100) · [Before (L3273-L3299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/138.js#L3273-L3299)

```diff
-           [`${UU}|meta|rot4`]: {
-             positions: [{
-               block: `${UU}|meta|rot4`,
-               x: 0,
-               y: 0,
-               z: 0
-             }, {
-               block: "_Lunite Auto Miner Body|meta|rot4",
-               x: 1,
-               y: 1,
-               z: 0
-             }, {
-               block: "_Lunite Auto Miner Drill Front|meta|rot4",
-               x: 2,
-               y: 1,
-               z: 0
- ... (11 more removed lines; see GitHub link above)
+           iU = {
+             a: function(UU, uU, FU) {
+               var tU = KU.exec(uU.slice(FU));
+               return tU ? (UU.w = xU.get(tU[0].toLowerCase()), FU + tU[0].length) : -1
+             },
+             A: function(UU, uU, FU) {
+               var tU = oU.exec(uU.slice(FU));
+               return tU ? (UU.w = WU.get(tU[0].toLowerCase()), FU + tU[0].length) : -1
+             },
+             b: function(UU, uU, FU) {
+               var tU = bU.exec(uU.slice(FU));
+               return tU ? (UU.m = qU.get(tU[0].toLowerCase()), FU + tU[0].length) : -1
+             },
+             B: function(UU, uU, FU) {
+               var tU = LU.exec(uU.slice(FU));
+               return tU ? (UU.m = eU.get(tU[0].toLowerCase()), FU + tU[0].length) : -1
+ ... (62 more added lines; see GitHub link above)
```

#### 164. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L3302-L3337` → after: `L18103-L18109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR18103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L18103-L18109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/138.js#L18103-L18109) · [Before (L3302-L3337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/138.js#L3302-L3337)

```diff
-       }(),
-       ... function() {
-         const UU = {
-             1: UU => ({
-               x: 0,
-               z: UU
-             }),
-             2: UU => ({
-               x: UU,
-               z: 0
-             }),
-             3: UU => ({
-               x: 0,
-               z: -UU
-             }),
-             4: UU => ({
- ... (20 more removed lines; see GitHub link above)
+ 
+         function PU(UU, uU, FU, tU) {
+           for (var aU, gU, pU = 0, nU = uU.length, NU = FU.length; pU < nU;) {
+             if (tU >= NU) return -1;
+             if (37 === (aU = uU.charCodeAt(pU++))) {
+               if (aU = uU.charAt(pU++), !(gU = iU[aU in ct ? uU.charAt(pU++) : aU]) || (tU = gU(UU, FU, tU)) < 0) return -1
+             } else if (aU != FU.charCodeAt(tU++)) return -1
```

#### 165. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L3340-L3368` → after: `L18113-L18136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR18113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L18113-L18136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/138.js#L18113-L18136) · [Before (L3340-L3368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/138.js#L3340-L3368)

```diff
-         return oU
-       }(),
-       ... function() {
-         const UU = {};
-         for (let oU = 1; oU <= qU.k; oU++) {
-           const yU = (0, qU.Wb)(oU),
-             RU = qU.o[oU - 1],
-             DU = [{
-               block: yU,
-               x: 0,
-               y: 0,
-               z: 0
-             }];
-           for (const UU of qU.h)
-             for (let oU = 1; oU <= RU; oU++) {
-               if ("southwest" === UU && 1 === oU) continue;
- ... (13 more removed lines; see GitHub link above)
+         return CU.x = sU(FU, CU), CU.X = sU(tU, CU), CU.c = sU(uU, CU), vU.x = sU(FU, vU), vU.X = sU(tU, vU), vU.c = sU(uU, vU), {
+           format: function(UU) {
+             var uU = sU(UU += "", CU);
+             return uU.toString = function() {
+               return UU
+             }, uU
+           },
+           parse: function(UU) {
+             var uU = GU(UU += "", !1);
+             return uU.toString = function() {
+               return UU
+             }, uU
+           },
+           utcFormat: function(UU) {
+             var uU = sU(UU += "", vU);
+             return uU.toString = function() {
+ ... (8 more added lines; see GitHub link above)
```

#### 166. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L3371-L3483` → after: `L18139-L18151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR18139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L18139-L18151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/138.js#L18139-L18151) · [Before (L3371-L3483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/138.js#L3371-L3483)

```diff
-         return UU
-       }(),
-       "Solar Panel": {
-         positions: [{
-           block: "Solar Panel",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Solar Panel SE",
-           x: 1,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Solar Panel NW",
-           x: 0,
- ... (97 more removed lines; see GitHub link above)
+       }(UU), Et = ht.format, ht.parse, yt = ht.utcFormat, ht.utcParse
+     }({
+       dateTime: "%x, %X",
+       date: "%-m/%-d/%Y",
+       time: "%-I:%M:%S %p",
+       periods: ["AM", "PM"],
+       days: ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
+       shortDays: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
+       months: ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"],
+       shortMonths: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]
+     });
+     var Lg = FU(7898),
+       eg = FU(7766);
```

#### 167. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L3486-L3643` → after: `L18154-L18155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR18154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L18154-L18155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/138.js#L18154-L18155) · [Before (L3486-L3643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/138.js#L3486-L3643)

```diff
-       return {
-         [`${UU} Banner`]: {
-           positions: [{
-             block: `${UU} Banner`,
-             x: 0,
-             y: 0,
-             z: 0
-           }, {
-             block: `_${UU} Banner Flag|meta|rot1|bot`,
-             x: 0,
-             y: 1,
-             z: 0
-           }]
-         },
-         [`${UU} Banner|meta|rot2|bot`]: {
-           positions: [{
- ... (142 more removed lines; see GitHub link above)
+       for (var uU = UU.length, FU = new Array(uU); --uU >= 0;) FU[uU] = uU;
+       return FU
```

#### 168. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L3646-L3741` → after: `L18158-L18159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR18158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L18158-L18159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/138.js#L18158-L18159) · [Before (L3646-L3741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/138.js#L3646-L3741)

```diff
-     function MU(UU) {
-       const oU = (0, DU.Ec)(UU);
-       return {
-         [oU]: {
-           positions: [{
-             block: oU,
-             x: 0,
-             y: 0,
-             z: 0
-           }, {
-             block: `_${oU} Top Left`,
-             x: 0,
-             y: 1,
-             z: 0
-           }, {
-             block: `_${oU} Top Right`,
- ... (80 more removed lines; see GitHub link above)
+     function qg(UU, uU) {
+       return UU[uU]
```

#### 169. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L3745-L3820` → after: `L18163-L18164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR18163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L18163-L18164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/138.js#L18163-L18164) · [Before (L3745-L3820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/138.js#L3745-L3820)

```diff
-       const oU = `_${UU} Back`,
-         yU = `_${UU} Dish`;
-       return {
-         [UU]: {
-           positions: [{
-             block: UU,
-             x: 0,
-             y: 0,
-             z: 0
-           }, {
-             block: oU,
-             x: 0,
-             y: 0,
-             z: -1
-           }, {
-             block: yU,
- ... (60 more removed lines; see GitHub link above)
+       const uU = [];
+       return uU.key = UU, uU
```

#### 170. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L3824-L3842` → after: `L18192-L18263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR18192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L18192-L18263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/138.js#L18192-L18263) · [Before (L3824-L3842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/138.js#L3824-L3842)

```diff
-       const oU = `Small ${UU} Pod`;
-       return {
-         [oU]: {
-           positions: [{
-             block: oU,
-             x: 0,
-             y: 0,
-             z: 0
-           }, {
-             block: `_Small ${UU} Pod Mid`,
-             x: 0,
-             y: 1,
-             z: 0
-           }, {
-             block: `_Small ${UU} Pod Top`,
-             x: 0,
- ... (3 more removed lines; see GitHub link above)
+       return function(UU) {
+         if (Array.isArray(UU)) return Tg(UU)
+       }(UU) || function(UU) {
+         if ("undefined" !== typeof Symbol && Symbol.iterator in Object(UU)) return Array.from(UU)
+       }(UU) || function(UU, uU) {
+         if (!UU) return;
+         if ("string" === typeof UU) return Tg(UU, uU);
+         var FU = Object.prototype.toString.call(UU).slice(8, -1);
+         "Object" === FU && UU.constructor && (FU = UU.constructor.name);
+         if ("Map" === FU || "Set" === FU) return Array.from(UU);
+         if ("Arguments" === FU || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(FU)) return Tg(UU, uU)
+       }(UU) || function() {
+         throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
+       }()
+     }
+ 
+ ... (56 more added lines; see GitHub link above)
```

#### 171. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L3844-L3857` → after: `L18265-L18276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR18265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L18265-L18276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/138.js#L18265-L18276) · [Before (L3844-L3857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/138.js#L3844-L3857)

```diff
-       }
-     }
-     for (const hU in VU) {
-       for (const UU of VU[hU].positions)
-         if (UU.id = RU.i[UU.block].id, hU === UU.block && (0 !== UU.x || 0 !== UU.y || 0 !== UU.z)) throw new Error(`Multiblock "${hU}" has main block "${UU.block}" at non-origin position (${UU.x}, ${UU.y}, ${UU.z}) - if you need to do something like this, you'll need to rethink  … [truncated]
-       VU[RU.i[hU].id] = VU[hU]
-     }
-     const TU = {};
-     for (const hU in VU)
-       for (const {
-           block: UU,
-           x: oU,
-           y: yU,
-           z: qU
+       },
+       ap = function(UU) {
+         return Array.isArray(UU) ? UU.reverse() : UU.split("").reverse.join("")
+       },
+       gp = function(UU) {
+         var uU = null,
+           FU = null;
+         return function() {
+           for (var tU = arguments.length, aU = new Array(tU), gU = 0; gU < tU; gU++) aU[gU] = arguments[gU];
+           return uU && aU.every((function(UU, FU) {
+             return UU === uU[FU]
+           })) ? FU : (uU = aU, FU = UU.apply(void 0, aU))
```

#### 172. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L3859-L3883` → after: `L18278-L18299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR18278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L18278-L18299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/138.js#L18278-L18299) · [Before (L3859-L3883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/138.js#L3859-L3883)

```diff
-         of VU[hU].positions) {
-         const DU = {
-           mainMultiblock: hU,
-           compX: oU,
-           compY: yU,
-           compZ: qU
-         };
-         TU[UU] = DU, TU[RU.i[UU].id] = DU
-       }
-   },
-   41147: (UU, oU, yU) => {
-     yU.d(oU, {
-       d: () => MU,
-       h: () => kU
-     });
-     var qU = yU(11120),
- ... (9 more removed lines; see GitHub link above)
+       };
+     const pp = {
+       rangeStep: function(UU, uU, FU) {
+         for (var tU = new(lg())(UU), aU = 0, gU = []; tU.lt(uU) && aU < 1e5;) gU.push(tU.toNumber()), tU = tU.add(FU), aU++;
+         return gU
+       },
+       getDigitCount: function(UU) {
+         return 0 === UU ? 1 : Math.floor(new(lg())(UU).abs().log(10).toNumber()) + 1
+       },
+       interpolateNumber: Dg((function(UU, uU, FU) {
+         var tU = +UU;
+         return tU + FU * (+uU - tU)
+       })),
+       uninterpolateNumber: Dg((function(UU, uU, FU) {
+         var tU = uU - +UU;
+         return (FU - UU) / (tU = tU || 1 / 0)
+ ... (6 more added lines; see GitHub link above)
```

#### 173. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L3886-L3913` → after: `L18302-L18308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR18302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L18302-L18308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/138.js#L18302-L18308) · [Before (L3886-L3913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/138.js#L3886-L3913)

```diff
-       const oU = qU.i[UU];
-       return !!oU && UU !== qU.c && !oU.model && !oU.bP && !1 !== oU.solid && !oU.YC
-     }
-     class MU {
-       constructor(UU) {
-         this.model = UU, this.reshapeOffsets = [...VU, [0, -1, 0]]
-       }
-       handles(UU) {
-         const oU = qU.i[UU];
-         return (null === oU || void 0 === oU ? void 0 : oU.model) === this.model && void 0 !== oU.attachedTop
-       }
-       affects(UU) {
-         return this.handles(UU) || kU(UU) || (0, DU.s)(qU.i[UU])
-       }
-       shape(UU, oU, yU, VU, MU) {
-         let ZU = this.handles(UU(oU, yU + 1, VU)) ? RU.f : 0;
- ... (12 more removed lines; see GitHub link above)
+       return function(UU) {
+         if (Array.isArray(UU)) return Ap(UU)
+       }(UU) || function(UU) {
+         if ("undefined" !== typeof Symbol && Symbol.iterator in Object(UU)) return Array.from(UU)
+       }(UU) || dp(UU) || function() {
+         throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
+       }()
```

#### 174. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L3915-L3916` → after: `L18310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR18310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L18310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/138.js#L18310) · [Before (L3915-L3916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/138.js#L3915-L3916)

```diff
-   },
-   40941: (UU, oU, yU) => {
+ 
```

#### 175. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L3918-L3937` → after: `L18312-L18328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR18312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L18312-L18328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/138.js#L18312-L18328) · [Before (L3918-L3937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/138.js#L3918-L3937)

```diff
-       var yU;
-       oU || (oU = {});
-       const qU = null !== (yU = oU.customAttributes) && void 0 !== yU ? yU : {};
-       var RU, DU, VU;
-       "Gun" === (null === UU || void 0 === UU ? void 0 : UU.type) && (qU.shotsLeft = null !== (RU = null !== (DU = qU.shotsLeft) && void 0 !== DU ? DU : null === (VU = qU.gunStats) || void 0 === VU ? void 0 : VU.clipSize) && void 0 !== RU ? RU : UU.clipSize);
-       if (qU.enchantmentTier && (qU.enchantmentTier = qU.enchantmentTier.toString()), qU.enchantments)
-         for (const TU in qU.enchantments) {
-           const UU = qU.enchantments[TU];
-           if ("number" !== typeof UU) {
-             const oU = parseInt(UU);
-             isNaN(oU) || oU < 0 ? qU.enchantments[TU] = void 0 : qU.enchantments[TU] = oU > 1e9 ? 1e9 : oU
-           }
-         }
-       if (qU.enchantmentData)
-         for (const TU in qU.enchantmentData) {
-           const UU = qU.enchantmentData[TU];
- ... (4 more removed lines; see GitHub link above)
+       return function(UU) {
+         if (Array.isArray(UU)) return UU
+       }(UU) || function(UU, uU) {
+         if ("undefined" === typeof Symbol || !(Symbol.iterator in Object(UU))) return;
+         var FU = [],
+           tU = !0,
+           aU = !1,
+           gU = void 0;
+         try {
+           for (var pU, nU = UU[Symbol.iterator](); !(tU = (pU = nU.next()).done) && (FU.push(pU.value), !uU || FU.length !== uU); tU = !0);
+         } catch (NU) {
+           aU = !0, gU = NU
+         } finally {
+           try {
+             tU || null == nU.return || nU.return()
+           } finally {
+ ... (1 more added lines; see GitHub link above)
```

#### 176. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L3945` → after: `L18331-L18334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR18331) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L18331-L18334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/138.js#L18331-L18334) · [Before (L3945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/138.js#L3945)

```diff
-       return oU.customAttributes = qU, oU
+         return FU
+       }(UU, uU) || dp(UU, uU) || function() {
+         throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
+       }()
```

#### 177. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L3965-L3966` → after: `L18337-L18342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR18337) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L18337-L18342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/138.js#L18337-L18342) · [Before (L3965-L3966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/138.js#L3965-L3966)

```diff
-     function MU(UU) {
-       return VU <= UU && UU <= kU
+     function dp(UU, uU) {
+       if (UU) {
+         if ("string" === typeof UU) return Ap(UU, uU);
+         var FU = Object.prototype.toString.call(UU).slice(8, -1);
+         return "Object" === FU && UU.constructor && (FU = UU.constructor.name), "Map" === FU || "Set" === FU ? Array.from(UU) : "Arguments" === FU || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(FU) ? Ap(UU, uU) : void 0
+       }
```

#### 178. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L3974-L3976` → after: `L18345-L18348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR18345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L18345-L18348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/138.js#L18345-L18348) · [Before (L3974-L3976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/138.js#L3974-L3976)

```diff
-     function CU(UU) {
-       var oU, yU;
-       return "string" === typeof(null === UU || void 0 === UU || null === (oU = UU.persisted) || void 0 === oU || null === (yU = oU.shared) || void 0 === yU ? void 0 : yU.text)
+     function Ap(UU, uU) {
+       (null == uU || uU > UU.length) && (uU = UU.length);
+       for (var FU = 0, tU = new Array(uU); FU < uU; FU++) tU[FU] = UU[FU];
+       return tU
```

#### 179. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L3980` → after: `L18352-L18357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR18352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L18352-L18357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/138.js#L18352-L18357) · [Before (L3980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/138.js#L3980)

```diff
-       return CU(UU) && "" !== UU.persisted.shared.text.trim()
+       var uU = Np(UU, 2),
+         FU = uU[0],
+         tU = uU[1],
+         aU = FU,
+         gU = tU;
+       return FU > tU && (aU = tU, gU = FU), [aU, gU]
```

#### 180. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L3983-L3986` → after: `L18360-L18367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR18360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L18360-L18367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/138.js#L18360-L18367) · [Before (L3983-L3986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/138.js#L3983-L3986)

```diff
-     function KU(UU, oU) {
-       let [yU, , qU] = oU;
-       const [DU, , VU] = RU.A[UU][PU];
-       return yU * DU + qU * VU
+     function Wp(UU, uU, FU) {
+       if (UU.lte(0)) return new(lg())(0);
+       var tU = pp.getDigitCount(UU.toNumber()),
+         aU = new(lg())(10).pow(tU),
+         gU = UU.div(aU),
+         pU = 1 !== tU ? .05 : .1,
+         nU = new(lg())(Math.ceil(gU.div(pU).toNumber())).add(FU).mul(pU).mul(aU);
+       return uU ? nU : new(lg())(Math.ceil(nU))
```

#### 181. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L3990` → after: `L18371-L18380`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR18371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L18371-L18380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/138.js#L18371-L18380) · [Before (L3990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/138.js#L3990)

```diff
-       return yU[1] - oU[1] || KU(UU, oU) - KU(UU, yU)
+       var tU = 1,
+         aU = new(lg())(UU);
+       if (!aU.isint() && FU) {
+         var gU = Math.abs(UU);
+         gU < 1 ? (tU = new(lg())(10).pow(pp.getDigitCount(UU) - 1), aU = new(lg())(Math.floor(aU.div(tU).toNumber())).mul(tU)) : gU > 1 && (aU = new(lg())(Math.floor(UU)))
+       } else 0 === UU ? aU = new(lg())(Math.floor((uU - 1) / 2)) : FU || (aU = new(lg())(Math.floor(UU)));
+       var pU = Math.floor((uU - 1) / 2);
+       return tp(Fp((function(UU) {
+         return aU.add(new(lg())(UU - pU).mul(tU)).toNumber()
+       })), Up)(0, uU)
```

#### 182. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L3993-L3998` → after: `L18383-L18399`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR18383) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L18383-L18399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/138.js#L18383-L18399) · [Before (L3993-L3998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/138.js#L3993-L3998)

```diff
-     function eU(UU, oU, yU, DU, kU) {
-       var MU;
-       let nU = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : UU(oU[0], oU[1], oU[2]);
-       if (!(ZU[nU - VU] & 1 << yU)) return null;
-       const [TU, hU, PU] = RU.A[kU][yU], pU = [oU[0] + TU, oU[1] + hU, oU[2] + PU], mU = UU(pU[0], pU[1], pU[2]), CU = null === (MU = qU.i[mU]) || void 0 === MU ? void 0 : MU.meta;
-       return (null === CU || void 0 === CU ? void 0 : CU.rootId) === DU && CU.rot === kU && ZU[mU - VU] & 1 << (1 ^ yU) ? pU : null
+     function xp(UU, uU, FU, tU) {
+       var aU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0;
+       if (!Number.isFinite((uU - UU) / (FU - 1))) return {
+         step: new(lg())(0),
+         tickMin: new(lg())(0),
+         tickMax: new(lg())(0)
+       };
+       var gU, pU = Wp(new(lg())(uU).sub(UU).div(FU - 1), tU, aU);
+       gU = UU <= 0 && uU >= 0 ? new(lg())(0) : (gU = new(lg())(UU).add(uU).div(2)).sub(new(lg())(gU).mod(pU));
+       var nU = Math.ceil(gU.sub(UU).div(pU).toNumber()),
+         NU = Math.ceil(new(lg())(uU).sub(gU).div(pU).toNumber()),
+         dU = nU + NU + 1;
+       return dU > FU ? xp(UU, uU, FU, tU, aU + 1) : (dU < FU && (NU = uU > 0 ? NU + (FU - dU) : NU, nU = uU > 0 ? nU : nU + (FU - dU)), {
+         step: pU,
+         tickMin: gU.sub(new(lg())(nU).mul(pU)),
+         tickMax: gU.add(new(lg())(NU).mul(pU))
+ ... (1 more added lines; see GitHub link above)
```

#### 183. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L4001-L4026` → after: `L18466-L18488`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR18466) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L18466-L18488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/138.js#L18466-L18488) · [Before (L4001-L4026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/138.js#L4001-L4026)

```diff
-     function lU(UU, oU, yU, DU) {
-       const VU = UU(oU, yU, DU);
-       if (!MU(VU)) return null;
-       const {
-         rootId: kU,
-         rot: ZU
-       } = qU.i[VU].meta, TU = (oU, yU) => {
-         let qU = oU,
-           RU = 1;
-         for (let DU = eU(UU, qU, yU, kU, ZU); DU && RU < nU; DU = eU(UU, qU, yU, kU, ZU)) qU = DU, RU++;
-         return {
-           end: qU,
-           cells: RU
-         }
-       }, CU = TU(TU([oU, yU, DU], hU).end, pU).end, wU = TU(CU, PU).cells, [KU, , FU] = RU.A[ZU][PU];
-       let lU = 1;
- ... (10 more removed lines; see GitHub link above)
+     function ip(UU) {
+       return ip = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(UU) {
+         return typeof UU
+       } : function(UU) {
+         return UU && "function" == typeof Symbol && UU.constructor === Symbol && UU !== Symbol.prototype ? "symbol" : typeof UU
+       }, ip(UU)
+     }
+ 
+     function sp(UU) {
+       return function(UU) {
+         if (Array.isArray(UU)) return Gp(UU)
+       }(UU) || function(UU) {
+         if ("undefined" !== typeof Symbol && null != UU[Symbol.iterator] || null != UU["@@iterator"]) return Array.from(UU)
+       }(UU) || function(UU, uU) {
+         if (!UU) return;
+         if ("string" === typeof UU) return Gp(UU, uU);
+ ... (7 more added lines; see GitHub link above)
```

#### 184. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L4030-L4043` → after: `L18492-L18494`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR18492) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L18492-L18494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/138.js#L18492-L18494) · [Before (L4030-L4043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/138.js#L4030-L4043)

```diff
-       for (const yU of function(UU) {
-           let {
-             anchor: oU,
-             rot: yU,
-             width: qU,
-             height: DU
-           } = UU;
-           const [VU, , kU] = RU.A[yU][PU], MU = [];
-           for (let RU = 0; RU < DU; RU++)
-             for (let UU = 0; UU < qU; UU++) MU.push([oU[0] + VU * UU, oU[1] - RU, oU[2] + kU * UU]);
-           return MU
-         }(UU))
-         if (CU(oU(yU[0], yU[1], yU[2]))) return yU;
-       return null
+       (null == uU || uU > UU.length) && (uU = UU.length);
+       for (var FU = 0, tU = new Array(uU); FU < uU; FU++) tU[FU] = UU[FU];
+       return tU
```

#### 185. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L4046-L4066` → after: `L18497-L18503`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR18497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L18497-L18503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/138.js#L18497-L18503) · [Before (L4046-L4066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/138.js#L4046-L4066)

```diff
-     function rU(UU, oU, yU, RU, DU) {
-       const VU = UU(yU, RU, DU);
-       if (!MU(VU)) return null;
-       const {
-         rootId: kU,
-         rot: ZU
-       } = qU.i[VU].meta, nU = [
-         [yU, RU, DU]
-       ], hU = new Set([nU[0].join()]);
-       let PU = nU[0],
-         pU = null;
-       for (let qU = 0; qU < nU.length; qU++) {
-         const yU = nU[qU];
-         if (FU(ZU, yU, PU) < 0 && (PU = yU), CU(oU(yU[0], yU[1], yU[2]))) {
-           const oU = lU(UU, yU[0], yU[1], yU[2]);
-           (!pU || FU(ZU, oU.anchor, pU.anchor) < 0) && (pU = oU)
- ... (5 more removed lines; see GitHub link above)
+     function Pp(UU, uU) {
+       var FU = Object.keys(UU);
+       if (Object.getOwnPropertySymbols) {
+         var tU = Object.getOwnPropertySymbols(UU);
+         uU && (tU = tU.filter((function(uU) {
+           return Object.getOwnPropertyDescriptor(UU, uU).enumerable
+         }))), FU.push.apply(FU, tU)
```

#### 186. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L4068-L4072` → after: `L18505-L18515`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR18505) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L18505-L18515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/138.js#L18505-L18515) · [Before (L4068-L4072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/138.js#L4068-L4072)

```diff
-       return pU ??= lU(UU, PU[0], PU[1], PU[2]), {
-         cells: nU,
-         topLeft: PU,
-         rect: pU,
-         textCell: sU(pU, oU)
+       return FU
+     }
+ 
+     function hp(UU) {
+       for (var uU = 1; uU < arguments.length; uU++) {
+         var FU = null != arguments[uU] ? arguments[uU] : {};
+         uU % 2 ? Pp(Object(FU), !0).forEach((function(uU) {
+           Ep(UU, uU, FU[uU])
+         })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(UU, Object.getOwnPropertyDescriptors(FU)) : Pp(Object(FU)).forEach((function(uU) {
+           Object.defineProperty(UU, uU, Object.getOwnPropertyDescriptor(FU, uU))
+         }))
```

#### 187. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L4076-L4093` → after: `L18520-L18553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR18520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L18520-L18553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/138.js#L18520-L18553) · [Before (L4076-L4093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/138.js#L4076-L4093)

```diff
-     function aU(UU, oU, yU, VU, kU) {
-       if (null !== yU && MU(yU)) {
-         const {
-           rootName: UU,
-           rot: oU
-         } = qU.i[yU].meta;
-         if (RU.A[oU].some((UU => {
-             let [oU, yU, qU] = UU;
-             return oU === VU[0] && yU === VU[1] && qU === VU[2]
-           }))) return {
-           root: UU,
-           rot: oU
-         }
-       }
-       const [ZU, nU] = RU.n[kU], TU = UU(oU[0] - ZU, oU[1], oU[2] - nU);
-       return {
- ... (2 more removed lines; see GitHub link above)
+     function Ep(UU, uU, FU) {
+       return (uU = function(UU) {
+         var uU = function(UU, uU) {
+           if ("object" != ip(UU) || !UU) return UU;
+           var FU = UU[Symbol.toPrimitive];
+           if (void 0 !== FU) {
+             var tU = FU.call(UU, uU || "default");
+             if ("object" != ip(tU)) return tU;
+             throw new TypeError("@@toPrimitive must return a primitive value.")
+           }
+           return ("string" === uU ? String : Number)(UU)
+         }(UU, "string");
+         return "symbol" == ip(uU) ? uU : uU + ""
+       }(uU)) in UU ? Object.defineProperty(UU, uU, {
+         value: FU,
+         enumerable: !0,
+ ... (18 more added lines; see GitHub link above)
```

#### 188. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L4096-L4135` → after: `L18561-L18603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR18561) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L18561-L18603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/138.js#L18561-L18603) · [Before (L4096-L4135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/138.js#L4096-L4135)

```diff
-   },
-   40547: (UU, oU, yU) => {
-     yU.d(oU, {
-       d: () => OU,
-       g: () => aU,
-       k: () => QU,
-       j: () => YU,
-       l: () => AU,
-       p: () => JU,
-       r: () => bU,
-       v: () => HU
-     });
-     var qU = yU(7938),
-       RU = yU(40554),
-       DU = yU(411);
-     const VU = {
- ... (24 more removed lines; see GitHub link above)
+     var zp = function(UU) {
+         var uU, FU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [],
+           tU = arguments.length > 2 ? arguments[2] : void 0,
+           aU = arguments.length > 3 ? arguments[3] : void 0,
+           gU = -1,
+           pU = null !== (uU = null === FU || void 0 === FU ? void 0 : FU.length) && void 0 !== uU ? uU : 0;
+         if (pU <= 1) return 0;
+         if (aU && "angleAxis" === aU.axisType && Math.abs(Math.abs(aU.range[1] - aU.range[0]) - 360) <= 1e-6)
+           for (var nU = aU.range, NU = 0; NU < pU; NU++) {
+             var dU = NU > 0 ? tU[NU - 1].coordinate : tU[pU - 1].coordinate,
+               AU = tU[NU].coordinate,
+               oU = NU >= pU - 1 ? tU[0].coordinate : tU[NU + 1].coordinate,
+               WU = void 0;
+             if ((0, qp.E)(AU - dU) !== (0, qp.E)(oU - AU)) {
+               var KU = [];
+               if ((0, qp.E)(oU - AU) === (0, qp.E)(nU[1] - nU[0])) {
+ ... (27 more added lines; see GitHub link above)
```

#### 189. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L4137-L4142` → after: `L18605-L18649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR18605) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L18605-L18649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/138.js#L18605-L18649) · [Before (L4137-L4142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/138.js#L4137-L4142)

```diff
-       kU = {
-         [qU.h.WOOD]: {},
-         [qU.h.OBSIDIAN]: {
-           effect: {
-             name: "Boating",
-             icon: "Obsidian Boating"
+       Jp = function(UU) {
+         var uU, FU, tU = UU.type.displayName,
+           aU = null !== (uU = UU.type) && void 0 !== uU && uU.defaultProps ? hp(hp({}, UU.type.defaultProps), UU.props) : UU.props,
+           gU = aU.stroke,
+           pU = aU.fill;
+         switch (tU) {
+           case "Line":
+             FU = gU;
+             break;
+           case "Area":
+           case "Radar":
+             FU = gU && "none" !== gU ? gU : pU;
+             break;
+           default:
+             FU = pU
+         }
+ ... (29 more added lines; see GitHub link above)
```

#### 190. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L4144-L4160` → after: `L18651-L18873`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR18651) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L18651-L18873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/138.js#L18651-L18873) · [Before (L4144-L4160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/138.js#L4144-L4160)

```diff
-         },
-         [qU.h.SPEED]: {
-           fluidSpeedMultiplier: 60,
-           airSpeedMultiplier: 56,
-           movementForceMultiplier: .07,
-           steering: {
-             turnRate: 1.6,
-             corneringSpeedDamping: .2,
-             gripStrength: 4.5,
-             gripInFluid: !0
-           },
-           horizontalBounciness: .2,
-           fluidDragVertical: 1,
-           fluidSkip: {
-             minSpeed: 11,
-             launchSpeedFraction: .4,
- ... (1 more removed lines; see GitHub link above)
+         return gU
+       },
+       Zp = function(UU) {
+         var uU = UU.barGap,
+           FU = UU.barCategoryGap,
+           tU = UU.bandSize,
+           aU = UU.sizeList,
+           gU = void 0 === aU ? [] : aU,
+           pU = UU.maxBarSize,
+           nU = gU.length;
+         if (nU < 1) return null;
+         var NU, dU = (0, qp.m)(uU, tU, 0, !0),
+           AU = [];
+         if (gU[0].barSize === +gU[0].barSize) {
+           var oU = !1,
+             WU = tU / nU,
+ ... (207 more added lines; see GitHub link above)
```

#### 191. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L4164-L4168` → after: `L18883-L18894`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR18883) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L18883-L18894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/138.js#L18883-L18894) · [Before (L4164-L4168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/138.js#L4164-L4168)

```diff
-       MU = {
-         turnRate: 3,
-         corneringSpeedDamping: .25,
-         gripStrength: 10,
-         gripInFluid: !1
+       lp = 1e-4,
+       Op = function(UU) {
+         var uU = UU.domain();
+         if (uU && !(uU.length <= 2)) {
+           var FU = uU.length,
+             tU = UU.range(),
+             aU = Math.min(tU[0], tU[1]) - lp,
+             gU = Math.max(tU[0], tU[1]) + lp,
+             pU = UU(uU[0]),
+             nU = UU(uU[FU - 1]);
+           (pU < aU || pU > gU || nU < aU || nU > gU) && UU.domain([uU[0], uU[FU - 1]])
+         }
```

#### 192. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L4170-L4194` → after: `L18896-L18900`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR18896) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L18896-L18900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/138.js#L18896-L18900) · [Before (L4170-L4194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/138.js#L4170-L4194)

```diff
-       ZU = {
-         KZ: 2.5,
-         fluidDrag: 1,
-         fluidDragHorizontal: 1,
-         fluidDragVertical: 0,
-         gravityMultiplier: 3,
-         width: .25,
-         height: 1.1,
-         canRun: !1,
-         jumpMultiplier: 2.25,
-         canAutoStep: !0,
-         riderOffset: [0, .25, -.5],
-         pose: "driving",
-         effect: {
-           name: "Driving",
-           icon: "Red Kart"
- ... (9 more removed lines; see GitHub link above)
+       Tp = function(UU, uU) {
+         if (!UU) return null;
+         for (var FU = 0, tU = UU.length; FU < tU; FU++)
+           if (UU[FU].item === uU) return UU[FU].position;
+         return null
```

#### 193. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L4196-L4199` → after: `L18902-L18907`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR18902) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L18902-L18907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/138.js#L18902-L18907) · [Before (L4196-L4199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/138.js#L4196-L4199)

```diff
-       nU = {
-         ...MU,
-         gripStrength: 5,
-         turnRate: 2.2
+       Hp = function(UU, uU) {
+         if (!uU || 2 !== uU.length || !(0, qp.y)(uU[0]) || !(0, qp.y)(uU[1])) return UU;
+         var FU = Math.min(uU[0], uU[1]),
+           tU = Math.max(uU[0], uU[1]),
+           aU = [UU[0], UU[1]];
+         return (!(0, qp.y)(UU[0]) || UU[0] < FU) && (aU[0] = FU), (!(0, qp.y)(UU[1]) || UU[1] > tU) && (aU[1] = tU), aU[0] > tU && (aU[0] = tU), aU[1] < FU && (aU[1] = FU), aU
```

#### 194. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L4202-L4210` → after: `L18910-L18952`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR18910) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L18910-L18952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/138.js#L18910-L18952) · [Before (L4202-L4210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/138.js#L4202-L4210)

```diff
-         KZ: 3,
-         gravityMultiplier: 4,
-         jumpMultiplier: 3,
-         speedMultiplier: 10,
-         fluidSpeedMultiplier: .04,
-         riderOffset: [0, .25, -.2],
-         effect: {
-           name: "Driving",
-           icon: "Off Roader"
+         sign: function(UU) {
+           var uU = UU.length;
+           if (!(uU <= 0))
+             for (var FU = 0, tU = UU[0].length; FU < tU; ++FU)
+               for (var aU = 0, gU = 0, pU = 0; pU < uU; ++pU) {
+                 var nU = rg()(UU[pU][FU][1]) ? UU[pU][FU][0] : UU[pU][FU][1];
+                 nU >= 0 ? (UU[pU][FU][0] = aU, UU[pU][FU][1] = aU + nU, aU = UU[pU][FU][1]) : (UU[pU][FU][0] = gU, UU[pU][FU][1] = gU + nU, gU = UU[pU][FU][1])
+               }
+         },
+         expand: function(UU, uU) {
+           if ((tU = UU.length) > 0) {
+             for (var FU, tU, aU, gU = 0, pU = UU[0].length; gU < pU; ++gU) {
+               for (aU = FU = 0; FU < tU; ++FU) aU += UU[FU][gU][1] || 0;
+               if (aU)
+                 for (FU = 0; FU < tU; ++FU) UU[FU][gU][1] /= aU
+             }
+ ... (27 more added lines; see GitHub link above)
```

#### 195. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L4212-L4220` → after: `L18954-L19053`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR18954) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L18954-L19053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/138.js#L18954-L19053) · [Before (L4212-L4220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/138.js#L4212-L4220)

```diff
-         horizontalBounciness: .3,
-         verticalBounciness: .4,
-         steering: nU,
-         minVerticalSpeedToBounce: 2,
-         verticalImpactCameraShake: {
-           minSpeed: 4,
-           intensityPerSpeed: .025,
-           maxIntensity: .5,
-           durationMs: 250
+         positive: function(UU) {
+           var uU = UU.length;
+           if (!(uU <= 0))
+             for (var FU = 0, tU = UU[0].length; FU < tU; ++FU)
+               for (var aU = 0, gU = 0; gU < uU; ++gU) {
+                 var pU = rg()(UU[gU][FU][1]) ? UU[gU][FU][0] : UU[gU][FU][1];
+                 pU >= 0 ? (UU[gU][FU][0] = aU, UU[gU][FU][1] = aU + pU, aU = UU[gU][FU][1]) : (UU[gU][FU][0] = 0, UU[gU][FU][1] = 0)
+               }
+         }
+       },
+       wp = function(UU, uU, FU) {
+         var tU = uU.map((function(UU) {
+             return UU.props.dataKey
+           })),
+           aU = mp[FU],
+           gU = function() {
+ ... (84 more added lines; see GitHub link above)
```

#### 196. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L4224-L4236` → after: `L19064-L19074`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR19064) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L19064-L19074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/138.js#L19064-L19074) · [Before (L4224-L4236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/138.js#L4224-L4236)

```diff
-     function hU(UU, oU) {
-       return {
-         ...TU,
-         speedMultiplier: oU,
-         fluidSpeedMultiplier: .02,
-         effect: {
-           name: "Driving",
-           icon: UU
-         },
-         horizontalBounciness: 0,
-         steering: {
-           ...nU,
-           turnRate: 1.65
+     function Dp(UU) {
+       var uU = UU.axis,
+         FU = UU.ticks,
+         tU = UU.bandSize,
+         aU = UU.entry,
+         gU = UU.index,
+         pU = UU.dataKey;
+       if ("category" === uU.type) {
+         if (!uU.allowDuplicatedCategory && uU.dataKey && !hg()(aU[uU.dataKey])) {
+           var nU = (0, qp.i)(FU, "value", aU[uU.dataKey]);
+           if (nU) return nU.coordinate + tU / 2
```

#### 197. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L4240-L4298` → after: `L19081-L19157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR19081) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L19081-L19157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/138.js#L19081-L19157) · [Before (L4240-L4298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/138.js#L4240-L4298)

```diff
-     const PU = {
-       [qU.i.KART]: {},
-       [qU.i.OFF_ROADER]: TU,
-       [qU.i.CAR]: {
-         KZ: 2.75,
-         gravityMultiplier: 3.5,
-         jumpMultiplier: 2.625,
-         speedMultiplier: 11,
-         fluidSpeedMultiplier: .0367,
-         riderOffset: [0, 0, -.25],
-         effect: {
-           name: "Driving",
-           icon: "Light Blue Car"
-         },
-         horizontalBounciness: .45,
-         steering: {
- ... (43 more removed lines; see GitHub link above)
+     var Un = function(UU) {
+         var uU = UU.axis,
+           FU = UU.ticks,
+           tU = UU.offset,
+           aU = UU.bandSize,
+           gU = UU.entry,
+           pU = UU.index;
+         if ("category" === uU.type) return FU[pU] ? FU[pU].coordinate + tU : null;
+         var nU = yp(gU, uU.dataKey, uU.domain[pU]);
+         return hg()(nU) ? null : uU.scale(nU) - aU / 2 + tU
+       },
+       un = function(UU) {
+         var uU = UU.numericAxis,
+           FU = uU.scale.domain();
+         if ("number" === uU.type) {
+           var tU = Math.min(FU[0], FU[1]),
+ ... (61 more added lines; see GitHub link above)
```

#### 198. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L4301` → after: `L19186-L19192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR19186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L19186-L19192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/138.js#L19186-L19192) · [Before (L4301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/138.js#L4301)

```diff
-     };
+   },
+   7806: (UU, uU, FU) => {
+     FU.d(uU, {
+       e: () => WU,
+       g: () => oU
+     });
+     var tU = FU(7634);
```

#### 199. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L4304-L4312` → after: `L19195-L19208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR19195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L19195-L19208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/138.js#L19195-L19208) · [Before (L4304-L4312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/138.js#L4304-L4312)

```diff
-       return {
-         model: "cameraDirection",
-         maxSpeed: UU,
-         minSpeed: .5,
-         pitchAcceleration: .0125,
-         friction: 0,
-         impulseDecayTicks: 100,
-         biasMagnitude: 1.5,
-         excessVelocityBleedPerTick: .5
+       return aU = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(UU) {
+         return typeof UU
+       } : function(UU) {
+         return UU && "function" == typeof Symbol && UU.constructor === Symbol && UU !== Symbol.prototype ? "symbol" : typeof UU
+       }, aU(UU)
+     }
+ 
+     function gU(UU, uU) {
+       var FU = Object.keys(UU);
+       if (Object.getOwnPropertySymbols) {
+         var tU = Object.getOwnPropertySymbols(UU);
+         uU && (tU = tU.filter((function(uU) {
+           return Object.getOwnPropertyDescriptor(UU, uU).enumerable
+         }))), FU.push.apply(FU, tU)
```

#### 200. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L4315-L4331` → after: `L19212-L19328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR19212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L19212-L19328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/138.js#L19212-L19328) · [Before (L4315-L4331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/138.js#L4315-L4331)

```diff
-     const mU = {
-         gravityMultiplier: 0,
-         width: .5,
-         height: 1.4,
-         canRun: !0,
-         canAutoStep: !0,
-         pose: "gliding",
-         effect: {
-           name: "Gliding",
-           icon: "Gliding"
-         },
-         airborneMode: {
-           activeMovementType: qU.m.GLIDING,
-           durationMs: null,
-           exitsVehicleOnEnd: !1
-         },
- ... (1 more removed lines; see GitHub link above)
+ 
+     function pU(UU) {
+       for (var uU = 1; uU < arguments.length; uU++) {
+         var FU = null != arguments[uU] ? arguments[uU] : {};
+         uU % 2 ? gU(Object(FU), !0).forEach((function(uU) {
+           nU(UU, uU, FU[uU])
+         })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(UU, Object.getOwnPropertyDescriptors(FU)) : gU(Object(FU)).forEach((function(uU) {
+           Object.defineProperty(UU, uU, Object.getOwnPropertyDescriptor(FU, uU))
+         }))
+       }
+       return UU
+     }
+ 
+     function nU(UU, uU, FU) {
+       return (uU = function(UU) {
+         var uU = function(UU, uU) {
+ ... (101 more added lines; see GitHub link above)
```

#### 201. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L4333-L4343` → after: `L19330-L19331`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR19330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L19330-L19331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/138.js#L19330-L19331) · [Before (L4333-L4343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/138.js#L4333-L4343)

```diff
-       CU = {
-         [qU.l.WOOD]: {},
-         [qU.l.IRON]: {
-           airborneMovement: pU(17)
-         },
-         [qU.l.GOLD]: {
-           airborneMovement: pU(21)
-         },
-         [qU.l.DIAMOND]: {
-           airborneMovement: pU(25)
-         }
+       xU = function(UU) {
+         return aU()(UU) && UU.indexOf("%") === UU.length - 1
```

#### 202. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L4345-L4361` → after: `L19333-L19334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR19333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L19333-L19334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/138.js#L19333-L19334) · [Before (L4345-L4361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/138.js#L4345-L4361)

```diff
-       wU = {
-         gravityMultiplier: 0,
-         upwardImpulseOnUse: 20,
-         ...FU("Red"),
-         airborneMode: {
-           activeMovementType: qU.m.FLOATING,
-           durationMs: 16e3,
-           exitsVehicleOnEnd: !0
-         },
-         airborneMovement: {
-           model: "heading"
-         },
-         airborneFallSpeedLimit: {
-           maxFallSpeed: 3,
-           slowDownSeconds: .15,
-           compensateGravity: !0
- ... (1 more removed lines; see GitHub link above)
+       LU = function(UU) {
+         return AU()(UU) && !pU()(UU)
```

#### 203. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L4363-L4393` → after: `L19336-L19337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR19336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L19336-L19337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/138.js#L19336-L19337) · [Before (L4363-L4393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/138.js#L4363-L4393)

```diff
-       KU = {
-         [qU.e.YELLOW]: FU("Yellow"),
-         [qU.e.WHITE]: FU("White"),
-         [qU.e.RED]: FU("Red"),
-         [qU.e.PURPLE]: FU("Purple"),
-         [qU.e.PINK]: FU("Pink"),
-         [qU.e.ORANGE]: FU("Orange"),
-         [qU.e.MAGENTA]: FU("Magenta"),
-         [qU.e.LIME]: FU("Lime"),
-         [qU.e.LIGHT_GRAY]: FU("Light Gray"),
-         [qU.e.LIGHT_BLUE]: FU("Light Blue"),
-         [qU.e.GREEN]: FU("Green"),
-         [qU.e.GRAY]: FU("Gray"),
-         [qU.e.CYAN]: FU("Cyan"),
-         [qU.e.BROWN]: FU("Brown"),
-         [qU.e.BLUE]: FU("Blue"),
- ... (15 more removed lines; see GitHub link above)
+       eU = function(UU) {
+         return WU()(UU)
```

#### 204. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L4395-L4396` → after: `L19339-L19340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR19339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L19339-L19340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/138.js#L19339-L19340) · [Before (L4395-L4396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/138.js#L4395-L4396)

```diff
-       [qU.o.ROTATION_2]: {
-         fixedHeading: Math.PI / 2
+       bU = function(UU) {
+         return LU(UU) || aU()(UU)
```

#### 205. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L4398-L4399` → after: `L19342-L19355`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR19342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L19342-L19355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/138.js#L19342-L19355) · [Before (L4398-L4399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/138.js#L4398-L4399)

```diff
-       [qU.o.ROTATION_3]: {
-         fixedHeading: Math.PI
+       qU = 0,
+       CU = function(UU) {
+         var uU = ++qU;
+         return "".concat(UU || "").concat(uU)
+       },
+       vU = function(UU, uU) {
+         var FU, tU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
+           gU = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
+         if (!LU(UU) && !aU()(UU)) return tU;
+         if (xU(UU)) {
+           var nU = UU.indexOf("%");
+           FU = uU * parseFloat(UU.slice(0, nU)) / 100
+         } else FU = +UU;
+         return pU()(FU) && (FU = tU), gU && FU > uU && (FU = uU), FU
```

#### 206. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L4407-L4421` → after: `L19358-L19366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR19358) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L19358-L19366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/138.js#L19358-L19366) · [Before (L4407-L4421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/138.js#L4407-L4421)

```diff
-         return UU[UU.Unset = 0] = "Unset", UU[UU.Off = 1] = "Off", UU[UU.On = 2] = "On", UU
-       }(sU || {});
-     class rU {
-       constructor(UU, oU) {
-         this.baseSettings = void 0, this.tierSettings = void 0, this.minSettings = void 0, this.maxSettings = void 0, this.baseBlockLookups = void 0, this.tierBlockLookups = void 0, this.baseSettings = {
-           ...RU.g,
-           ...UU
-         };
-         const yU = {};
-         for (const RU in oU) {
-           const UU = Number(RU);
-           yU[UU] = {
-             ...this.baseSettings,
-             ...oU[UU]
-           }
+         if (!UU) return null;
+         var uU = Object.keys(UU);
+         return uU && uU.length ? UU[uU[0]] : null
+       },
+       sU = function(UU) {
+         if (!Array.isArray(UU)) return !1;
+         for (var uU = UU.length, FU = {}, tU = 0; tU < uU; tU++) {
+           if (FU[UU[tU]]) return !0;
+           FU[UU[tU]] = !0
```

#### 207. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L4423-L4437` → after: `L19368-L19374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR19368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L19368-L19374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/138.js#L19368-L19374) · [Before (L4423-L4437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/138.js#L4423-L4437)

```diff
-         this.tierSettings = {
-           ...yU
-         };
-         const qU = {},
-           DU = {};
-         for (const RU in this.baseSettings) {
-           const UU = this.baseSettings[RU];
-           if ("number" !== typeof UU) continue;
-           let oU = UU,
-             yU = UU;
-           for (const qU in this.tierSettings) {
-             const UU = this.tierSettings[qU][RU];
-             "number" === typeof UU && (UU > yU && (yU = UU), UU < oU && (oU = UU))
-           }
-           qU[RU] = oU, DU[RU] = yU
+         return !1
+       },
+       GU = function(UU, uU) {
+         return LU(UU) && LU(uU) ? function(FU) {
+           return UU + FU * (uU - UU)
+         } : function() {
+           return uU
```

#### 208. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L4439-L4456` → after: `L19376-L19391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR19376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L19376-L19391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/138.js#L19376-L19391) · [Before (L4439-L4456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/138.js#L4439-L4456)

```diff
-         this.minSettings = {
-           ...qU
-         }, this.maxSettings = {
-           ...DU
-         };
-         const VU = this.buildTierLookups((UU => UU.speedMultiplierByBlock), aU),
-           kU = this.buildTierLookups((UU => UU.canAutoStepByBlock), OU);
-         this.baseBlockLookups = {
-           speedMultiplier: VU.base,
-           canAutoStep: kU.base
-         };
-         const MU = {};
-         for (const RU in this.tierSettings) {
-           const UU = Number(RU);
-           MU[UU] = {
-             speedMultiplier: VU.tiers[UU],
- ... (2 more removed lines; see GitHub link above)
+       };
+ 
+     function PU(UU, uU, FU) {
+       return UU && UU.length ? UU.find((function(UU) {
+         return UU && ("function" === typeof uU ? uU(UU) : NU()(UU, uU)) === FU
+       })) : null
+     }
+     var hU = function(UU) {
+         if (!UU || !UU.length) return null;
+         for (var uU = UU.length, FU = 0, tU = 0, aU = 0, gU = 0, pU = 1 / 0, nU = -1 / 0, NU = 0, dU = 0, AU = 0; AU < uU; AU++) FU += NU = UU[AU].cx || 0, tU += dU = UU[AU].cy || 0, aU += NU * dU, gU += NU * NU, pU = Math.min(pU, NU), nU = Math.max(nU, NU);
+         var oU = uU * gU !== FU * FU ? (uU * aU - FU * tU) / (uU * gU - FU * FU) : 0;
+         return {
+           xmin: pU,
+           xmax: nU,
+           a: oU,
+           b: (tU - oU * FU) / uU
```

#### 209. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L4458-L4470` → after: `L19393-L19395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR19393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L19393-L19395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/138.js#L19393-L19395) · [Before (L4458-L4470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/138.js#L4458-L4470)

```diff
-         this.tierBlockLookups = MU
-       }
-       getAllSettingsForTier(UU) {
-         return null === UU ? this.baseSettings : this.tierSettings[UU]
-       }
-       getBlockLookupsForTier(UU) {
-         return null === UU ? this.baseBlockLookups : this.tierBlockLookups[UU]
-       }
-       getMinSetting(UU) {
-         return this.minSettings[UU]
-       }
-       getMaxSetting(UU) {
-         return this.maxSettings[UU]
+       },
+       EU = function(UU, uU) {
+         return LU(UU) && LU(uU) ? UU - uU : aU()(UU) && aU()(uU) ? UU.localeCompare(uU) : UU instanceof Date && uU instanceof Date ? UU.getTime() - uU.getTime() : String(UU).localeCompare(String(uU))
```

#### 210. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L4472-L4483` → after: `L19397-L19413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR19397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L19397-L19413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/138.js#L19397-L19413) · [Before (L4472-L4483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/138.js#L4472-L4483)

```diff
-       buildTierLookups(UU, oU) {
-         const yU = UU(this.baseSettings),
-           qU = oU(yU),
-           RU = {};
-         for (const DU in this.tierSettings) {
-           const VU = Number(DU),
-             kU = UU(this.tierSettings[VU]);
-           RU[VU] = kU === yU ? qU : oU(kU)
-         }
-         return {
-           base: qU,
-           tiers: RU
+   },
+   7634: (UU, uU, FU) => {
+     FU.d(uU, {
+       b: () => tU
+     });
+     var tU = {
+       isSsr: !("undefined" !== typeof window && window.document && window.document.createElement && window.setTimeout),
+       get: function(UU) {
+         return tU[UU]
+       },
+       set: function(UU, uU) {
+         if ("string" === typeof UU) tU[UU] = uU;
+         else {
+           var FU = Object.keys(UU);
+           FU && FU.length && FU.forEach((function(uU) {
+             tU[uU] = UU[uU]
+ ... (1 more added lines; see GitHub link above)
```

#### 211. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L4487-L4492` → after: `L19417-L19433`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR19417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L19417-L19433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/138.js#L19417-L19433) · [Before (L4487-L4492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/138.js#L4487-L4492)

```diff
- 
-     function aU(UU) {
-       return (0, DU.fd)(UU) ? null : (0, DU.tb)(lU.m, (oU => {
-         var yU;
-         return null !== (yU = UU[(0, lU.g)(oU)]) && void 0 !== yU ? yU : 1
-       }), Float64Array)
+   },
+   7910: (UU, uU, FU) => {
+     FU.d(uU, {
+       d: () => tU
+     });
+     var tU = function(UU, uU) {
+       var FU = UU.alwaysShow,
+         tU = UU.ifOverflow;
+       return FU && (tU = "extendDomain"), tU === uU
+     }
+   },
+   7070: (UU, uU, FU) => {
+     FU.d(uU, {
+       b: () => tU
+     });
+     var tU = function(UU, uU) {
+ ... (1 more added lines; see GitHub link above)
```

#### 212. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L4496-L4499` → after: `L19445-L19449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR19445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L19445-L19449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/138.js#L19445-L19449) · [Before (L4496-L4499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/138.js#L4496-L4499)

```diff
-       return (0, DU.fd)(UU) ? null : (0, DU.tb)(lU.m, (oU => {
-         const yU = UU[(0, lU.g)(oU)];
-         return void 0 === yU ? sU.Unset : yU ? sU.On : sU.Off
-       }), Uint8Array)
+       return tU = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(UU) {
+         return typeof UU
+       } : function(UU) {
+         return UU && "function" == typeof Symbol && UU.constructor === Symbol && UU !== Symbol.prototype ? "symbol" : typeof UU
+       }, tU(UU)
```

#### 213. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L4502-L4510` → after: `L19452-L19458`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR19452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L19452-L19458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/138.js#L19452-L19458) · [Before (L4502-L4510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/138.js#L4502-L4510)

```diff
-     function JU(UU, oU, yU) {
-       if (UU) {
-         let yU = !1;
-         for (let qU = 0; qU < oU.length; qU++) {
-           const RU = UU[oU[qU]];
-           if (RU === sU.On) return !0;
-           RU === sU.Off && (yU = !0)
-         }
-         if (yU) return !1
+     function aU(UU, uU) {
+       var FU = Object.keys(UU);
+       if (Object.getOwnPropertySymbols) {
+         var tU = Object.getOwnPropertySymbols(UU);
+         uU && (tU = tU.filter((function(uU) {
+           return Object.getOwnPropertyDescriptor(UU, uU).enumerable
+         }))), FU.push.apply(FU, tU)
```

#### 214. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L4574-L4584` → after: `L19464-L19470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR19464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L19464-L19470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/138.js#L19464-L19470) · [Before (L4574-L4584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/138.js#L4574-L4584)

```diff
-       return GU[UU]
-     }
- 
-     function QU(UU, oU) {
-       return GU[UU].getAllSettingsForTier(oU)
-     }
- 
-     function* AU() {
-       for (const UU in GU) {
-         const oU = Number(UU);
-         yield oU
+       for (var uU = 1; uU < arguments.length; uU++) {
+         var FU = null != arguments[uU] ? arguments[uU] : {};
+         uU % 2 ? aU(Object(FU), !0).forEach((function(uU) {
+           pU(UU, uU, FU[uU])
+         })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(UU, Object.getOwnPropertyDescriptors(FU)) : aU(Object(FU)).forEach((function(uU) {
+           Object.defineProperty(UU, uU, Object.getOwnPropertyDescriptor(FU, uU))
+         }))
```
