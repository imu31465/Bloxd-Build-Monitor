# Changed — Bundle Modifications Report (Part 007 / 082)

- **Updated at**: `2026-12-09T00:42 JST`
- **Part**: `7 / 82` (**321** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 006](part-006.md) · [Part 008 →](part-008.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/131.js` (0b7cto.2022fe5f → i61msn.7a9e44af · continued)

- **File**: `bundles/bloxd.io/chunks/js/131.js` (68 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430)

#### 63. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L1736-L1758` → after: `L785-L787`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R785) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L785-L787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/131.js#L785-L787) · [Before (L1736-L1758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/131.js#L1736-L1758)

```diff
-       d: () => bx,
-       f: () => Ux
-     });
-     var Zx = gx(1444),
-       Px = gx(1834);
-     async function Ux(xx, px) {
-       try {
-         return await Px.e.getGame(xx, px, !0)
-       } catch (gx) {
-         if ((0, Px.h)(gx)) throw gx;
-         return console.error("Failed to get game, asking again", gx), await Px.e.getGame(xx, px, !0)
-       }
-     }
-     async function bx(xx) {
-       const px = await fetch(`${Zx.clientSideServerUrls.s3Url}/${xx}`, {
-         headers: {
- ... (7 more removed lines; see GitHub link above)
+       b: () => fP,
+       c: () => AP
+     })
```

#### 64. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L1760` → after: `L789`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R789) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/131.js#L789) · [Before (L1760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/131.js#L1760)

```diff
-   7005: (xx, px, gx) => {
+   7125: (PP, JP, RP) => {
```

#### 65. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L1766-L1861` → after: `L794-L796`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R794) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L794-L796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/131.js#L794-L796) · [Before (L1766-L1861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/131.js#L1766-L1861)

```diff
-     var Zx = gx(74),
-       Px = gx(1834),
-       Ux = gx(1429),
-       bx = gx(1369);
- 
-     function Fx() {
-       let xx = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
-       const {
-         userContext: px
-       } = (0, bx.c)(), [gx, Ux] = (0, Zx.useState)((() => ({
-         loading: xx && px.isLoggedIn(),
-         eligibility: null
-       })));
-       if ((0, Zx.useEffect)((() => {
-           if (!xx || !px.isLoggedIn()) return void Ux({
-             loading: !1,
- ... (80 more removed lines; see GitHub link above)
+     var AP = RP(2780),
+       fP = RP(7129);
+     let sP = null;
```

#### 66. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L1863-L1885` → after: `L798-L800`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R798) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L798-L800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/131.js#L798-L800) · [Before (L1863-L1885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/131.js#L1863-L1885)

```diff
-     function vx(xx, px) {
-       return {
-         schematicId: xx.schematicId,
-         name: xx.name,
-         description: xx.description,
-         gamePublished: px,
-         gameCategory: xx.gameCategory,
-         defaultGamemode: xx.defaultGamemode,
-         voidDeathHeight: xx.voidDeathHeight,
-         disableKeepInventory: xx.disableKeepInventory,
-         disableTpRequests: xx.disableTpRequests,
-         disableLobbySpawn: xx.disableLobbySpawn,
-         disableMobs: xx.disableMobs,
-         disableSpawnProtection: xx.disableSpawnProtection,
-         disableFallDamage: xx.disableFallDamage,
-         worldBorder: xx.worldBorder,
- ... (7 more removed lines; see GitHub link above)
+     function SP(PP) {
+       sP = {
+         pack: PP.metaData.id === AP.e ? null : PP
```

#### 67. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L1890-L1990` → after: `L805`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R805) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/131.js#L805) · [Before (L1890-L1990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/131.js#L1890-L1990)

```diff
-       var px, gx;
-       let {
-         onNavigateAway: dx,
-         inSourceWorld: Yx = !1,
-         canManage: qx = !0,
-         presetGameCategory: hx = null
-       } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
-       const {
-         userContext: nx
-       } = (0, lx.c)(), ox = (0, Ix.useNavigatePreserveSearch)(), [Lx, Tx] = (0, Zx.useState)({
-         ...xx,
-         gameCategory: null !== hx && void 0 !== hx ? hx : xx.gameCategory
-       }), [Cx, Hx] = (0, Zx.useState)("Enter"), [Bx, ex] = (0, Zx.useState)(void 0), [Xx, yx] = (0, Zx.useState)(!1), Dx = (0, Zx.useRef)(vx(xx, xx.gamePublished)), Jx = (0, Zx.useRef)(void 0), Qx = "Enter" === Cx, Kx = null !== (px = null === (gx = (0, cx.b)(qx).eligibility) ||  … [truncated]
- 
-       function Ox(xx, px) {
-         Tx((gx => ({
- ... (85 more removed lines; see GitHub link above)
+       return !(null === sP || !(0, fP.c)(sP.pack, PP)) && (sP = null, !0)
```

#### 68. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L1992-L1993` → after: `L807`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R807) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/131.js#L807) · [Before (L1992-L1993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/131.js#L1992-L1993)

```diff
-   },
-   6974: () => {}
+   }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/132.js` (0b7cto.2022fe5f → i61msn.7a9e44af)

- **File**: `bundles/bloxd.io/chunks/js/132.js` (36 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f)

#### 1. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/132.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/132.js#L4)

```diff
-   39658: (xx, px, gx) => {
+   6990: (PP, JP, RP) => {
```

#### 2. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L6` → after: `L6-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/132.js#L6-L8) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/132.js#L6)

```diff
-       c: () => fx
+       d: () => gP,
+       f: () => IP,
+       j: () => jP
```

#### 3. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L8` → after: `L10-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L10-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/132.js#L10-L12) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/132.js#L8)

```diff
-     var Zx = gx(1352),
+     RP(6995);
+     var AP = RP(1442),
+       fP = RP(1337),
```

#### 4. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L10-L12` → after: `L14-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L14-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/132.js#L14-L17) · [Before (L10-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/132.js#L10-L12)

```diff
-       Ux = gx(74),
-       bx = gx(6160),
-       Fx = gx(1526);
+       SP = RP(1673),
+       GP = (RP(71), RP(5937)),
+       lP = RP(1706),
+       wP = RP(1536);
```

#### 5. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L16-L17` → after: `L21-L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L21-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/132.js#L21-L26) · [Before (L16-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/132.js#L16-L17)

```diff
-         locked: px,
-         children: gx
+         children: JP,
+         label: RP,
+         className: fP,
+         circleInfoText: GP,
+         disabled: IP,
+         onLabelClick: gP
```

#### 6. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L19-L25` → after: `L28-L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR28) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L28-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/132.js#L28-L32) · [Before (L19-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/132.js#L19-L25)

```diff
-       const Zx = (0, Ux.useRef)(null),
-         fx = (0, bx.f)(Zx, "y");
-       return (0, Fx.jsx)("div", {
-         ref: Zx,
-         className: Px()("CreateCustomLobbyBody", {
-           CreateCustomLobbyBodyMoreAbove: fx.before,
-           CreateCustomLobbyBodyMoreBelow: fx.after
+       const {
+         t: jP
+       } = (0, AP.A)(), vP = (0, wP.jsxs)("div", {
+         className: sP()("Label", {
+           ClickableLabel: void 0 !== gP
```

#### 7. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L27-L28` → after: `L34-L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L34-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/132.js#L34-L50) · [Before (L27-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/132.js#L27-L28)

```diff
-         "data-pad-ignore": px || void 0,
-         children: gx
+         onClick: gP,
+         children: [jP(RP), GP && (0, wP.jsx)(lP.b, {
+           name: "circle-info"
+         })]
+       });
+       return (0, wP.jsxs)("div", {
+         className: sP()("LabeledInput", {
+           [fP]: fP,
+           DisabledLabelInput: IP
+         }),
+         children: [GP && (0, wP.jsx)(SP.g, {
+           tooltipInner: (0, wP.jsx)("div", {
+             className: "LabeledInputTooltip",
+             children: jP(GP)
+           }),
+           children: vP
+ ... (1 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L51-L64` → after: `L55-L73`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR55) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L55-L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/132.js#L55-L73) · [Before (L51-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/132.js#L51-L64)

```diff
-       const px = {
-         requested: !1,
-         closed: !1
-       };
-       Fx.NotificationProvider.showCustomPopup({
-         body: gx => (0, Nx.jsx)(Ix, {
-           flow: px,
-           close: gx,
-           ...xx
-         }),
-         middleScreenPopupClassName: "CreateCustomLobbyPopup",
-         onClose: () => {
-           px.closed = !0, px.requested || (0, wx.m)("none")
-         }
+       let {
+         checked: JP,
+         setChecked: RP,
+         disabled: AP = !1
+       } = PP;
+       return (0, wP.jsx)("div", {
+         className: "OtherInput ClickableOtherInput",
+         "data-pad-focusable": !0,
+         "aria-disabled": AP || void 0,
+         onClick: PP => {
+           AP || RP(!JP)
+         },
+         children: (0, wP.jsx)(GP.b, {
+           checked: JP,
+           onChange: PP => {
+             RP(PP.target.checked)
+ ... (3 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L70-L75` → after: `L79-L81`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR79) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L79-L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/132.js#L79-L81) · [Before (L70-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/132.js#L70-L75)

```diff
-         flow: px,
-         close: gx,
-         onCreating: Fx,
-         onCreated: lx,
-         onFailedClosed: Ix,
-         join: cx
+         checked: JP,
+         setChecked: RP,
+         disabled: AP
```

#### 10. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L77-L166` → after: `L83-L97`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR83) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L83-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/132.js#L83-L97) · [Before (L77-L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/132.js#L77-L166)

```diff
-       const {
-         t: vx
-       } = (0, bx.D)(), [dx, Yx] = (0, Px.useState)(Zx.B), [qx, hx] = (0, Px.useState)(!1), [nx, ox] = (0, Px.useState)(""), Lx = (0, sx.c)();
-       (0, Px.useEffect)((() => {
-         (0, wx.t)()
-       }), []);
-       const Tx = xx => ({
-         isEnabled: () => dx.plugins[xx],
-         pT: px => {
-           (0, wx.p)({
-             plugin: xx,
-             enabled: px
-           }), Yx({
-             ...dx,
-             plugins: {
-               ...dx.plugins,
- ... (74 more removed lines; see GitHub link above)
+       return (0, wP.jsx)("div", {
+         className: sP()("SwitchContainer", {
+           SwitchContainerDisabled: AP
+         }),
+         onClick: () => {
+           AP || RP(!JP)
+         },
+         children: (0, wP.jsx)(GP.b, {
+           className: "SwitchCheckbox",
+           checked: JP,
+           onChange: PP => {
+             RP(PP.target.checked)
+           },
+           disabled: !!AP
+         })
```

#### 11. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L170` → after: `L101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/132.js#L101) · [Before (L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/132.js#L170)

```diff
-   6980: (xx, px, gx) => {
+   7003: (PP, JP, RP) => {
```

#### 12. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L174` → after: `L105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/132.js#L105) · [Before (L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/132.js#L174)

```diff
-     var Zx = gx(1352),
+     var AP = RP(1337),
```

#### 13. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L176-L179` → after: `L107-L110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L107-L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/132.js#L107-L110) · [Before (L176-L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/132.js#L176-L179)

```diff
-       Ux = gx(6198),
-       bx = gx(1429),
-       Fx = gx(1526);
-     const fx = [...Ux.p, "tpRequests", "spawnProtection", "spawnReset", "smpMarketplace"];
+       sP = RP(6269),
+       SP = RP(1442),
+       GP = RP(1536);
+     const lP = [...sP.k, "tpRequests", "spawnProtection", "spawnReset", "smpMarketplace"];
```

#### 14. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L187` → after: `L118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/132.js#L118) · [Before (L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/132.js#L187)

```diff
-       } = (0, bx.D)(), zx = xx.advancedMode ? fx.map((px => [px, xx.callbacks[px]])) : Ux.p.map((px => [px, xx.callbacks[px]])), sx = (0, Fx.jsx)("div", {
+       } = (0, SP.A)(), wP = PP.advancedMode ? lP.map((JP => [JP, PP.callbacks[JP]])) : sP.k.map((JP => [JP, PP.callbacks[JP]])), gP = (0, GP.jsx)("div", {
```

#### 15. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L200` → after: `L131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/132.js#L131) · [Before (L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/132.js#L200)

```diff
-       return gx ? sx : (0, Fx.jsxs)("div", {
+       return RP ? gP : (0, GP.jsxs)("div", {
```

#### 16. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L214` → after: `L145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/132.js#L145) · [Before (L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/132.js#L214)

```diff
-           pT: Zx
+           lD: AP
```

#### 17. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L220` → after: `L151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/132.js#L151) · [Before (L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/132.js#L220)

```diff
-       } = (0, bx.D)(), zx = gx();
+       } = (0, SP.A)(), wP = RP();
```

#### 18. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L234` → after: `L165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/132.js#L165) · [Before (L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/132.js#L234)

```diff
-             src: `/textures/games/classic/customGames/${px}.png`,
+             src: `/textures/games/classic/customGames/${JP}.png`,
```

#### 19. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L271` → after: `L202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/132.js#L202) · [Before (L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/132.js#L271)

```diff
-   39654: (xx, px, gx) => {
+   7024: (PP, JP, RP) => {
```

#### 20. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L273-L274` → after: `L204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/132.js#L204) · [Before (L273-L274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/132.js#L273-L274)

```diff
-       b: () => zx,
-       e: () => kx
+       b: () => wP
```

#### 21. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L276-L277` → after: `L206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/132.js#L206) · [Before (L276-L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/132.js#L276-L277)

```diff
-     gx(74);
-     var Zx = gx(1352),
+     var AP = RP(1337),
```

#### 22. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L279-L282` → after: `L208-L210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L208-L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/132.js#L208-L210) · [Before (L279-L282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/132.js#L279-L282)

```diff
-       Ux = gx(6198),
-       bx = gx(475),
-       Fx = gx(1429),
-       fx = gx(1526);
+       sP = RP(1442),
+       SP = RP(1706),
+       GP = RP(1536);
```

#### 23. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L286-L289` → after: `L214-L300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L214-L300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/132.js#L214-L300) · [Before (L286-L289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/132.js#L286-L289)

```diff
-         value: px,
-         onChange: gx,
-         showAll: Zx,
-         disabled: zx = !1
+         textKey: JP,
+         allowed: RP
+       } = PP;
+       const {
+         t: AP
+       } = (0, sP.A)();
+       return (0, GP.jsxs)("li", {
+         className: fP()("PolicyListItem", RP ? "Allowed" : "NotAllowed"),
+         children: [(0, GP.jsx)(SP.b, {
+           name: RP ? "check" : "x"
+         }), (0, GP.jsx)("span", {
+           children: AP(JP)
+         })]
+       })
+     }
+ 
+ ... (71 more added lines; see GitHub link above)
```

#### 24. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L293` → after: `L349-L404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR349) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L349-L404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/132.js#L349-L404) · [Before (L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/132.js#L293)

```diff
-       } = (0, Fx.D)();
+       } = (0, lP.A)(), [JP, RP] = (0, AP.useState)(!1);
+       return (0, zP.jsxs)(zP.Fragment, {
+         children: [(0, zP.jsxs)(jP.O, {
+           className: "PublishingPolicyLink",
+           onClick: () => {
+             RP(!0)
+           },
+           children: [(0, zP.jsx)(IP.b, {
+             name: "shield-halved"
+           }), " ", PP("worldBuilder:publishingPolicy")]
+         }), JP && (0, zP.jsx)(pP, {
+           close: () => {
+             RP(!1)
+           },
+           body: (0, zP.jsx)(gP.j, {
+             className: "PublishingPolicyPopup",
+ ... (40 more added lines; see GitHub link above)
```

#### 25. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L295-L296` → after: `L406-L407`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR406) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L406-L407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/132.js#L406-L407) · [Before (L295-L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/132.js#L295-L296)

```diff
-         className: Px()("BloxdForm GamemodeForm", {
-           BasicOptions: !Zx
+         className: vP()("ManageCard", {
+           ManageCardDisabled: AP
```

#### 26. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L299-L300` → after: `L440-L468`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L440-L468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/132.js#L440-L468) · [Before (L299-L300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/132.js#L299-L300)

```diff
-           className: "SectionTitle",
-           children: kx("classic:defaultGamemode")
+           className: "ManageStackedFieldLabel",
+           children: JP
+         }), AP, RP && (0, ZP.jsx)("div", {
+           className: "ManageStackedFieldCaption",
+           children: RP
+         })]
+       })
+     }
+ 
+     function TP(PP) {
+       let {
+         label: JP,
+         caption: RP,
+         disabled: AP,
+         children: fP
+       } = PP;
+ ... (13 more added lines; see GitHub link above)
```

#### 27. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L302-L307` → after: `L470-L649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR470) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L470-L649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/132.js#L470-L649) · [Before (L302-L307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/132.js#L302-L307)

```diff
-           className: "SectionBody",
-           children: Ux.J.map((xx => Zx || (0, Ux.D)(xx) ? (0, fx.jsx)("button", {
-             type: "button",
-             className: Px()("WorldGamemode", {
-               Selected: px === xx
-             }),
+           className: "ManageFieldControl",
+           children: fP
+         })]
+       })
+     }
+ 
+     function hP(PP) {
+       var JP, RP;
+       let {
+         schematicData: AP,
+         updateSchematicData: fP,
+         publishFormEnabled: sP,
+         formEnabled: SP
+       } = PP;
+       const {
+         t: lP
+ ... (164 more added lines; see GitHub link above)
```

#### 28. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L309-L316` → after: `L651-L653`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR651) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L651-L653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/132.js#L651-L653) · [Before (L309-L316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/132.js#L309-L316)

```diff
-             onClick: () => {
-               gx(xx)
-             },
-             style: {
-               "--background-image": `url(${bx.n[xx]})`
-             },
-             children: bx.m[xx]
-           }, xx) : null))
+             advancedMode: !0,
+             hideWrapper: !0
+           })
```

#### 29. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L323-L328` → after: `L711-L862`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR711) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L711-L862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/132.js#L711-L862) · [Before (L323-L328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/132.js#L323-L328)

```diff
-         mapTypes: px,
-         value: gx,
-         onChange: Zx,
-         showAll: zx,
-         disabled: kx = !1,
-         children: sx
+         schematicId: RP,
+         hasReadUploadPolicy: fP,
+         onPolicyValidationError: lP,
+         onThumbnailReady: wP
+       } = PP;
+       const {
+         t: jP
+       } = (0, GP.A)(), [yP, zP] = (0, AP.useState)(null), [pP, xP] = (0, AP.useState)(""), [LP, HP] = (0, AP.useState)(""), [nP, DP] = (0, AP.useState)(!0), [TP, hP] = (0, AP.useState)(!1), aP = (0, AP.useRef)(!1), [YP, iP] = (0, AP.useState)(null), [WP, mP] = (0, AP.useState)(!1 … [truncated]
+         getRootProps: NP,
+         getInputProps: cP,
+         isDragActive: FP
+       } = (0, rP.b)({
+         accept: {
+           "image/*": [".png", ".jpg", ".jpeg", ".webp", ".gif", ".bmp"]
+         },
+         multiple: !1,
+ ... (136 more added lines; see GitHub link above)
```

#### 30. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L332` → after: `L866-L897`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR866) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L866-L897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/132.js#L866-L897) · [Before (L332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/132.js#L332)

```diff
-       } = (0, Fx.D)();
+       } = (0, GP.A)(), {
+         userContext: wP
+       } = (0, mP.e)(), [jP, yP] = (0, AP.useState)(!1), [zP, pP] = (0, AP.useState)(!1), [xP, LP] = (0, AP.useState)(!1), HP = (0, AP.useRef)(), {
+         loading: nP,
+         eligibility: DP
+       } = (0, oP.c)(), TP = (0, oP.f)();
+       (0, AP.useEffect)((() => () => {
+         clearTimeout(HP.current)
+       }), []);
+       const hP = [];
+       wP.isLoggedIn() || hP.push(SP("thumbnail:mustBeLoggedInToUpload")), RP >= gP.bb && hP.push(SP("thumbnail:thumbnailLimitReachedPleaseDelete", {
+         max: gP.bb
+       }));
+       const aP = null === DP || void 0 === DP ? void 0 : DP.thumbnailUploadWait;
+       if (aP && hP.push(TP("accountAge" === aP.reason ? "thumbnail:accountTooNewUntil" : "thumbnail:uploadCooldownUntil", aP.until)), !jP && hP.length > 0) return (0, ZP.jsxs)("div", {
+         className: "ThumbnailUploaderInner",
+ ... (16 more added lines; see GitHub link above)
```

#### 31. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L334-L335` → after: `L899-L900`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR899) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L899-L900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/132.js#L899-L900) · [Before (L334-L335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/132.js#L334-L335)

```diff
-         className: Px()("BloxdForm MapTypeForm", {
-           BasicOptions: !zx
+         className: vP()("ThumbnailUploaderInner", {
+           ThumbnailUploaderSuccess: jP
```

#### 32. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L338-L339` → after: `L975-L986`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR975) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L975-L986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/132.js#L975-L986) · [Before (L338-L339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/132.js#L338-L339)

```diff
-           className: "SectionTitle",
-           children: ax("customLobby:mapType")
+           className: "ThumbnailDeleteConfirmTitle",
+           children: fP("thumbnail:deleteThumbnail")
+         }), (0, ZP.jsxs)("div", {
+           className: "ThumbnailDeleteConfirmImageContainer",
+           children: [null !== JP && (0, ZP.jsx)("img", {
+             className: "ThumbnailDeleteConfirmImage",
+             src: JP,
+             alt: RP
+           }), (0, ZP.jsx)("div", {
+             className: "ThumbnailGridItemLabel",
+             children: RP
+           })]
```

#### 33. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L342-L345` → after: `L1226-L1402`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR1226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L1226-L1402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/132.js#L1226-L1402) · [Before (L342-L345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/132.js#L342-L345)

```diff
-           children: px.map((xx => zx || (0, Ux.E)(xx) ? (0, fx.jsx)("button", {
-             type: "button",
-             className: Px()("MapType", {
-               Selected: gx === xx
+           children: [nP.length > 0 && (0, ZP.jsx)(tP, {
+             rejectedThumbnails: nP,
+             isAcknowledging: aP,
+             onAcknowledge: async function() {
+               YP(!0);
+               const PP = await Promise.allSettled(nP.map((PP => {
+                 let {
+                   thumbnail: JP
+                 } = PP;
+                 return iP.e.deleteSchematicThumbnail(zP, uP(JP))
+               })));
+               if (!xP.current) return;
+               YP(!1);
+               const JP = PP.filter((PP => "rejected" === PP.status));
+               JP.length > 0 && (console.error("Failed to acknowledge some thumbnail rejections:", JP), KP({
+                 text: yP("thumbnail:failedToHideRejections"),
+ ... (161 more added lines; see GitHub link above)
```

#### 34. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L349-L352` → after: `L1405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR1405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L1405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/132.js#L1405) · [Before (L349-L352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/132.js#L349-L352)

```diff
-               Zx(xx)
-             },
-             style: {
-               "--background-image": `url(${bx.j[xx]})`
+               pP && (wP(null), RP(null), gP(null))
```

#### 35. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L354-L356` → after: `L1407-L1423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR1407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L1407-L1423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/132.js#L1407-L1423) · [Before (L354-L356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/132.js#L354-L356)

```diff
-             children: bx.g[xx]
-           }, xx) : null))
-         }), sx]
+             children: (0, ZP.jsx)("div", {
+               className: "TexturePackName",
+               children: "No Override"
+             })
+           }), Object.values(JJ.o).map((PP => (0, ZP.jsx)(AJ.g, {
+             id: PP,
+             isSelected: PP === lP,
+             setSelected: LP,
+             disabled: !pP
+           }, PP)))]
+         }), lP === JJ.o.CUSTOM && (0, ZP.jsx)(fJ.d, {
+           folderName: IP,
+           onTexturePackUpdated: LP,
+           disabled: !pP,
+           maxFileSizeMb: 25,
+           packOwner: "customGame"
+ ... (1 more added lines; see GitHub link above)
```

#### 36. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L360-L361` → after: `L1993`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR1993) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L1993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/132.js#L1993) · [Before (L360-L361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/132.js#L360-L361)

```diff
-   6974: () => {},
-   39648: () => {}
+   6995: () => {}
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/133.js` (0b7cto.2022fe5f → i61msn.7a9e44af)

- **File**: `bundles/bloxd.io/chunks/js/133.js` (38 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934)

#### 1. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/133.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/133.js#L4)

```diff
-   39658: (xx, px, gx) => {
+   39887: (PP, JP, RP) => {
```

#### 2. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L8` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/133.js#L8) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/133.js#L8)

```diff
-     var Zx = gx(1352),
+     var AP = RP(1337),
```

#### 3. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L10-L12` → after: `L10-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L10-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/133.js#L10-L12) · [Before (L10-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/133.js#L10-L12)

```diff
-       Ux = gx(74),
-       bx = gx(6160),
-       Fx = gx(1526);
+       sP = RP(71),
+       SP = RP(6228),
+       GP = RP(1536);
```

#### 4. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L20` → after: `L20`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/133.js#L20) · [Before (L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/133.js#L20)

```diff
-         fx = (0, bx.f)(Zx, "y");
+         lP = (0, SP.g)(AP, "y");
```

#### 5. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L32` → after: `L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/133.js#L32) · [Before (L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/133.js#L32)

```diff
-   39880: (xx, px, gx) => {
+   40127: (PP, JP, RP) => {
```

#### 6. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L34` → after: `L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/133.js#L34) · [Before (L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/133.js#L34)

```diff
-       showFirstWorldSetupPopup: () => Ix
+       showFirstWorldSetupV2Popup: () => zP
```

#### 7. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L36-L49` → after: `L36-L48`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L36-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/133.js#L36-L48) · [Before (L36-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/133.js#L36-L49)

```diff
-     gx(6974), gx(39648);
-     var Zx = gx(6198),
-       Px = gx(74),
-       Ux = gx(6167),
-       bx = gx(1429),
-       Fx = gx(1648),
-       fx = gx(39658),
-       zx = gx(1693),
-       kx = gx(6980),
-       sx = gx(1770),
-       ax = gx(2725),
-       wx = gx(39654),
-       Nx = gx(6192),
-       lx = gx(1526);
+     RP(6995), RP(39876);
+     var AP = RP(6269),
+       fP = RP(71),
+       sP = RP(6233),
+       SP = RP(1442),
+       GP = RP(1658),
+       lP = RP(39887),
+       wP = RP(7003),
+       IP = RP(1784),
+       gP = RP(2753),
+       jP = RP(39885),
+       vP = RP(6264),
+       yP = RP(1536);
```

#### 8. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L54-L55` → after: `L53`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R53) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/133.js#L53) · [Before (L54-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/133.js#L54-L55)

```diff
-         closed: !1,
-         requestClose: () => {}
+         closed: !1
```

#### 9. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L72` → after: `L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R63) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/133.js#L63) · [Before (L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/133.js#L72)

```diff
-           px.closed = !0, px.requested || (0, Nx.m)("none")
+           JP.closed = !0, JP.requested || (0, vP.o)("none")
```

#### 10. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L88` → after: `L79`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R79) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/133.js#L79) · [Before (L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/133.js#L88)

```diff
-       } = (0, bx.D)(), [Yx, qx] = (0, Px.useState)(Zx.B), [hx, nx] = (0, Px.useState)(!1), [ox, Lx] = (0, Px.useState)(!1), [Tx, Cx] = (0, Px.useState)(""), Hx = (0, Px.useRef)(performance.now()), Bx = (0, ax.c)();
+       } = (0, SP.A)(), [HP, ZP] = (0, fP.useState)(AP.t), [nP, DP] = (0, fP.useState)(!1), [TP, hP] = (0, fP.useState)(""), aP = (0, gP.d)();
```

#### 11. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L90` → after: `L81`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R81) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/133.js#L81) · [Before (L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/133.js#L90)

```diff
-         (0, Nx.t)()
+         (0, vP.v)()
```

#### 12. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L92-L121` → after: `L83-L95`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R83) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L83-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/133.js#L83-L95) · [Before (L92-L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/133.js#L92-L121)

```diff
-       const ex = () => (performance.now() - Hx.current) / 1e3,
-         Xx = xx => ({
-           isEnabled: () => Yx.plugins[xx],
-           pT: px => {
-             (0, Nx.p)({
-               plugin: xx,
-               enabled: px
-             }), qx({
-               ...Yx,
-               plugins: {
-                 ...Yx.plugins,
-                 [xx]: px
-               }
-             })
-           }
-         }),
- ... (14 more removed lines; see GitHub link above)
+       const YP = PP => ({
+         isEnabled: () => HP.plugins[PP],
+         lD: JP => {
+           (0, vP.r)({
+             plugin: PP,
+             enabled: JP
+           }), ZP({
+             ...HP,
+             plugins: {
+               ...HP.plugins,
+               [PP]: JP
+             }
+           })
```

#### 13. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L123-L124` → after: `L97`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R97) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/133.js#L97) · [Before (L123-L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/133.js#L123-L124)

```diff
-       }));
-       const Dx = (0, Nx.g)(Yx, dx);
+       });
```

#### 14. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L126` → after: `L99`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R99) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L99)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/133.js#L99) · [Before (L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/133.js#L126)

```diff
-         className: "CreateCustomLobby FirstWorldSetup",
+         className: "CreateCustomLobby",
```

#### 15. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L133-L161` → after: `L106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/133.js#L106) · [Before (L133-L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/133.js#L133-L161)

```diff
-         }), (0, lx.jsxs)("div", {
-           className: "FirstWorldSetupLead",
-           children: [(0, lx.jsx)("div", {
-             className: "FirstWorldSetupSummary",
-             children: Dx
-           }), (0, lx.jsx)(sx.p, {
-             className: "FirstWorldSetupPlay",
-             padDefaultFocus: !0,
-             loading: ox,
-             onClick: () => {
-               yx("play")
-             },
-             children: dx("general:play")
-           }), Tx && (0, lx.jsx)("div", {
-             className: "CreateCustomLobbyError AnimFadeInScaleUp",
-             children: Tx
- ... (13 more removed lines; see GitHub link above)
+         }), (0, yP.jsx)(lP.c, {
```

#### 16. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L165` → after: `L110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/133.js#L110) · [Before (L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/133.js#L165)

```diff
-             children: [(0, lx.jsx)(wx.b, {
+             children: [(0, yP.jsx)(jP.d, {
```

#### 17. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L168` → after: `L113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/133.js#L113) · [Before (L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/133.js#L168)

```diff
-                 (0, Zx.D)(xx) && xx !== Yx.defaultGamemode && ((0, Nx.p)({
+                 (0, AP.w)(PP) && PP !== HP.defaultGamemode && ((0, vP.r)({
```

#### 18. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L178` → after: `L123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/133.js#L123) · [Before (L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/133.js#L178)

```diff
-               mapTypes: Zx.l,
+               mapTypes: AP.j,
```

#### 19. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L181` → after: `L126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/133.js#L126) · [Before (L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/133.js#L181)

```diff
-                 (0, Zx.E)(xx) && xx !== Yx.mapType && ((0, Nx.p)({
+                 (0, AP.z)(PP) && PP !== HP.mapType && ((0, vP.r)({
```

#### 20. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L204` → after: `L170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/133.js#L170) · [Before (L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/133.js#L204)

```diff
-   6980: (xx, px, gx) => {
+   7003: (PP, JP, RP) => {
```

#### 21. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L208` → after: `L174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/133.js#L174) · [Before (L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/133.js#L208)

```diff
-     var Zx = gx(1352),
+     var AP = RP(1337),
```

#### 22. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L210-L213` → after: `L176-L179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L176-L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/133.js#L176-L179) · [Before (L210-L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/133.js#L210-L213)

```diff
-       Ux = gx(6198),
-       bx = gx(1429),
-       Fx = gx(1526);
-     const fx = [...Ux.p, "tpRequests", "spawnProtection", "spawnReset", "smpMarketplace"];
+       sP = RP(6269),
+       SP = RP(1442),
+       GP = RP(1536);
+     const lP = [...sP.k, "tpRequests", "spawnProtection", "spawnReset", "smpMarketplace"];
```

#### 23. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L221` → after: `L187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/133.js#L187) · [Before (L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/133.js#L221)

```diff
-       } = (0, bx.D)(), zx = xx.advancedMode ? fx.map((px => [px, xx.callbacks[px]])) : Ux.p.map((px => [px, xx.callbacks[px]])), sx = (0, Fx.jsx)("div", {
+       } = (0, SP.A)(), wP = PP.advancedMode ? lP.map((JP => [JP, PP.callbacks[JP]])) : sP.k.map((JP => [JP, PP.callbacks[JP]])), gP = (0, GP.jsx)("div", {
```

#### 24. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L234` → after: `L200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/133.js#L200) · [Before (L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/133.js#L234)

```diff
-       return gx ? sx : (0, Fx.jsxs)("div", {
+       return RP ? gP : (0, GP.jsxs)("div", {
```

#### 25. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L248` → after: `L214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/133.js#L214) · [Before (L248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/133.js#L248)

```diff
-           pT: Zx
+           lD: AP
```

#### 26. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L254` → after: `L220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/133.js#L220) · [Before (L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/133.js#L254)

```diff
-       } = (0, bx.D)(), zx = gx();
+       } = (0, SP.A)(), wP = RP();
```

#### 27. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L268` → after: `L234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/133.js#L234) · [Before (L268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/133.js#L268)

```diff
-             src: `/textures/games/classic/customGames/${px}.png`,
+             src: `/textures/games/classic/customGames/${JP}.png`,
```

#### 28. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L305` → after: `L271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/133.js#L271) · [Before (L305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/133.js#L305)

```diff
-   39654: (xx, px, gx) => {
+   39885: (PP, JP, RP) => {
```

#### 29. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L307` → after: `L273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/133.js#L273) · [Before (L307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/133.js#L307)

```diff
-       b: () => zx,
+       d: () => wP,
```

#### 30. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L310-L311` → after: `L276-L277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L276-L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/133.js#L276-L277) · [Before (L310-L311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/133.js#L310-L311)

```diff
-     gx(74);
-     var Zx = gx(1352),
+     RP(71);
+     var AP = RP(1337),
```

#### 31. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L313-L316` → after: `L279-L282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L279-L282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/133.js#L279-L282) · [Before (L313-L316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/133.js#L313-L316)

```diff
-       Ux = gx(6198),
-       bx = gx(475),
-       Fx = gx(1429),
-       fx = gx(1526);
+       sP = RP(6269),
+       SP = RP(445),
+       GP = RP(1442),
+       lP = RP(1536);
```

#### 32. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L327` → after: `L293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R293) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/133.js#L293) · [Before (L327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/133.js#L327)

```diff
-       } = (0, Fx.D)();
+       } = (0, GP.A)();
```

#### 33. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L337` → after: `L303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/133.js#L303) · [Before (L337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/133.js#L337)

```diff
-           children: Ux.J.map((xx => Zx || (0, Ux.D)(xx) ? (0, fx.jsx)("button", {
+           children: sP.E.map((PP => AP || (0, sP.w)(PP) ? (0, lP.jsx)("button", {
```

#### 34. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L347-L349` → after: `L313-L315`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L313-L315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/133.js#L313-L315) · [Before (L347-L349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/133.js#L347-L349)

```diff
-               "--background-image": `url(${bx.n[xx]})`
-             },
-             children: bx.m[xx]
+               "--background-image": `url(${SP.z[PP]})`
+             },
+             children: SP.w[PP]
```

#### 35. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L366` → after: `L332`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/133.js#L332) · [Before (L366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/133.js#L366)

```diff
-       } = (0, Fx.D)();
+       } = (0, GP.A)();
```

#### 36. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L376` → after: `L342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/133.js#L342) · [Before (L376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/133.js#L376)

```diff
-           children: px.map((xx => zx || (0, Ux.E)(xx) ? (0, fx.jsx)("button", {
+           children: JP.map((PP => wP || (0, sP.z)(PP) ? (0, lP.jsx)("button", {
```

#### 37. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L386-L388` → after: `L352-L354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L352-L354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/133.js#L352-L354) · [Before (L386-L388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/133.js#L386-L388)

```diff
-               "--background-image": `url(${bx.j[xx]})`
-             },
-             children: bx.g[xx]
+               "--background-image": `url(${SP.p[PP]})`
+             },
+             children: SP.l[PP]
```

#### 38. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L394-L395` → after: `L360-L361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L360-L361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/133.js#L360-L361) · [Before (L394-L395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/133.js#L394-L395)

```diff
-   6974: () => {},
-   39648: () => {}
+   6995: () => {},
+   39876: () => {}
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/134.js` (0b7cto.2022fe5f → i61msn.7a9e44af)

- **File**: `bundles/bloxd.io/chunks/js/134.js` (18 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789)

#### 1. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L4-L19` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/134.js#L4) · [Before (L4-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/134.js#L4-L19)

```diff
-   7031: (xx, px) => {
-     px.b = function(xx, px) {
-       if (xx && px) {
-         var gx = Array.isArray(px) ? px : px.split(","),
-           Zx = xx.name || "",
-           Px = (xx.type || "").toLowerCase(),
-           Ux = Px.replace(/\/.*$/, "");
-         return gx.some((function(xx) {
-           var px = xx.trim().toLowerCase();
-           return "." === px.charAt(0) ? Zx.toLowerCase().endsWith(px) : px.endsWith("/*") ? Ux === px.replace(/\/.*$/, "") : Px === px
-         }))
-       }
-       return !0
-     }
-   },
-   7013: (xx, px, gx) => {
+   39887: (PP, JP, RP) => {
```

#### 2. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L21` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/134.js#L6) · [Before (L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/134.js#L21)

```diff
-       d: () => wp
+       c: () => lP
```

#### 3. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L23-L270` → after: `L8-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L8-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/134.js#L8-L12) · [Before (L23-L270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/134.js#L23-L270)

```diff
-     var Zx = gx(74),
-       Px = gx(7019),
-       Ux = gx.n(Px);
- 
-     function bx(xx, px, gx, Zx) {
-       return new(gx || (gx = Promise))((function(Px, Ux) {
-         function bx(xx) {
-           try {
-             fx(Zx.next(xx))
-           } catch (px) {
-             Ux(px)
-           }
-         }
- 
-         function Fx(xx) {
-           try {
- ... (232 more removed lines; see GitHub link above)
+     var AP = RP(1337),
+       fP = RP.n(AP),
+       sP = RP(71),
+       SP = RP(6228),
+       GP = RP(1536);
```

#### 4. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L273` → after: `L15-L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L15-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/134.js#L15-L29) · [Before (L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/134.js#L273)

```diff
-       return "object" === typeof xx && null !== xx
+       let {
+         locked: JP,
+         children: RP
+       } = PP;
+       const AP = (0, sP.useRef)(null),
+         lP = (0, SP.g)(AP, "y");
+       return (0, GP.jsx)("div", {
+         ref: AP,
+         className: fP()("CreateCustomLobbyBody", {
+           CreateCustomLobbyBodyMoreAbove: lP.before,
+           CreateCustomLobbyBodyMoreBelow: lP.after
+         }),
+         "data-pad-ignore": JP || void 0,
+         children: RP
+       })
```

#### 5. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L277-L279` → after: `L52-L74`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R52) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L52-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/134.js#L52-L74) · [Before (L277-L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/134.js#L277-L279)

```diff
-       return vx(xx.target.files).map((function(xx) {
-         return sx(xx)
-       }))
+       const JP = {
+         requested: !1,
+         closed: !1,
+         requestClose: () => {}
+       };
+       GP.NotificationProvider.showCustomPopup({
+         body: RP => (0, zP.jsx)(xP, {
+           flow: JP,
+           close: RP,
+           ...PP
+         }),
+         middleScreenPopupClassName: "CreateCustomLobbyPopup",
+         ignoreBackgroundPress: !0,
+         onExitButton: () => {
+           JP.requestClose("x")
+         },
+ ... (7 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L283-L313` → after: `L78-L105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R78) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L78-L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/134.js#L78-L105) · [Before (L283-L313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/134.js#L283-L313)

```diff
-       return bx(this, void 0, void 0, (function() {
-         return Fx(this, (function(px) {
-           switch (px.label) {
-             case 0:
-               return [4, Promise.all(xx.map((function(xx) {
-                 return xx.getFile()
-               })))];
-             case 1:
-               return [2, px.sent().map((function(xx) {
-                 return sx(xx)
-               }))]
-           }
-         }))
-       }))
-     }
- 
- ... (15 more removed lines; see GitHub link above)
+       let {
+         flow: JP,
+         close: RP,
+         onCreating: GP,
+         onCreated: pP,
+         onFailedClosed: xP,
+         join: LP
+       } = PP;
+       const {
+         t: HP
+       } = (0, SP.A)(), [ZP, nP] = (0, fP.useState)(AP.t), [DP, TP] = (0, fP.useState)(!1), [hP, aP] = (0, fP.useState)(!1), [YP, iP] = (0, fP.useState)(""), WP = (0, fP.useRef)(performance.now()), mP = (0, jP.d)();
+       (0, fP.useEffect)((() => {
+         (0, yP.v)()
+       }), []);
+       const OP = () => (performance.now() - WP.current) / 1e3,
+         rP = PP => ({
+ ... (12 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L315-L391` → after: `L107-L115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L107-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/134.js#L107-L115) · [Before (L315-L391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/134.js#L315-L391)

```diff
-         }))
-       }))
-     }
- 
-     function cx(xx) {
-       return xx.filter((function(xx) {
-         return -1 === ax.indexOf(xx.name)
-       }))
-     }
- 
-     function vx(xx) {
-       if (null === xx) return [];
-       for (var px = [], gx = 0; gx < xx.length; gx++) {
-         var Zx = xx[gx];
-         px.push(Zx)
-       }
- ... (61 more removed lines; see GitHub link above)
+         }),
+         XP = PP => {
+           (0, yP.i)(PP, OP()), JP.requested = !0, aP(!0), GP(!0), iP(""), (0, yP.t)(ZP), sP.e.createPersonalWorld(ZP).then((PP => {
+             GP(!1);
+             const AP = pP(PP);
+             !JP.closed && mP.current ? (RP(), LP(PP)) : AP || (0, yP.o)("jg")
+           }), (PP => {
+             if (console.error("Failed to create personal world:", PP), GP(!1), JP.requested = !1, JP.closed || !mP.current) return (0, yP.o)("none"), void xP(PP);
+             iP(PP.message), aP(!1)
```

#### 8. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L393-L394` → after: `L117-L201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L117-L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/134.js#L117-L201) · [Before (L393-L394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/134.js#L393-L394)

```diff
-         }()
-       }))
+         };
+       (0, fP.useLayoutEffect)((() => {
+         JP.requestClose = PP => {
+           if (JP.requested || YP) return (0, yP.i)(PP, OP()), void RP();
+           XP(PP)
+         }
+       }));
+       const oP = (0, yP.g)(ZP, HP);
+       return (0, zP.jsxs)("div", {
+         className: "CreateCustomLobby FirstWorldSetup",
+         children: [(0, zP.jsx)("div", {
+           className: "CreateCustomLobbyTitleContainer",
+           children: (0, zP.jsx)("div", {
+             className: "CreateCustomLobbyTitle",
+             children: HP("homePage:myWorld")
+           })
+ ... (69 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L398-L407` → after: `L216-L231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L216-L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/134.js#L216-L231) · [Before (L398-L407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/134.js#L398-L407)

```diff
-       return bx(this, void 0, void 0, (function() {
-         return Fx(this, (function(px) {
-           return [2, new Promise((function(px, gx) {
-             xx.file((function(gx) {
-               var Zx = sx(gx, xx.fullPath);
-               px(Zx)
-             }), (function(xx) {
-               gx(xx)
-             }))
-           }))]
+       const {
+         disabled: JP,
+         hideWrapper: RP
+       } = PP, {
+         t: AP
+       } = (0, SP.A)(), wP = PP.advancedMode ? lP.map((JP => [JP, PP.callbacks[JP]])) : sP.k.map((JP => [JP, PP.callbacks[JP]])), gP = (0, GP.jsx)("div", {
+         className: fP()("PluginsGrid", {
+           SectionBody: !RP
+         }),
+         children: wP.map((PP => {
+           let [RP, AP] = PP;
+           return (0, GP.jsx)(IP, {
+             plugin: RP,
+             callbacks: AP,
+             disabled: JP
+           }, RP)
```

#### 10. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L409-L431` → after: `L233-L240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L233-L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/134.js#L233-L240) · [Before (L409-L431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/134.js#L409-L431)

```diff
-       }))
-     }
-     var Lx = gx(7031);
- 
-     function Tx(xx) {
-       return function(xx) {
-         if (Array.isArray(xx)) return yx(xx)
-       }(xx) || function(xx) {
-         if ("undefined" !== typeof Symbol && null != xx[Symbol.iterator] || null != xx["@@iterator"]) return Array.from(xx)
-       }(xx) || Xx(xx) || function() {
-         throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
-       }()
-     }
- 
-     function Cx(xx, px) {
-       var gx = Object.keys(xx);
- ... (7 more removed lines; see GitHub link above)
+       });
+       return RP ? gP : (0, GP.jsxs)("div", {
+         className: "BloxdForm",
+         children: [(0, GP.jsx)("div", {
+           className: "SectionTitle",
+           children: AP("worldBuilder:pluginsSection")
+         }), gP]
+       })
```

#### 11. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L435-L492` → after: `L244-L284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L244-L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/134.js#L244-L284) · [Before (L435-L492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/134.js#L435-L492)

```diff
-       for (var px = 1; px < arguments.length; px++) {
-         var gx = null != arguments[px] ? arguments[px] : {};
-         px % 2 ? Cx(Object(gx), !0).forEach((function(px) {
-           Bx(xx, px, gx[px])
-         })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(xx, Object.getOwnPropertyDescriptors(gx)) : Cx(Object(gx)).forEach((function(px) {
-           Object.defineProperty(xx, px, Object.getOwnPropertyDescriptor(gx, px))
-         }))
-       }
-       return xx
-     }
- 
-     function Bx(xx, px, gx) {
-       return px in xx ? Object.defineProperty(xx, px, {
-         value: gx,
-         enumerable: !0,
-         configurable: !0,
- ... (42 more removed lines; see GitHub link above)
+       let {
+         plugin: JP,
+         callbacks: {
+           isEnabled: RP,
+           lD: AP
+         },
+         disabled: sP
+       } = PP;
+       const {
+         t: lP
+       } = (0, SP.A)(), wP = RP();
+       return (0, GP.jsxs)("div", {
+         className: fP()("PluginCard", {
+           PluginCardEnabled: wP,
+           PluginCardDisabledForm: sP
+         }),
+ ... (25 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L494-L516` → after: `L286-L293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L286-L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/134.js#L286-L293) · [Before (L494-L516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/134.js#L494-L516)

```diff
-     var Dx = "file-invalid-type",
-       Jx = "file-too-large",
-       Qx = "file-too-small",
-       Kx = "too-many-files",
-       Wx = function(xx) {
-         xx = Array.isArray(xx) && 1 === xx.length ? xx[0] : xx;
-         var px = Array.isArray(xx) ? "one of ".concat(xx.join(", ")) : xx;
-         return {
-           code: Dx,
-           message: "File type must be ".concat(px)
-         }
-       },
-       tx = function(xx) {
-         return {
-           code: Jx,
-           message: "File is larger than ".concat(xx, " ").concat(1 === xx ? "byte" : "bytes")
- ... (7 more removed lines; see GitHub link above)
+     const gP = {
+         fallDamage: "classic:enableFallDamage",
+         tpRequests: "classic:enableTpRequests",
+         spawnProtection: "classic:enableSpawnProtection",
+         spawnReset: "classic:enableSpawnReset",
+         smpMarketplace: "classic:enableSmpMarketplace",
+         survivalGuns: "classic:enableSurvivalGuns",
+         dayNight: "classic:enableDayNight"
```

#### 13. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L519-L563` → after: `L296-L302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L296-L302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/134.js#L296-L302) · [Before (L519-L563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/134.js#L519-L563)

```diff
-         code: Kx,
-         message: "Too many files"
-       };
- 
-     function Mx(xx, px) {
-       var gx = "application/x-moz-file" === xx.type || (0, Lx.b)(xx, px);
-       return [gx, gx ? null : Wx(px)]
-     }
- 
-     function Gx(xx, px, gx) {
-       if (Sx(xx.size))
-         if (Sx(px) && Sx(gx)) {
-           if (xx.size > gx) return [!1, tx(gx)];
-           if (xx.size < px) return [!1, Ox(px)]
-         } else {
-           if (Sx(px) && xx.size < px) return [!1, Ox(px)];
- ... (29 more removed lines; see GitHub link above)
+         fallDamage: "classic:enableFallDamageDescription",
+         tpRequests: "classic:enableTpRequestsDescription",
+         spawnProtection: "classic:enableSpawnProtectionDescription",
+         spawnReset: "classic:enableSpawnResetDescription",
+         smpMarketplace: "classic:enableSmpMarketplaceDescription",
+         survivalGuns: "classic:enableSurvivalGunsDescription",
+         dayNight: "classic:enableDayNightDescription"
```

#### 14. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L565-L577` → after: `L304-L316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L304-L316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/134.js#L304-L316) · [Before (L565-L577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/134.js#L565-L577)

```diff
-     }
- 
-     function Ex(xx) {
-       return "audio/*" === xx || "video/*" === xx || "image/*" === xx || "text/*" === xx || /\w+\/[-+.\w]+/g.test(xx)
-     }
- 
-     function jx(xx) {
-       return /^.*\.[\w]+$/.test(xx)
-     }
-     var Rx = ["children"],
-       Ax = ["open"],
-       xp = ["refKey", "role", "onKeyDown", "onFocus", "onBlur", "onClick", "onDragEnter", "onDragOver", "onDragLeave", "onDrop"],
-       pp = ["refKey", "onChange", "onClick"];
+   },
+   39885: (PP, JP, RP) => {
+     RP.d(JP, {
+       d: () => wP,
+       e: () => IP
+     });
+     RP(71);
+     var AP = RP(1337),
+       fP = RP.n(AP),
+       sP = RP(6269),
+       SP = RP(445),
+       GP = RP(1442),
+       lP = RP(1536);
```

#### 15. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L580-L637` → after: `L319-L352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L319-L352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/134.js#L319-L352) · [Before (L580-L637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/134.js#L580-L637)

```diff
-       return function(xx) {
-         if (Array.isArray(xx)) return Up(xx)
-       }(xx) || function(xx) {
-         if ("undefined" !== typeof Symbol && null != xx[Symbol.iterator] || null != xx["@@iterator"]) return Array.from(xx)
-       }(xx) || Pp(xx) || function() {
-         throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
-       }()
-     }
- 
-     function Zp(xx, px) {
-       return function(xx) {
-         if (Array.isArray(xx)) return xx
-       }(xx) || function(xx, px) {
-         var gx = null == xx ? null : "undefined" !== typeof Symbol && xx[Symbol.iterator] || xx["@@iterator"];
-         if (null == gx) return;
-         var Zx, Px, Ux = [],
- ... (42 more removed lines; see GitHub link above)
+       let {
+         value: JP,
+         onChange: RP,
+         showAll: AP,
+         disabled: wP = !1
+       } = PP;
+       const {
+         t: IP
+       } = (0, GP.A)();
+       return (0, lP.jsxs)("div", {
+         className: fP()("BloxdForm GamemodeForm", {
+           BasicOptions: !AP
+         }),
+         children: [(0, lP.jsx)("div", {
+           className: "SectionTitle",
+           children: IP("classic:defaultGamemode")
+ ... (18 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L641-L653` → after: `L356-L357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L356-L357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/134.js#L356-L357) · [Before (L641-L653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/134.js#L641-L653)

```diff
-       for (var px = 1; px < arguments.length; px++) {
-         var gx = null != arguments[px] ? arguments[px] : {};
-         px % 2 ? bp(Object(gx), !0).forEach((function(px) {
-           fp(xx, px, gx[px])
-         })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(xx, Object.getOwnPropertyDescriptors(gx)) : bp(Object(gx)).forEach((function(px) {
-           Object.defineProperty(xx, px, Object.getOwnPropertyDescriptor(gx, px))
-         }))
-       }
-       return xx
-     }
- 
-     function fp(xx, px, gx) {
-       return px in xx ? Object.defineProperty(xx, px, {
+       let {
+         mapTypes: JP,
```

#### 17. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L655-L1075` → after: `L359-L390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L359-L390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/134.js#L359-L390) · [Before (L655-L1075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/134.js#L655-L1075)

```diff
-         enumerable: !0,
-         configurable: !0,
-         writable: !0
-       }) : xx[px] = gx, xx
-     }
- 
-     function zp(xx, px) {
-       if (null == xx) return {};
-       var gx, Zx, Px = function(xx, px) {
-         if (null == xx) return {};
-         var gx, Zx, Px = {},
-           Ux = Object.keys(xx);
-         for (Zx = 0; Zx < Ux.length; Zx++) gx = Ux[Zx], px.indexOf(gx) >= 0 || (Px[gx] = xx[gx]);
-         return Px
-       }(xx, px);
-       if (Object.getOwnPropertySymbols) {
- ... (405 more removed lines; see GitHub link above)
+         onChange: AP,
+         showAll: wP,
+         disabled: IP = !1,
+         children: gP
+       } = PP;
+       const {
+         t: jP
+       } = (0, GP.A)();
+       return (0, lP.jsxs)("div", {
+         className: fP()("BloxdForm MapTypeForm", {
+           BasicOptions: !wP
+         }),
+         children: [(0, lP.jsx)("div", {
+           className: "SectionTitle",
+           children: jP("customLobby:mapType")
+         }), (0, lP.jsx)("div", {
+ ... (16 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L1078-L1116` → after: `L393-L395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L393-L395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/134.js#L393-L395) · [Before (L1078-L1116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/134.js#L1078-L1116)

```diff
- 
-     function Np(xx, px) {
-       switch (px.type) {
-         case "focus":
-           return Fp(Fp({}, xx), {}, {
-             rC: !0
-           });
-         case "blur":
-           return Fp(Fp({}, xx), {}, {
-             rC: !1
-           });
-         case "openDialog":
-           return Fp(Fp({}, ap), {}, {
-             isFileDialogActive: !0
-           });
-         case "closeDialog":
- ... (23 more removed lines; see GitHub link above)
+   },
+   6995: () => {},
+   39876: () => {}
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/135.js` (0b7cto.2022fe5f → i61msn.7a9e44af)

- **File**: `bundles/bloxd.io/chunks/js/135.js` (32 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13)

#### 1. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L4-L48` → after: `L4-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L4-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/135.js#L4-L14) · [Before (L4-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/135.js#L4-L48)

```diff
-   7050: (xx, px, gx) => {
-     function Zx(xx) {
-       return Zx = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(xx) {
-         return typeof xx
-       } : function(xx) {
-         return xx && "function" == typeof Symbol && xx.constructor === Symbol && xx !== Symbol.prototype ? "symbol" : typeof xx
-       }, Zx(xx)
-     }
-     Object.defineProperty(px, "__esModule", {
-       value: !0
-     }), px.default = void 0;
-     var Px = sx(gx(1352)),
-       Ux = function(xx, px) {
-         if (!px && xx && xx.__esModule) return xx;
-         if (null === xx || "object" !== Zx(xx) && "function" !== typeof xx) return {
-           default: xx
- ... (29 more removed lines; see GitHub link above)
+   7061: (PP, JP) => {
+     JP.b = function(PP, JP) {
+       if (PP && JP) {
+         var RP = Array.isArray(JP) ? JP : JP.split(","),
+           AP = PP.name || "",
+           fP = (PP.type || "").toLowerCase(),
+           sP = fP.replace(/\/.*$/, "");
+         return RP.some((function(PP) {
+           var JP = PP.trim().toLowerCase();
+           return "." === JP.charAt(0) ? AP.toLowerCase().endsWith(JP) : JP.endsWith("/*") ? sP === JP.replace(/\/.*$/, "") : fP === JP
+         }))
```

#### 2. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L52-L79` → after: `L27-L33`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L27-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/135.js#L27-L33) · [Before (L52-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/135.js#L52-L79)

```diff
-     function ax(xx, px) {
-       var gx = "undefined" !== typeof Symbol && xx[Symbol.iterator] || xx["@@iterator"];
-       if (!gx) {
-         if (Array.isArray(xx) || (gx = function(xx, px) {
-             if (!xx) return;
-             if ("string" === typeof xx) return wx(xx, px);
-             var gx = Object.prototype.toString.call(xx).slice(8, -1);
-             "Object" === gx && xx.constructor && (gx = xx.constructor.name);
-             if ("Map" === gx || "Set" === gx) return Array.from(xx);
-             if ("Arguments" === gx || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(gx)) return wx(xx, px)
-           }(xx)) || px && xx && "number" === typeof xx.length) {
-           gx && (xx = gx);
-           var Zx = 0,
-             Px = function() {};
-           return {
-             s: Px,
- ... (12 more removed lines; see GitHub link above)
+     function SP(PP, JP, RP, AP) {
+       return new(RP || (RP = Promise))((function(fP, sP) {
+         function SP(PP) {
+           try {
+             lP(AP.next(PP))
+           } catch (JP) {
+             sP(JP)
```

#### 3. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L82-L97` → after: `L36-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L36-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/135.js#L36-L37) · [Before (L82-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/135.js#L82-L97)

```diff
-         throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
-       }
-       var Ux, bx = !0,
-         Fx = !1;
-       return {
-         s: function() {
-           gx = gx.call(xx)
-         },
-         n: function() {
-           var xx = gx.next();
-           return bx = xx.done, xx
-         },
-         e: function(xx) {
-           Fx = !0, Ux = xx
-         },
-         f: function() {
+ 
+         function GP(PP) {
```

#### 4. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L99-L101` → after: `L39-L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R39) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L39-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/135.js#L39-L41) · [Before (L99-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/135.js#L99-L101)

```diff
-             bx || null == gx.return || gx.return()
-           } finally {
-             if (Fx) throw Ux
+             lP(AP.throw(PP))
+           } catch (JP) {
+             sP(JP)
```

#### 5. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L108-L109` → after: `L133-L150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L133-L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/135.js#L133-L150) · [Before (L108-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/135.js#L108-L109)

```diff
-       (null == px || px > xx.length) && (px = xx.length);
-       for (var gx = 0, Zx = new Array(px); gx < px; gx++) Zx[gx] = xx[gx];
+       var RP = "function" === typeof Symbol && PP[Symbol.iterator];
+       if (!RP) return PP;
+       var AP, fP, sP = RP.call(PP),
+         SP = [];
+       try {
+         for (;
+           (void 0 === JP || JP-- > 0) && !(AP = sP.next()).done;) SP.push(AP.value)
+       } catch (GP) {
+         fP = {
+           error: GP
+         }
+       } finally {
+         try {
+           AP && !AP.done && (RP = sP.return) && RP.call(sP)
+         } finally {
+           if (fP) throw fP.error
+ ... (2 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L114-L116` → after: `L245-L266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L245-L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/135.js#L245-L266) · [Before (L114-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/135.js#L114-L116)

```diff
-       for (var gx = 0; gx < px.length; gx++) {
-         var Zx = px[gx];
-         Zx.enumerable = Zx.enumerable || !1, Zx.configurable = !0, "value" in Zx && (Zx.writable = !0), Object.defineProperty(xx, Zx.key, Zx)
+       var RP = function(PP) {
+         var JP = PP.name;
+         if (JP && -1 !== JP.lastIndexOf(".") && !PP.type) {
+           var RP = JP.split(".").pop().toLowerCase(),
+             AP = IP.get(RP);
+           AP && Object.defineProperty(PP, "type", {
+             value: AP,
+             writable: !1,
+             configurable: !1,
+             enumerable: !0
+           })
+         }
+         return PP
+       }(PP);
+       if ("string" !== typeof RP.path) {
+         var AP = PP.webkitRelativePath;
+ ... (6 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L121-L123` → after: `L300-L316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L300-L316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/135.js#L300-L316) · [Before (L121-L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/135.js#L121-L123)

```diff
-       return lx = Object.setPrototypeOf || function(xx, px) {
-         return xx.__proto__ = px, xx
-       }, lx(xx, px)
+       return SP(this, void 0, void 0, (function() {
+         var RP;
+         return GP(this, (function(AP) {
+           switch (AP.label) {
+             case 0:
+               return PP.items ? (RP = LP(PP.items).filter((function(PP) {
+                 return "file" === PP.kind
+               })), "drop" !== JP ? [2, RP] : [4, Promise.all(RP.map(HP))]) : [3, 2];
+             case 1:
+               return [2, xP(ZP(AP.sent()))];
+             case 2:
+               return [2, xP(LP(PP.files).map((function(PP) {
+                 return gP(PP)
+               })))]
+           }
+         }))
+ ... (1 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L127-L147` → after: `L320-L329`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L320-L329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/135.js#L320-L329) · [Before (L127-L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/135.js#L127-L147)

```diff
-       var px = function() {
-         if ("undefined" === typeof Reflect || !Reflect.construct) return !1;
-         if (Reflect.construct.sham) return !1;
-         if ("function" === typeof Proxy) return !0;
-         try {
-           return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {}))), !0
-         } catch (xx) {
-           return !1
-         }
-       }();
-       return function() {
-         var gx, Px = vx(xx);
-         if (px) {
-           var Ux = vx(this).constructor;
-           gx = Reflect.construct(Px, arguments, Ux)
-         } else gx = Px.apply(this, arguments);
- ... (5 more removed lines; see GitHub link above)
+       return PP.filter((function(PP) {
+         return -1 === jP.indexOf(PP.name)
+       }))
+     }
+ 
+     function LP(PP) {
+       if (null === PP) return [];
+       for (var JP = [], RP = 0; RP < PP.length; RP++) {
+         var AP = PP[RP];
+         JP.push(AP)
```

#### 9. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L152` → after: `L341-L430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L341-L430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/135.js#L341-L430) · [Before (L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/135.js#L152)

```diff
-       if (void 0 === xx) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
+       return PP.reduce((function(PP, JP) {
+         return wP(wP([], lP(PP), !1), lP(Array.isArray(JP) ? ZP(JP) : [JP]), !1)
+       }), [])
+     }
+ 
+     function nP(PP) {
+       var JP = PP.getAsFile();
+       if (!JP) return Promise.reject("".concat(PP, " is not a File"));
+       var RP = gP(JP);
+       return Promise.resolve(RP)
+     }
+ 
+     function DP(PP) {
+       return SP(this, void 0, void 0, (function() {
+         return GP(this, (function(JP) {
+           return [2, PP.isDirectory ? TP(PP) : hP(PP)]
+ ... (74 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L157-L159` → after: `L435-L443`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R435) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L435-L443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/135.js#L435-L443) · [Before (L157-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/135.js#L157-L159)

```diff
-       return vx = Object.setPrototypeOf ? Object.getPrototypeOf : function(xx) {
-         return xx.__proto__ || Object.getPrototypeOf(xx)
-       }, vx(xx)
+       for (var JP = 1; JP < arguments.length; JP++) {
+         var RP = null != arguments[JP] ? arguments[JP] : {};
+         JP % 2 ? iP(Object(RP), !0).forEach((function(JP) {
+           mP(PP, JP, RP[JP])
+         })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(PP, Object.getOwnPropertyDescriptors(RP)) : iP(Object(RP)).forEach((function(JP) {
+           Object.defineProperty(PP, JP, Object.getOwnPropertyDescriptor(RP, JP))
+         }))
+       }
+       return PP
```

#### 11. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L202-L417` → after: `L455-L472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R455) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L455-L472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/135.js#L455-L472) · [Before (L202-L417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/135.js#L202-L417)

```diff
-         function bx(xx, px) {
-           var gx;
-           return function(xx, px) {
-             if (!(xx instanceof px)) throw new TypeError("Cannot call a class as a function")
-           }(this, bx), dx(cx(gx = Ux.call(this, xx, px)), "handleFormat", (function(xx) {
-             var px = gx.props.format;
-             return px ? px(xx) : xx
-           })), dx(cx(gx), "handleUpdate", (function() {
-             if (gx.slider) {
-               var xx = gx.props.orientation,
-                 px = (0, fx.capitalize)(Yx.orientation[xx].dimension),
-                 Zx = gx.slider["offset".concat(px)],
-                 Px = gx.handle["offset".concat(px)];
-               gx.setState({
-                 limit: Zx - Px,
-                 grab: Px / 2
- ... (200 more removed lines; see GitHub link above)
+     function OP(PP, JP) {
+       return function(PP) {
+         if (Array.isArray(PP)) return PP
+       }(PP) || function(PP, JP) {
+         var RP = null == PP ? null : "undefined" !== typeof Symbol && PP[Symbol.iterator] || PP["@@iterator"];
+         if (null == RP) return;
+         var AP, fP, sP = [],
+           SP = !0,
+           GP = !1;
+         try {
+           for (RP = RP.call(PP); !(SP = (AP = RP.next()).done) && (sP.push(AP.value), !JP || sP.length !== JP); SP = !0);
+         } catch (lP) {
+           GP = !0, fP = lP
+         } finally {
+           try {
+             SP || null == RP.return || RP.return()
+ ... (2 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L484-L509` → after: `L476-L478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R476) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L476-L478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/135.js#L476-L478) · [Before (L484-L509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/135.js#L484-L509)

```diff
-       }
-       xx.isRequired = xx;
-       var gx = {
-         array: xx,
-         bigint: xx,
-         bool: xx,
-         func: xx,
-         number: xx,
-         object: xx,
-         string: xx,
-         symbol: xx,
-         any: xx,
-         arrayOf: px,
-         element: xx,
-         elementType: xx,
-         instanceOf: px,
- ... (10 more removed lines; see GitHub link above)
+       }(PP, JP) || rP(PP, JP) || function() {
+         throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
+       }()
```

#### 13. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L585-L587` → after: `L481-L487`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L481-L487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/135.js#L481-L487) · [Before (L585-L587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/135.js#L585-L587)

```diff
-             function Fx() {
-               bx(Ux)
-             }
+     function rP(PP, JP) {
+       if (PP) {
+         if ("string" === typeof PP) return XP(PP, JP);
+         var RP = Object.prototype.toString.call(PP).slice(8, -1);
+         return "Object" === RP && PP.constructor && (RP = PP.constructor.name), "Map" === RP || "Set" === RP ? Array.from(PP) : "Arguments" === RP || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(RP) ? XP(PP, JP) : void 0
+       }
+     }
```

#### 14. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L589-L598` → after: `L489-L503`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R489) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L489-L503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/135.js#L489-L503) · [Before (L589-L598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/135.js#L589-L598)

```diff
-             function fx() {
-               var xx = Date.now();
-               if (gx) {
-                 if (xx - Px < 2) return;
-                 Zx = !0
-               } else gx = !0, Zx = !1, setTimeout(Fx, px);
-               Px = xx
-             }
-             return fx
-           }(this.refresh.bind(this), 20)
+     function XP(PP, JP) {
+       (null == JP || JP > PP.length) && (JP = PP.length);
+       for (var RP = 0, AP = new Array(JP); RP < JP; RP++) AP[RP] = PP[RP];
+       return AP
+     }
+     var oP = "file-invalid-type",
+       NP = "file-too-large",
+       cP = "file-too-small",
+       FP = "too-many-files",
+       kP = function(PP) {
+         PP = Array.isArray(PP) && 1 === PP.length ? PP[0] : PP;
+         var JP = Array.isArray(PP) ? "one of ".concat(PP.join(", ")) : PP;
+         return {
+           code: oP,
+           message: "File type must be ".concat(JP)
```

#### 15. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L600-L642` → after: `L505-L509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R505) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L505-L509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/135.js#L505-L509) · [Before (L600-L642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/135.js#L600-L642)

```diff
-         return xx.prototype.addObserver = function(xx) {
-           ~this.observers_.indexOf(xx) || this.observers_.push(xx), this.connected_ || this.connect_()
-         }, xx.prototype.removeObserver = function(xx) {
-           var px = this.observers_,
-             gx = px.indexOf(xx);
-           ~gx && px.splice(gx, 1), !px.length && this.connected_ && this.disconnect_()
-         }, xx.prototype.refresh = function() {
-           this.updateObservers_() && this.refresh()
-         }, xx.prototype.updateObservers_ = function() {
-           var xx = this.observers_.filter((function(xx) {
-             return xx.gatherActive(), xx.hasActive()
-           }));
-           return xx.forEach((function(xx) {
-             return xx.broadcastActive()
-           })), xx.length > 0
-         }, xx.prototype.connect_ = function() {
- ... (27 more removed lines; see GitHub link above)
+       },
+       qP = function(PP) {
+         return {
+           code: NP,
+           message: "File is larger than ".concat(PP, " ").concat(1 === PP ? "byte" : "bytes")
```

#### 16. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L647` → after: `L513-L516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R513) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L513-L516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/135.js#L513-L516) · [Before (L647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/135.js#L647)

```diff
-         return xx && xx.ownerDocument && xx.ownerDocument.defaultView || Ux
+         return {
+           code: cP,
+           message: "File is smaller than ".concat(PP, " ").concat(1 === PP ? "byte" : "bytes")
+         }
```

#### 17. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L649` → after: `L518-L537`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R518) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L518-L537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/135.js#L518-L537) · [Before (L649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/135.js#L649)

```diff
-       ax = vx(0, 0, 0, 0);
+       dP = {
+         code: FP,
+         message: "Too many files"
+       };
+ 
+     function KP(PP, JP) {
+       var RP = "application/x-moz-file" === PP.type || (0, aP.b)(PP, JP);
+       return [RP, RP ? null : kP(JP)]
+     }
+ 
+     function BP(PP, JP, RP) {
+       if (QP(PP.size))
+         if (QP(JP) && QP(RP)) {
+           if (PP.size > RP) return [!1, qP(RP)];
+           if (PP.size < JP) return [!1, eP(JP)]
+         } else {
+ ... (4 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L652` → after: `L540`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R540) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/135.js#L540) · [Before (L652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/135.js#L652)

```diff
-       return parseFloat(xx) || 0
+       return void 0 !== PP && null !== PP
```

#### 19. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L656-L659` → after: `L544`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R544) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/135.js#L544) · [Before (L656-L659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/135.js#L656-L659)

```diff
-       for (var px = [], gx = 1; gx < arguments.length; gx++) px[gx - 1] = arguments[gx];
-       return px.reduce((function(px, gx) {
-         return px + wx(xx["border-" + gx + "-width"])
-       }), 0)
+       return "function" === typeof PP.isPropagationStopped ? PP.isPropagationStopped() : "undefined" !== typeof PP.cancelBubble && PP.cancelBubble
```

#### 20. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L663-L671` → after: `L548-L606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R548) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L548-L606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/135.js#L548-L606) · [Before (L663-L671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/135.js#L663-L671)

```diff
-       var px = xx.clientWidth,
-         gx = xx.clientHeight;
-       if (!px && !gx) return ax;
-       var Zx = sx(xx).getComputedStyle(xx),
-         Px = function(xx) {
-           for (var px = {}, gx = 0, Zx = ["top", "right", "bottom", "left"]; gx < Zx.length; gx++) {
-             var Px = Zx[gx],
-               Ux = xx["padding-" + Px];
-             px[Px] = wx(Ux)
+       return PP.dataTransfer ? Array.prototype.some.call(PP.dataTransfer.types, (function(PP) {
+         return "Files" === PP || "application/x-moz-file" === PP
+       })) : !!PP.target && !!PP.target.files
+     }
+ 
+     function UP(PP) {
+       PP.preventDefault()
+     }
+ 
+     function tP() {
+       for (var PP = arguments.length, JP = new Array(PP), RP = 0; RP < PP; RP++) JP[RP] = arguments[RP];
+       return function(PP) {
+         for (var RP = arguments.length, AP = new Array(RP > 1 ? RP - 1 : 0), fP = 1; fP < RP; fP++) AP[fP - 1] = arguments[fP];
+         return JP.some((function(JP) {
+           return !CP(PP) && JP && JP.apply(void 0, [PP].concat(AP)), CP(PP)
+         }))
+ ... (43 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L673-L684` → after: `L608-L619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L608-L619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/135.js#L608-L619) · [Before (L673-L684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/135.js#L673-L684)

```diff
-           return px
-         }(Zx),
-         Ux = Px.left + Px.right,
-         bx = Px.top + Px.bottom,
-         Fx = wx(Zx.width),
-         fx = wx(Zx.height);
-       if ("border-box" === Zx.boxSizing && (Math.round(Fx + Ux) !== px && (Fx -= Nx(Zx, "left", "right") + Ux), Math.round(fx + bx) !== gx && (fx -= Nx(Zx, "top", "bottom") + bx)), ! function(xx) {
-           return xx === sx(xx).document.documentElement
-         }(xx)) {
-         var zx = Math.round(Fx + Ux) - px,
-           kx = Math.round(fx + bx) - gx;
-         1 !== Math.abs(zx) && (Fx -= zx), 1 !== Math.abs(kx) && (fx -= kx)
+         }
+         return sP
+       }(PP, JP) || fJ(PP, JP) || function() {
+         throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
+       }()
+     }
+ 
+     function fJ(PP, JP) {
+       if (PP) {
+         if ("string" === typeof PP) return sJ(PP, JP);
+         var RP = Object.prototype.toString.call(PP).slice(8, -1);
+         return "Object" === RP && PP.constructor && (RP = PP.constructor.name), "Map" === RP || "Set" === RP ? Array.from(PP) : "Arguments" === RP || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(RP) ? sJ(PP, JP) : void 0
```

#### 22. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L688-L692` → after: `L622-L638`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R622) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L622-L638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/135.js#L622-L638) · [Before (L688-L692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/135.js#L688-L692)

```diff
-     var Ix = "undefined" !== typeof SVGGraphicsElement ? function(xx) {
-       return xx instanceof sx(xx).SVGGraphicsElement
-     } : function(xx) {
-       return xx instanceof sx(xx).SVGElement && "function" === typeof xx.getBBox
-     };
+ 
+     function sJ(PP, JP) {
+       (null == JP || JP > PP.length) && (JP = PP.length);
+       for (var RP = 0, AP = new Array(JP); RP < JP; RP++) AP[RP] = PP[RP];
+       return AP
+     }
+ 
+     function SJ(PP, JP) {
+       var RP = Object.keys(PP);
+       if (Object.getOwnPropertySymbols) {
+         var AP = Object.getOwnPropertySymbols(PP);
+         JP && (AP = AP.filter((function(JP) {
+           return Object.getOwnPropertyDescriptor(PP, JP).enumerable
+         }))), RP.push.apply(RP, AP)
+       }
+       return RP
+ ... (1 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L695-L698` → after: `L641-L649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R641) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L641-L649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/135.js#L641-L649) · [Before (L695-L698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/135.js#L695-L698)

```diff
-       return Px ? Ix(xx) ? function(xx) {
-         var px = xx.getBBox();
-         return vx(0, 0, px.width, px.height)
-       }(xx) : lx(xx) : ax
+       for (var JP = 1; JP < arguments.length; JP++) {
+         var RP = null != arguments[JP] ? arguments[JP] : {};
+         JP % 2 ? SJ(Object(RP), !0).forEach((function(JP) {
+           lJ(PP, JP, RP[JP])
+         })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(PP, Object.getOwnPropertyDescriptors(RP)) : SJ(Object(RP)).forEach((function(JP) {
+           Object.defineProperty(PP, JP, Object.getOwnPropertyDescriptor(RP, JP))
+         }))
+       }
+       return PP
```

#### 24. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L701-L706` → after: `L652-L672`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R652) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L652-L672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/135.js#L652-L672) · [Before (L701-L706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/135.js#L701-L706)

```diff
-     function vx(xx, px, gx, Zx) {
-       return {
-         x: xx,
-         y: px,
-         width: gx,
-         height: Zx
+     function lJ(PP, JP, RP) {
+       return JP in PP ? Object.defineProperty(PP, JP, {
+         value: RP,
+         enumerable: !0,
+         configurable: !0,
+         writable: !0
+       }) : PP[JP] = RP, PP
+     }
+ 
+     function wJ(PP, JP) {
+       if (null == PP) return {};
+       var RP, AP, fP = function(PP, JP) {
+         if (null == PP) return {};
+         var RP, AP, fP = {},
+           sP = Object.keys(PP);
+         for (AP = 0; AP < sP.length; AP++) RP = sP[AP], JP.indexOf(RP) >= 0 || (fP[RP] = PP[RP]);
+ ... (5 more added lines; see GitHub link above)
```

#### 25. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L709-L711` → after: `L676-L683`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R676) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L676-L683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/135.js#L676-L683) · [Before (L709-L711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/135.js#L709-L711)

```diff
-     var dx = function() {
-         function xx(xx) {
-           this.broadcastWidth = 0, this.broadcastHeight = 0, this.contentRect_ = vx(0, 0, 0, 0), this.target = xx
+     var IJ = (0, AP.forwardRef)((function(PP, JP) {
+       var RP = PP.children,
+         fP = vJ(wJ(PP, EP)),
+         sP = fP.open,
+         SP = wJ(fP, uP);
+       return (0, AP.useImperativeHandle)(JP, (function() {
+         return {
+           open: sP
```

#### 26. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L713-L743` → after: `L685-L701`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R685) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L685-L701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/135.js#L685-L701) · [Before (L713-L743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/135.js#L713-L743)

```diff
-         return xx.prototype.isActive = function() {
-           var xx = cx(this.target);
-           return this.contentRect_ = xx, xx.width !== this.broadcastWidth || xx.height !== this.broadcastHeight
-         }, xx.prototype.broadcastRect = function() {
-           var xx = this.contentRect_;
-           return this.broadcastWidth = xx.width, this.broadcastHeight = xx.height, xx
-         }, xx
-       }(),
-       Yx = function(xx, px) {
-         var gx = function(xx) {
-           var px = xx.x,
-             gx = xx.y,
-             Zx = xx.width,
-             Px = xx.height,
-             Ux = "undefined" !== typeof DOMRectReadOnly ? DOMRectReadOnly : Object,
-             bx = Object.create(Ux.prototype);
- ... (15 more removed lines; see GitHub link above)
+       }), [sP]), AP.createElement(AP.Fragment, null, RP(GJ(GJ({}, SP), {}, {
+         open: sP
+       })))
+     }));
+     IJ.displayName = "Dropzone";
+     var gJ = {
+       disabled: !1,
+       getFilesFromEvent: function(PP) {
+         return SP(this, void 0, void 0, (function() {
+           return GP(this, (function(JP) {
+             return vP(PP) && vP(PP.dataTransfer) ? [2, pP(PP.dataTransfer, PP.type)] : function(PP) {
+               return vP(PP) && vP(PP.target)
+             }(PP) ? [2, yP(PP)] : Array.isArray(PP) && PP.every((function(PP) {
+               return "getFile" in PP && "function" === typeof PP.getFile
+             })) ? [2, zP(PP)] : [2, []]
+           }))
+ ... (1 more added lines; see GitHub link above)
```

#### 27. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L745-L755` → after: `L703-L835`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R703) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L703-L835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/135.js#L703-L835) · [Before (L745-L755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/135.js#L745-L755)

```diff
-       qx = function() {
-         function xx(xx, px, gx) {
-           if (this.activeObservations_ = [], this.observations_ = new Zx, "function" !== typeof xx) throw new TypeError("The callback provided as parameter 1 is not a function.");
-           this.callback_ = xx, this.controller_ = px, this.callbackCtx_ = gx
-         }
-         return xx.prototype.observe = function(xx) {
-           if (!arguments.length) throw new TypeError("1 argument required, but only 0 present.");
-           if ("undefined" !== typeof Element && Element instanceof Object) {
-             if (!(xx instanceof sx(xx).Element)) throw new TypeError('parameter 1 is not of type "Element".');
-             var px = this.observations_;
-             px.has(xx) || (px.set(xx, new dx(xx)), this.controller_.addObserver(this), this.controller_.refresh())
+       maxSize: 1 / 0,
+       minSize: 0,
+       multiple: !0,
+       maxFiles: 0,
+       preventDropOnDocument: !0,
+       noClick: !1,
+       noKeyboard: !1,
+       noDrag: !1,
+       noDragEventsBubbling: !1,
+       validator: null,
+       useFsAccessApi: !0,
+       autoFocus: !1
+     };
+     IJ.defaultProps = gJ, IJ.propTypes = {
+       children: sP().func,
+       accept: sP().objectOf(sP().arrayOf(sP().string)),
+ ... (117 more added lines; see GitHub link above)
```

#### 28. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L757-L762` → after: `L837-L845`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R837) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L837-L845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/135.js#L837-L845) · [Before (L757-L762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/135.js#L757-L762)

```diff
-         }, xx.prototype.unobserve = function(xx) {
-           if (!arguments.length) throw new TypeError("1 argument required, but only 0 present.");
-           if ("undefined" !== typeof Element && Element instanceof Object) {
-             if (!(xx instanceof sx(xx).Element)) throw new TypeError('parameter 1 is not of type "Element".');
-             var px = this.observations_;
-             px.has(xx) && (px.delete(xx), px.size || this.controller_.removeObserver(this))
+       }), [FP, uP, NP, fJ]);
+       var SJ = (0, AP.useRef)([]),
+         IJ = function(PP) {
+           cP.current && cP.current.contains(PP.target) || (PP.preventDefault(), SJ.current = [])
+         };
+       (0, AP.useEffect)((function() {
+         return ZP && (document.addEventListener("dragover", UP, !1), document.addEventListener("drop", IJ, !1)),
+           function() {
+             ZP && (document.removeEventListener("dragover", UP), document.removeEventListener("drop", IJ))
```

#### 29. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L764-L769` → after: `L847-L889`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R847) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L847-L889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/135.js#L847-L889) · [Before (L764-L769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/135.js#L764-L769)

```diff
-         }, xx.prototype.disconnect = function() {
-           this.clearActive(), this.observations_.clear(), this.controller_.removeObserver(this)
-         }, xx.prototype.gatherActive = function() {
-           var xx = this;
-           this.clearActive(), this.observations_.forEach((function(px) {
-             px.isActive() && xx.activeObservations_.push(px)
+       }), [cP, ZP]), (0, AP.useEffect)((function() {
+         return !fP && HP && cP.current && cP.current.focus(),
+           function() {}
+       }), [cP, HP, fP]);
+       var vJ = (0, AP.useCallback)((function(PP) {
+           aP ? aP(PP) : console.error(PP)
+         }), [aP]),
+         pJ = (0, AP.useCallback)((function(PP) {
+           PP.preventDefault(), PP.persist(), mJ(PP), SJ.current = [].concat(RJ(SJ.current), [PP.target]), MP(PP) && Promise.resolve(sP(PP)).then((function(JP) {
+             if (!CP(PP) || hP) {
+               var RP = JP.length,
+                 AP = RP > 0 && function(PP) {
+                   var JP = PP.files,
+                     RP = PP.accept,
+                     AP = PP.minSize,
+                     fP = PP.maxSize,
+ ... (27 more added lines; see GitHub link above)
```

#### 30. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L771-L777` → after: `L891-L1042`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R891) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L891-L1042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/135.js#L891-L1042) · [Before (L771-L777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/135.js#L771-L777)

```diff
-         }, xx.prototype.broadcastActive = function() {
-           if (this.hasActive()) {
-             var xx = this.callbackCtx_,
-               px = this.activeObservations_.map((function(xx) {
-                 return new Yx(xx.target, xx.broadcastRect())
-               }));
-             this.callback_.call(xx, px, xx), this.clearActive()
+         }), [sP, IP, vJ, hP, rP, GP, SP, lP, wP, iP]),
+         xJ = (0, AP.useCallback)((function(PP) {
+           PP.preventDefault(), PP.persist(), mJ(PP);
+           var JP = MP(PP);
+           if (JP && PP.dataTransfer) try {
+             PP.dataTransfer.dropEffect = "copy"
+           } catch (RP) {}
+           return JP && jP && jP(PP), !1
+         }), [jP, hP]),
+         LJ = (0, AP.useCallback)((function(PP) {
+           PP.preventDefault(), PP.persist(), mJ(PP);
+           var JP = SJ.current.filter((function(PP) {
+               return cP.current && cP.current.contains(PP)
+             })),
+             RP = JP.indexOf(PP.target); - 1 !== RP && JP.splice(RP, 1), SJ.current = JP, JP.length > 0 || (eP({
+             type: "setDraggedFiles",
+ ... (136 more added lines; see GitHub link above)
```

#### 31. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L779-L796` → after: `L1044-L1111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R1044) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L1044-L1111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/135.js#L1044-L1111) · [Before (L779-L796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/135.js#L779-L796)

```diff
-         }, xx.prototype.clearActive = function() {
-           this.activeObservations_.splice(0)
-         }, xx.prototype.hasActive = function() {
-           return this.activeObservations_.length > 0
-         }, xx
-       }(),
-       hx = "undefined" !== typeof WeakMap ? new WeakMap : new Zx,
-       nx = function xx(px) {
-         if (!(this instanceof xx)) throw new TypeError("Cannot call a class as a function.");
-         if (!arguments.length) throw new TypeError("1 argument required, but only 0 present.");
-         var gx = zx.getInstance(),
-           Zx = new qx(px, gx, this);
-         hx.set(this, Zx)
-       };
-     ["observe", "unobserve", "disconnect"].forEach((function(xx) {
-       nx.prototype[xx] = function() {
- ... (2 more removed lines; see GitHub link above)
+         }), [cP, DJ, TJ, hJ, aJ, pJ, xJ, LJ, ZJ, DP, TP, fP]),
+         rJ = (0, AP.useCallback)((function(PP) {
+           PP.stopPropagation()
+         }), []),
+         XJ = (0, AP.useMemo)((function() {
+           return function() {
+             var PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
+               JP = PP.refKey,
+               RP = void 0 === JP ? "ref" : JP,
+               AP = PP.onChange,
+               fP = PP.onClick,
+               sP = wJ(PP, JJ);
+             return GJ(GJ({}, lJ({
+               accept: rP,
+               multiple: lP,
+               type: "file",
+ ... (52 more added lines; see GitHub link above)
```

#### 32. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L798-L799` → after: `L1113-L1115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R1113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L1113-L1115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/135.js#L1113-L1115) · [Before (L798-L799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/135.js#L798-L799)

```diff
-     }));
-     const ox = "undefined" !== typeof Ux.ResizeObserver ? Ux.ResizeObserver : nx
+     }
+ 
+     function zJ() {}
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/136.js` (0b7cto.2022fe5f → i61msn.7a9e44af)

- **File**: `bundles/bloxd.io/chunks/js/136.js` (24 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036)

#### 1. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/136.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/136.js#L2)

```diff
- export const ids = [136, 141];
+ export const ids = [136];
```

#### 2. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L4-L5` → after: `L4-L469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L4-L469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/136.js#L4-L469) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/136.js#L4-L5)

```diff
-   7025: (xx, px, gx) => {
-     var Zx = gx(7027);
+   7088: (PP, JP, RP) => {
+     function AP(PP) {
+       return AP = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(PP) {
+         return typeof PP
+       } : function(PP) {
+         return PP && "function" == typeof Symbol && PP.constructor === Symbol && PP !== Symbol.prototype ? "symbol" : typeof PP
+       }, AP(PP)
+     }
+     Object.defineProperty(JP, "__esModule", {
+       value: !0
+     }), JP.default = void 0;
+     var fP = gP(RP(1337)),
+       sP = function(PP, JP) {
+         if (!JP && PP && PP.__esModule) return PP;
+         if (null === PP || "object" !== AP(PP) && "function" !== typeof PP) return {
+           default: PP
+ ... (450 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L48-L49` → after: `L512-L513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R512) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L512-L513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/136.js#L512-L513) · [Before (L48-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/136.js#L48-L49)

```diff
-   7019: (xx, px, gx) => {
-     xx.exports = gx(7025)()
+   7046: (PP, JP, RP) => {
+     PP.exports = RP(7052)()
```

#### 4. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L51` → after: `L515`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R515) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/136.js#L515) · [Before (L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/136.js#L51)

```diff
-   7027: xx => {
+   7059: PP => {
```

#### 5. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L54-L57` → after: `L518-L520`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R518) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L518-L520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/136.js#L518-L520) · [Before (L54-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/136.js#L54-L57)

```diff
-   7090: (xx, px, gx) => {
-     gx.d(px, {
-       d: () => kx,
-       g: () => zx
+   7097: (PP, JP, RP) => {
+     RP.r(JP), RP.d(JP, {
+       default: () => hP
```

#### 6. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L59-L64` → after: `L522-L523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L522-L523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/136.js#L522-L523) · [Before (L59-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/136.js#L59-L64)

```diff
-     var Zx = gx(74),
-       Px = gx(1770),
-       Ux = gx(1429),
-       bx = gx(110),
-       Fx = gx(5164),
-       fx = gx(1526);
+     var AP = function() {
+         if ("undefined" !== typeof Map) return Map;
```

#### 7. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L66-L89` → after: `L525-L533`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R525) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L525-L533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/136.js#L525-L533) · [Before (L66-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/136.js#L66-L89)

```diff
-     function zx() {
-       return !(0, bx.isMobile)()
-     }
- 
-     function kx(xx) {
-       let {
-         disabled: px,
-         openFolderPicker: gx,
-         onFiles: bx
-       } = xx;
-       const {
-         t: kx
-       } = (0, Ux.D)(), sx = (0, Zx.useRef)(null);
-       return (0, fx.jsxs)("div", {
-         className: "PackPickButtons",
-         "data-pad-mouse-only": !0,
- ... (8 more removed lines; see GitHub link above)
+         function PP(PP, JP) {
+           var RP = -1;
+           return PP.some((function(PP, AP) {
+             return PP[0] === JP && (RP = AP, !0)
+           })), RP
+         }
+         return function() {
+           function JP() {
+             this.__entries__ = []
```

#### 8. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L91-L154` → after: `L535-L579`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R535) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L535-L579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/136.js#L535-L579) · [Before (L91-L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/136.js#L91-L154)

```diff
-         }), zx() && (0, fx.jsx)(Px.g, {
-           disabled: px,
-           onClick: gx,
-           children: kx("general:chooseFolder")
-         }), (0, fx.jsx)(Px.g, {
-           disabled: px,
-           onClick: () => {
-             (0, Fx.f)(sx.current)
-           },
-           children: kx("general:chooseZip")
-         })]
-       })
-     }
-   },
-   8673: (xx, px, gx) => {
-     gx.d(px, {
- ... (48 more removed lines; see GitHub link above)
+           return Object.defineProperty(JP.prototype, "size", {
+             get: function() {
+               return this.__entries__.length
+             },
+             enumerable: !0,
+             configurable: !0
+           }), JP.prototype.get = function(JP) {
+             var RP = PP(this.__entries__, JP),
+               AP = this.__entries__[RP];
+             return AP && AP[1]
+           }, JP.prototype.set = function(JP, RP) {
+             var AP = PP(this.__entries__, JP);
+             ~AP ? this.__entries__[AP][1] = RP : this.__entries__.push([JP, RP])
+           }, JP.prototype.delete = function(JP) {
+             var RP = this.__entries__,
+               AP = PP(RP, JP);
+ ... (29 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L156-L192` → after: `L581-L583`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R581) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L581-L583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/136.js#L581-L583) · [Before (L156-L192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/136.js#L156-L192)

```diff
-     function fx(xx) {
-       let {
-         className: px,
-         label: gx,
-         diagnostics: Px,
-         t: bx
-       } = xx;
-       return 0 === Px.length ? null : (0, Ux.jsxs)(Ux.Fragment, {
-         children: [(0, Ux.jsxs)("div", {
-           className: px,
-           children: [(0, Ux.jsx)(Zx.b, {
-             name: "triangle-exclamation"
-           }), " ", bx(gx)]
-         }), (0, Ux.jsx)(Fx, {
-           diagnostics: Px,
-           t: bx
- ... (21 more removed lines; see GitHub link above)
+             function sP() {
+               RP && (RP = !1, PP()), AP && lP()
+             }
```

#### 10. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L194-L241` → after: `L585-L587`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R585) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L585-L587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/136.js#L585-L587) · [Before (L194-L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/136.js#L194-L241)

```diff
-     function lx(xx) {
-       let {
-         busy: px,
-         disabled: gx,
-         onFiles: Zx
-       } = xx;
-       const {
-         t: Px
-       } = (0, zx.D)(), {
-         getRootProps: kx,
-         getInputProps: sx,
-         isDragActive: ax,
-         open: lx
-       } = (0, bx.d)({
-         onDrop: Zx,
-         noClick: !0,
- ... (32 more removed lines; see GitHub link above)
+             function GP() {
+               SP(sP)
+             }
```

#### 11. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L243-L259` → after: `L589-L595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R589) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L589-L595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/136.js#L589-L595) · [Before (L243-L259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/136.js#L243-L259)

```diff
-     function Ix(xx) {
-       const {
-         t: px
-       } = (0, zx.D)(), [gx, Px] = (0, Zx.useState)(!1), [Ux, bx] = (0, Zx.useState)(null), Fx = (0, Zx.useRef)(!1);
-       return {
-         loading: gx,
-         error: Ux,
-         setError: bx,
-         onFiles: async function(gx) {
-           if (!Fx.current) {
-             Fx.current = !0, Px(!0), bx(null);
-             try {
-               await xx(await (0, kx.b)(gx))
-             } catch (Zx) {
-               Zx instanceof sx.d ? bx((0, ax.k)(px, Zx.translationKey, Zx.params)) : (console.error("Failed to load the shader pack", Zx), bx(px("shaderPack:unexpectedError")))
-             } finally {
- ... (1 more removed lines; see GitHub link above)
+             function lP() {
+               var PP = Date.now();
+               if (RP) {
+                 if (PP - fP < 2) return;
+                 AP = !0
+               } else RP = !0, AP = !1, setTimeout(GP, JP);
+               fP = PP
```

#### 12. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L261` → after: `L597-L598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R597) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L597-L598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/136.js#L597-L598) · [Before (L261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/136.js#L261)

```diff
-           }
+             return lP
+           }(this.refresh.bind(this), 20)
```

#### 13. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L263-L280` → after: `L600-L649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L600-L649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/136.js#L600-L649) · [Before (L263-L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/136.js#L263-L280)

```diff
-       }
-     }
-   },
-   7083: (xx, px, gx) => {
-     gx.d(px, {
-       e: () => Fx,
-       h: () => bx,
-       k: () => Ux
-     });
-     var Zx = gx(4890);
-     const Px = [xx => xx.strict ? "strict" : "nonStrict", xx => xx.program];
- 
-     function Ux(xx, px) {
-       let gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
-       const Zx = {};
-       for (const Px in gx) Zx[Px] = `\0${Px}\0`;
- ... (2 more removed lines; see GitHub link above)
+         return PP.prototype.addObserver = function(PP) {
+           ~this.observers_.indexOf(PP) || this.observers_.push(PP), this.connected_ || this.connect_()
+         }, PP.prototype.removeObserver = function(PP) {
+           var JP = this.observers_,
+             RP = JP.indexOf(PP);
+           ~RP && JP.splice(RP, 1), !JP.length && this.connected_ && this.disconnect_()
+         }, PP.prototype.refresh = function() {
+           this.updateObservers_() && this.refresh()
+         }, PP.prototype.updateObservers_ = function() {
+           var PP = this.observers_.filter((function(PP) {
+             return PP.gatherActive(), PP.hasActive()
+           }));
+           return PP.forEach((function(PP) {
+             return PP.broadcastActive()
+           })), PP.length > 0
+         }, PP.prototype.connect_ = function() {
+ ... (34 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L283` → after: `L652`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R652) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/136.js#L652) · [Before (L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/136.js#L283)

```diff
-       return null === xx.file ? null : xx.line > 0 ? `${xx.file}:${xx.line}` : xx.file
+       return parseFloat(PP) || 0
```

#### 15. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L287-L290` → after: `L656-L659`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R656) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L656-L659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/136.js#L656-L659) · [Before (L287-L290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/136.js#L287-L290)

```diff
-       const px = new Map(xx.map((xx => [fx(xx).join("."), xx])));
-       if (0 === px.size) return [];
-       const gx = kx([...px.values()]);
-       return 0 === gx[0].length ? [] : gx
+       for (var JP = [], RP = 1; RP < arguments.length; RP++) JP[RP - 1] = arguments[RP];
+       return JP.reduce((function(JP, RP) {
+         return JP + vP(PP["border-" + RP + "-width"])
+       }), 0)
```

#### 16. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L294` → after: `L663-L686`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L663-L686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/136.js#L663-L686) · [Before (L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/136.js#L294)

```diff
-       return Px.map((px => px(xx)))
+       var JP = PP.clientWidth,
+         RP = PP.clientHeight;
+       if (!JP && !RP) return jP;
+       var AP = gP(PP).getComputedStyle(PP),
+         fP = function(PP) {
+           for (var JP = {}, RP = 0, AP = ["top", "right", "bottom", "left"]; RP < AP.length; RP++) {
+             var fP = AP[RP],
+               sP = PP["padding-" + fP];
+             JP[fP] = vP(sP)
+           }
+           return JP
+         }(AP),
+         sP = fP.left + fP.right,
+         SP = fP.top + fP.bottom,
+         GP = vP(AP.width),
+         lP = vP(AP.height);
+ ... (8 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L296` → after: `L688-L692`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R688) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L688-L692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/136.js#L688-L692) · [Before (L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/136.js#L296)

```diff
-     const zx = Px.map((xx => new Set(Zx.h.map(xx)).size));
+     var pP = "undefined" !== typeof SVGGraphicsElement ? function(PP) {
+       return PP instanceof gP(PP).SVGGraphicsElement
+     } : function(PP) {
+       return PP instanceof gP(PP).SVGElement && "function" === typeof PP.getBBox
+     };
```

#### 18. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L299-L309` → after: `L695-L698`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L695-L698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/136.js#L695-L698) · [Before (L299-L309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/136.js#L299-L309)

```diff
-       const px = Px.map((px => new Set(xx.map(px)))),
-         gx = px.reduce(((xx, px) => xx * px.size), 1),
-         Zx = px.every(((xx, px) => 1 === xx.size || xx.size === zx[px]));
-       if (gx === xx.length && Zx) return [Px.filter(((xx, gx) => 1 === px[gx].size)).map((px => px(xx[0])))];
-       let Ux = null;
-       for (let bx = 0; bx < Px.length; bx++) {
-         if (1 === px[bx].size) continue;
-         const gx = sx(xx, Px[bx]).flatMap(kx);
-         (null === Ux || gx.length < Ux.length) && (Ux = gx)
-       }
-       return Ux
+       return fP ? pP(PP) ? function(PP) {
+         var JP = PP.getBBox();
+         return LP(0, 0, JP.width, JP.height)
+       }(PP) : zP(PP) : jP
```

#### 19. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L312-L317` → after: `L701-L706`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R701) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L701-L706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/136.js#L701-L706) · [Before (L312-L317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/136.js#L312-L317)

```diff
-     function sx(xx, px) {
-       const gx = new Map;
-       for (const Px of xx) {
-         var Zx;
-         const xx = px(Px);
-         gx.set(xx, [...null !== (Zx = gx.get(xx)) && void 0 !== Zx ? Zx : [], Px])
+     function LP(PP, JP, RP, AP) {
+       return {
+         x: PP,
+         y: JP,
+         width: RP,
+         height: AP
```

#### 20. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L321-L374` → after: `L709-L711`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R709) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L709-L711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/136.js#L709-L711) · [Before (L321-L374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/136.js#L321-L374)

```diff
-   },
-   8671: (xx, px, gx) => {
-     gx.r(px), gx.d(px, {
-       ShaderPackPublishForm: () => dx
-     });
-     var Zx = gx(74),
-       Px = gx(8645),
-       Ux = gx(441),
-       bx = gx(4897),
-       Fx = gx(1693),
-       fx = gx(1770),
-       zx = gx(2074),
-       kx = gx(1369),
-       sx = gx(8673),
-       ax = gx(8682),
-       wx = gx(1834),
- ... (38 more removed lines; see GitHub link above)
+     var HP = function() {
+         function PP(PP) {
+           this.broadcastWidth = 0, this.broadcastHeight = 0, this.contentRect_ = LP(0, 0, 0, 0), this.target = PP
```

#### 21. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L376-L391` → after: `L713-L755`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R713) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L713-L755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/136.js#L713-L755) · [Before (L376-L391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/136.js#L376-L391)

```diff
-       })), rx = !Lx && !ox.isLoggedIn() && !Ux.b.offlineMode, mx = ex.trim(), Ex = mx.length < Px.F, jx = null !== Tx && !1 !== (null === (sx = Tx.validation) || void 0 === sx ? void 0 : sx.ok) && !Gx && !Ex && !rx && !Lx;
-       return (0, vx.jsxs)("div", {
-         className: "ShaderPackPublishForm",
-         children: [(0, vx.jsx)("p", {
-           className: "ShaderPackPublishIntro",
-           children: dx ? nx("shaderPackListing:uploadIntro", {
-             minutes: String(Px.K / 6e4)
-           }) : nx("shaderPackListing:publishIntro")
-         }), (0, vx.jsx)(hx, {}), rx && (0, vx.jsx)("div", {
-           className: "ShaderPackPublishNote Warning",
-           children: nx("shaderPackListing:publishNeedsLogin")
-         }), (0, vx.jsx)(ax.b, {
-           busy: Gx,
-           disabled: Gx || Vx,
-           onFiles: xx => {
-             Cx(null), ix(xx)
+         return PP.prototype.isActive = function() {
+           var PP = xP(this.target);
+           return this.contentRect_ = PP, PP.width !== this.broadcastWidth || PP.height !== this.broadcastHeight
+         }, PP.prototype.broadcastRect = function() {
+           var PP = this.contentRect_;
+           return this.broadcastWidth = PP.width, this.broadcastHeight = PP.height, PP
+         }, PP
+       }(),
+       ZP = function(PP, JP) {
+         var RP = function(PP) {
+           var JP = PP.x,
+             RP = PP.y,
+             AP = PP.width,
+             fP = PP.height,
+             sP = "undefined" !== typeof DOMRectReadOnly ? DOMRectReadOnly : Object,
+             SP = Object.create(sP.prototype);
+ ... (27 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L393-L462` → after: `L757-L775`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R757) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L757-L775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/136.js#L757-L775) · [Before (L393-L462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/136.js#L393-L462)

```diff
-         }), Tx && (0, vx.jsxs)("div", {
-           className: "ShaderPackPublishSummary",
-           children: [(0, vx.jsx)("div", {
-             className: "ShaderPackPublishPackName",
-             children: Tx.pack.manifest.name
-           }), (0, vx.jsxs)("div", {
-             className: "ShaderPackPublishPackSize",
-             children: [nx("shaderPackListing:sizeValue", {
-               kilobytes: String((0, cx.W)(Tx.sourceBytes))
-             }), " \xb7", " ", nx("shaderPackListing:filesValue", {
-               files: String(Tx.pack.files.length)
-             })]
-           }), (0, vx.jsx)(Yx, {
-             picked: Tx
-           })]
-         }), !dx && (0, vx.jsxs)(vx.Fragment, {
- ... (54 more removed lines; see GitHub link above)
+         }, PP.prototype.unobserve = function(PP) {
+           if (!arguments.length) throw new TypeError("1 argument required, but only 0 present.");
+           if ("undefined" !== typeof Element && Element instanceof Object) {
+             if (!(PP instanceof gP(PP).Element)) throw new TypeError('parameter 1 is not of type "Element".');
+             var JP = this.observations_;
+             JP.has(PP) && (JP.delete(PP), JP.size || this.controller_.removeObserver(this))
+           }
+         }, PP.prototype.disconnect = function() {
+           this.clearActive(), this.observations_.clear(), this.controller_.removeObserver(this)
+         }, PP.prototype.gatherActive = function() {
+           var PP = this;
+           this.clearActive(), this.observations_.forEach((function(JP) {
+             JP.isActive() && PP.activeObservations_.push(JP)
+           }))
+         }, PP.prototype.broadcastActive = function() {
+           if (this.hasActive()) {
+ ... (3 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L464-L594` → after: `L777`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R777) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/136.js#L777) · [Before (L464-L594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/136.js#L464-L594)

```diff
-               else {
-                 Mx(!0), ux(null);
-                 try {
-                   qx(await wx.e.publishShaderPack(ox, Zx))
-                 } catch (Ux) {
-                   console.error("Failed to publish the shader pack", Ux), ux((0, cx.y)(Ux, nx, "shaderPackListing:publishFailed"))
-                 } finally {
-                   Mx(!1)
-                 }
-               }
-             }()
-           },
-           children: [(0, vx.jsx)(Fx.b, {
-             name: "upload"
-           }), " ", nx(dx ? "shaderPackListing:uploadButton" : "shaderPackListing:publishButton")]
-         })]
- ... (115 more removed lines; see GitHub link above)
+             this.callback_.call(PP, JP, PP), this.clearActive()
```

#### 24. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L596-L598` → after: `L779-L799`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R779) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L779-L799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/136.js#L779-L799) · [Before (L596-L598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/136.js#L596-L598)

```diff
-         })]
-       })
-     }
+         }, PP.prototype.clearActive = function() {
+           this.activeObservations_.splice(0)
+         }, PP.prototype.hasActive = function() {
+           return this.activeObservations_.length > 0
+         }, PP
+       }(),
+       DP = "undefined" !== typeof WeakMap ? new WeakMap : new AP,
+       TP = function PP(JP) {
+         if (!(this instanceof PP)) throw new TypeError("Cannot call a class as a function.");
+         if (!arguments.length) throw new TypeError("1 argument required, but only 0 present.");
+         var RP = wP.getInstance(),
+           AP = new nP(JP, RP, this);
+         DP.set(this, AP)
+       };
+     ["observe", "unobserve", "disconnect"].forEach((function(PP) {
+       TP.prototype[PP] = function() {
+ ... (5 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/137.js` (0b7cto.2022fe5f → i61msn.7a9e44af)

- **File**: `bundles/bloxd.io/chunks/js/137.js` (39 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a)

#### 1. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/137.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/137.js#L2)

```diff
- export const ids = [137, 196];
+ export const ids = [137, 142];
```

#### 2. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L4-L54` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/137.js#L4-L5) · [Before (L4-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/137.js#L4-L54)

```diff
-   11304: (xx, px, gx) => {
-     gx.r(px), gx.d(px, {
-       default: () => Ep
-     });
-     var Zx = gx(1855),
-       Px = gx(24),
-       Ux = gx(6285),
-       bx = gx(74),
-       Fx = gx(1764);
-     var fx = gx(2406),
-       zx = gx(1844),
-       kx = gx(1648),
-       sx = gx(1429),
-       ax = gx(11312),
-       wx = gx(11321),
-       Nx = gx(11330),
- ... (35 more removed lines; see GitHub link above)
+   7052: (PP, JP, RP) => {
+     var AP = RP(7059);
```

#### 3. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L56-L60` → after: `L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/137.js#L7) · [Before (L56-L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/137.js#L56-L60)

```diff
-     function Rx() {
-       (0, bx.useEffect)((() => {
-         Ex.i.skipPlayWait()
-       }), [])
-     }
+     function fP() {}
```

#### 4. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L62-L89` → after: `L9-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L9-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/137.js#L9-L14) · [Before (L62-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/137.js#L62-L89)

```diff
-     function Ax(xx) {
-       let {
-         onApply: px,
-         onSkip: gx
-       } = xx;
-       const {
-         t: Zx
-       } = (0, sx.D)();
-       return Rx(), (0, jx.jsx)(Sx.h, {
-         icon: "download",
-         title: "customTexturePack:downloadTitle",
-         subtitle: (0, jx.jsxs)("div", {
-           className: "CustomTexturePackDownloaderSubtitleText",
-           children: [Zx("customTexturePack:downloadPrompt"), (0, jx.jsx)("div", {
-             className: "CustomTexturePackDownloaderWarningText",
-             children: Zx("customTexturePack:authorWarning")
- ... (12 more removed lines; see GitHub link above)
+     function sP() {}
+     sP.resetWarningCache = fP, PP.exports = function() {
+       function PP(PP, JP, RP, fP, sP, SP) {
+         if (SP !== AP) {
+           var GP = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
+           throw GP.name = "Invariant Violation", GP
```

#### 5. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L184-L398` → after: `L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/137.js#L19) · [Before (L184-L398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/137.js#L184-L398)

```diff
-         Px()
-       }
-       return "prompt" === Ux ? (0, jx.jsx)(Ax, {
-         onApply: async function() {
-           Fx("downloading");
-           try {
-             const xx = null !== Zx && void 0 !== Zx ? Zx : await ap(px, gx);
-             if (!kx.current) return;
-             if (!xx) return void Px();
-             if ((0, Vx.k)(xx.pack)) return void Fx("refused");
-             const Ux = Gx.c.toJson(),
-               bx = Gx.c.isUsingTemporaryTexturePack() ? "customGame" : "player";
-             if (Gx.c.setFromJson(xx.pack, "customGame"), await Gx.c.saveTemporaryTexturePack(xx.key), kx.current) return void(0, qx.reloadBloxd)();
-             Gx.c.setFromJson(Ux, bx), await (0, zp.s)(fp.d)
-           } catch (xx) {
-             zx(xx instanceof Error ? xx.message : String(xx)), Fx("error")
- ... (199 more removed lines; see GitHub link above)
+         return PP
```

#### 6. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L400-L445` → after: `L21-L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L21-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/137.js#L21-L43) · [Before (L400-L445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/137.js#L400-L445)

```diff
-       return bx && (0, Px.l)("updateRejoin"), (0, hp.k)((async Px => {
-         Zx.mark("phase_prepared");
-         const Ux = vx.j.waitOnCheckFromPlay();
-         try {
-           var zx;
-           let Zx = xx,
-             Ux = await Fx(Zx, px, gx, Px);
-           for (let xx = 0; bx && xx < Tp.n; xx++) {
-             if (rp(Ux)) {
-               if ("string" !== typeof Zx || !(0, Ox.L)(Zx)) break;
-               xx = Tp.n - 1, (0, Cp.l)(Px)
-             }
-             if (!ip(Ux) || !await (0, Tp.K)((0, Tp.u)(xx), Px)) break;
-             Zx = (0, Tp.v)(Zx, xx + 1, "string" === typeof Zx && (0, Ox.L)(Zx)), Ux = await Fx(Zx, px, gx, Px)
-           }
-           return null !== (zx = Ux) && void 0 !== zx && zx.isError() && (0, qp.g)(Ux), Ux
- ... (30 more removed lines; see GitHub link above)
+       PP.isRequired = PP;
+       var RP = {
+         array: PP,
+         bigint: PP,
+         bool: PP,
+         func: PP,
+         number: PP,
+         object: PP,
+         string: PP,
+         symbol: PP,
+         any: PP,
+         arrayOf: JP,
+         element: PP,
+         elementType: PP,
+         instanceOf: JP,
+         node: PP,
+ ... (7 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L447-L731` → after: `L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/137.js#L45) · [Before (L447-L731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/137.js#L447-L731)

```diff
-       const Dx = (0, bx.useRef)("");
-       Dx.current = gx.pathname + gx.search;
-       const {
-         gameState: Kx,
-         clientEscMenuOptions: tx
-       } = (0, Px.p)(["gameState", "clientEscMenuOptions"]), Vx = (0, bx.useRef)(null), Mx = (0, bx.useRef)(!1), Gx = (0, bx.useRef)(!1), [Sx, ux] = (0, bx.useState)(0);
-       var ix;
-       (0, Fx.g)(Hp.d, (() => {
-         Gx.current = !0, ux((xx => xx + 1))
-       })), (0, bx.useEffect)((() => () => {
-         dx.m.Ak("leftPlayPage")
-       }), []), (0, hp.m)(), (0, hp.p)(), ix = ep.E, (0, bx.useEffect)((() => {
-         if (!ix) return;
-         let xx = !0;
-         return (0, mx.loadWasmPlay)().then((px => {
-           xx && bp(px)
- ... (269 more removed lines; see GitHub link above)
+       return RP.PropTypes = RP, RP
```

#### 8. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L734-L758` → after: `L48-L52`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L48-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/137.js#L48-L52) · [Before (L734-L758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/137.js#L734-L758)

```diff
-   7037: (xx, px, gx) => {
-     gx.d(px, {
-       d: () => bx,
-       f: () => Ux
-     });
-     var Zx = gx(1444),
-       Px = gx(1834);
-     async function Ux(xx, px) {
-       try {
-         return await Px.e.getGame(xx, px, !0)
-       } catch (gx) {
-         if ((0, Px.h)(gx)) throw gx;
-         return console.error("Failed to get game, asking again", gx), await Px.e.getGame(xx, px, !0)
-       }
-     }
-     async function bx(xx) {
- ... (9 more removed lines; see GitHub link above)
+   7046: (PP, JP, RP) => {
+     PP.exports = RP(7052)()
+   },
+   7059: PP => {
+     PP.exports = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED"
```

#### 9. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L760` → after: `L54`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR54) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/137.js#L54) · [Before (L760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/137.js#L760)

```diff
-   11330: (xx, px, gx) => {
+   7119: (PP, JP, RP) => {
```

#### 10. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L762-L763` → after: `L56-L57`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L56-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/137.js#L56-L57) · [Before (L762-L763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/137.js#L762-L763)

```diff
-       e: () => Ix,
-       i: () => cx
+       c: () => IP,
+       g: () => wP
```

#### 11. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L765-L817` → after: `L59-L64`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR59) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L59-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/137.js#L59-L64) · [Before (L765-L817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/137.js#L765-L817)

```diff
-     var Zx = gx(739),
-       Px = gx(909),
-       Ux = gx(775),
-       bx = gx(1333),
-       Fx = gx(462),
-       fx = gx(2406),
-       zx = gx(3826),
-       kx = gx(1834),
-       sx = gx(1648),
-       ax = gx(1376),
-       wx = gx(11321),
-       Nx = gx(1844),
-       lx = gx(1867);
- 
-     function Ix(xx, px) {
-       const gx = !0 === px.debugResult.gameRefused,
- ... (37 more removed lines; see GitHub link above)
+     var AP = RP(71),
+       fP = RP(1784),
+       sP = RP(1442),
+       SP = RP(115),
+       GP = RP(5286),
+       lP = RP(1536);
```

#### 12. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L820-L835` → after: `L67`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR67) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/137.js#L67) · [Before (L820-L835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/137.js#L820-L835)

```diff
-       return (0, Ux.r)(fx.gameBridge.latest("connectedGame").gameNameWithVariation)
-     }
-     async function dx(xx, px, gx, Zx, Px) {
-       !0 === await sx.NotificationProvider.showPromptPopup({
-         icon: px,
-         title: gx,
-         confirmText: Zx,
-         cancelText: xx("general:cancel")
-       }).getResult() && (0, Nx.navigatePreserveSearch)((0, lx.p)((0, bx.c)(Px), "manage"))
-     }
-     async function Yx(xx) {
-       try {
-         return await kx.e.getGame(await ax.userContextManager.getCurrentUserContext(), xx, !0)
-       } catch (px) {
-         return (0, kx.h)(px) || console.error(`Failed to get game ${xx}`, px), null
-       }
+       return !(0, SP.isMobile)()
```

#### 13. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L893` → after: `L71-L102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR71) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L71-L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/137.js#L71-L102) · [Before (L893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/137.js#L893)

```diff
-       bx.mark(xx)
+       let {
+         disabled: JP,
+         openFolderPicker: RP,
+         onFiles: SP
+       } = PP;
+       const {
+         t: IP
+       } = (0, sP.A)(), gP = (0, AP.useRef)(null);
+       return (0, lP.jsxs)("div", {
+         className: "PackPickButtons",
+         "data-pad-mouse-only": !0,
+         children: [(0, lP.jsx)("input", {
+           ref: gP,
+           type: "file",
+           accept: ".zip,application/zip",
+           hidden: !0,
+ ... (16 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L896` → after: `L105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/137.js#L105) · [Before (L896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/137.js#L896)

```diff
-   11332: (xx, px, gx) => {
+   8696: (PP, JP, RP) => {
```

#### 15. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L898-L901` → after: `L107-L108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L107-L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/137.js#L107-L108) · [Before (L898-L901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/137.js#L898-L901)

```diff
-       e: () => lx,
-       g: () => Nx,
-       h: () => wx,
-       l: () => ax
+       b: () => GP,
+       e: () => lP
```

#### 16. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L904` → after: `L114-L119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L114-L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/137.js#L114-L119) · [Before (L904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/137.js#L904)

```diff
-       reason: "matchNotKept"
+       strict: "shaderPack:variantStrict",
+       nonStrict: "shaderPack:variantNonStrict",
+       terrain: "shaderPack:variantTerrain",
+       liquid: "shaderPack:variantLiquid",
+       model: "shaderPack:variantModel",
+       sky: "shaderPack:variantSky"
```

#### 17. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L922-L923` → after: `L122-L153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L122-L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/137.js#L122-L153) · [Before (L922-L923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/137.js#L922-L923)

```diff
-     function wx() {
-       return zx.currentUrl.getSearchParam(zx.MATCH_REPLAY_PARAM)
+     function GP(PP) {
+       let {
+         diagnostics: JP,
+         more: RP = 0,
+         t: AP
+       } = PP;
+       return (0, sP.jsxs)("ul", {
+         className: "ShaderPackDiagnostics",
+         children: [JP.map(((PP, JP) => {
+           const RP = (0, fP.g)(PP),
+             GP = function(PP, JP) {
+               const RP = (0, fP.c)(null !== PP && void 0 !== PP ? PP : []);
+               if (0 === RP.length) return null;
+               return RP.map((PP => PP.map((PP => JP(SP[PP]))).join(", "))).join("; ")
+             }(PP.variants, AP);
+           return (0, sP.jsxs)("li", {
+ ... (16 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L927-L949` → after: `L157-L173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L157-L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/137.js#L157-L173) · [Before (L927-L949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/137.js#L927-L949)

```diff
-       let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : wx();
-       if (null === px) return xx;
-       const gx = new URL(xx, window.location.origin);
-       return gx.searchParams.set(zx.MATCH_REPLAY_PARAM, px), gx.pathname + gx.search + gx.hash
-     }
-     async function lx(xx) {
-       (0, sx.j)(sx.c.matchDownloading);
-       try {
-         return {
-           bytes: await fx.e.getMatchReplay(await kx.userContextManager.getCurrentUserContext(), xx),
-           source: {
-             fileName: xx.slice(xx.lastIndexOf("/") + 1)
-           }
-         }
-       } catch (gx) {
-         const xx = gx instanceof Fx.b && 435 === gx.httpCode && ("object" === typeof(px = gx.responseBody) && null !== px && px.reason === Zx.reason) ? sx.c.matchNotKept : sx.c.matchDownloadFailed;
- ... (7 more removed lines; see GitHub link above)
+       let {
+         className: JP,
+         label: RP,
+         diagnostics: fP,
+         t: SP
+       } = PP;
+       return 0 === fP.length ? null : (0, sP.jsxs)(sP.Fragment, {
+         children: [(0, sP.jsxs)("div", {
+           className: JP,
+           children: [(0, sP.jsx)(AP.b, {
+             name: "triangle-exclamation"
+           }), " ", SP(RP)]
+         }), (0, sP.jsx)(GP, {
+           diagnostics: fP,
+           t: SP
+         })]
+ ... (1 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L952` → after: `L176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/137.js#L176) · [Before (L952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/137.js#L952)

```diff
-   11341: (xx, px, gx) => {
+   8700: (PP, JP, RP) => {
```

#### 20. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L955-L957` → after: `L179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/137.js#L179) · [Before (L955-L957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/137.js#L955-L957)

```diff
-       f: () => zx,
-       j: () => kx,
-       m: () => fx
+       d: () => pP
```

#### 21. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L959-L1075` → after: `L181-L192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L181-L192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/137.js#L181-L192) · [Before (L959-L1075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/137.js#L959-L1075)

```diff
-     var Zx = gx(32);
-     const Px = 1500,
-       Ux = 1e3,
-       bx = {
-         recordingStarted: {
-           text: "Started recording",
-           type: "Success"
-         },
-         recordingStopped: {
-           text: "Stopped recording",
-           type: "Success"
-         },
-         recordingSaved: {
-           text: "Recording saved",
-           type: "Success"
-         },
- ... (101 more removed lines; see GitHub link above)
+     var AP = RP(71),
+       fP = RP(1337),
+       sP = RP.n(fP),
+       SP = RP(7038),
+       GP = RP(1797),
+       lP = RP(1706),
+       wP = RP(1442),
+       IP = RP(8709),
+       gP = RP(5329),
+       jP = RP(7114),
+       vP = RP(7119),
+       yP = RP(1536);
```

#### 22. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L1078-L1087` → after: `L195-L239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L195-L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/137.js#L195-L239) · [Before (L1078-L1087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/137.js#L1078-L1087)

```diff
-       Zx.m.Ak("hideBottomMessage", xx.text)
-     }
- 
-     function kx(xx) {
-       var px;
-       const gx = null !== (px = xx.timeoutMs) && void 0 !== px ? px : "Error" === xx.type ? Px : Ux;
-       Zx.m.Ak("showBottomMessage", {
-         message: xx.text,
-         timeoutLength: gx,
-         type: xx.type
+       let {
+         busy: JP,
+         disabled: RP,
+         onFiles: AP
+       } = PP;
+       const {
+         t: fP
+       } = (0, wP.A)(), {
+         getRootProps: IP,
+         getInputProps: gP,
+         isDragActive: jP,
+         open: zP
+       } = (0, SP.b)({
+         onDrop: AP,
+         noClick: !0,
+         noKeyboard: !0,
+ ... (29 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L1099-L1103` → after: `L244-L263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L244-L263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/137.js#L244-L263) · [Before (L1099-L1103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/137.js#L1099-L1103)

```diff
-       Zx = xx
-     }
- 
-     function Ux() {
-       return Zx
+       const {
+         t: JP
+       } = (0, wP.A)(), [RP, fP] = (0, AP.useState)(!1), [sP, SP] = (0, AP.useState)(null), GP = (0, AP.useRef)(!1);
+       return {
+         loading: RP,
+         error: sP,
+         setError: SP,
+         onFiles: async function(RP) {
+           if (!GP.current) {
+             GP.current = !0, fP(!0), SP(null);
+             try {
+               await PP(await (0, IP.e)(RP))
+             } catch (AP) {
+               AP instanceof gP.e ? SP((0, jP.j)(JP, AP.translationKey, AP.params)) : (console.error("Failed to load the shader pack", AP), SP(JP("shaderPack:unexpectedError")))
+             } finally {
+               GP.current = !1, fP(!1)
+ ... (4 more added lines; see GitHub link above)
```

#### 24. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L1106` → after: `L266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/137.js#L266) · [Before (L1106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/137.js#L1106)

```diff
-   11362: (xx, px, gx) => {
+   7114: (PP, JP, RP) => {
```

#### 25. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L1111-L1112` → after: `L270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/137.js#L270) · [Before (L1111-L1112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/137.js#L1111-L1112)

```diff
-       h: () => bx,
-       l: () => fx
+       j: () => sP
```

#### 26. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L1114-L1115` → after: `L272-L273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR272) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L272-L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/137.js#L272-L273) · [Before (L1114-L1115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/137.js#L1114-L1115)

```diff
-     let Zx = null,
-       Px = 0;
+     var AP = RP(5002);
+     const fP = [PP => PP.strict ? "strict" : "nonStrict", PP => PP.program];
```

#### 27. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L1118` → after: `L276-L279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L276-L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/137.js#L276-L279) · [Before (L1118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/137.js#L1118)

```diff
-       return `${px}\n${null!==xx&&void 0!==xx?xx:""}`
+       let RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
+       const AP = {};
+       for (const fP in RP) AP[fP] = `\0${fP}\0`;
+       return PP(JP, AP).replace(/\0(\w+)\0/g, ((PP, JP) => RP[JP]))
```

#### 28. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L1122-L1126` → after: `L283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR283) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/137.js#L283) · [Before (L1122-L1126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/137.js#L1122-L1126)

```diff
-       null === xx && Px++, Zx = xx
-     }
- 
-     function Fx() {
-       return Px
+       return null === PP.file ? null : PP.line > 0 ? `${PP.file}:${PP.line}` : PP.file
```

#### 29. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L1130-L1188` → after: `L287-L290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L287-L290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/137.js#L287-L290) · [Before (L1130-L1188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/137.js#L1130-L1188)

```diff
-       const px = Zx;
-       return Zx = null, null !== px && px.key === xx ? px.settled : null
-     }
- 
-     function zx(xx, px, gx, Zx) {
-       let Px = !1;
-       const Ux = () => {
-         null !== px && !Px && Zx() && (Px = !0, px())
-       };
-       null !== px && setTimeout(Ux, 0), xx.then((xx => {
-         Ux(), gx(xx)
-       }))
-     }
-   },
-   11348: (xx, px, gx) => {
-     gx.r(px), gx.d(px, {
- ... (43 more removed lines; see GitHub link above)
+       const JP = new Map(PP.map((PP => [lP(PP).join("."), PP])));
+       if (0 === JP.size) return [];
+       const RP = IP([...JP.values()]);
+       return 0 === RP[0].length ? [] : RP
```

#### 30. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L1210` → after: `L294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/137.js#L294) · [Before (L1210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/137.js#L1210)

```diff
-       return !0 !== xx.Fx && !(0, Fx.c)(xx.error)
+       return fP.map((JP => JP(PP)))
```

#### 31. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L1214-L1227` → after: `L299-L307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L299-L307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/137.js#L299-L307) · [Before (L1214-L1227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/137.js#L1214-L1227)

```diff
-       const px = xx.asError(),
-         {
-           debugResult: gx
-         } = px;
-       if (fx.has(gx) || !zx(gx)) return;
-       fx.add(gx), console.log("Failed to join lobby:", px.message);
-       const Fx = "timedOut" === gx.gameServerUnreachable;
-       (0, Px.reportClientError)("matchmake_failed", px.message, Fx ? "CONNECT_TO_GAME_SERVER_TIMEOUT" : Zx.i[px.code]);
-       const {
-         error: kx
-       } = gx;
-       if (kx instanceof Ux.k && "default" !== kx.packSource) {
-         const xx = (0, bx.h)("js", "game" === kx.packSource ? "game" : "page", (0, bx.i)(kx));
-         (0, Px.reportClientError)("texture_pack", kx, xx)
+       const JP = fP.map((JP => new Set(PP.map(JP)))),
+         RP = JP.reduce(((PP, JP) => PP * JP.size), 1),
+         AP = JP.every(((PP, JP) => 1 === PP.size || PP.size === wP[JP]));
+       if (RP === PP.length && AP) return [fP.filter(((PP, RP) => 1 === JP[RP].size)).map((JP => JP(PP[0])))];
+       let sP = null;
+       for (let SP = 0; SP < fP.length; SP++) {
+         if (1 === JP[SP].size) continue;
+         const RP = gP(PP, fP[SP]).flatMap(IP);
+         (null === sP || RP.length < sP.length) && (sP = RP)
```

#### 32. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L1229-L1264` → after: `L309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/137.js#L309) · [Before (L1229-L1264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/137.js#L1229-L1264)

```diff
-     }
-   },
-   11321: (xx, px, gx) => {
-     gx.d(px, {
-       e: () => Ux,
-       f: () => fx,
-       h: () => bx,
-       i: () => kx,
-       l: () => sx,
-       o: () => wx,
-       p: () => ax
-     });
-     var Zx = gx(909),
-       Px = gx(6198);
- 
-     function Ux(xx) {
- ... (20 more removed lines; see GitHub link above)
+       return sP
```

#### 33. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L1267-L1274` → after: `L312-L319`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L312-L319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/137.js#L312-L319) · [Before (L1267-L1274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/137.js#L1267-L1274)

```diff
-     function ax(xx) {
-       return "notWhitelisted" === xx ? "customLobby:cantJoinNotWhitelistedTitle" : "customLobby:cantJoinWorld"
-     }
-     const wx = {
-       private: "customLobby:cantJoinPrivate",
-       notWhitelisted: "customLobby:cantJoinNotWhitelisted",
-       banned: "customLobby:cantJoinBanned",
-       adminLocked: "customLobby:cantJoinAdminLocked"
+     function gP(PP, JP) {
+       const RP = new Map;
+       for (const fP of PP) {
+         var AP;
+         const PP = JP(fP);
+         RP.set(PP, [...null !== (AP = RP.get(PP)) && void 0 !== AP ? AP : [], fP])
+       }
+       return [...RP.values()]
```

#### 34. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L1277-L1280` → after: `L322-L324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L322-L324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/137.js#L322-L324) · [Before (L1277-L1280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/137.js#L1277-L1280)

```diff
-   11312: (xx, px, gx) => {
-     gx.d(px, {
-       e: () => zx,
-       i: () => fx
+   8687: (PP, JP, RP) => {
+     RP.r(JP), RP.d(JP, {
+       ShaderPackPublishForm: () => HP
```

#### 35. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L1282-L1317` → after: `L326-L374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L326-L374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/137.js#L326-L374) · [Before (L1282-L1317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/137.js#L1282-L1317)

```diff
-     var Zx = gx(488);
- 
-     function Px(xx) {
-       if (!xx.startsWith("{")) return xx;
-       let px;
-       try {
-         px = JSON.parse(xx)
-       } catch {
-         return xx
-       }
-       return function(xx) {
-         if (null === (0, Zx.Re)(xx)) return !1;
-         const {
-           params: px
-         } = xx;
-         return void 0 === px || "object" === typeof px && null !== px && Object.values(px).every((xx => "string" === typeof xx))
- ... (20 more removed lines; see GitHub link above)
+     var AP = RP(71),
+       fP = RP(8653),
+       sP = RP(411),
+       SP = RP(5006),
+       GP = RP(1706),
+       lP = RP(1784),
+       wP = RP(2078),
+       IP = RP(1357),
+       gP = RP(8696),
+       jP = RP(8700),
+       vP = RP(1843),
+       yP = RP(1442),
+       zP = RP(8718),
+       pP = RP(8746),
+       xP = RP(8646),
+       LP = RP(1536);
+ ... (33 more added lines; see GitHub link above)
```

#### 36. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L1336-L1344` → after: `L484-L537`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR484) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L484-L537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/137.js#L484-L537) · [Before (L1336-L1344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/137.js#L1336-L1344)

```diff
-       return xx.code !== Zx.i.REQUEST_TO_MATCHMAKING || !0 === xx.debugResult.Fx ? null : void 0 !== xx.debugResult.error ? (0, Ux.d)(xx.debugResult.error) ? "unreachable" : null : xx.message === Zx.k || xx.message === Zx.h ? "noServer" : null
-     }
- 
-     function fx(xx, px) {
-       return Px.b.errorWithCode(xx, Zx.i.REQUEST_TO_MATCHMAKING, {
-         severity: "low",
-         ...void 0 !== px && Number.isFinite(px) ? {
-           retryAfterMs: px
-         } : {}
+       var JP;
+       let {
+         picked: RP
+       } = PP;
+       const {
+         t: AP
+       } = (0, yP.A)(), {
+         validation: fP
+       } = RP;
+       if (null === fP) return (0, LP.jsx)("div", {
+         className: "ShaderPackPublishNote",
+         children: AP("shaderPackListing:publishUnchecked")
+       });
+       if (!fP.ok) {
+         const {
+           forWarnings: PP,
+ ... (38 more added lines; see GitHub link above)
```

#### 37. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L1348-L1351` → after: `L542-L556`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR542) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L542-L556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/137.js#L542-L556) · [Before (L1348-L1351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/137.js#L1348-L1351)

```diff
-     function zx(xx) {
-       return Px.b.errorWithCode(String(xx), Zx.i.REQUEST_TO_MATCHMAKING, {
-         error: xx,
-         severity: "medium"
+     function DP() {
+       const {
+         t: PP
+       } = (0, yP.A)(), [JP, RP] = PP("shaderPackListing:bloxdhubHelp", {
+         site: nP
+       }).split(nP);
+       return (0, LP.jsxs)("p", {
+         className: "ShaderPackPublishIntro",
+         children: [JP, (0, LP.jsx)("a", {
+           className: "ShaderPackPublishLink",
+           href: fP.f,
+           target: "_blank",
+           rel: "noopener noreferrer",
+           children: fP.b
+         }), RP]
```

#### 38. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L1423-L1444` → after: `L560-L570`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR560) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L560-L570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/137.js#L560-L570) · [Before (L1423-L1444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/137.js#L1423-L1444)

```diff
-   7101: (xx, px, gx) => {
-     function Zx(xx, px) {
-       return bx(xx, px)
-     }
- 
-     function Px(xx, px) {
-       return bx(Ux(xx), Ux(px))
-     }
- 
-     function Ux(xx) {
-       var px, gx, Zx, Px, Ux;
-       return {
-         textureOverrides: null !== (px = xx.textureOverrides) && void 0 !== px ? px : {},
-         modelOverrides: null !== (gx = xx.modelOverrides) && void 0 !== gx ? gx : {},
-         skyBoxes: null !== (Zx = xx.skyBoxes) && void 0 !== Zx ? Zx : {},
-         customCss: null !== (Px = xx.customCss) && void 0 !== Px ? Px : {
- ... (6 more removed lines; see GitHub link above)
+   8684: (PP, JP, RP) => {
+     RP.r(JP), RP.d(JP, {
+       default: () => IP
+     });
+     var AP = RP(1857),
+       fP = RP(1784),
+       sP = RP(1442),
+       SP = RP(8687),
+       GP = RP(8664),
+       lP = RP(8646),
+       wP = RP(1536);
```

#### 39. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L1446-L1452` → after: `L572-L597`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR572) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L572-L597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/137.js#L572-L597) · [Before (L1446-L1452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/137.js#L1446-L1452)

```diff
-     function bx(xx, px) {
-       if (xx === px) return !0;
-       if ("object" !== typeof xx || "object" !== typeof px || null === xx || null === px || Array.isArray(xx) !== Array.isArray(px)) return !1;
-       const gx = xx,
-         Zx = px,
-         Px = Object.keys(gx);
-       return Px.length === Object.keys(Zx).length && Px.every((xx => Object.prototype.hasOwnProperty.call(Zx, xx) && bx(gx[xx], Zx[xx])))
+     function IP() {
+       const {
+         t: PP
+       } = (0, sP.A)(), JP = (0, AP.useNavigatePreserveSearch)();
+       return (0, GP.c)(), (0, wP.jsxs)("div", {
+         className: "ShaderPackPublishPage AnimFadeIn",
+         children: [(0, wP.jsx)("div", {
+           className: "ShaderPackPublishBack",
+           children: (0, wP.jsx)(fP.b, {
+             onClick: () => {
+               JP(lP.V)
+             },
+             children: PP("shaderPackListing:backToPacks")
+           })
+         }), (0, wP.jsx)("h1", {
+           className: "ShaderPackPublishTitle",
+ ... (10 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/138.js` (0b7cto.2022fe5f → i61msn.7a9e44af)

- **File**: `bundles/bloxd.io/chunks/js/138.js` (21 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4)

#### 1. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/138.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/138.js#L2)

```diff
- export const ids = [138, 139];
+ export const ids = [138, 197];
```

#### 2. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L4` → after: `L4-L734`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L4-L734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/138.js#L4-L734) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/138.js#L4)

```diff
-   7037: (xx, px, gx) => {
+   11297: (PP, JP, RP) => {
+     RP.r(JP), RP.d(JP, {
+       default: () => tJ
+     });
+     var AP = RP(1871),
+       fP = RP(16),
+       sP = RP(6354),
+       SP = RP(71),
+       GP = RP(1781);
+     var lP = RP(2404),
+       wP = RP(1857),
+       IP = RP(1658),
+       gP = RP(1442),
+       jP = RP(11301),
+       vP = RP(11304),
+       yP = RP(11308),
+ ... (715 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L6-L7` → after: `L736-L737`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R736) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L736-L737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/138.js#L736-L737) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/138.js#L6-L7)

```diff
-       d: () => bx,
-       f: () => Ux
+       c: () => SP,
+       g: () => sP
```

#### 4. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L9-L10` → after: `L739-L740`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R739) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L739-L740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/138.js#L739-L740) · [Before (L9-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/138.js#L9-L10)

```diff
-     var Zx = gx(1444),
-       Px = gx(1834);
+     var AP = RP(1453),
+       fP = RP(1843);
```

#### 5. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L15` → after: `L745`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R745) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/138.js#L745) · [Before (L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/138.js#L15)

```diff
-         if ((0, Px.h)(gx)) throw gx;
+         if ((0, fP.f)(RP)) throw RP;
```

#### 6. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L20` → after: `L750`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R750) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/138.js#L750) · [Before (L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/138.js#L20)

```diff
-       const px = await fetch(`${Zx.clientSideServerUrls.s3Url}/${xx}`, {
+       const JP = await fetch(`${AP.clientSideServerUrls.s3Url}/${PP}`, {
```

#### 7. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L26` → after: `L756`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R756) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/138.js#L756) · [Before (L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/138.js#L26)

```diff
-       if (!px.ok) throw new Error(`Failed to download the texture pack (${px.status})`);
+       if (!JP.ok) throw new Error(`Failed to download the texture pack (${JP.status})`);
```

#### 8. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L30` → after: `L760-L1231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R760) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L760-L1231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/138.js#L760-L1231) · [Before (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/138.js#L30)

```diff
-   11365: (xx, px, gx) => {
+   11308: (PP, JP, RP) => {
+     RP.d(JP, {
+       e: () => pP,
+       g: () => xP
+     });
+     var AP = RP(756),
+       fP = RP(898),
+       sP = RP(779),
+       SP = RP(1316),
+       GP = RP(433),
+       lP = RP(2404),
+       wP = RP(3812),
+       IP = RP(1843),
+       gP = RP(1658),
+       jP = RP(1364),
+       vP = RP(11304),
+ ... (456 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L34` → after: `L1236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R1236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L1236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/138.js#L1236) · [Before (L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/138.js#L34)

```diff
-       i: () => zx,
+       k: () => IP,
```

#### 10. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L36` → after: `L1238-L1280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R1238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L1238-L1280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/138.js#L1238-L1280) · [Before (L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/138.js#L36)

```diff
-       m: () => wx
+       n: () => vP,
+       q: () => jP
+     });
+     var AP = RP(898),
+       fP = RP(6269);
+ 
+     function sP(PP) {
+       return SP(PP) === AP.b.gameOrPluginOnPlayerAuthRejected.code
+     }
+ 
+     function SP(PP) {
+       return "object" === typeof PP && null !== PP ? PP.code : void 0
+     }
+     const GP = new Set([AP.b.failedConnectionArgs.code, AP.b.failedConnectionArgs2.code, AP.b.failedConnectionArgs4.code, AP.b.failedConnectionArgs5.code]);
+ 
+     function lP(PP) {
+ ... (27 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L38-L40` → after: `L1282-L1332`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R1282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L1282-L1332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/138.js#L1282-L1332) · [Before (L38-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/138.js#L38-L40)

```diff
-     var Zx = gx(739),
-       Px = gx(1471),
-       Ux = gx(2208);
+     var AP = RP(457);
+ 
+     function fP(PP) {
+       if (!PP.startsWith("{")) return PP;
+       let JP;
+       try {
+         JP = JSON.parse(PP)
+       } catch {
+         return PP
+       }
+       return function(PP) {
+         if (null === (0, AP.cf)(PP)) return !1;
+         const {
+           params: JP
+         } = PP;
+         return void 0 === JP || "object" === typeof JP && null !== JP && Object.values(JP).every((PP => "string" === typeof PP))
+ ... (35 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L44` → after: `L1336`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R1336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L1336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/138.js#L1336) · [Before (L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/138.js#L44)

```diff
-       return xx.code !== Zx.i.REQUEST_TO_MATCHMAKING || !0 === xx.debugResult.Fx ? null : void 0 !== xx.debugResult.error ? (0, Ux.d)(xx.debugResult.error) ? "unreachable" : null : xx.message === Zx.k || xx.message === Zx.h ? "noServer" : null
+       return PP.code !== AP.p.REQUEST_TO_MATCHMAKING || !0 === PP.debugResult.NR ? null : void 0 !== PP.debugResult.error ? (0, sP.f)(PP.debugResult.error) ? "unreachable" : null : PP.message === AP.t || PP.message === AP.n ? "noServer" : null
```

#### 13. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L48` → after: `L1340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R1340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L1340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/138.js#L1340) · [Before (L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/138.js#L48)

```diff
-       return Px.b.errorWithCode(xx, Zx.i.REQUEST_TO_MATCHMAKING, {
+       return fP.e.errorWithCode(PP, AP.p.REQUEST_TO_MATCHMAKING, {
```

#### 14. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L57` → after: `L1349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R1349) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L1349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/138.js#L1349) · [Before (L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/138.js#L57)

```diff
-       return Px.b.errorWithCode(String(xx), Zx.i.REQUEST_TO_MATCHMAKING, {
+       return fP.e.errorWithCode(String(PP), AP.p.REQUEST_TO_MATCHMAKING, {
```

#### 15. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L114` → after: `L1406`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R1406) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L1406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/138.js#L1406) · [Before (L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/138.js#L114)

```diff
-         const ax = await gx.waitToAskAgain(null !== zx && void 0 !== zx ? zx : bx, null === sx ? null : null !== (fx = Zx.askedAt) && void 0 !== fx ? fx : Zx.at);
+         const jP = await RP.waitToAskAgain(null !== wP && void 0 !== wP ? wP : SP, null === gP ? null : null !== (lP = AP.askedAt) && void 0 !== lP ? lP : AP.at);
```

#### 16. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L119` → after: `L1411`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R1411) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L1411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/138.js#L1411) · [Before (L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/138.js#L119)

```diff
-             result: Px.b.errorWithCode(xx.message, xx.code, {
+             result: fP.e.errorWithCode(PP.message, PP.code, {
```

#### 17. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L131-L141` → after: `L1423-L1425`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R1423) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L1423-L1425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/138.js#L1423-L1425) · [Before (L131-L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/138.js#L131-L141)

```diff
-   44979: (xx, px, gx) => {
-     gx.r(px), gx.d(px, {
-       gamePackSource: () => Px
-     });
-     var Zx = gx(7037);
- 
-     function Px(xx) {
-       return {
-         packKey: async px => (await (0, Zx.f)(xx, px)).customTexturePackKey,
-         fetchPack: Zx.d
-       }
+   7129: (PP, JP, RP) => {
+     function AP(PP, JP) {
+       return SP(PP, JP)
```

#### 18. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L163-L164` → after: `L1428-L1429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R1428) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L1428-L1429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/138.js#L1428-L1429) · [Before (L163-L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/138.js#L163-L164)

```diff
-     function wx() {
-       if (bx.featureFlags.useTurnstile) throw new kx.TurnstilePageError
+     function fP(PP, JP) {
+       return SP(sP(PP), sP(JP))
```

#### 19. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L167-L239` → after: `L1432-L1433`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R1432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L1432-L1433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/138.js#L1432-L1433) · [Before (L167-L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/138.js#L167-L239)

```diff
-     function Nx() {
-       return (0, zx.fetchAnonymousUserContext)(!0, {
-         canPrompt: !1
-       }).catch((xx => (console.warn("the guest context didn't load", xx), null)))
-     }
-     async function lx(xx, px, gx, Zx) {
-       try {
-         const Px = await gx;
-         if (null === Px) return void console.warn(`the texture pack step for ${xx} has no guest context: the pack in play stays`);
-         await px.packForGame(xx, (0, sx.gamePackSource)(Px), Zx)
-       } catch (Px) {
-         console.warn(`the texture pack step for ${xx} failed: the pack in play stays`, Px)
-       }
-     }
-     async function Ix(xx, px, gx, Zx) {
-       wx();
- ... (57 more removed lines; see GitHub link above)
+     function sP(PP) {
+       var JP, RP, AP, fP, sP;
```

#### 20. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L241-L243` → after: `L1435-L1440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R1435) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L1435-L1440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/138.js#L1435-L1440) · [Before (L241-L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/138.js#L241-L243)

```diff
-         target: {
-           ...await (0, ax.e)(kx, Ix, gx, !1),
-           postCookies: dx
+         textureOverrides: null !== (JP = PP.textureOverrides) && void 0 !== JP ? JP : {},
+         modelOverrides: null !== (RP = PP.modelOverrides) && void 0 !== RP ? RP : {},
+         skyBoxes: null !== (AP = PP.skyBoxes) && void 0 !== AP ? AP : {},
+         customCss: null !== (fP = PP.customCss) && void 0 !== fP ? fP : {
+           fontFaces: [],
+           classStyles: {}
```

#### 21. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L245-L246` → after: `L1442`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R1442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L1442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/138.js#L1442) · [Before (L245-L246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/138.js#L245-L246)

```diff
-         matchedAt: Nx,
-         freshMs: ax.b
+         animations: null !== (sP = PP.animations) && void 0 !== sP ? sP : {}
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/139.js` (0b7cto.2022fe5f → i61msn.7a9e44af)

- **File**: `bundles/bloxd.io/chunks/js/139.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28)

#### 1. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/139.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/139.js#L2)

```diff
- export const ids = [139];
+ export const ids = [139, 140];
```

#### 2. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/139.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/139.js#L4)

```diff
-   7037: (xx, px, gx) => {
+   7066: (PP, JP, RP) => {
```

#### 3. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L6-L10` → after: `L6-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L6-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/139.js#L6-L10) · [Before (L6-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/139.js#L6-L10)

```diff
-       d: () => bx,
-       f: () => Ux
-     });
-     var Zx = gx(1444),
-       Px = gx(1834);
+       c: () => SP,
+       g: () => sP
+     });
+     var AP = RP(1453),
+       fP = RP(1843);
```

#### 4. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L15` → after: `L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/139.js#L15) · [Before (L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/139.js#L15)

```diff
-         if ((0, Px.h)(gx)) throw gx;
+         if ((0, fP.f)(RP)) throw RP;
```

#### 5. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L20` → after: `L20`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/139.js#L20) · [Before (L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/139.js#L20)

```diff
-       const px = await fetch(`${Zx.clientSideServerUrls.s3Url}/${xx}`, {
+       const JP = await fetch(`${AP.clientSideServerUrls.s3Url}/${PP}`, {
```

#### 6. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L26` → after: `L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/139.js#L26) · [Before (L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/139.js#L26)

```diff
-       if (!px.ok) throw new Error(`Failed to download the texture pack (${px.status})`);
+       if (!JP.ok) throw new Error(`Failed to download the texture pack (${JP.status})`);
```

#### 7. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L30` → after: `L30-L131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L30-L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/139.js#L30-L131) · [Before (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/139.js#L30)

```diff
-   44979: (xx, px, gx) => {
+   11347: (PP, JP, RP) => {
+     RP.d(JP, {
+       b: () => jP,
+       c: () => lP,
+       g: () => wP,
+       j: () => gP,
+       n: () => vP
+     });
+     var AP = RP(756),
+       fP = RP(1481),
+       sP = RP(2211);
+     const SP = 5e3;
+ 
+     function GP(PP) {
+       return PP.code !== AP.p.REQUEST_TO_MATCHMAKING || !0 === PP.debugResult.NR ? null : void 0 !== PP.debugResult.error ? (0, sP.f)(PP.debugResult.error) ? "unreachable" : null : PP.message === AP.t || PP.message === AP.n ? "noServer" : null
+     }
+ ... (86 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L34` → after: `L135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/139.js#L135) · [Before (L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/139.js#L34)

```diff
-     var Zx = gx(7037);
+     var AP = RP(7066);
```

#### 9. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L38-L39` → after: `L139-L246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L139-L246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/139.js#L139-L246) · [Before (L38-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/139.js#L38-L39)

```diff
-         packKey: async px => (await (0, Zx.f)(xx, px)).customTexturePackKey,
-         fetchPack: Zx.d
+         packKey: async JP => (await (0, AP.g)(PP, JP)).customTexturePackKey,
+         fetchPack: AP.c
+       }
+     }
+   },
+   58610: (PP, JP, RP) => {
+     RP.r(JP), RP.d(JP, {
+       fetchGuestContext: () => yP,
+       guestJoinTarget: () => nP,
+       guestJoinWithPack: () => pP,
+       guestPackForGame: () => zP,
+       invalidateGuestTrafficCode: () => ZP
+     });
+     var AP = RP(1481),
+       fP = RP(1453),
+       sP = RP(1843),
+ ... (92 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/140.js` (0b7cto.2022fe5f → i61msn.7a9e44af)

- **File**: `bundles/bloxd.io/chunks/js/140.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846)

#### 1. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/140.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/140.js#L4)

```diff
-   7045: (xx, px, gx) => {
+   7066: (PP, JP, RP) => {
```

#### 2. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L6-L9` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/140.js#L6-L7) · [Before (L6-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/140.js#L6-L9)

```diff
-       b: () => Nx,
-       f: () => Yx,
-       h: () => lx,
-       i: () => dx
+       c: () => SP,
+       g: () => sP
```

#### 3. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L11-L21` → after: `L9-L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L9-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/140.js#L9-L34) · [Before (L11-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/140.js#L11-L21)

```diff
-     var Zx = gx(74),
-       Px = gx(7048),
-       Ux = gx(5872),
-       bx = gx(1662),
-       Fx = gx(4507),
-       fx = gx(1352),
-       zx = gx.n(fx),
-       kx = gx(1648),
-       sx = gx(2157),
-       ax = gx(7070),
-       wx = gx(1526);
+     var AP = RP(1453),
+       fP = RP(1843);
+     async function sP(PP, JP) {
+       try {
+         return await fP.e.getGame(PP, JP, !0)
+       } catch (RP) {
+         if ((0, fP.f)(RP)) throw RP;
+         return console.error("Failed to get game, asking again", RP), await fP.e.getGame(PP, JP, !0)
+       }
+     }
+     async function SP(PP) {
+       const JP = await fetch(`${AP.clientSideServerUrls.s3Url}/${PP}`, {
+         headers: {
+           Accept: "application/json"
+         }
+       });
+ ... (10 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L24-L784` → after: `L37-L39`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R37) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L37-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/140.js#L37-L39) · [Before (L24-L784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/140.js#L24-L784)

```diff
-       let {
-         label: px,
-         onClick: gx,
-         checked: Zx,
-         circleInfoText: Px,
-         className: Fx,
-         disabled: fx,
-         note: kx
-       } = xx;
-       return (0, wx.jsxs)("div", {
-         "aria-disabled": fx || void 0,
-         "data-pad-focusable": !0,
-         className: zx()("SettingBox CheckboxContainer", {
-           [Fx]: Fx,
-           SettingBoxDisabled: fx
-         }),
- ... (745 more removed lines; see GitHub link above)
+       return {
+         packKey: async JP => (await (0, AP.g)(PP, JP)).customTexturePackKey,
+         fetchPack: AP.c
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/141.js` (0b7cto.2022fe5f → i61msn.7a9e44af)

- **File**: `bundles/bloxd.io/chunks/js/141.js` (39 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5)

#### 1. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/141.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/141.js#L4)

```diff
-   7090: (xx, px, gx) => {
+   7075: (PP, JP, RP) => {
```

#### 2. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L7` → after: `L8-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/141.js#L8-L9) · [Before (L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/141.js#L7)

```diff
-       g: () => zx
+       h: () => zP,
+       i: () => HP
```

#### 3. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L9-L18` → after: `L11-L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L11-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/141.js#L11-L21) · [Before (L9-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/141.js#L9-L18)

```diff
-     var Zx = gx(74),
-       Px = gx(1770),
-       Ux = gx(1429),
-       bx = gx(110),
-       Fx = gx(5164),
-       fx = gx(1526);
- 
-     function zx() {
-       return !(0, bx.isMobile)()
-     }
+     var AP = RP(71),
+       fP = RP(7079),
+       sP = RP(5937),
+       SP = RP(1673),
+       GP = RP(4538),
+       lP = RP(1337),
+       wP = RP.n(lP),
+       IP = RP(1658),
+       gP = RP(2160),
+       jP = RP(7105),
+       vP = RP(1536);
```

#### 4. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L23-L24` → after: `L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/141.js#L31) · [Before (L23-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/141.js#L23-L24)

```diff
-         openFolderPicker: gx,
-         onFiles: bx
+         note: IP
```

#### 5. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L30-L50` → after: `L34-L65`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L34-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/141.js#L34-L65) · [Before (L30-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/141.js#L30-L50)

```diff
-         className: "PackPickButtons",
-         "data-pad-mouse-only": !0,
-         children: [(0, fx.jsx)("input", {
-           ref: sx,
-           type: "file",
-           accept: ".zip,application/zip",
-           hidden: !0,
-           onChange: function(xx) {
-             const px = Array.from(xx.target.files);
-             xx.target.value = "", bx(px)
-           }
-         }), zx() && (0, fx.jsx)(Px.g, {
-           disabled: px,
-           onClick: gx,
-           children: kx("general:chooseFolder")
-         }), (0, fx.jsx)(Px.g, {
- ... (5 more removed lines; see GitHub link above)
+         "aria-disabled": lP || void 0,
+         "data-pad-focusable": !0,
+         className: wP()("SettingBox CheckboxContainer", {
+           [GP]: GP,
+           SettingBoxDisabled: lP
+         }),
+         onClick: () => {
+           lP || RP(!AP)
+         },
+         children: [(0, vP.jsxs)("div", {
+           className: "CheckboxInputAndText",
+           children: [(0, vP.jsx)("label", {
+             className: "CheckboxClickableLabel",
+             children: (0, vP.jsx)(sP.b, {
+               className: "SettingsCheckbox",
+               checked: AP,
+ ... (16 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L74-L76` → after: `L72-L89`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R72) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L72-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/141.js#L72-L89) · [Before (L74-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/141.js#L74-L76)

```diff
-         diagnostics: px,
-         more: gx = 0,
-         t: Zx
+         name: JP,
+         onChange: RP,
+         min: fP,
+         max: sP,
+         step: GP,
+         initValue: lP,
+         circleInfoText: IP,
+         format: gP,
+         formatLabel: jP = gP,
+         className: yP,
+         padStep: zP,
+         disabled: pP = !1,
+         selectableMax: xP,
+         cappedNote: HP,
+         cappedNoteOnPush: ZP = !1,
+         note: nP,
+ ... (2 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L78-L100` → after: `L91-L136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R91) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L91-L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/141.js#L91-L136) · [Before (L78-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/141.js#L78-L100)

```diff
-       return (0, Ux.jsxs)("ul", {
-         className: "ShaderPackDiagnostics",
-         children: [px.map(((xx, px) => {
-           const gx = (0, Px.h)(xx),
-             Fx = function(xx, px) {
-               const gx = (0, Px.e)(null !== xx && void 0 !== xx ? xx : []);
-               if (0 === gx.length) return null;
-               return gx.map((xx => xx.map((xx => px(bx[xx]))).join(", "))).join("; ")
-             }(xx.variants, Zx);
-           return (0, Ux.jsxs)("li", {
-             children: [gx && (0, Ux.jsx)("span", {
-               className: "ShaderPackDiagnosticLocation",
-               children: gx
-             }), xx.message, Fx && (0, Ux.jsx)("span", {
-               className: "ShaderPackDiagnosticVariants",
-               children: Zx("shaderPack:onlyIn", {
- ... (7 more removed lines; see GitHub link above)
+       const [hP, aP] = (0, AP.useState)(lP), YP = (0, AP.useRef)(lP), [iP, WP] = (0, AP.useState)(!1);
+       (0, AP.useEffect)((() => {
+         lP !== YP.current && WP(!1), YP.current = lP, aP(lP)
+       }), [lP]), (0, AP.useEffect)((() => {
+         WP(!1)
+       }), [xP]);
+       const mP = void 0 !== xP && xP < sP,
+         OP = mP ? {
+           "--slider-selectable": (xP - fP) / (sP - fP)
+         } : void 0,
+         rP = mP && HP && (!ZP || iP) ? HP : nP,
+         XP = (0, vP.jsxs)("div", {
+           className: "SliderText",
+           children: [`${JP}: ${jP?jP(hP):hP}`, IP && (0, vP.jsx)(SP.c, {
+             className: "SettingsTextInputCircleInfo",
+             hoverInfo: IP
+ ... (30 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L110-L111` → after: `L287-L290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L287-L290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/141.js#L287-L290) · [Before (L110-L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/141.js#L110-L111)

```diff
-         diagnostics: Px,
-         t: bx
+         options: RP,
+         value: AP,
+         onChange: fP,
+         circleInfoText: sP
```

#### 9. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L113` → after: `L292-L293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L292-L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/141.js#L292-L293) · [Before (L113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/141.js#L113)

```diff
-       return 0 === Px.length ? null : (0, Ux.jsxs)(Ux.Fragment, {
+       return (0, vP.jsxs)("div", {
+         className: "SettingBox SegmentedSettingRow",
```

#### 10. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L115-L121` → after: `L295-L304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L295-L304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/141.js#L295-L304) · [Before (L115-L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/141.js#L115-L121)

```diff
-           className: px,
-           children: [(0, Ux.jsx)(Zx.b, {
-             name: "triangle-exclamation"
-           }), " ", bx(gx)]
-         }), (0, Ux.jsx)(Fx, {
-           diagnostics: Px,
-           t: bx
+           className: "SliderText",
+           children: [JP, sP && (0, vP.jsx)(SP.c, {
+             className: "SettingsTextInputCircleInfo",
+             hoverInfo: sP
+           })]
+         }), (0, vP.jsx)(GP.b, {
+           ariaLabel: JP,
+           options: RP,
+           value: AP,
+           onChange: fP
```

#### 11. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L126-L129` → after: `L309-L311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L309-L311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/141.js#L309-L311) · [Before (L126-L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/141.js#L126-L129)

```diff
-   8682: (xx, px, gx) => {
-     gx.d(px, {
-       b: () => lx,
-       d: () => Ix
+   8760: (PP, JP, RP) => {
+     RP.r(JP), RP.d(JP, {
+       default: () => EP
```

#### 12. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L131-L132` → after: `L313-L332`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L313-L332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/141.js#L313-L332) · [Before (L131-L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/141.js#L131-L132)

```diff
-     var Zx = gx(74),
-       Px = gx(1352),
+     var AP = RP(71),
+       fP = RP(1871),
+       sP = RP(8653),
+       SP = RP(433),
+       GP = RP(457),
+       lP = RP(1895),
+       wP = RP(1797),
+       IP = RP(1857),
+       gP = RP(1784),
+       jP = RP(1673),
+       vP = RP(1968),
+       yP = RP(4418),
+       zP = RP(4826),
+       pP = RP(6210),
+       xP = RP(1357),
+       LP = RP(1843),
+ ... (4 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L134-L142` → after: `L334-L340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R334) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L334-L340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/141.js#L334-L340) · [Before (L134-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/141.js#L134-L142)

```diff
-       bx = gx(7013),
-       Fx = gx(1780),
-       fx = gx(1693),
-       zx = gx(1429),
-       kx = gx(8687),
-       sx = gx(5217),
-       ax = gx(7083),
-       wx = gx(7090),
-       Nx = gx(1526);
+       hP = RP(1706),
+       aP = RP(1658),
+       YP = RP(8646),
+       iP = RP(1536);
+     const WP = (0, AP.lazy)((() => Promise.all([RP.e(135), RP.e(101), RP.e(164), RP.e(162), RP.e(142)]).then((() => RP(8687))).then((PP => ({
+       default: PP.ShaderPackPublishForm
+     })))));
```

#### 14. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L146-L148` → after: `L344-L346`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L344-L346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/141.js#L344-L346) · [Before (L146-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/141.js#L146-L148)

```diff
-         busy: px,
-         disabled: gx,
-         onFiles: Zx
+         details: JP,
+         owner: RP,
+         onChanged: fP
```

#### 15. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L152-L184` → after: `L350-L481`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L350-L481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/141.js#L350-L481) · [Before (L152-L184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/141.js#L152-L184)

```diff
-       } = (0, zx.D)(), {
-         getRootProps: kx,
-         getInputProps: sx,
-         isDragActive: ax,
-         open: lx
-       } = (0, bx.d)({
-         onDrop: Zx,
-         noClick: !0,
-         noKeyboard: !0,
-         useFsAccessApi: !1,
-         disabled: gx
-       });
-       return (0, Nx.jsxs)("div", {
-         ...kx({
-           className: Ux()("ShaderPackDropZone", {
-             ActiveDrag: ax,
- ... (17 more removed lines; see GitHub link above)
+       } = (0, ZP.A)(), GP = (0, IP.useNavigatePreserveSearch)(), {
+         userContext: lP
+       } = (0, xP.e)(), [jP, vP] = (0, AP.useState)(!1), [yP, zP] = (0, AP.useState)(null), [pP, HP] = (0, AP.useState)(!1), {
+         packId: nP,
+         name: DP,
+         description: mP,
+         live: OP
+       } = JP;
+       async function rP(PP) {
+         let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : fP;
+         vP(!0), zP(null);
+         try {
+           await PP(), JP()
+         } catch (RP) {
+           console.error("Failed to change a shader pack", RP), zP((0, YP.s)(RP, SP, "shaderPackListing:ownerActionFailed"))
+         } finally {
+ ... (116 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L186-L187` → after: `L483-L488`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L483-L488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/141.js#L483-L488) · [Before (L186-L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/141.js#L186-L187)

```diff
-             openFolderPicker: lx,
-             onFiles: Zx
+             onClick: () => {
+               rP((() => LP.e.setShaderPackBanned(lP, nP, !RP.isBanned)))
+             },
+             children: [(0, iP.jsx)(hP.b, {
+               name: RP.isBanned ? "circle-check" : "ban"
+             }), " ", RP.isBanned ? "Unban" : "Ban"]
```

#### 17. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L196-L210` → after: `L520-L585`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L520-L585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/141.js#L520-L585) · [Before (L196-L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/141.js#L196-L210)

```diff
-       } = (0, zx.D)(), [gx, Px] = (0, Zx.useState)(!1), [Ux, bx] = (0, Zx.useState)(null), Fx = (0, Zx.useRef)(!1);
-       return {
-         loading: gx,
-         error: Ux,
-         setError: bx,
-         onFiles: async function(gx) {
-           if (!Fx.current) {
-             Fx.current = !0, Px(!0), bx(null);
-             try {
-               await xx(await (0, kx.b)(gx))
-             } catch (Zx) {
-               Zx instanceof sx.d ? bx((0, ax.k)(px, Zx.translationKey, Zx.params)) : (console.error("Failed to load the shader pack", Zx), bx(px("shaderPack:unexpectedError")))
-             } finally {
-               Fx.current = !1, Px(!1)
-             }
+       } = (0, ZP.A)(), [fP] = (0, cP.j)(), [SP, GP] = (0, AP.useState)(fP), [lP, wP] = (0, AP.useState)(!1), [IP, gP] = (0, AP.useState)(!1), {
+         s3Url: jP
+       } = NP.clientSideServerUrls, {
+         width: vP,
+         height: yP
+       } = sP.v.large, zP = (0, sP.x)(jP, JP, SP, "large"), {
+         renderVersion: pP
+       } = JP;
+       return (0, iP.jsxs)("div", {
+         className: "ShaderPackPreviews",
+         children: [(0, iP.jsx)(kP.d, {
+           selected: SP,
+           onSelect: PP => {
+             GP(PP), wP(!1)
+           },
+           imageUrl: PP => (0, sP.x)(jP, JP, PP, "thumb")
+ ... (50 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L212-L229` → after: `L587-L588`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R587) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L587-L588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/141.js#L587-L588) · [Before (L212-L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/141.js#L212-L229)

```diff
-         }
-       }
-     }
-   },
-   7083: (xx, px, gx) => {
-     gx.d(px, {
-       e: () => Fx,
-       h: () => bx,
-       k: () => Ux
-     });
-     var Zx = gx(4890);
-     const Px = [xx => xx.strict ? "strict" : "nonStrict", xx => xx.program];
- 
-     function Ux(xx, px) {
-       let gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
-       const Zx = {};
- ... (2 more removed lines; see GitHub link above)
+         })]
+       })
```

#### 19. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L233` → after: `L592-L622`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L592-L622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/141.js#L592-L622) · [Before (L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/141.js#L233)

```diff
-       return null === xx.file ? null : xx.line > 0 ? `${xx.file}:${xx.line}` : xx.file
+       let {
+         fullUrl: JP,
+         largeUrl: RP,
+         alt: fP,
+         onClose: sP
+       } = PP;
+       const SP = (0, AP.useRef)(null);
+       return (0, XP.t)("popup", SP, sP), (0, AP.useEffect)((() => {
+         function PP(PP) {
+           "Escape" === PP.key && (PP.stopPropagation(), sP())
+         }
+         return window.addEventListener("keydown", PP, !0), () => {
+           window.removeEventListener("keydown", PP, !0)
+         }
+       }), [sP]), (0, OP.createPortal)((0, iP.jsxs)("div", {
+         ref: SP,
+ ... (15 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L237-L241` → after: `L627-L637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R627) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L627-L637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/141.js#L627-L637) · [Before (L237-L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/141.js#L237-L241)

```diff
-       const px = new Map(xx.map((xx => [fx(xx).join("."), xx])));
-       if (0 === px.size) return [];
-       const gx = kx([...px.values()]);
-       return 0 === gx[0].length ? [] : gx
-     }
+       let {
+         item: JP,
+         packUrl: RP,
+         baselineUrl: fP
+       } = PP;
+       const {
+         t: SP
+       } = (0, ZP.A)(), [GP, lP] = (0, AP.useState)(50), wP = (0, AP.useRef)(!1), IP = (0, AP.useRef)(null), {
+         width: gP,
+         height: jP
+       } = sP.v.large;
```

#### 21. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L243-L244` → after: `L639-L708`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L639-L708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/141.js#L639-L708) · [Before (L243-L244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/141.js#L243-L244)

```diff
-     function fx(xx) {
-       return Px.map((px => px(xx)))
+       function vP(PP) {
+         lP((JP => (0, rP.e)(JP + PP, 0, 100)))
+       }
+ 
+       function yP(PP) {
+         const JP = PP.currentTarget.getBoundingClientRect();
+         lP((0, rP.e)((PP.clientX - JP.left) / JP.width * 100, 0, 100))
+       }
+       return (0, oP.f)(IP, {
+         adjust: PP => {
+           vP(PP * dP)
+         },
+         setFraction: PP => {
+           lP(100 * PP)
+         },
+         endDrag: () => {}
+ ... (54 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L249-L259` → after: `L712-L725`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R712) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L712-L725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/141.js#L712-L725) · [Before (L249-L259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/141.js#L249-L259)

```diff
-       const px = Px.map((px => new Set(xx.map(px)))),
-         gx = px.reduce(((xx, px) => xx * px.size), 1),
-         Zx = px.every(((xx, px) => 1 === xx.size || xx.size === zx[px]));
-       if (gx === xx.length && Zx) return [Px.filter(((xx, gx) => 1 === px[gx].size)).map((px => px(xx[0])))];
-       let Ux = null;
-       for (let bx = 0; bx < Px.length; bx++) {
-         if (1 === px[bx].size) continue;
-         const gx = sx(xx, Px[bx]).flatMap(kx);
-         (null === Ux || gx.length < Ux.length) && (Ux = gx)
-       }
-       return Ux
+       let {
+         side: JP,
+         onClick: RP,
+         children: AP
+       } = PP;
+       return (0, iP.jsx)("button", {
+         type: "button",
+         className: `ShaderPackStageButton ${JP}`,
+         onClick: RP,
+         children: (0, iP.jsx)("span", {
+           className: "ShaderPackStageButtonFace SmallTextBold",
+           children: AP
+         })
+       })
```

#### 23. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L262-L267` → after: `L740-L784`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R740) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L740-L784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/141.js#L740-L784) · [Before (L262-L267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/141.js#L262-L267)

```diff
-     function sx(xx, px) {
-       const gx = new Map;
-       for (const Px of xx) {
-         var Zx;
-         const xx = px(Px);
-         gx.set(xx, [...null !== (Zx = gx.get(xx)) && void 0 !== Zx ? Zx : [], Px])
+     function bP(PP) {
+       const {
+         userContext: JP
+       } = (0, xP.e)(), [fP, sP] = (0, AP.useState)(null), [SP, GP] = (0, AP.useState)(!1), [lP, wP] = (0, AP.useState)(!1), [IP, gP] = (0, AP.useState)(null), jP = null === PP || void 0 === PP ? void 0 : PP.packId, vP = null === PP || void 0 === PP ? void 0 : PP.sourceHash;
+       return (0, AP.useEffect)((() => {
+         if (GP(!1), gP(null), void 0 === jP) return;
+         let PP = !1;
+         return Promise.all([(0, HP.hasUsableWebGpuAdapter)(), (0, UP.c)()]).then((JP => {
+           let [RP, AP] = JP;
+           var fP;
+           PP || (sP(RP), GP((null === AP || void 0 === AP || null === (fP = AP.listing) || void 0 === fP ? void 0 : fP.packId) === jP && AP.listing.sourceHash === vP))
+         })).catch((JP => {
+           console.error("Failed to check whether this shader pack can be used", JP), PP || sP(!1)
+         })), () => {
+           PP = !0
+         }
+ ... (29 more added lines; see GitHub link above)
```

#### 24. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L296-L297` → after: `L790`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R790) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/141.js#L790) · [Before (L296-L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/141.js#L296-L297)

```diff
-         existing: dx,
-         onPublished: qx
+         packUse: JP
```

#### 25. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L301` → after: `L794-L829`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R794) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L794-L829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/141.js#L794-L829) · [Before (L301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/141.js#L301)

```diff
-       } = (0, Nx.D)(), {
+       } = (0, ZP.A)(), {
+         webGpuUsable: AP,
+         inUse: fP,
+         busy: sP,
+         errorKey: SP,
+         use: GP
+       } = JP, lP = (0, MP.e)(), wP = fP && !lP;
+       return (0, iP.jsxs)("div", {
+         className: "ShaderPackUse",
+         children: [(0, iP.jsxs)(gP.j, {
+           disabled: !0 !== AP || fP || lP,
+           loading: sP,
+           onClick: GP,
+           children: [(0, iP.jsx)(hP.b, {
+             name: wP ? "check" : "download"
+           }), " ", RP(wP ? "shaderPackListing:inUse" : "shaderPackListing:use")]
+ ... (20 more added lines; see GitHub link above)
```

#### 26. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L304-L323` → after: `L832-L848`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R832) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L832-L848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/141.js#L832-L848) · [Before (L304-L323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/141.js#L304-L323)

```diff
-       } = (0, kx.c)(), [Tx, Cx] = (0, Zx.useState)(null), [Hx, Bx] = (0, Zx.useState)(0), [ex, Xx] = (0, Zx.useState)(null !== (px = null === dx || void 0 === dx ? void 0 : dx.name) && void 0 !== px ? px : ""), yx = (0, Zx.useRef)(ex), Dx = (0, Zx.useRef)(""), Jx = xx => {
-         yx.current = xx, Xx(xx)
-       }, [Qx, Kx] = (0, Zx.useState)(null !== (gx = null === dx || void 0 === dx ? void 0 : dx.description) && void 0 !== gx ? gx : ""), Wx = (0, Zx.useRef)(Qx), tx = (0, Zx.useRef)(""), Ox = xx => {
-         Wx.current = xx, Kx(xx)
-       }, [Vx, Mx] = (0, Zx.useState)(!1), {
-         loading: Gx,
-         error: Sx,
-         setError: ux,
-         onFiles: ix
-       } = (0, ax.d)((async xx => {
-         const px = await (0, lx.loadPageShaderPackCompiler)();
-         if (!px) return void ux(nx("shaderPack:compilerUnavailable"));
-         const gx = await (0, Ix.g)(px, xx.files, !1);
-         if (Cx({
-             pack: xx,
-             validation: gx,
- ... (4 more removed lines; see GitHub link above)
+       } = (0, xP.e)(), [jP, yP] = (0, AP.useState)(null), [zP, HP] = (0, AP.useState)(null), [nP, DP] = (0, AP.useState)(0), TP = (0, AP.useRef)(0);
+ 
+       function hP() {
+         var PP;
+         null !== (PP = (0, IP.getPreviousLocation)()) && void 0 !== PP && PP.startsWith(YP.V) ? RP(-1) : RP(YP.V)
+       }(0, pP.e)(hP), (0, cP.c)(), (0, AP.useEffect)((() => {
+         if (GP || void 0 === sP) return;
+         const PP = ++TP.current;
+         HP(null), LP.e.getShaderPack(SP, sP).then((JP => {
+           TP.current === PP && yP(JP)
+         })).catch((JP => {
+           TP.current === PP && (console.error("Failed to get the shader pack", JP), yP(null), HP({
+             error: JP
+           }))
+         }))
+       }), [sP, SP, GP, nP]);
+ ... (1 more added lines; see GitHub link above)
```

#### 27. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L325-L336` → after: `L850-L862`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R850) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L850-L862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/141.js#L850-L862) · [Before (L325-L336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/141.js#L325-L336)

```diff
-         }
-       })), rx = !Lx && !ox.isLoggedIn() && !Ux.b.offlineMode, mx = ex.trim(), Ex = mx.length < Px.F, jx = null !== Tx && !1 !== (null === (sx = Tx.validation) || void 0 === sx ? void 0 : sx.ok) && !Gx && !Ex && !rx && !Lx;
-       return (0, vx.jsxs)("div", {
-         className: "ShaderPackPublishForm",
-         children: [(0, vx.jsx)("p", {
-           className: "ShaderPackPublishIntro",
-           children: dx ? nx("shaderPackListing:uploadIntro", {
-             minutes: String(Px.K / 6e4)
-           }) : nx("shaderPackListing:publishIntro")
-         }), (0, vx.jsx)(hx, {}), rx && (0, vx.jsx)("div", {
-           className: "ShaderPackPublishNote Warning",
-           children: nx("shaderPackListing:publishNeedsLogin")
+         },
+         WP = (null === jP || void 0 === jP ? void 0 : jP.packId) === sP ? jP : null,
+         OP = (0, cP.k)(),
+         rP = bP(null !== (PP = null === WP || void 0 === WP ? void 0 : WP.live) && void 0 !== PP ? PP : null),
+         XP = null !== WP && void 0 !== WP && WP.live ? (0, iP.jsx)(uP, {
+           item: WP.live,
+           favourites: OP,
+           packUse: rP
+         }) : null;
+       return (0, iP.jsxs)("article", {
+         className: "ShaderPackInformation AnimFadeIn",
+         children: [null !== WP && (0, iP.jsx)(vP.b, {
+           meta: (0, lP._)(WP.name)
```

#### 28. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L338-L356` → after: `L864-L873`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R864) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L864-L873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/141.js#L864-L873) · [Before (L338-L356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/141.js#L338-L356)

```diff
-           busy: Gx,
-           disabled: Gx || Vx,
-           onFiles: xx => {
-             Cx(null), ix(xx)
-           }
-         }), Tx && (0, vx.jsxs)("div", {
-           className: "ShaderPackPublishSummary",
-           children: [(0, vx.jsx)("div", {
-             className: "ShaderPackPublishPackName",
-             children: Tx.pack.manifest.name
-           }), (0, vx.jsxs)("div", {
-             className: "ShaderPackPublishPackSize",
-             children: [nx("shaderPackListing:sizeValue", {
-               kilobytes: String((0, cx.W)(Tx.sourceBytes))
-             }), " \xb7", " ", nx("shaderPackListing:filesValue", {
-               files: String(Tx.pack.files.length)
- ... (3 more removed lines; see GitHub link above)
+           onClick: hP,
+           children: JP("shaderPackListing:backToPacks")
+         }), null === WP && null === zP && (0, iP.jsx)("div", {
+           className: "ShaderPackInformationMessage",
+           children: (0, iP.jsx)(wP.b, {})
+         }), null !== zP && (0, iP.jsxs)("div", {
+           className: "ShaderPackInformationMessage",
+           children: [(0, YP.s)(zP.error, JP, "shaderPackListing:loadPackFailed"), (0, iP.jsx)(gP.c, {
+             onClick: aP,
+             children: JP("general:tryAgain")
```

#### 29. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L358-L384` → after: `L875-L893`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R875) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L875-L893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/141.js#L875-L893) · [Before (L358-L384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/141.js#L358-L384)

```diff
-         }), !dx && (0, vx.jsxs)(vx.Fragment, {
-           children: [(0, vx.jsxs)("label", {
-             className: "ShaderPackPublishField",
-             children: [(0, vx.jsx)("span", {
-               children: nx("general:name")
-             }), (0, vx.jsx)(zx.d, {
-               className: "ShaderPackPublishInput",
-               defaultValue: ex,
-               maxLength: Px.E,
-               onValueChange: Jx
-             }, Hx), Tx && Ex && (0, vx.jsx)("span", {
-               className: "ShaderPackPublishHint",
-               children: nx("shaderPackListing:nameTooShort", {
-                 min: String(Px.F)
-               })
-             })]
- ... (11 more removed lines; see GitHub link above)
+         }), null !== WP && null === zP && (0, iP.jsxs)("div", {
+           className: "ShaderPackInformationBody",
+           children: [(0, iP.jsxs)("header", {
+             className: "ShaderPackInformationHeader",
+             children: [(0, iP.jsx)("h1", {
+               className: "FullyFancyText",
+               children: WP.name
+             }), XP]
+           }), WP.live && (0, iP.jsx)(qP, {
+             item: WP.live
+           }), WP.live && (0, iP.jsx)(PJ, {
+             item: WP.live,
+             ownerPreview: WP.ownerPreview,
+             bloxdhubSlug: WP.bloxdhubSlug,
+             actions: XP
+           }), WP.owner && (0, iP.jsx)(mP, {
+ ... (3 more added lines; see GitHub link above)
```

#### 30. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L386-L392` → after: `L895-L911`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R895) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L895-L911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/141.js#L895-L911) · [Before (L386-L392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/141.js#L386-L392)

```diff
-         }), Sx && (0, vx.jsx)("div", {
-           className: "ShaderPackPublishNote Error",
-           children: Sx
-         }), (0, vx.jsxs)(fx.p, {
-           className: "ShaderPackPublishButton",
-           disabled: !jx,
-           loading: Vx,
+         })]
+       })
+     }
+ 
+     function uP(PP) {
+       let {
+         item: JP,
+         favourites: RP,
+         packUse: AP
+       } = PP;
+       const fP = RP.isFavourite(JP.packId);
+       return (0, iP.jsxs)("div", {
+         className: "ShaderPackInformationActions",
+         children: [HP.featureFlags.settings.canUseShaderPacks && (0, iP.jsx)(VP, {
+           packUse: AP
+         }), (0, iP.jsx)(gP.u, {
+ ... (1 more added lines; see GitHub link above)
```

#### 31. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L394-L424` → after: `L913`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R913) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/141.js#L913) · [Before (L394-L424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/141.js#L394-L424)

```diff
-             !async function() {
-               var xx;
-               if (!Tx) return;
-               const {
-                 name: px,
-                 description: gx
-               } = null !== dx && void 0 !== dx ? dx : {
-                 name: mx,
-                 description: Qx.trim()
-               }, Zx = {
-                 packId: null !== (xx = null === dx || void 0 === dx ? void 0 : dx.packId) && void 0 !== xx ? xx : null,
-                 name: px,
-                 description: gx,
-                 apiVersion: Tx.pack.manifest.apiVersion,
-                 files: (0, bx.w)(Tx.pack.files),
-                 keepCircleShadows: !0 === Tx.pack.manifest.keepCircleShadows
- ... (15 more removed lines; see GitHub link above)
+             RP.toggle(JP.packId)
```

#### 32. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L426-L428` → after: `L915-L916`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R915) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L915-L916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/141.js#L915-L916) · [Before (L426-L428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/141.js#L426-L428)

```diff
-           children: [(0, vx.jsx)(Fx.b, {
-             name: "upload"
-           }), " ", nx(dx ? "shaderPackListing:uploadButton" : "shaderPackListing:publishButton")]
+           isLiked: !0 === fP,
+           isLoading: null === fP
```

#### 33. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L436` → after: `L923-L926`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R923) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L923-L926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/141.js#L923-L926) · [Before (L436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/141.js#L436)

```diff
-         picked: gx
+         item: JP,
+         ownerPreview: RP,
+         bloxdhubSlug: AP,
+         actions: fP
```

#### 34. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L440-L453` → after: `L930-L971`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R930) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L930-L971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/141.js#L930-L971) · [Before (L440-L453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/141.js#L440-L453)

```diff
-       } = (0, Nx.D)(), {
-         validation: Px
-       } = gx;
-       if (null === Px) return (0, vx.jsx)("div", {
-         className: "ShaderPackPublishNote",
-         children: Zx("shaderPackListing:publishUnchecked")
-       });
-       if (!Px.ok) {
-         const {
-           forWarnings: xx,
-           errors: px,
-           warnings: gx
-         } = (0, Ix.e)(Px);
-         return (0, vx.jsxs)(vx.Fragment, {
+       } = (0, ZP.A)(), lP = (0, zP.r)(), wP = null === AP ? null : (0, sP.d)(AP);
+       return (0, iP.jsxs)("div", {
+         className: "ShaderPackFacts",
+         children: [JP.description && (0, iP.jsx)("p", {
+           className: "ShaderPackDescription",
+           children: JP.description
+         }), (0, iP.jsxs)("div", {
+           className: "ShaderPackFeatureList",
+           children: [(null !== RP || null !== wP) && (0, iP.jsx)("div", {
+             className: "ShaderPackAuthor",
+             children: null !== RP ? (0, iP.jsxs)(iP.Fragment, {
+               children: [(0, iP.jsx)(yP.f, {
+                 playerSocialPreview: RP,
+                 showLocation: !1,
+                 linkToProfile: !0
+               }), null !== wP && (0, iP.jsx)("a", {
+ ... (26 more added lines; see GitHub link above)
```

#### 35. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L455-L467` → after: `L973-L1007`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R973) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L973-L1007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/141.js#L973-L1007) · [Before (L455-L467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/141.js#L455-L467)

```diff
-             className: "ShaderPackPublishNote Error",
-             children: [(0, vx.jsx)(Fx.b, {
-               name: "triangle-exclamation"
-             }), " ", Zx(xx ? "shaderPack:notThisBrowser" : "shaderPackListing:publishHasErrors")]
-           }), (0, vx.jsx)(sx.b, {
-             diagnostics: px,
-             more: Px.moreErrors,
-             t: Zx
-           }), (0, vx.jsx)(sx.c, {
-             className: "ShaderPackPublishNote Warning",
-             label: "shaderPack:notEveryBrowser",
-             diagnostics: gx,
-             t: Zx
+             children: [(0, iP.jsx)("dt", {
+               children: GP("shaderPackListing:downloads")
+             }), (0, iP.jsx)("dd", {
+               children: (0, SP.X)(JP.downloads)
+             })]
+           }), (0, iP.jsx)(JJ, {
+             label: GP("shaderPackListing:updated"),
+             time: JP.listedUpdatedAt,
+             now: lP
+           }), (0, iP.jsx)(JJ, {
+             label: GP("shaderPackListing:created"),
+             time: JP.publishedAt,
+             now: lP
+           }), null !== JP.gpuCost && (0, iP.jsxs)("div", {
+             children: [(0, iP.jsx)("dt", {
+               children: GP("shaderPackListing:lag")
+ ... (19 more added lines; see GitHub link above)
```

#### 36. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L471-L487` → after: `L1030-L1038`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R1030) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L1030-L1038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/141.js#L1030-L1038) · [Before (L471-L487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/141.js#L471-L487)

```diff
-       return (0, vx.jsxs)(vx.Fragment, {
-         children: [(0, vx.jsxs)("div", {
-           className: "ShaderPackPublishNote Ready",
-           children: [(0, vx.jsx)(Fx.b, {
-             name: "circle-check"
-           }), " ", Zx("shaderPackListing:publishReady")]
-         }), (0, vx.jsx)(sx.c, {
-           className: "ShaderPackPublishNote Warning",
-           label: "shaderPack:offInStrict",
-           diagnostics: Px.offInStrict,
-           t: Zx
-         }), (0, vx.jsx)(sx.c, {
-           className: "ShaderPackPublishNote Warning",
-           label: "shaderPack:notEveryBrowser",
-           diagnostics: null !== (px = Px.warnings) && void 0 !== px ? px : [],
-           t: Zx
- ... (1 more removed lines; see GitHub link above)
+       return (0, iP.jsx)(jP.g, {
+         tooltipInner: SP.toLocaleString(),
+         children: (0, iP.jsxs)("div", {
+           children: [(0, iP.jsx)("dt", {
+             children: JP
+           }), (0, iP.jsx)("dd", {
+             children: lP
+           })]
+         })
```

#### 37. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L490` → after: `L1041-L1049`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R1041) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L1041-L1049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/141.js#L1041-L1049) · [Before (L490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/141.js#L490)

```diff
-     const qx = "\0";
+   },
+   8660: (PP, JP, RP) => {
+     RP.d(JP, {
+       c: () => GP
+     });
+     var AP = RP(1337),
+       fP = RP.n(AP),
+       sP = RP(1442),
+       SP = RP(1536);
```

#### 38. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L492` → after: `L1051-L1083`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R1051) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L1051-L1083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/141.js#L1051-L1083) · [Before (L492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/141.js#L492)

```diff
-     function hx() {
+     function GP(PP) {
+       let {
+         item: JP,
+         className: RP
+       } = PP;
+       const {
+         t: AP
+       } = (0, sP.A)();
+       return null === JP.renderId || JP.previewsOutdated ? (0, SP.jsx)("div", {
+         className: fP()("ShaderPackPreviewsNotice", RP),
+         children: (0, SP.jsx)("span", {
+           children: AP(null === JP.renderId ? "shaderPackListing:screenshotsNotGenerated" : "shaderPackListing:screenshotsNotRegenerated")
+         })
+       }) : null
+     }
+   },
+ ... (17 more added lines; see GitHub link above)
```

#### 39. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L495-L506` → after: `L1086-L1110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R1086) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L1086-L1110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/141.js#L1086-L1110) · [Before (L495-L506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/141.js#L495-L506)

```diff
-       } = (0, Nx.D)(), [px, gx] = xx("shaderPackListing:bloxdhubHelp", {
-         site: qx
-       }).split(qx);
-       return (0, vx.jsxs)("p", {
-         className: "ShaderPackPublishIntro",
-         children: [px, (0, vx.jsx)("a", {
-           className: "ShaderPackPublishLink",
-           href: Px.j,
-           target: "_blank",
-           rel: "noopener noreferrer",
-           children: Px.e
-         }), gx]
+       } = (0, SP.A)();
+       return (0, lP.jsx)("div", {
+         className: "ShaderPackViewPicker",
+         children: sP.K.map((PP => {
+           const sP = AP(PP);
+           return (0, lP.jsxs)("button", {
+             type: "button",
+             "aria-pressed": PP === JP,
+             className: fP()("ShaderPackViewOption", {
+               Selected: PP === JP
+             }),
+             onClick: () => {
+               RP(PP)
+             },
+             children: [null !== sP && (0, lP.jsx)("img", {
+               src: sP,
+ ... (9 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/142.js` (0b7cto.2022fe5f → i61msn.7a9e44af)

- **File**: `bundles/bloxd.io/chunks/js/142.js` (35 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0)

#### 1. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L5-L19301` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/142.js#L4) · [Before (L5-L19301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/142.js#L5-L19301)

```diff
-   8268: function(xx, px, gx) {
-     var Zx;
-     ! function() {
-       var Px, Ux = 1e9,
-         bx = {
-           precision: 20,
-           rounding: 4,
-           toExpNeg: -7,
-           toExpPos: 21,
-           LN10: "2.302585092994045684017991454684364207601101488628772976033327900967572609677352480235997205089598298341967784042286"
-         },
-         Fx = !0,
-         fx = "[DecimalError] ",
-         zx = fx + "Invalid argument: ",
-         kx = fx + "Exponent out of range: ",
-         sx = Math.floor,
- ... (19281 more removed lines; see GitHub link above)
+   7119: (PP, JP, RP) => {
```

#### 2. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L19303-L19315` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/142.js#L6-L7) · [Before (L19303-L19315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/142.js#L19303-L19315)

```diff
-       C: () => lx,
-       D: () => Nx,
-       F: () => wx,
-       G: () => dx,
-       b: () => Tx,
-       e: () => ox,
-       i: () => qx,
-       k: () => Lx,
-       n: () => Yx,
-       p: () => hx,
-       q: () => nx,
-       u: () => Ix,
-       y: () => cx
+       c: () => IP,
+       g: () => wP
```

#### 3. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L19317-L19376` → after: `L9-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L9-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/142.js#L9-L14) · [Before (L19317-L19376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/142.js#L19317-L19376)

```diff
-     var Zx = gx(7237),
-       Px = gx.n(Zx),
-       Ux = gx(7244),
-       bx = gx.n(Ux),
-       Fx = gx(7249),
-       fx = gx.n(Fx),
-       zx = gx(7246),
-       kx = gx.n(zx),
-       sx = gx(7474),
-       ax = gx.n(sx),
-       wx = function(xx) {
-         return 0 === xx ? 0 : xx > 0 ? 1 : -1
-       },
-       Nx = function(xx) {
-         return Px()(xx) && xx.indexOf("%") === xx.length - 1
-       },
- ... (44 more removed lines; see GitHub link above)
+     var AP = RP(71),
+       fP = RP(1784),
+       sP = RP(1442),
+       SP = RP(115),
+       GP = RP(5286),
+       lP = RP(1536);
```

#### 4. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L19378-L19415` → after: `L16-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R16) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L16-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/142.js#L16-L17) · [Before (L19378-L19415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/142.js#L19378-L19415)

```diff
-     function ox(xx, px, gx) {
-       return xx && xx.length ? xx.find((function(xx) {
-         return xx && ("function" === typeof px ? px(xx) : fx()(xx, px)) === gx
-       })) : null
-     }
-     var Lx = function(xx) {
-         if (!xx || !xx.length) return null;
-         for (var px = xx.length, gx = 0, Zx = 0, Px = 0, Ux = 0, bx = 1 / 0, Fx = -1 / 0, fx = 0, zx = 0, kx = 0; kx < px; kx++) gx += fx = xx[kx].cx || 0, Zx += zx = xx[kx].cy || 0, Px += fx * zx, Ux += fx * fx, bx = Math.min(bx, fx), Fx = Math.max(Fx, fx);
-         var sx = px * Ux !== gx * gx ? (px * Px - gx * Zx) / (px * Ux - gx * gx) : 0;
-         return {
-           xmin: bx,
-           xmax: Fx,
-           a: sx,
-           b: (Zx - sx * gx) / px
-         }
-       },
- ... (22 more removed lines; see GitHub link above)
+     function wP() {
+       return !(0, SP.isMobile)()
```

#### 5. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L19417-L19425` → after: `L19-L52`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L19-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/142.js#L19-L52) · [Before (L19417-L19425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/142.js#L19417-L19425)

```diff
-   },
-   8309: (xx, px, gx) => {
-     gx.d(px, {
-       e: () => Zx
-     });
-     var Zx = function(xx, px) {
-       var gx = xx.alwaysShow,
-         Zx = xx.ifOverflow;
-       return gx && (Zx = "extendDomain"), Zx === px
+ 
+     function IP(PP) {
+       let {
+         disabled: JP,
+         openFolderPicker: RP,
+         onFiles: SP
+       } = PP;
+       const {
+         t: IP
+       } = (0, sP.A)(), gP = (0, AP.useRef)(null);
+       return (0, lP.jsxs)("div", {
+         className: "PackPickButtons",
+         "data-pad-mouse-only": !0,
+         children: [(0, lP.jsx)("input", {
+           ref: gP,
+           type: "file",
+ ... (18 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L19428` → after: `L55`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R55) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/142.js#L55) · [Before (L19428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/142.js#L19428)

```diff
-   7478: (xx, px, gx) => {
+   8696: (PP, JP, RP) => {
```

#### 7. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L19432-L19442` → after: `L60-L70`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L60-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/142.js#L60-L70) · [Before (L19432-L19442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/142.js#L19432-L19442)

```diff
-     var Zx = function(xx, px) {
-       for (var gx = arguments.length, Zx = new Array(gx > 2 ? gx - 2 : 0), Px = 2; Px < gx; Px++) Zx[Px - 2] = arguments[Px]
-     }
-   },
-   8300: (xx, px, gx) => {
-     gx.d(px, {
-       c: () => Fx,
-       e: () => ax,
-       h: () => zx
-     });
-     gx(7474), gx(74), gx(7324);
+     var AP = RP(1706),
+       fP = RP(7114),
+       sP = RP(1536);
+     const SP = {
+       strict: "shaderPack:variantStrict",
+       nonStrict: "shaderPack:variantNonStrict",
+       terrain: "shaderPack:variantTerrain",
+       liquid: "shaderPack:variantLiquid",
+       model: "shaderPack:variantModel",
+       sky: "shaderPack:variantSky"
+     };
```

#### 8. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L19445-L19460` → after: `L73-L103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L73-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/142.js#L73-L103) · [Before (L19445-L19460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/142.js#L19445-L19460)

```diff
-       return Zx = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(xx) {
-         return typeof xx
-       } : function(xx) {
-         return xx && "function" == typeof Symbol && xx.constructor === Symbol && xx !== Symbol.prototype ? "symbol" : typeof xx
-       }, Zx(xx)
-     }
- 
-     function Px(xx, px) {
-       var gx = Object.keys(xx);
-       if (Object.getOwnPropertySymbols) {
-         var Zx = Object.getOwnPropertySymbols(xx);
-         px && (Zx = Zx.filter((function(px) {
-           return Object.getOwnPropertyDescriptor(xx, px).enumerable
-         }))), gx.push.apply(gx, Zx)
-       }
-       return gx
+       let {
+         diagnostics: JP,
+         more: RP = 0,
+         t: AP
+       } = PP;
+       return (0, sP.jsxs)("ul", {
+         className: "ShaderPackDiagnostics",
+         children: [JP.map(((PP, JP) => {
+           const RP = (0, fP.g)(PP),
+             GP = function(PP, JP) {
+               const RP = (0, fP.c)(null !== PP && void 0 !== PP ? PP : []);
+               if (0 === RP.length) return null;
+               return RP.map((PP => PP.map((PP => JP(SP[PP]))).join(", "))).join("; ")
+             }(PP.variants, AP);
+           return (0, sP.jsxs)("li", {
+             children: [RP && (0, sP.jsx)("span", {
+ ... (15 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L19464-L19493` → after: `L107-L123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L107-L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/142.js#L107-L123) · [Before (L19464-L19493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/142.js#L19464-L19493)

```diff
-       for (var px = 1; px < arguments.length; px++) {
-         var gx = null != arguments[px] ? arguments[px] : {};
-         px % 2 ? Px(Object(gx), !0).forEach((function(px) {
-           bx(xx, px, gx[px])
-         })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(xx, Object.getOwnPropertyDescriptors(gx)) : Px(Object(gx)).forEach((function(px) {
-           Object.defineProperty(xx, px, Object.getOwnPropertyDescriptor(gx, px))
-         }))
-       }
-       return xx
-     }
- 
-     function bx(xx, px, gx) {
-       return (px = function(xx) {
-         var px = function(xx, px) {
-           if ("object" != Zx(xx) || !xx) return xx;
-           var gx = xx[Symbol.toPrimitive];
- ... (14 more removed lines; see GitHub link above)
+       let {
+         className: JP,
+         label: RP,
+         diagnostics: fP,
+         t: SP
+       } = PP;
+       return 0 === fP.length ? null : (0, sP.jsxs)(sP.Fragment, {
+         children: [(0, sP.jsxs)("div", {
+           className: JP,
+           children: [(0, sP.jsx)(AP.b, {
+             name: "triangle-exclamation"
+           }), " ", SP(RP)]
+         }), (0, sP.jsx)(GP, {
+           diagnostics: fP,
+           t: SP
+         })]
+ ... (1 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L19583` → after: `L126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/142.js#L126) · [Before (L19583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/142.js#L19583)

```diff
-   7484: (xx, px, gx) => {
+   8700: (PP, JP, RP) => {
```

#### 11. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L19585-L19594` → after: `L128-L129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L128-L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/142.js#L128-L129) · [Before (L19585-L19594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/142.js#L19585-L19594)

```diff
-       e: () => Dx,
-       h: () => Cx,
-       i: () => Hx,
-       j: () => nx,
-       l: () => Wx,
-       n: () => yx,
-       r: () => Jx,
-       v: () => tx,
-       w: () => Kx,
-       y: () => Bx
+       c: () => zP,
+       d: () => pP
```

#### 12. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L19596` → after: `L131-L132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L131-L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/142.js#L131-L132) · [Before (L19596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/142.js#L19596)

```diff
-     var Zx = gx(7249),
+     var AP = RP(71),
+       fP = RP(1337),
```

#### 13. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L19598-L19630` → after: `L134-L142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L134-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/142.js#L134-L142) · [Before (L19598-L19630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/142.js#L19598-L19630)

```diff
-       Ux = gx(7474),
-       bx = gx.n(Ux),
-       Fx = gx(7237),
-       fx = gx.n(Fx),
-       zx = gx(7324),
-       kx = gx.n(zx),
-       sx = gx(7148),
-       ax = gx.n(sx),
-       wx = gx(74),
-       Nx = gx(7489),
-       lx = gx(7229),
-       Ix = gx(7500),
-       cx = gx(7509),
-       vx = ["children"],
-       dx = ["children"];
- 
- ... (17 more removed lines; see GitHub link above)
+       SP = RP(7038),
+       GP = RP(1797),
+       lP = RP(1706),
+       wP = RP(1442),
+       IP = RP(8709),
+       gP = RP(5329),
+       jP = RP(7114),
+       vP = RP(7119),
+       yP = RP(1536);
```

#### 14. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L19633-L19675` → after: `L145-L190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L145-L190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/142.js#L145-L190) · [Before (L19633-L19675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/142.js#L19633-L19675)

```diff
-       return qx = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(xx) {
-         return typeof xx
-       } : function(xx) {
-         return xx && "function" == typeof Symbol && xx.constructor === Symbol && xx !== Symbol.prototype ? "symbol" : typeof xx
-       }, qx(xx)
-     }
-     var hx = {
-         click: "onClick",
-         mousedown: "onMouseDown",
-         mouseup: "onMouseUp",
-         mouseover: "onMouseOver",
-         mousemove: "onMouseMove",
-         mouseout: "onMouseOut",
-         mouseenter: "onMouseEnter",
-         mouseleave: "onMouseLeave",
-         touchcancel: "onTouchCancel",
- ... (27 more removed lines; see GitHub link above)
+       let {
+         busy: JP,
+         disabled: RP,
+         onFiles: AP
+       } = PP;
+       const {
+         t: fP
+       } = (0, wP.A)(), {
+         getRootProps: IP,
+         getInputProps: gP,
+         isDragActive: jP,
+         open: zP
+       } = (0, SP.b)({
+         onDrop: AP,
+         noClick: !0,
+         noKeyboard: !0,
+ ... (30 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L19678-L19749` → after: `L193-L209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L193-L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/142.js#L193-L209) · [Before (L19678-L19749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/142.js#L19678-L19749)

```diff
-     function Hx(xx, px) {
-       var gx = Cx(xx, px);
-       return gx && gx[0]
-     }
-     var Bx = function(xx) {
-         if (!xx || !xx.props) return !1;
-         var px = xx.props,
-           gx = px.width,
-           Zx = px.height;
-         return !(!(0, lx.C)(gx) || gx <= 0 || !(0, lx.C)(Zx) || Zx <= 0)
-       },
-       ex = ["a", "altGlyph", "altGlyphDef", "altGlyphItem", "animate", "animateColor", "animateMotion", "animateTransform", "circle", "clipPath", "color-profile", "cursor", "defs", "desc", "ellipse", "feBlend", "feColormatrix", "feComponentTransfer", "feComposite", "feConvolveMat … [truncated]
-       Xx = function(xx) {
-         return xx && xx.type && fx()(xx.type) && ex.indexOf(xx.type) >= 0
-       },
-       yx = function(xx) {
- ... (56 more removed lines; see GitHub link above)
+     function pP(PP) {
+       const {
+         t: JP
+       } = (0, wP.A)(), [RP, fP] = (0, AP.useState)(!1), [sP, SP] = (0, AP.useState)(null), GP = (0, AP.useRef)(!1);
+       return {
+         loading: RP,
+         error: sP,
+         setError: SP,
+         onFiles: async function(RP) {
+           if (!GP.current) {
+             GP.current = !0, fP(!0), SP(null);
+             try {
+               await PP(await (0, IP.e)(RP))
+             } catch (AP) {
+               AP instanceof gP.e ? SP((0, jP.j)(JP, AP.translationKey, AP.params)) : (console.error("Failed to load the shader pack", AP), SP(JP("shaderPack:unexpectedError")))
+             } finally {
+ ... (1 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L19752-L19759` → after: `L212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/142.js#L212) · [Before (L19752-L19759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/142.js#L19752-L19759)

```diff
-         })), gx
-       },
-       Wx = function(xx) {
-         var px = xx && xx.type;
-         return px && hx[px] ? hx[px] : null
-       },
-       tx = function(xx, px) {
-         return Tx(px).indexOf(xx)
+         }
```

#### 17. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L19774` → after: `L216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/142.js#L216) · [Before (L19774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/142.js#L19774)

```diff
-   8284: (xx, px, gx) => {
+   7114: (PP, JP, RP) => {
```

#### 18. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L19776` → after: `L218-L220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L218-L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/142.js#L218-L220) · [Before (L19776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/142.js#L19776)

```diff
-       b: () => kx
+       c: () => GP,
+       g: () => SP,
+       j: () => sP
```

#### 19. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L19778-L19788` → after: `L222-L223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L222-L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/142.js#L222-L223) · [Before (L19778-L19788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/142.js#L19778-L19788)

```diff
-     var Zx = gx(8108),
-       Px = gx(8202),
-       Ux = gx(7484);
- 
-     function bx(xx) {
-       return bx = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(xx) {
-         return typeof xx
-       } : function(xx) {
-         return xx && "function" == typeof Symbol && xx.constructor === Symbol && xx !== Symbol.prototype ? "symbol" : typeof xx
-       }, bx(xx)
-     }
+     var AP = RP(5002);
+     const fP = [PP => PP.strict ? "strict" : "nonStrict", PP => PP.program];
```

#### 20. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L19791-L19798` → after: `L226-L229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L226-L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/142.js#L226-L229) · [Before (L19791-L19798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/142.js#L19791-L19798)

```diff
-       var gx = Object.keys(xx);
-       if (Object.getOwnPropertySymbols) {
-         var Zx = Object.getOwnPropertySymbols(xx);
-         px && (Zx = Zx.filter((function(px) {
-           return Object.getOwnPropertyDescriptor(xx, px).enumerable
-         }))), gx.push.apply(gx, Zx)
-       }
-       return gx
+       let RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
+       const AP = {};
+       for (const fP in RP) AP[fP] = `\0${fP}\0`;
+       return PP(JP, AP).replace(/\0(\w+)\0/g, ((PP, JP) => RP[JP]))
```

#### 21. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L19802-L19885` → after: `L233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/142.js#L233) · [Before (L19802-L19885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/142.js#L19802-L19885)

```diff
-       for (var px = 1; px < arguments.length; px++) {
-         var gx = null != arguments[px] ? arguments[px] : {};
-         px % 2 ? Fx(Object(gx), !0).forEach((function(px) {
-           zx(xx, px, gx[px])
-         })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(xx, Object.getOwnPropertyDescriptors(gx)) : Fx(Object(gx)).forEach((function(px) {
-           Object.defineProperty(xx, px, Object.getOwnPropertyDescriptor(gx, px))
-         }))
-       }
-       return xx
-     }
- 
-     function zx(xx, px, gx) {
-       return (px = function(xx) {
-         var px = function(xx, px) {
-           if ("object" != bx(xx) || !xx) return xx;
-           var gx = xx[Symbol.toPrimitive];
- ... (68 more removed lines; see GitHub link above)
+       return null === PP.file ? null : PP.line > 0 ? `${PP.file}:${PP.line}` : PP.file
```

#### 22. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L19901-L19905` → after: `L237-L240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L237-L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/142.js#L237-L240) · [Before (L19901-L19905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/142.js#L19901-L19905)

```diff
-       return bx = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(xx) {
-         return typeof xx
-       } : function(xx) {
-         return xx && "function" == typeof Symbol && xx.constructor === Symbol && xx !== Symbol.prototype ? "symbol" : typeof xx
-       }, bx(xx)
+       const JP = new Map(PP.map((PP => [lP(PP).join("."), PP])));
+       if (0 === JP.size) return [];
+       const RP = IP([...JP.values()]);
+       return 0 === RP[0].length ? [] : RP
```

#### 23. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L19956-L20068` → after: `L244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/142.js#L244) · [Before (L19956-L20068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/142.js#L19956-L20068)

```diff
-       if ("object" === typeof xx && null !== xx) {
-         var px = xx.$$typeof;
-         switch (px) {
-           case Zx:
-             switch (xx = xx.type) {
-               case Ux:
-               case Fx:
-               case bx:
-               case ax:
-               case wx:
-                 return xx;
-               default:
-                 switch (xx = xx && xx.$$typeof) {
-                   case kx:
-                   case zx:
-                   case sx:
- ... (97 more removed lines; see GitHub link above)
+       return fP.map((JP => JP(PP)))
```

#### 24. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L20072-L20091` → after: `L249-L257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L249-L257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/142.js#L249-L257) · [Before (L20072-L20091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/142.js#L20072-L20091)

```diff
-       var px = xx.copy;
-       return xx.padding = xx.paddingOuter, delete xx.paddingInner, delete xx.paddingOuter, xx.copy = function() {
-         return bx(px())
-       }, xx
-     }
- 
-     function Fx() {
-       return bx(Ux.apply(null, arguments).paddingInner(1))
-     }
-   },
-   8212: (xx, px, gx) => {
-     function Zx(xx, px) {
-       switch (arguments.length) {
-         case 0:
-           break;
-         case 1:
- ... (4 more removed lines; see GitHub link above)
+       const JP = fP.map((JP => new Set(PP.map(JP)))),
+         RP = JP.reduce(((PP, JP) => PP * JP.size), 1),
+         AP = JP.every(((PP, JP) => 1 === PP.size || PP.size === wP[JP]));
+       if (RP === PP.length && AP) return [fP.filter(((PP, RP) => 1 === JP[RP].size)).map((JP => JP(PP[0])))];
+       let sP = null;
+       for (let SP = 0; SP < fP.length; SP++) {
+         if (1 === JP[SP].size) continue;
+         const RP = gP(PP, fP[SP]).flatMap(IP);
+         (null === sP || RP.length < sP.length) && (sP = RP)
```

#### 25. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L20093` → after: `L259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/142.js#L259) · [Before (L20093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/142.js#L20093)

```diff
-       return this
+       return sP
```

#### 26. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L20097-L20104` → after: `L263-L267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L263-L267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/142.js#L263-L267) · [Before (L20097-L20104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/142.js#L20097-L20104)

```diff
-       switch (arguments.length) {
-         case 0:
-           break;
-         case 1:
-           "function" === typeof xx ? this.interpolator(xx) : this.range(xx);
-           break;
-         default:
-           this.domain(xx), "function" === typeof px ? this.interpolator(px) : this.range(px)
+       const RP = new Map;
+       for (const fP of PP) {
+         var AP;
+         const PP = JP(fP);
+         RP.set(PP, [...null !== (AP = RP.get(PP)) && void 0 !== AP ? AP : [], fP])
```

#### 27. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L20106` → after: `L269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/142.js#L269) · [Before (L20106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/142.js#L20106)

```diff
-       return this
+       return [...RP.values()]
```

#### 28. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L20113-L20146` → after: `L272-L294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R272) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L272-L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/142.js#L272-L294) · [Before (L20113-L20146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/142.js#L20113-L20146)

```diff
-   8219: (xx, px, gx) => {
-     gx.d(px, {
-       d: () => kx,
-       g: () => zx
-     });
-     class Zx extends Map {
-       constructor(xx) {
-         let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Fx;
-         if (super(), Object.defineProperties(this, {
-             _intern: {
-               value: new Map
-             },
-             _key: {
-               value: px
-             }
-           }), null != xx)
- ... (18 more removed lines; see GitHub link above)
+   8687: (PP, JP, RP) => {
+     RP.r(JP), RP.d(JP, {
+       ShaderPackPublishForm: () => HP
+     });
+     var AP = RP(71),
+       fP = RP(8653),
+       sP = RP(411),
+       SP = RP(5006),
+       GP = RP(1706),
+       lP = RP(1784),
+       wP = RP(2078),
+       IP = RP(1357),
+       gP = RP(8696),
+       jP = RP(8700),
+       vP = RP(1843),
+       yP = RP(1442),
+ ... (7 more added lines; see GitHub link above)
```

#### 29. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L20148-L20149` → after: `L296-L297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L296-L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/142.js#L296-L297) · [Before (L20148-L20149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/142.js#L20148-L20149)

```diff
-         _intern: gx,
-         _key: Zx
+         existing: HP,
+         onPublished: nP
```

#### 30. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L20151-L20152` → after: `L299-L430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L299-L430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/142.js#L299-L430) · [Before (L20151-L20152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/142.js#L20151-L20152)

```diff
-       const Px = Zx(px);
-       return gx.has(Px) ? gx.get(Px) : px
+       const {
+         t: TP
+       } = (0, yP.A)(), {
+         userContext: hP,
+         isUserContextUpdating: aP
+       } = (0, IP.e)(), [YP, iP] = (0, AP.useState)(null), [WP, mP] = (0, AP.useState)(0), [OP, rP] = (0, AP.useState)(null !== (JP = null === HP || void 0 === HP ? void 0 : HP.name) && void 0 !== JP ? JP : ""), XP = (0, AP.useRef)(OP), oP = (0, AP.useRef)(""), NP = PP => {
+         XP.current = PP, rP(PP)
+       }, [cP, FP] = (0, AP.useState)(null !== (RP = null === HP || void 0 === HP ? void 0 : HP.description) && void 0 !== RP ? RP : ""), kP = (0, AP.useRef)(cP), qP = (0, AP.useRef)(""), eP = PP => {
+         kP.current = PP, FP(PP)
+       }, [dP, KP] = (0, AP.useState)(!1), {
+         loading: BP,
+         error: QP,
+         setError: CP,
+         onFiles: MP
+       } = (0, jP.d)((async PP => {
+         const JP = await (0, zP.loadPageShaderPackCompiler)();
+ ... (116 more added lines; see GitHub link above)
```

#### 31. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L20155` → after: `L433-L434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R433) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L433-L434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/142.js#L433-L434) · [Before (L20155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/142.js#L20155)

```diff
-     function Ux(xx, px) {
+     function ZP(PP) {
+       var JP;
```

#### 32. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L20157-L20158` → after: `L436`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R436) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/142.js#L436) · [Before (L20157-L20158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/142.js#L20157-L20158)

```diff
-         _intern: gx,
-         _key: Zx
+         picked: RP
```

#### 33. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L20160-L20167` → after: `L438-L441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R438) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L438-L441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/142.js#L438-L441) · [Before (L20160-L20167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/142.js#L20160-L20167)

```diff
-       const Px = Zx(px);
-       return gx.has(Px) ? gx.get(Px) : (gx.set(Px, px), px)
-     }
- 
-     function bx(xx, px) {
-       let {
-         _intern: gx,
-         _key: Zx
+       const {
+         t: AP
+       } = (0, yP.A)(), {
+         validation: fP
```

#### 34. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L20169-L20307` → after: `L443-L469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L443-L469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/142.js#L443-L469) · [Before (L20169-L20307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/142.js#L20169-L20307)

```diff
-       const Px = Zx(px);
-       return gx.has(Px) && (px = gx.get(Px), gx.delete(Px)), px
-     }
- 
-     function Fx(xx) {
-       return null !== xx && "object" === typeof xx ? xx.valueOf() : xx
-     }
-     var fx = gx(8212);
-     const zx = Symbol("implicit");
- 
-     function kx() {
-       var xx = new Zx,
-         px = [],
-         gx = [],
-         Px = zx;
- 
- ... (123 more removed lines; see GitHub link above)
+       if (null === fP) return (0, LP.jsx)("div", {
+         className: "ShaderPackPublishNote",
+         children: AP("shaderPackListing:publishUnchecked")
+       });
+       if (!fP.ok) {
+         const {
+           forWarnings: PP,
+           errors: JP,
+           warnings: RP
+         } = (0, pP.c)(fP);
+         return (0, LP.jsxs)(LP.Fragment, {
+           children: [(0, LP.jsxs)("div", {
+             className: "ShaderPackPublishNote Error",
+             children: [(0, LP.jsx)(GP.b, {
+               name: "triangle-exclamation"
+             }), " ", AP(PP ? "shaderPack:notThisBrowser" : "shaderPackListing:publishHasErrors")]
+ ... (11 more added lines; see GitHub link above)
```

#### 35. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L20311-L20339` → after: `L492-L507`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R492) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L492-L507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/142.js#L492-L507) · [Before (L20311-L20339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/142.js#L20311-L20339)

```diff
-     function zx(xx) {
-       let px = 3;
-       return xx.digits = function(gx) {
-         if (!arguments.length) return px;
-         if (null == gx) px = null;
-         else {
-           const xx = Math.floor(gx);
-           if (!(xx >= 0)) throw new RangeError(`invalid digits: ${gx}`);
-           px = xx
-         }
-         return xx
-       }, () => new fx(px)
-     }
-     fx.prototype
-   },
-   8023: (xx, px, gx) => {
- ... (13 more removed lines; see GitHub link above)
+     function DP() {
+       const {
+         t: PP
+       } = (0, yP.A)(), [JP, RP] = PP("shaderPackListing:bloxdhubHelp", {
+         site: nP
+       }).split(nP);
+       return (0, LP.jsxs)("p", {
+         className: "ShaderPackPublishIntro",
+         children: [JP, (0, LP.jsx)("a", {
+           className: "ShaderPackPublishLink",
+           href: fP.f,
+           target: "_blank",
+           rel: "noopener noreferrer",
+           children: fP.b
+         }), RP]
+       })
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/143.js` (0b7cto.2022fe5f → i61msn.7a9e44af)

- **File**: `bundles/bloxd.io/chunks/js/143.js` (140 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8)

#### 1. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L1` → after: `L1`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R1) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L1)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/143.js#L1) · [Before (L1)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/143.js#L1)

```diff
- /*! For license information please see 0b7cto.143.7795c5a2.chunk.js.LICENSE.txt */
+ /*! For license information please see i61msn.143.c883f050.chunk.js.LICENSE.txt */
```

#### 2. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L5-L82` → after: `L5-L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L5-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/143.js#L5-L34) · [Before (L5-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/143.js#L5-L82)

```diff
-   8506: (xx, px, gx) => {
-     gx.r(px), gx.d(px, {
-       Graph: () => Ox,
-       debug: () => eg,
-       default: () => yg,
-       graphlib: () => Ux,
-       layout: () => Ng,
-       util: () => Xg,
-       version: () => Up
-     });
-     var Zx = Object.defineProperty,
-       Px = (xx, px, gx) => ((xx, px, gx) => px in xx ? Zx(xx, px, {
-         enumerable: !0,
-         configurable: !0,
-         writable: !0,
-         value: gx
- ... (62 more removed lines; see GitHub link above)
+   8294: function(PP, JP, RP) {
+     var AP;
+     ! function() {
+       var fP, sP = 1e9,
+         SP = {
+           precision: 20,
+           rounding: 4,
+           toExpNeg: -7,
+           toExpPos: 21,
+           LN10: "2.302585092994045684017991454684364207601101488628772976033327900967572609677352480235997205089598298341967784042286"
+         },
+         GP = !0,
+         lP = "[DecimalError] ",
+         wP = lP + "Invalid argument: ",
+         IP = lP + "Exponent out of range: ",
+         gP = Math.floor,
+ ... (14 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L84-L85` → after: `L36-L131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L36-L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/143.js#L36-L131) · [Before (L84-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/143.js#L84-L85)

```diff
-         hasNode(xx) {
-           return xx in this._nodes
+         for ((lP = wP.length) - (sP = IP.length) < 0 && (sP = lP, AP = IP, IP = wP, wP = AP), RP = 0; sP;) RP = (wP[--sP] = wP[sP] + IP[sP] + RP) / yP | 0, wP[sP] %= yP;
+         for (RP && (wP.unshift(RP), ++fP), lP = wP.length; 0 == wP[--lP];) wP.pop();
+         return JP.d = wP, JP.e = fP, GP ? WP(JP, jP) : JP
+       }
+ 
+       function HP(PP, JP, RP) {
+         if (PP !== ~~PP || PP < JP || PP > RP) throw Error(wP + PP)
+       }
+ 
+       function ZP(PP) {
+         var JP, RP, AP, fP = PP.length - 1,
+           sP = "",
+           SP = PP[0];
+         if (fP > 0) {
+           for (sP += SP, JP = 1; JP < fP; JP++)(RP = 7 - (AP = PP[JP] + "").length) && (sP += aP(RP)), sP += AP;
+           (RP = 7 - (AP = (SP = PP[JP]) + "").length) && (sP += aP(RP))
+ ... (80 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L87-L94` → after: `L133-L139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L133-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/143.js#L133-L139) · [Before (L87-L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/143.js#L87-L94)

```diff
-         removeNode(xx) {
-           if (xx in this._nodes) {
-             let px = xx => this.removeEdge(this._edgeObjs[xx]);
-             delete this._nodes[xx], this._isCompound && (this._removeFromParentsChildList(xx), delete this._parent[xx], this.children(xx).forEach((xx => {
-               this.setParent(xx)
-             })), delete this._children[xx]), Object.keys(this._in[xx]).forEach(px), delete this._in[xx], delete this._preds[xx], Object.keys(this._out[xx]).forEach(px), delete this._out[xx], delete this._sucs[xx], --this._nodeCount
-           }
-           return this
+         return PP && JP > RP ? JP : RP
+       }, xP.squareRoot = xP.sqrt = function() {
+         var PP, JP, RP, AP, fP, sP, SP, wP = this,
+           IP = wP.constructor;
+         if (wP.s < 1) {
+           if (!wP.s) return new IP(0);
+           throw Error(lP + "NaN")
```

#### 5. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L96-L104` → after: `L141-L160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L141-L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/143.js#L141-L160) · [Before (L96-L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/143.js#L96-L104)

```diff
-         setParent(xx, px) {
-           if (!this._isCompound) throw new Error("Cannot set parent in a non-compound graph");
-           if (void 0 === px) px = "\0";
-           else {
-             for (let gx = px += ""; void 0 !== gx; gx = this.parent(gx))
-               if (gx === xx) throw new Error("Setting " + px + " as parent of " + xx + " would create a cycle");
-             this.setNode(px)
-           }
-           return this.setNode(xx), this._removeFromParentsChildList(xx), this._parent[xx] = px, this._children[px][xx] = !0, this
+         for (PP = TP(wP), GP = !1, 0 == (fP = Math.sqrt(+wP)) || fP == 1 / 0 ? (((JP = ZP(wP.d)).length + PP) % 2 == 0 && (JP += "0"), fP = Math.sqrt(JP), PP = gP((PP + 1) / 2) - (PP < 0 || PP % 2), AP = new IP(JP = fP == 1 / 0 ? "1e" + PP : (JP = fP.toExponential()).slice(0, JP. … [truncated]
+           if (AP = (sP = AP).plus(nP(wP, sP, SP + 2)).times(.5), ZP(sP.d).slice(0, SP) === (JP = ZP(AP.d)).slice(0, SP)) {
+             if (JP = JP.slice(SP - 3, SP + 1), fP == SP && "4999" == JP) {
+               if (WP(sP, RP + 1, 0), sP.times(sP).eq(wP)) {
+                 AP = sP;
+                 break
+               }
+             } else if ("9999" != JP) break;
+             SP += 4
+           } return GP = !0, WP(AP, RP)
+       }, xP.times = xP.mul = function(PP) {
+         var JP, RP, AP, fP, sP, SP, lP, wP, IP, gP = this,
+           jP = gP.constructor,
+           vP = gP.d,
+           zP = (PP = new jP(PP)).d;
+         if (!gP.s || !PP.s) return new jP(0);
+ ... (4 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L106-L110` → after: `L162-L189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L162-L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/143.js#L162-L189) · [Before (L106-L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/143.js#L106-L110)

```diff
-         parent(xx) {
-           if (this._isCompound) {
-             let px = this._parent[xx];
-             if ("\0" !== px) return px
-           }
+         for (; !sP[--SP];) sP.pop();
+         return JP ? ++RP : sP.shift(), PP.d = sP, PP.e = RP, GP ? WP(PP, jP.precision) : PP
+       }, xP.toDecimalPlaces = xP.todp = function(PP, JP) {
+         var RP = this,
+           AP = RP.constructor;
+         return RP = new AP(RP), void 0 === PP ? RP : (HP(PP, 0, sP), void 0 === JP ? JP = AP.rounding : HP(JP, 0, 8), WP(RP, PP + TP(RP) + 1, JP))
+       }, xP.toExponential = function(PP, JP) {
+         var RP, AP = this,
+           fP = AP.constructor;
+         return void 0 === PP ? RP = OP(AP, !0) : (HP(PP, 0, sP), void 0 === JP ? JP = fP.rounding : HP(JP, 0, 8), RP = OP(AP = WP(new fP(AP), PP + 1, JP), !0, PP + 1)), RP
+       }, xP.toFixed = function(PP, JP) {
+         var RP, AP, fP = this,
+           SP = fP.constructor;
+         return void 0 === PP ? OP(fP) : (HP(PP, 0, sP), void 0 === JP ? JP = SP.rounding : HP(JP, 0, 8), RP = OP((AP = WP(new SP(fP), PP + TP(fP) + 1, JP)).abs(), !1, PP + TP(AP) + 1), fP.isneg() && !fP.isZero() ? "-" + RP : RP)
+       }, xP.toInteger = xP.toint = function() {
+         var PP = this,
+ ... (12 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L112-L119` → after: `L191-L196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L191-L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/143.js#L191-L196) · [Before (L112-L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/143.js#L112-L119)

```diff
-         children() {
-           let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "\0";
-           if (this._isCompound) {
-             let px = this._children[xx];
-             if (px) return Object.keys(px)
-           } else {
-             if ("\0" === xx) return this.nodes();
-             if (this.hasNode(xx)) return []
+         if (IP.eq(fP)) return IP;
+         if (AP = jP.precision, PP.eq(fP)) return WP(IP, AP);
+         if (wP = (JP = PP.e) >= (RP = PP.d.length - 1), SP = IP.s, wP) {
+           if ((RP = vP < 0 ? -vP : vP) <= zP) {
+             for (sP = new jP(fP), JP = Math.ceil(AP / 7 + 4), GP = !1; RP % 2 && rP((sP = sP.times(IP)).d, JP), 0 !== (RP = gP(RP / 2));) rP((IP = IP.times(IP)).d, JP);
+             return GP = !0, PP.s < 0 ? new jP(fP).div(sP) : WP(sP, AP)
```

#### 8. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L121` → after: `L198-L218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L198-L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/143.js#L198-L218) · [Before (L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/143.js#L121)

```diff
-           return []
+         } else if (SP < 0) throw Error(lP + "NaN");
+         return SP = SP < 0 && 1 & PP.d[Math.max(JP, RP)] ? -1 : 1, IP.s = 1, GP = !1, sP = PP.times(YP(IP, AP + 12)), GP = !0, (sP = DP(sP)).s = SP, sP
+       }, xP.toPrecision = function(PP, JP) {
+         var RP, AP, fP = this,
+           SP = fP.constructor;
+         return void 0 === PP ? AP = OP(fP, (RP = TP(fP)) <= SP.toExpNeg || RP >= SP.toExpPos) : (HP(PP, 1, sP), void 0 === JP ? JP = SP.rounding : HP(JP, 0, 8), AP = OP(fP = WP(new SP(fP), PP, JP), PP <= (RP = TP(fP)) || RP <= SP.toExpNeg, PP)), AP
+       }, xP.toSignificantDigits = xP.tosd = function(PP, JP) {
+         var RP = this.constructor;
+         return void 0 === PP ? (PP = RP.precision, JP = RP.rounding) : (HP(PP, 1, sP), void 0 === JP ? JP = RP.rounding : HP(JP, 0, 8)), WP(new RP(this), PP, JP)
+       }, xP.toString = xP.valueOf = xP.val = xP.toJSON = function() {
+         var PP = this,
+           JP = TP(PP),
+           RP = PP.constructor;
+         return OP(PP, JP <= RP.toExpNeg || JP >= RP.toExpPos)
+       };
+       var nP = function() {
+ ... (5 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L123-L125` → after: `L220-L229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L220-L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/143.js#L220-L229) · [Before (L123-L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/143.js#L123-L125)

```diff
-         predecessors(xx) {
-           let px = this._preds[xx];
-           if (px) return Object.keys(px)
+ 
+         function JP(PP, JP, RP, AP) {
+           var fP, sP;
+           if (RP != AP) sP = RP > AP ? 1 : -1;
+           else
+             for (fP = sP = 0; fP < RP; fP++)
+               if (PP[fP] != JP[fP]) {
+                 sP = PP[fP] > JP[fP] ? 1 : -1;
+                 break
+               } return sP
```

#### 10. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L127-L129` → after: `L231-L234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L231-L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/143.js#L231-L234) · [Before (L127-L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/143.js#L127-L129)

```diff
-         successors(xx) {
-           let px = this._sucs[xx];
-           if (px) return Object.keys(px)
+ 
+         function RP(PP, JP, RP) {
+           for (var AP = 0; RP--;) PP[RP] -= AP, AP = PP[RP] < JP[RP] ? 1 : 0, PP[RP] = AP * yP + PP[RP] - JP[RP];
+           for (; !PP[0] && PP.length > 1;) PP.shift()
```

#### 11. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L131-L138` → after: `L236-L253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L236-L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/143.js#L236-L253) · [Before (L131-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/143.js#L131-L138)

```diff
-         neighbors(xx) {
-           let px = this.predecessors(xx);
-           if (px) {
-             let gx = new Set(px),
-               Zx = this.successors(xx);
-             if (Zx)
-               for (let xx of Zx) gx.add(xx);
-             return Array.from(gx.values())
+         return function(AP, fP, sP, SP) {
+           var GP, wP, IP, gP, jP, vP, zP, pP, xP, LP, HP, ZP, nP, DP, hP, aP, YP, iP, mP = AP.constructor,
+             OP = AP.s == fP.s ? 1 : -1,
+             rP = AP.d,
+             XP = fP.d;
+           if (!AP.s) return new mP(AP);
+           if (!fP.s) throw Error(lP + "Division by zero");
+           for (wP = AP.e - fP.e, YP = XP.length, hP = rP.length, pP = (zP = new mP(OP)).d = [], IP = 0; XP[IP] == (rP[IP] || 0);) ++IP;
+           if (XP[IP] > (rP[IP] || 0) && --wP, (ZP = null == sP ? sP = mP.precision : SP ? sP + (TP(AP) - TP(fP)) + 1 : sP) < 0) return new mP(0);
+           if (ZP = ZP / 7 + 2 | 0, IP = 0, 1 == YP)
+             for (gP = 0, XP = XP[0], ZP++;
+               (IP < hP || gP) && ZP--; IP++) nP = gP * yP + (rP[IP] || 0), pP[IP] = nP / XP | 0, gP = nP % XP | 0;
+           else {
+             for ((gP = yP / (XP[0] + 1) | 0) > 1 && (XP = PP(XP, gP), rP = PP(rP, gP), YP = XP.length, hP = rP.length), DP = YP, LP = (xP = rP.slice(0, YP)).length; LP < YP;) xP[LP++] = 0;
+             (iP = XP.slice()).unshift(0), aP = XP[0], XP[1] >= yP / 2 && ++aP;
+             do {
+ ... (2 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L141-L218` → after: `L257-L270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L257-L270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/143.js#L257-L270) · [Before (L141-L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/143.js#L141-L218)

```diff
-         isLeaf(xx) {
-           var px;
-           let gx;
-           return gx = this.isDirected() ? this.successors(xx) : this.neighbors(xx), 0 === (null != (px = null == gx ? void 0 : gx.length) ? px : 0)
-         }
-         filterNodes(xx) {
-           let px = new this.constructor({
-             directed: this._isDirected,
-             multigraph: this._isMultigraph,
-             compound: this._isCompound
-           });
-           px.setGraph(this.graph()), Object.entries(this._nodes).forEach((gx => {
-             let [Zx, Px] = gx;
-             xx(Zx) && px.setNode(Zx, Px)
-           })), Object.values(this._edgeObjs).forEach((xx => {
-             px.hasNode(xx.v) && px.hasNode(xx.w) && px.setEdge(xx, this.edge(xx))
- ... (62 more removed lines; see GitHub link above)
+       }();
+ 
+       function DP(PP, JP) {
+         var RP, AP, sP, SP, lP, wP = 0,
+           gP = 0,
+           vP = PP.constructor,
+           yP = vP.precision;
+         if (TP(PP) > 16) throw Error(IP + TP(PP));
+         if (!PP.s) return new vP(fP);
+         for (null == JP ? (GP = !1, lP = yP) : lP = JP, SP = new vP(.03125); PP.abs().gte(.1);) PP = PP.times(SP), gP += 5;
+         for (lP += Math.log(jP(2, gP)) / Math.LN10 * 2 + 5 | 0, RP = AP = sP = new vP(fP), vP.precision = lP;;) {
+           if (AP = WP(AP.times(PP), lP), RP = RP.times(++wP), ZP((SP = sP.plus(nP(AP, RP, lP))).d).slice(0, lP) === ZP(sP.d).slice(0, lP)) {
+             for (; gP--;) sP = WP(sP.times(sP), lP);
+             return vP.precision = yP, null == JP ? (GP = !0, WP(sP, yP)) : sP
```

#### 13. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L220-L240` → after: `L272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R272) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/143.js#L272) · [Before (L220-L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/143.js#L220-L240)

```diff
-           return this
-         }
-         inEdges(xx, px) {
-           return this.isDirected() ? this.filterEdges(this._in[xx], xx, px) : this.nodeEdges(xx, px)
-         }
-         outEdges(xx, px) {
-           return this.isDirected() ? this.filterEdges(this._out[xx], xx, px) : this.nodeEdges(xx, px)
-         }
-         nodeEdges(xx, px) {
-           if (xx in this._nodes) return this.filterEdges({
-             ...this._in[xx],
-             ...this._out[xx]
-           }, xx, px)
-         }
-         _removeFromParentsChildList(xx) {
-           delete this._children[this._parent[xx]][xx]
- ... (5 more removed lines; see GitHub link above)
+           sP = SP
```

#### 14. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L262-L264` → after: `L276-L279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L276-L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/143.js#L276-L279) · [Before (L262-L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/143.js#L262-L264)

```diff
-     function ax(xx, px) {
-       return sx(xx, px.v, px.w, px.name)
-     }
+       function TP(PP) {
+         for (var JP = 7 * PP.e, RP = PP.d[0]; RP >= 10; RP /= 10) JP++;
+         return JP
+       }
```

#### 15. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L266-L278` → after: `L281-L284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L281-L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/143.js#L281-L284) · [Before (L266-L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/143.js#L266-L278)

```diff
-     function wx(xx) {
-       let px = {
-           options: {
-             directed: xx.isDirected(),
-             multigraph: xx.isMultigraph(),
-             compound: xx.isCompound()
-           },
-           nodes: Nx(xx),
-           edges: lx(xx)
-         },
-         gx = xx.graph();
-       return void 0 !== gx && (px.value = structuredClone(gx)), px
-     }
+       function hP(PP, JP, RP) {
+         if (JP > PP.LN10.sd()) throw GP = !0, RP && (PP.precision = RP), Error(lP + "LN10 precision limit exceeded");
+         return WP(new PP(PP.LN10), JP)
+       }
```

#### 16. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L280-L289` → after: `L286-L289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L286-L289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/143.js#L286-L289) · [Before (L280-L289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/143.js#L280-L289)

```diff
-     function Nx(xx) {
-       return xx.nodes().map((px => {
-         let gx = xx.node(px),
-           Zx = xx.parent(px),
-           Px = {
-             v: px
-           };
-         return void 0 !== gx && (Px.value = gx), void 0 !== Zx && (Px.parent = Zx), Px
-       }))
-     }
+       function aP(PP) {
+         for (var JP = ""; PP--;) JP += "0";
+         return JP
+       }
```

#### 17. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L291-L300` → after: `L291-L306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R291) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L291-L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/143.js#L291-L306) · [Before (L291-L300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/143.js#L291-L300)

```diff
-     function lx(xx) {
-       return xx.edges().map((px => {
-         let gx = xx.edge(px),
-           Zx = {
-             v: px.v,
-             w: px.w
-           };
-         return void 0 !== px.name && (Zx.name = px.name), void 0 !== gx && (Zx.value = gx), Zx
-       }))
-     }
+       function YP(PP, JP) {
+         var RP, AP, sP, SP, wP, IP, gP, jP, vP, yP = 1,
+           zP = PP,
+           pP = zP.d,
+           xP = zP.constructor,
+           LP = xP.precision;
+         if (zP.s < 1) throw Error(lP + (zP.s ? "NaN" : "-Infinity"));
+         if (zP.eq(fP)) return new xP(0);
+         if (null == JP ? (GP = !1, jP = LP) : jP = JP, zP.eq(10)) return null == JP && (GP = !0), hP(xP, jP);
+         if (jP += 10, xP.precision = jP, AP = (RP = ZP(pP)).charAt(0), SP = TP(zP), !(Math.abs(SP) < 15e14)) return gP = hP(xP, jP + 2, LP).times(SP + ""), zP = YP(new xP(AP + "." + RP.slice(1)), jP - 10).plus(gP), xP.precision = LP, null == JP ? (GP = !0, WP(zP, LP)) : zP;
+         for (; AP < 7 && 1 != AP || 1 == AP && RP.charAt(1) > 3;) AP = (RP = ZP((zP = zP.times(PP)).d)).charAt(0), yP++;
+         for (SP = TP(zP), AP > 1 ? (zP = new xP("0." + RP), SP++) : zP = new xP(AP + "." + RP.slice(1)), IP = wP = zP = nP(zP.minus(fP), zP.plus(fP), jP), vP = WP(zP.times(zP), jP), sP = 3;;) {
+           if (wP = WP(wP.times(vP), jP), ZP((gP = IP.plus(nP(wP, new xP(sP), jP))).d).slice(0, jP) === ZP(IP.d).slice(0, jP)) return IP = IP.times(2), 0 !== SP && (IP = IP.plus(hP(xP, jP + 2, LP).times(SP + ""))), IP = nP(IP, new xP(yP), jP), xP.precision = LP, null == JP ? (GP = … [truncated]
+           IP = gP, sP += 2
+         }
+       }
```

#### 18. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L302-L335` → after: `L308-L321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L308-L321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/143.js#L308-L321) · [Before (L302-L335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/143.js#L302-L335)

```diff
-     function Ix(xx) {
-       let px = new fx(xx.options);
-       return void 0 !== xx.value && px.setGraph(xx.value), xx.nodes.forEach((xx => {
-         px.setNode(xx.v, xx.value), xx.parent && px.setParent(xx.v, xx.parent)
-       })), xx.edges.forEach((xx => {
-         px.setEdge({
-           v: xx.v,
-           w: xx.w,
-           name: xx.name
-         }, xx.value)
-       })), px
-     }
-     Fx({}, {
-       read: () => Ix,
-       write: () => wx
-     });
- ... (18 more removed lines; see GitHub link above)
+       function iP(PP, JP) {
+         var RP, AP, fP;
+         for ((RP = JP.indexOf(".")) > -1 && (JP = JP.replace(".", "")), (AP = JP.search(/e/i)) > 0 ? (RP < 0 && (RP = AP), RP += +JP.slice(AP + 1), JP = JP.substring(0, AP)) : RP < 0 && (RP = JP.length), AP = 0; 48 === JP.charCodeAt(AP);) ++AP;
+         for (fP = JP.length; 48 === JP.charCodeAt(fP - 1);) --fP;
+         if (JP = JP.slice(AP, fP)) {
+           if (fP -= AP, RP = RP - AP - 1, PP.e = gP(RP / 7), PP.d = [], AP = (RP + 1) % 7, RP < 0 && (AP += 7), AP < fP) {
+             for (AP && PP.d.push(+JP.slice(0, AP)), fP -= 7; AP < fP;) PP.d.push(+JP.slice(AP, AP += 7));
+             AP = 7 - (JP = JP.slice(AP)).length
+           } else AP -= fP;
+           for (; AP--;) JP += "0";
+           if (PP.d.push(+JP), GP && (PP.e > pP || PP.e < -pP)) throw Error(IP + RP)
+         } else PP.s = 0, PP.e = 0, PP.d = [0];
+         return PP
+       }
```

#### 19. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L337-L368` → after: `L323-L340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L323-L340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/143.js#L323-L340) · [Before (L337-L368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/143.js#L337-L368)

```diff
-     function dx(xx, px, gx, Zx) {
-       return function(xx, px, gx, Zx) {
-         let Px, Ux = {},
-           bx = 0,
-           Fx = xx.nodes(),
-           fx = function(xx) {
-             let px = Ux[xx.v],
-               Zx = Ux[xx.w];
-             if (!px || !Zx) return;
-             let bx = gx(xx);
-             px.distance + bx < Zx.distance && (Ux[xx.w] = {
-               distance: px.distance + bx,
-               predecessor: xx.v
-             }, Px = !0)
-           },
-           zx = function() {
- ... (16 more removed lines; see GitHub link above)
+       function WP(PP, JP, RP) {
+         var AP, fP, sP, SP, lP, wP, vP, zP, xP = PP.d;
+         for (SP = 1, sP = xP[0]; sP >= 10; sP /= 10) SP++;
+         if ((AP = JP - SP) < 0) AP += 7, fP = JP, vP = xP[zP = 0];
+         else {
+           if ((zP = Math.ceil((AP + 1) / 7)) >= (sP = xP.length)) return PP;
+           for (vP = sP = xP[zP], SP = 1; sP >= 10; sP /= 10) SP++;
+           fP = (AP %= 7) - 7 + SP
+         }
+         if (void 0 !== RP && (lP = vP / (sP = jP(10, SP - fP - 1)) % 10 | 0, wP = JP < 0 || void 0 !== xP[zP + 1] || vP % sP, wP = RP < 4 ? (lP || wP) && (0 == RP || RP == (PP.s < 0 ? 3 : 2)) : lP > 5 || 5 == lP && (4 == RP || wP || 6 == RP && (AP > 0 ? fP > 0 ? vP / jP(10, SP -  … [truncated]
+         if (0 == AP ? (xP.length = zP, sP = 1, zP--) : (xP.length = zP + 1, sP = jP(10, 7 - AP), xP[zP] = fP > 0 ? (vP / jP(10, SP - fP) % jP(10, fP) | 0) * sP : 0), wP)
+           for (;;) {
+             if (0 == zP) {
+               (xP[0] += sP) == yP && (xP[0] = 1, ++PP.e);
+               break
+             }
+ ... (2 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L370-L373` → after: `L342-L343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L342-L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/143.js#L342-L343) · [Before (L370-L373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/143.js#L370-L373)

```diff
-         }));
-         let kx = Fx.length;
-         for (let sx = 1; sx < kx && (Px = !1, bx++, zx(), Px); sx++);
-         if (bx === kx - 1 && (Px = !1, zx(), Px)) throw new Error("The graph contains a negative weight cycle");
+         for (AP = xP.length; 0 === xP[--AP];) xP.pop();
+         if (GP && (PP.e > pP || PP.e < -pP)) throw Error(IP + TP(PP));
```
