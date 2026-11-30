# Changed — Bundle Modifications Report (Part 005 / 076)

- **Updated at**: `2026-12-01T00:53 JST`
- **Part**: `5 / 76` (**311** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 004](part-004.md) · [Part 006 →](part-006.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/125.js` (1yqdn.8419f1e1 → u1vbvt.471173eb · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/125.js` (10 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1)

#### 8. `bundles/preprod.bloxd.io/chunks/js/125.js` (Changed code · before: `L604-L616` → after: `L330-L366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1R330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1) · [After (L330-L366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/125.js#L330-L366) · [Before (L604-L616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/125.js#L604-L616)

```diff
-       EW.NotificationProvider.showCustomPopup({
-         body: WW => (0, wW.jsx)(ZW, {
-           ownedSchematics: iW,
-           currentWorldSchematicId: OW,
-           onClose: WW
-         }),
-         middleScreenPopupClassName: "SchematicPopup",
-         onClose: mW,
-         unlockPointerKey: "schematicListPopup"
-       })
-     }
-   },
-   37489: (WW, iW, OW) => {
+       if (null === CC.brokenError || AC && !AC.error || PC.push({
+           tone: "warning",
+           text: aC("shaderPackListing:ownerBroken"),
+           detail: CC.brokenError
+         }), null !== AC && void 0 !== AC && AC.error) PC.push({
+         tone: "warning",
+         text: aC(DC ? "shaderPackListing:ownerUpdateFailed" : "shaderPackListing:ownerFirstFailed"),
+         detail: (0, oC.o)(AC.error) ? null : AC.error
+       });
+       else if (AC) {
+         const CC = null === AC.renderNotBefore ? 0 : AC.renderNotBefore - lC,
+           oC = String(Math.ceil(CC / 6e4)),
+           KC = aC(DC ? CC > 0 ? "shaderPackListing:ownerUpdateWaiting" : "shaderPackListing:ownerUpdateSoon" : CC > 0 ? "shaderPackListing:ownerFirstWaiting" : "shaderPackListing:ownerFirstSoon", {
+             minutes: oC
+           });
+         PC.push({
+ ... (21 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/125.js` (Changed code · before: `L618-L705` → after: `L368-L381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1R368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1) · [After (L368-L381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/125.js#L368-L381) · [Before (L618-L705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/125.js#L618-L705)

```diff
-       c: () => wW,
-       f: () => tW
-     });
-     OW(62);
-     var mW = OW(1089),
-       EW = OW.n(mW),
-       NW = OW(5318),
-       PW = OW(327),
-       LW = OW(1172),
-       cW = OW(1283);
- 
-     function wW(WW) {
-       let {
-         value: iW,
-         onChange: OW,
-         showAll: mW,
- ... (72 more removed lines; see GitHub link above)
+       e: () => PC
+     });
+     var oC = lC(81),
+       aC = lC(46);
+ 
+     function PC(CC, DC) {
+       var lC;
+       const [PC, AC] = (0, oC.useState)(null !== (lC = aC.i.getItem(CC)) && void 0 !== lC ? lC : DC);
+       return [PC, DC => {
+         aC.i.setItem(CC, DC), AC(DC)
+       }]
+     }
+   },
+   7893: (CC, DC, lC) => {
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/125.js` (Changed code · before: `L708-L714` → after: `L405-L472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1R405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1) · [After (L405-L472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/125.js#L405-L472) · [Before (L708-L714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/125.js#L708-L714)

```diff
-       f: () => NW
-     });
-     var mW = OW(5766);
-     const EW = "Air",
-       NW = Object.freeze(new mW.h(EW, 0, "", null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null))
-   },
-   37480: () => {}
+       f: () => yC,
+       g: () => rC,
+       k: () => kC,
+       o: () => RC,
+       q: () => nC,
+       s: () => LC,
+       t: () => aC,
+       v: () => xC,
+       z: () => PC
+     });
+     const oC = ["forest", "desert", "water", "night", "cave"];
+     const aC = {
+         full: {
+           width: 3840,
+           height: 2160
+         },
+ ... (52 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/126.js` (1yqdn.8419f1e1 → u1vbvt.471173eb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/126.js` (10 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47b)

#### 1. `bundles/preprod.bloxd.io/chunks/js/126.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47bR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47b) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/126.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/126.js#L2)

```diff
- export const ids = [126];
+ export const ids = [126, 185];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/126.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47b) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/126.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/126.js#L4)

```diff
-   42015: (WW, iW, OW) => {
+   10313: (CC, DC, lC) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/126.js` (Changed code · before: `L6-L11` → after: `L6-L635`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47bR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47b) · [After (L6-L635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/126.js#L6-L635) · [Before (L6-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/126.js#L6-L11)

```diff
-       FORMER_BLOCK_IMAGE_NAMES: () => mW.b,
-       textureAnimationData: () => EW.y,
-       textureNameToIndex: () => EW.z
-     });
-     var mW = OW(39955),
-       EW = OW(5725)
+       default: () => TD
+     });
+     var oC = lC(1767),
+       aC = lC(22),
+       PC = lC(5722),
+       AC = lC(81),
+       KC = lC(1692);
+     var LC = lC(2215),
+       vC = lC(1763),
+       bC = lC(1607),
+       cC = lC(1312),
+       hC = lC(10321),
+       kC = lC(10327),
+       QC = lC(5641),
+       rC = lC(191),
+       yC = lC(1237),
+ ... (614 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/126.js` (Changed code · before: `L13` → after: `L637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47bR637) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47b) · [After (L637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/126.js#L637) · [Before (L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/126.js#L13)

```diff
-   5807: (WW, iW, OW) => {
+   6143: (CC, DC, lC) => {
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/126.js` (Changed code · before: `L15` → after: `L639-L655`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47bR639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47b) · [After (L639-L655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/126.js#L639-L655) · [Before (L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/126.js#L15)

```diff
-       b: () => EW,
+       b: () => aC
+     });
+     var oC = lC(1321);
+     async function aC(CC) {
+       const DC = await fetch(`${oC.clientSideServerUrls.s3Url}/${CC}`, {
+         headers: {
+           Accept: "application/json"
+         }
+       });
+       if (404 === DC.status || 403 === DC.status) return null;
+       if (!DC.ok) throw new Error(`Failed to download the texture pack (${DC.status})`);
+       return await DC.json()
+     }
+   },
+   10327: (CC, DC, lC) => {
+     lC.d(DC, {
+ ... (1 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/126.js` (Changed code · before: `L18-L20` → after: `L658-L736`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47bR658) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47b) · [After (L658-L736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/126.js#L658-L736) · [Before (L18-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/126.js#L18-L20)

```diff
-     var mW = OW(5766);
-     const EW = "Air",
-       NW = Object.freeze(new mW.h(EW, 0, "", null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null))
+     var oC = lC(191),
+       aC = lC(226),
+       PC = lC(1180),
+       AC = lC(1194),
+       KC = lC(1355),
+       LC = lC(2215),
+       vC = lC(3466),
+       bC = lC(1750),
+       cC = lC(1607),
+       hC = lC(1237),
+       kC = lC(10335),
+       QC = lC(1763),
+       rC = lC(1790);
+ 
+     function yC(CC, DC) {
+       const lC = !0 === DC.debugResult.gameRefused,
+ ... (63 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/126.js` (Changed code · before: `L22` → after: `L738`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47bR738) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47b) · [After (L738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/126.js#L738) · [Before (L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/126.js#L22)

```diff
-   39955: (WW, iW, OW) => {
+   10357: (CC, DC, lC) => {
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/126.js` (Changed code · before: `L24` → after: `L740-L993`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47bR740) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47b) · [After (L740-L993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/126.js#L740-L993) · [Before (L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/126.js#L24)

```diff
-       b: () => mW,
+       c: () => AC
+     });
+     var oC = lC(1557),
+       aC = lC(1355),
+       PC = lC(702);
+ 
+     function AC(CC) {
+       return CC = function(CC, DC) {
+         var lC;
+         const oC = new URLSearchParams(DC),
+           aC = oC.get("lobby"),
+           PC = oC.get("vm"),
+           AC = null !== (lC = aC) && void 0 !== lC ? lC : CC.lobbyName,
+           KC = null !== PC && void 0 !== PC ? PC : CC.directJoinVmUrl;
+         if (AC === CC.lobbyName && KC === CC.directJoinVmUrl) return CC;
+         return {
+ ... (238 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/126.js` (Changed code · before: `L27` → after: `L996-L1148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47bR996) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47b) · [After (L996-L1148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/126.js#L996-L1148) · [Before (L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/126.js#L27)

```diff
-     const mW = new Map(["graphite", "football", "torch", "torch_blue", "torch_cyan", "torch_green", "torch_orange", "torch_purple", "torch_red"].map((WW => [WW, `${WW}_block`])));
+     let oC = Promise.resolve();
+ 
+     function aC(CC) {
+       oC = CC
+     }
+ 
+     function PC() {
+       return oC
+     }
+   },
+   10371: (CC, DC, lC) => {
+     lC.d(DC, {
+       c: () => vC,
+       g: () => PC,
+       i: () => KC,
+       k: () => AC,
+ ... (137 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/126.js` (Changed code · before: `L31` → after: `L1152-L1276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47bR1152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47b) · [After (L1152-L1276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/126.js#L1152-L1276) · [Before (L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/126.js#L31)

```diff
-       return null !== (iW = mW.get(WW)) && void 0 !== iW ? iW : WW
+       return null !== (DC = Object.keys(aC.b).find((DC => aC.b[DC] === CC))) && void 0 !== DC ? DC : null
+     }
+ 
+     function LC(CC) {
+       return "notWhitelisted" === CC ? "customLobby:cantJoinNotWhitelistedTitle" : "customLobby:cantJoinWorld"
+     }
+     const vC = {
+       private: "customLobby:cantJoinPrivate",
+       notWhitelisted: "customLobby:cantJoinNotWhitelisted",
+       banned: "customLobby:cantJoinBanned",
+       adminLocked: "customLobby:cantJoinAdminLocked"
+     }
+   },
+   10321: (CC, DC, lC) => {
+     lC.d(DC, {
+       c: () => vC,
+ ... (109 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/127.js` (1yqdn.8419f1e1 → u1vbvt.471173eb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/127.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596)

#### 1. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/127.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/127.js#L4)

```diff
-   42134: (WW, iW, OW) => {
+   6143: (CC, DC, lC) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L6-L8` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/127.js#L6) · [Before (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/127.js#L6-L8)

```diff
-       d: () => cW,
-       g: () => LW,
-       j: () => PW
+       b: () => aC
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L10-L23` → after: `L8-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L8-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/127.js#L8-L17) · [Before (L10-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/127.js#L10-L23)

```diff
-     var mW = OW(42137),
-       EW = OW(5546),
-       NW = OW(42146);
- 
-     function PW(WW) {
-       return WW.payloadKind === EW.hc.Msgpack ? (0, mW.d)(WW.payload) : void 0
-     }
- 
-     function LW(WW, iW) {
-       if (iW.payloadKind === EW.hc.Bytes || iW.payloadKind === EW.hc.MsgpackBin) return (0, NW.c)(WW, iW.payload)
-     }
- 
-     function cW(WW) {
-       return null !== WW && "object" === typeof WW
+     var oC = lC(1321);
+     async function aC(CC) {
+       const DC = await fetch(`${oC.clientSideServerUrls.s3Url}/${CC}`, {
+         headers: {
+           Accept: "application/json"
+         }
+       });
+       if (404 === DC.status || 403 === DC.status) return null;
+       if (!DC.ok) throw new Error(`Failed to download the texture pack (${DC.status})`);
+       return await DC.json()
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L26-L32` → after: `L20-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L20-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/127.js#L20-L22) · [Before (L26-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/127.js#L26-L32)

```diff
-   42149: (WW, iW, OW) => {
-     OW.d(iW, {
-       c: () => ZW,
-       e: () => xW,
-       i: () => lW,
-       j: () => tW,
-       k: () => jW
+   43390: (CC, DC, lC) => {
+     lC.r(DC), lC.d(DC, {
+       gamePackSource: () => PC
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L34-L717` → after: `L24-L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L24-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/127.js#L24-L25) · [Before (L34-L717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/127.js#L34-L717)

```diff
-     var mW = OW(5546),
-       EW = OW(42158);
-     const NW = new Map,
-       PW = new Set,
-       LW = new Set;
-     let cW = 0,
-       wW = 0;
- 
-     function tW(WW, iW) {
-       let OW = NW.get(WW);
-       return OW || (OW = new Set, NW.set(WW, OW)), OW.add(iW), () => {
-         OW.delete(iW)
-       }
-     }
- 
-     function ZW() {
- ... (668 more removed lines; see GitHub link above)
+     var oC = lC(6143),
+       aC = lC(1750);
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L721` → after: `L29-L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R29) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L29-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/127.js#L29-L30) · [Before (L721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/127.js#L721)

```diff
-         entityName: WW.str()
+         packKey: async DC => (await aC.e.getGame(CC, DC, !0)).customTexturePackKey,
+         fetchPack: oC.b
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/128.js` (1yqdn.8419f1e1 → u1vbvt.471173eb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/128.js` (12 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc)

#### 1. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/128.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/128.js#L2)

```diff
- export const ids = [128];
+ export const ids = [127, 128];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L4-L16` → after: `L4-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L4-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/128.js#L4-L17) · [Before (L4-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/128.js#L4-L16)

```diff
-   5890: (WW, iW) => {
-     iW.b = function(WW, iW) {
-       if (WW && iW) {
-         var OW = Array.isArray(iW) ? iW : iW.split(","),
-           mW = WW.name || "",
-           EW = (WW.type || "").toLowerCase(),
-           NW = EW.replace(/\/.*$/, "");
-         return OW.some((function(WW) {
-           var iW = WW.trim().toLowerCase();
-           return "." === iW.charAt(0) ? mW.toLowerCase().endsWith(iW) : iW.endsWith("/*") ? NW === iW.replace(/\/.*$/, "") : EW === iW
-         }))
-       }
-       return !0
+   6143: (CC, DC, lC) => {
+     lC.d(DC, {
+       b: () => aC
+     });
+     var oC = lC(1321);
+     async function aC(CC) {
+       const DC = await fetch(`${oC.clientSideServerUrls.s3Url}/${CC}`, {
+         headers: {
+           Accept: "application/json"
+         }
+       });
+       if (404 === DC.status || 403 === DC.status) return null;
+       if (!DC.ok) throw new Error(`Failed to download the texture pack (${DC.status})`);
+       return await DC.json()
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L19-L21` → after: `L20-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L20-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/128.js#L20-L22) · [Before (L19-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/128.js#L19-L21)

```diff
-   5864: (WW, iW, OW) => {
-     OW.d(iW, {
-       e: () => li
+   43390: (CC, DC, lC) => {
+     lC.r(DC), lC.d(DC, {
+       gamePackSource: () => PC
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L23-L25` → after: `L24-L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L24-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/128.js#L24-L25) · [Before (L23-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/128.js#L23-L25)

```diff
-     var mW = OW(62),
-       EW = OW(5868),
-       NW = OW.n(EW);
+     var oC = lC(6143),
+       aC = lC(1750);
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L27-L127` → after: `L27-L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L27-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/128.js#L27-L30) · [Before (L27-L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/128.js#L27-L127)

```diff
-     function PW(WW, iW, OW, mW) {
-       return new(OW || (OW = Promise))((function(EW, NW) {
-         function PW(WW) {
-           try {
-             cW(mW.next(WW))
-           } catch (iW) {
-             NW(iW)
-           }
-         }
- 
-         function LW(WW) {
-           try {
-             cW(mW.throw(WW))
-           } catch (iW) {
-             NW(iW)
-           }
- ... (85 more removed lines; see GitHub link above)
+     function PC(CC) {
+       return {
+         packKey: async DC => (await aC.e.getGame(CC, DC, !0)).customTexturePackKey,
+         fetchPack: oC.b
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L130` → after: `L33-L49`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR33) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L33-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/128.js#L33-L49) · [Before (L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/128.js#L130)

```diff
-     Object.create;
+   },
+   55440: (CC, DC, lC) => {
+     lC.r(DC), lC.d(DC, {
+       fetchGuestContext: () => hC,
+       guestJoinTarget: () => RC,
+       guestJoinWithPack: () => QC,
+       guestPackForGame: () => kC,
+       invalidateGuestTrafficCode: () => XC
+     });
+     var oC = lC(1321),
+       aC = lC(1750),
+       PC = lC(125),
+       AC = lC(38617),
+       KC = lC(1237),
+       LC = lC(38257),
+       vC = lC(43390),
+ ... (1 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L132-L554` → after: `L51-L52`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR51) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L51-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/128.js#L51-L52) · [Before (L132-L554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/128.js#L132-L554)

```diff
-     function cW(WW, iW) {
-       var OW = "function" === typeof Symbol && WW[Symbol.iterator];
-       if (!OW) return WW;
-       var mW, EW, NW = OW.call(WW),
-         PW = [];
-       try {
-         for (;
-           (void 0 === iW || iW-- > 0) && !(mW = NW.next()).done;) PW.push(mW.value)
-       } catch (LW) {
-         EW = {
-           error: LW
-         }
-       } finally {
-         try {
-           mW && !mW.done && (OW = NW.return) && OW.call(NW)
-         } finally {
- ... (407 more removed lines; see GitHub link above)
+     function cC() {
+       if (PC.featureFlags.useTurnstile) throw new LC.TurnstilePageError
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L558-L563` → after: `L56-L64`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L56-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/128.js#L56-L64) · [Before (L558-L563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/128.js#L558-L563)

```diff
-       for (var WW = arguments.length, iW = new Array(WW), OW = 0; OW < WW; OW++) iW[OW] = arguments[OW];
-       return function(WW) {
-         for (var OW = arguments.length, mW = new Array(OW > 1 ? OW - 1 : 0), EW = 1; EW < OW; EW++) mW[EW - 1] = arguments[EW];
-         return iW.some((function(iW) {
-           return !RW(WW) && iW && iW.apply(void 0, [WW].concat(mW)), RW(WW)
-         }))
+       return (0, KC.fetchAnonymousUserContext)(!0).catch((CC => (console.warn("the guest context didn't load", CC), null)))
+     }
+     async function kC(CC, DC, lC, oC) {
+       try {
+         const aC = await lC;
+         if (null === aC) return void console.warn(`the texture pack step for ${CC} has no guest context: the pack in play stays`);
+         await DC.packForGame(CC, (0, vC.gamePackSource)(aC), oC)
+       } catch (aC) {
+         console.warn(`the texture pack step for ${CC} failed: the pack in play stays`, aC)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L566-L568` → after: `L67-L70`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR67) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L67-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/128.js#L67-L70) · [Before (L566-L568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/128.js#L566-L568)

```diff
- 
-     function rW(WW) {
-       return "audio/*" === WW || "video/*" === WW || "image/*" === WW || "text/*" === WW || /\w+\/[-+.\w]+/g.test(WW)
+     async function QC(CC, DC, lC, oC) {
+       cC();
+       const aC = hC();
+       return await lC(((DC, lC) => kC(CC, DC, aC, lC))), RC(CC, DC, oC(), await aC)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L570-L572` → after: `L72-L80`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR72) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L72-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/128.js#L72-L80) · [Before (L570-L572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/128.js#L570-L572)

```diff
- 
-     function zW(WW) {
-       return /^.*\.[\w]+$/.test(WW)
+     let rC = null,
+       yC = null;
+     async function iC() {
+       if ((null === rC || rC.hasExpired()) && (yC ??= (0, KC.fetchAnonymousUserContext)(!0).then((CC => {
+           rC = CC
+         })).finally((() => {
+           yC = null
+         })), await yC), null === rC) throw new Error("no guest context to post as");
+       return rC.getMetricsCookies()
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L574-L586` → after: `L82-L84`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR82) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L82-L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/128.js#L82-L84) · [Before (L574-L586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/128.js#L574-L586)

```diff
-     var FW = ["children"],
-       QW = ["open"],
-       Wi = ["refKey", "role", "onKeyDown", "onFocus", "onBlur", "onClick", "onDragEnter", "onDragOver", "onDragLeave", "onDrop"],
-       ii = ["refKey", "onChange", "onClick"];
- 
-     function Oi(WW) {
-       return function(WW) {
-         if (Array.isArray(WW)) return Ni(WW)
-       }(WW) || function(WW) {
-         if ("undefined" !== typeof Symbol && null != WW[Symbol.iterator] || null != WW["@@iterator"]) return Array.from(WW)
-       }(WW) || Ei(WW) || function() {
-         throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
-       }()
+     async function XC() {
+       var CC;
+       await (null === (CC = rC) || void 0 === CC ? void 0 : CC.invalidateTrafficCode())
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L588-L619` → after: `L86-L107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR86) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L86-L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/128.js#L86-L107) · [Before (L588-L619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/128.js#L588-L619)

```diff
- 
-     function mi(WW, iW) {
-       return function(WW) {
-         if (Array.isArray(WW)) return WW
-       }(WW) || function(WW, iW) {
-         var OW = null == WW ? null : "undefined" !== typeof Symbol && WW[Symbol.iterator] || WW["@@iterator"];
-         if (null == OW) return;
-         var mW, EW, NW = [],
-           PW = !0,
-           LW = !1;
-         try {
-           for (OW = OW.call(WW); !(PW = (mW = OW.next()).done) && (NW.push(mW.value), !iW || NW.length !== iW); PW = !0);
-         } catch (cW) {
-           LW = !0, EW = cW
-         } finally {
-           try {
- ... (16 more removed lines; see GitHub link above)
+     async function RC(CC, DC, lC) {
+       let PC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
+       cC();
+       const LC = null !== PC && void 0 !== PC ? PC : await (0, KC.fetchAnonymousUserContext)(!0);
+       if (rC = LC, LC.isLoggedIn()) throw new Error("the shell's page joins as a guest only");
+       const vC = await aC.e.matchmakePlayer(LC, DC, CC, (0, AC.d)()),
+         hC = performance.now();
+       if (!("gameServerHost" in vC)) throw new Error(`matchmaking refused: ${vC.failReason}`);
+       const kC = oC.clientSideServerUrls.getServerWebSocketUrlFromServerUrl(vC.gameServerHost);
+       if (kC.isError()) throw new Error(`no socket URL for ${vC.gameServerHost}: ${kC.asError().message}`);
+       const QC = {
+         endpoint: kC.getValue(),
+         gameNameWithVariation: vC.gameNameWithVariation,
+         lobbyName: vC.lobbyName
+       };
+       return {
+ ... (6 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/129.js` (1yqdn.8419f1e1 → u1vbvt.471173eb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/129.js` (39 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c)

#### 1. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L4` → after: `L4-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L4-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/129.js#L4-L22) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/129.js#L4)

```diff
-   5923: (WW, iW, OW) => {
+   6157: (CC, DC, lC) => {
+     lC.d(DC, {
+       c: () => QC,
+       d: () => EC,
+       f: () => rC,
+       g: () => RC
+     });
+     var oC = lC(81),
+       aC = lC(6160),
+       PC = lC(5380),
+       AC = lC(1621),
+       KC = lC(4426),
+       LC = lC(1214),
+       vC = lC.n(LC),
+       bC = lC(1607),
+       cC = lC(2004),
+ ... (3 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L6-L10` → after: `L24-L67`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L24-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/129.js#L24-L67) · [Before (L6-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/129.js#L6-L10)

```diff
-       return mW = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(WW) {
-         return typeof WW
-       } : function(WW) {
-         return WW && "function" == typeof Symbol && WW.constructor === Symbol && WW !== Symbol.prototype ? "symbol" : typeof WW
-       }, mW(WW)
+       let {
+         label: DC,
+         onClick: lC,
+         checked: oC,
+         circleInfoText: aC,
+         className: KC,
+         disabled: LC,
+         note: bC
+       } = CC;
+       return (0, kC.jsxs)("div", {
+         "aria-disabled": LC || void 0,
+         "data-pad-focusable": !0,
+         className: vC()("SettingBox CheckboxContainer", {
+           [KC]: KC,
+           SettingBoxDisabled: LC
+         }),
+ ... (28 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L38-L43` → after: `L71-L138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR71) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L71-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/129.js#L71-L138) · [Before (L38-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/129.js#L38-L43)

```diff
-       if ("function" !== typeof WeakMap) return null;
-       var iW = new WeakMap,
-         OW = new WeakMap;
-       return (tW = function(WW) {
-         return WW ? OW : iW
-       })(WW)
+       let {
+         name: DC,
+         onChange: lC,
+         min: aC,
+         max: PC,
+         step: KC,
+         initValue: LC,
+         circleInfoText: bC,
+         format: cC,
+         className: hC,
+         padStep: QC,
+         disabled: rC = !1,
+         selectableMax: yC,
+         cappedNote: iC,
+         note: RC,
+         onChangeComplete: EC,
+ ... (52 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L47-L49` → after: `L143-L144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L143-L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/129.js#L143-L144) · [Before (L47-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/129.js#L47-L49)

```diff
-       return WW && WW.__esModule ? WW : {
-         default: WW
-       }
+       var DC;
+       return (null !== (DC = String(CC).split(".")[1]) && void 0 !== DC ? DC : "").length
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L52-L80` → after: `L147-L192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L147-L192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/129.js#L147-L192) · [Before (L52-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/129.js#L52-L80)

```diff
-     function xW(WW, iW) {
-       var OW = "undefined" !== typeof Symbol && WW[Symbol.iterator] || WW["@@iterator"];
-       if (!OW) {
-         if (Array.isArray(WW) || (OW = function(WW, iW) {
-             if (!WW) return;
-             if ("string" === typeof WW) return lW(WW, iW);
-             var OW = Object.prototype.toString.call(WW).slice(8, -1);
-             "Object" === OW && WW.constructor && (OW = WW.constructor.name);
-             if ("Map" === OW || "Set" === OW) return Array.from(WW);
-             if ("Arguments" === OW || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(OW)) return lW(WW, iW)
-           }(WW)) || iW && WW && "number" === typeof WW.length) {
-           OW && (WW = OW);
-           var mW = 0,
-             EW = function() {};
-           return {
-             s: EW,
- ... (13 more removed lines; see GitHub link above)
+     function XC(CC) {
+       let {
+         value: DC,
+         min: lC,
+         max: PC,
+         step: AC,
+         onChange: KC,
+         orientation: LC,
+         reverse: vC,
+         setIsChanging: bC,
+         tooltip: cC,
+         labels: QC,
+         handleLabel: rC,
+         format: XC,
+         onChangeStart: RC,
+         onChangeComplete: EC,
+ ... (30 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L82-L88` → after: `L194-L225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L194-L225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/129.js#L194-L225) · [Before (L82-L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/129.js#L82-L88)

```diff
-         throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
-       }
-       var NW, PW = !0,
-         LW = !1;
-       return {
-         s: function() {
-           OW = OW.call(WW)
+       }), []);
+       const sC = (0, oC.useRef)(null),
+         ZC = (0, oC.useRef)((() => {}));
+       ZC.current = () => {
+         null === bC || void 0 === bC || bC(!1), null === EC || void 0 === EC || EC()
+       }, (0, oC.useLayoutEffect)((() => {
+         const CC = sC.current,
+           DC = wC.current;
+         let lC = !1;
+         const oC = () => {
+             CC.state.active && CC.handleEnd()
+           },
+           aC = CC => {
+             lC = Array.from(CC.touches).some((CC => CC.target instanceof Node && DC.contains(CC.target))), "touchcancel" !== CC.type || lC || oC()
+           },
+           PC = () => {
+ ... (16 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L90-L92` → after: `L227-L230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L227-L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/129.js#L227-L230) · [Before (L90-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/129.js#L90-L92)

```diff
-         n: function() {
-           var WW = OW.next();
-           return PW = WW.done, WW
+         setFraction: CC => {
+           if (nC) return;
+           const oC = SC(lC + (vC ? 1 - CC : CC) * (PC - lC));
+           oC !== DC && (UC.current || (UC.current = !0, null === RC || void 0 === RC || RC()), KC(oC))
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L94-L95` → after: `L232-L238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L232-L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/129.js#L232-L238) · [Before (L94-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/129.js#L94-L95)

```diff
-         e: function(WW) {
-           LW = !0, NW = WW
+         endDrag: () => {
+           UC.current && (UC.current = !1, null === EC || void 0 === EC || EC())
+         }
+       }), (0, kC.jsx)("div", {
+         ref: wC,
+         style: {
+           display: "contents"
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L97-L101` → after: `L240-L263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L240-L263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/129.js#L240-L263) · [Before (L97-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/129.js#L97-L101)

```diff
-         f: function() {
-           try {
-             PW || null == OW.return || OW.return()
-           } finally {
-             if (LW) throw NW
+         children: (0, kC.jsx)(aC.b, {
+           ref: sC,
+           value: DC,
+           min: lC,
+           max: PC,
+           step: AC,
+           onChange: (CC, DC) => {
+             if ("keydown" !== DC.type) {
+               if ("mousemove" === DC.type && 0 === DC.buttons) return void sC.current.handleEnd();
+               if (sC.current.state.limit <= 0) return
+             }
+             KC(SC(CC))
+           },
+           orientation: LC,
+           reverse: vC,
+           tooltip: cC,
+ ... (8 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L103-L110` → after: `L265-L266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L265-L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/129.js#L265-L266) · [Before (L103-L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/129.js#L103-L110)

```diff
-         }
-       }
-     }
- 
-     function lW(WW, iW) {
-       (null == iW || iW > WW.length) && (iW = WW.length);
-       for (var OW = 0, mW = new Array(iW); OW < iW; OW++) mW[OW] = WW[OW];
-       return mW
+         })
+       })
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L112-L117` → after: `L268-L277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L268-L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/129.js#L268-L277) · [Before (L112-L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/129.js#L112-L117)

```diff
- 
-     function AW(WW, iW) {
-       for (var OW = 0; OW < iW.length; OW++) {
-         var mW = iW[OW];
-         mW.enumerable = mW.enumerable || !1, mW.configurable = !0, "value" in mW && (mW.writable = !0), Object.defineProperty(WW, mW.key, mW)
-       }
+     async function RC() {
+       const CC = bC.NotificationProvider.showPromptPopup({
+         title: "settingsMenu:reloadPagePopupTitle",
+         subtitle: "settingsMenu:reloadPagePopupSubtitle",
+         confirmText: "settingsMenu:reloadPagePopupConfirm",
+         confirmTooltip: "",
+         cancelText: "general:cancel",
+         cancelTooltip: ""
+       });
+       !0 === await CC.getResult() && (0, cC.reloadBloxd)()
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L120-L123` → after: `L280-L302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L280-L302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/129.js#L280-L302) · [Before (L120-L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/129.js#L120-L123)

```diff
-     function bW(WW, iW) {
-       return bW = Object.setPrototypeOf || function(WW, iW) {
-         return WW.__proto__ = iW, WW
-       }, bW(WW, iW)
+     function EC(CC) {
+       let {
+         label: DC,
+         options: lC,
+         value: oC,
+         onChange: aC,
+         circleInfoText: PC
+       } = CC;
+       return (0, kC.jsxs)("div", {
+         className: "SettingBox SegmentedSettingRow",
+         children: [(0, kC.jsxs)("div", {
+           className: "SliderText",
+           children: [DC, PC && (0, kC.jsx)(AC.d, {
+             className: "SettingsTextInputCircleInfo",
+             hoverInfo: PC
+           })]
+ ... (7 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L127-L130` → after: `L339-L356`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L339-L356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/129.js#L339-L356) · [Before (L127-L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/129.js#L127-L130)

```diff
-       var iW = function() {
-         if ("undefined" === typeof Reflect || !Reflect.construct) return !1;
-         if (Reflect.construct.sham) return !1;
-         if ("function" === typeof Proxy) return !0;
+       let {
+         details: DC,
+         owner: lC,
+         onChanged: aC
+       } = CC;
+       const {
+         t: AC
+       } = (0, EC.E)(), KC = (0, bC.useNavigatePreserveSearch)(), {
+         userContext: LC
+       } = (0, iC.b)(), [hC, kC] = (0, oC.useState)(!1), [QC, rC] = (0, oC.useState)(null), [yC, RC] = (0, oC.useState)(!1), {
+         packId: xC,
+         name: nC,
+         description: ZC,
+         live: UC
+       } = DC;
+       async function TC(CC) {
+ ... (2 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L132` → after: `L358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR358) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/129.js#L358) · [Before (L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/129.js#L132)

```diff
-           return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {}))), !0
+           await CC(), DC()
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L134` → after: `L360-L362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L360-L362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/129.js#L360-L362) · [Before (L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/129.js#L134)

```diff
-           return !1
+           console.error("Failed to change a shader pack", lC), rC((0, SC.w)(lC, AC, "shaderPackListing:ownerActionFailed"))
+         } finally {
+           kC(!1)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L152-L153` → after: `L511-L584`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L511-L584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/129.js#L511-L584) · [Before (L152-L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/129.js#L152-L153)

```diff
-       if (void 0 === WW) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
-       return WW
+       let {
+         item: DC
+       } = CC;
+       const {
+         t: lC
+       } = (0, EC.E)(), [aC] = (0, eC.i)(), [AC, KC] = (0, oC.useState)(aC), [LC, vC] = (0, oC.useState)(!1), [bC, cC] = (0, oC.useState)(!1), {
+         s3Url: hC
+       } = IC.clientSideServerUrls, {
+         width: kC,
+         height: QC
+       } = PC.t.large, rC = (0, PC.v)(hC, DC, AC, "large"), {
+         renderVersion: yC
+       } = DC;
+       return (0, BC.jsxs)("div", {
+         className: "ShaderPackPreviews",
+         children: [(0, BC.jsx)(tC.c, {
+ ... (58 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L157-L183` → after: `L588-L597`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR588) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L588-L597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/129.js#L588-L597) · [Before (L157-L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/129.js#L157-L183)

```diff
-       return kW = Object.setPrototypeOf ? Object.getPrototypeOf : function(WW) {
-         return WW.__proto__ || Object.getPrototypeOf(WW)
-       }, kW(WW)
-     }
- 
-     function sW(WW, iW, OW) {
-       return iW in WW ? Object.defineProperty(WW, iW, {
-         value: OW,
-         enumerable: !0,
-         configurable: !0,
-         writable: !0
-       }) : WW[iW] = OW, WW
-     }
-     var MW = {
-         orientation: {
-           horizontal: {
- ... (11 more removed lines; see GitHub link above)
+       let {
+         fullUrl: DC,
+         largeUrl: lC,
+         alt: aC,
+         onClose: PC
+       } = CC;
+       const AC = (0, oC.useRef)(null);
+       return (0, dC.r)("popup", AC, PC), (0, oC.useEffect)((() => {
+         function CC(CC) {
+           "Escape" === CC.key && (CC.stopPropagation(), PC())
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L185-L318` → after: `L599-L600`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L599-L600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/129.js#L599-L600) · [Before (L185-L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/129.js#L185-L318)

```diff
-       },
-       KW = function(WW) {
-         ! function(WW, iW) {
-           if ("function" !== typeof iW && null !== iW) throw new TypeError("Super expression must either be null or a function");
-           Object.defineProperty(WW, "prototype", {
-             value: Object.create(iW && iW.prototype, {
-               constructor: {
-                 value: WW,
-                 writable: !0,
-                 configurable: !0
-               }
-             }),
-             writable: !1
-           }), iW && bW(WW, iW)
-         }(PW, WW);
-         var iW, OW, mW, NW = jW(PW);
- ... (118 more removed lines; see GitHub link above)
+         return window.addEventListener("keydown", CC, !0), () => {
+           window.removeEventListener("keydown", CC, !0)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L320-L417` → after: `L602-L612`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L602-L612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/129.js#L602-L612) · [Before (L320-L417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/129.js#L320-L417)

```diff
-         return iW = PW, (OW = [{
-           key: "componentDidMount",
-           value: function() {
-             this.handleUpdate(), new LW.default(this.handleUpdate).observe(this.slider)
-           }
-         }, {
-           key: "render",
-           value: function() {
-             var WW = this,
-               iW = this.props,
-               OW = iW.value,
-               mW = iW.orientation,
-               NW = iW.className,
-               PW = iW.tooltip,
-               LW = iW.reverse,
-               cW = iW.labels,
- ... (82 more removed lines; see GitHub link above)
+       }), [PC]), (0, UC.createPortal)((0, BC.jsxs)("div", {
+         ref: AC,
+         className: "ShaderPackFullSize",
+         onClick: PC,
+         children: [(0, BC.jsx)("img", {
+           className: "ShaderPackFullSizeImage",
+           src: DC,
+           alt: aC,
+           draggable: !1,
+           style: {
+             backgroundImage: `url(${lC})`
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L419-L465` → after: `L614-L618`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L614-L618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/129.js#L614-L618) · [Before (L419-L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/129.js#L419-L465)

```diff
-         }]) && AW(iW.prototype, OW), mW && AW(iW, mW), Object.defineProperty(iW, "prototype", {
-           writable: !1
-         }), PW
-       }(NW.Component);
-     sW(KW, "propTypes", {
-       min: PW.default.number,
-       max: PW.default.number,
-       step: PW.default.number,
-       value: PW.default.number,
-       orientation: PW.default.string,
-       tooltip: PW.default.bool,
-       reverse: PW.default.bool,
-       labels: PW.default.object,
-       handleLabel: PW.default.string,
-       format: PW.default.func,
-       onChangeStart: PW.default.func,
- ... (31 more removed lines; see GitHub link above)
+         }), (0, BC.jsx)(cC.i, {
+           className: "ShaderPackFullSizeClose",
+           onClick: PC
+         })]
+       }), document.body)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L467-L469` → after: `L620`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR620) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/129.js#L620) · [Before (L467-L469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/129.js#L467-L469)

```diff
-   },
-   5877: (WW, iW, OW) => {
-     var mW = OW(5886);
+     const OC = 5;
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L471` → after: `L622-L633`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR622) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L622-L633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/129.js#L622-L633) · [Before (L471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/129.js#L471)

```diff
-     function EW() {}
+     function VC(CC) {
+       let {
+         item: DC,
+         packUrl: lC,
+         baselineUrl: aC
+       } = CC;
+       const {
+         t: AC
+       } = (0, EC.E)(), [KC, LC] = (0, oC.useState)(50), vC = (0, oC.useRef)(!1), bC = (0, oC.useRef)(null), {
+         width: cC,
+         height: hC
+       } = PC.t.large;
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L473-L479` → after: `L635-L636`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR635) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L635-L636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/129.js#L635-L636) · [Before (L473-L479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/129.js#L473-L479)

```diff
-     function NW() {}
-     NW.resetWarningCache = EW, WW.exports = function() {
-       function WW(WW, iW, OW, EW, NW, PW) {
-         if (PW !== mW) {
-           var LW = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
-           throw LW.name = "Invariant Violation", LW
-         }
+       function kC(CC) {
+         LC((DC => (0, TC.g)(DC + CC, 0, 100)))
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L482-L483` → after: `L639-L641`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L639-L641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/129.js#L639-L641) · [Before (L482-L483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/129.js#L482-L483)

```diff
-       function iW() {
-         return WW
+       function QC(CC) {
+         const DC = CC.currentTarget.getBoundingClientRect();
+         LC((0, TC.g)((CC.clientX - DC.left) / DC.width * 100, 0, 100))
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L485-L533` → after: `L643-L689`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR643) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L643-L689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/129.js#L643-L689) · [Before (L485-L533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/129.js#L485-L533)

```diff
-       WW.isRequired = WW;
-       var OW = {
-         array: WW,
-         bigint: WW,
-         bool: WW,
-         func: WW,
-         number: WW,
-         object: WW,
-         string: WW,
-         symbol: WW,
-         any: WW,
-         arrayOf: iW,
-         element: WW,
-         elementType: WW,
-         instanceOf: iW,
-         node: WW,
- ... (33 more removed lines; see GitHub link above)
+       return (0, MC.g)(bC, {
+         adjust: CC => {
+           kC(CC * OC)
+         },
+         setFraction: CC => {
+           LC(100 * CC)
+         },
+         endDrag: () => {}
+       }), (0, BC.jsxs)("div", {
+         ref: bC,
+         className: "ShaderPackCompare",
+         "data-pad-slider": "",
+         "data-pad-focusable": "",
+         role: "slider",
+         tabIndex: 0,
+         "aria-label": AC("shaderPackListing:compare"),
+ ... (31 more added lines; see GitHub link above)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L535-L583` → after: `L691-L705`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR691) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L691-L705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/129.js#L691-L705) · [Before (L535-L583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/129.js#L535-L583)

```diff
-           return Object.defineProperty(iW.prototype, "size", {
-             get: function() {
-               return this.__entries__.length
-             },
-             enumerable: !0,
-             configurable: !0
-           }), iW.prototype.get = function(iW) {
-             var OW = WW(this.__entries__, iW),
-               mW = this.__entries__[OW];
-             return mW && mW[1]
-           }, iW.prototype.set = function(iW, OW) {
-             var mW = WW(this.__entries__, iW);
-             ~mW ? this.__entries__[mW][1] = OW : this.__entries__.push([iW, OW])
-           }, iW.prototype.delete = function(iW) {
-             var OW = this.__entries__,
-               mW = WW(OW, iW);
- ... (33 more removed lines; see GitHub link above)
+         }), (0, BC.jsx)("div", {
+           className: "ShaderPackCompareLine"
+         }), (0, BC.jsx)("img", {
+           className: "ShaderPackComparePack",
+           src: lC,
+           width: cC,
+           height: hC,
+           alt: "",
+           draggable: !1
+         }), (0, BC.jsx)(qC.e, {
+           item: DC,
+           className: "ShaderPackCompareNotice"
+         })]
+       })
+     }
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L585-L587` → after: `L707-L733`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR707) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L707-L733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/129.js#L707-L733) · [Before (L585-L587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/129.js#L585-L587)

```diff
-             function LW() {
-               PW(NW)
-             }
+     function HC(CC) {
+       let {
+         side: DC,
+         onClick: lC,
+         children: oC
+       } = CC;
+       return (0, BC.jsx)("button", {
+         type: "button",
+         className: `ShaderPackStageButton ${DC}`,
+         onClick: lC,
+         children: (0, BC.jsx)("span", {
+           className: "ShaderPackStageButtonFace SmallTextBold",
+           children: oC
+         })
+       })
+     }
+ ... (11 more added lines; see GitHub link above)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L589-L598` → after: `L735-L749`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR735) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L735-L749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/129.js#L735-L749) · [Before (L589-L598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/129.js#L589-L598)

```diff
-             function cW() {
-               var WW = Date.now();
-               if (OW) {
-                 if (WW - EW < 2) return;
-                 mW = !0
-               } else OW = !0, mW = !1, setTimeout(LW, iW);
-               EW = WW
-             }
-             return cW
-           }(this.refresh.bind(this), 20)
+     function gC(CC) {
+       const {
+         userContext: DC
+       } = (0, iC.b)(), [aC, PC] = (0, oC.useState)(null), [AC, KC] = (0, oC.useState)(!1), [LC, vC] = (0, oC.useState)(!1), [bC, cC] = (0, oC.useState)(null), hC = null === CC || void 0 === CC ? void 0 : CC.packId, kC = null === CC || void 0 === CC ? void 0 : CC.sourceHash;
+       return (0, oC.useEffect)((() => {
+         if (KC(!1), cC(null), void 0 === hC) return;
+         let CC = !1;
+         return Promise.all([(0, RC.hasUsableWebGpuAdapter)(), (0, fC.h)()]).then((DC => {
+           let [lC, oC] = DC;
+           var aC;
+           CC || (PC(lC), KC((null === oC || void 0 === oC || null === (aC = oC.listing) || void 0 === aC ? void 0 : aC.packId) === hC && oC.listing.sourceHash === kC))
+         })).catch((DC => {
+           console.error("Failed to check whether this shader pack can be used", DC), CC || PC(!1)
+         })), () => {
+           CC = !0
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L600-L642` → after: `L751-L778`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR751) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L751-L778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/129.js#L751-L778) · [Before (L600-L642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/129.js#L600-L642)

```diff
-         return WW.prototype.addObserver = function(WW) {
-           ~this.observers_.indexOf(WW) || this.observers_.push(WW), this.connected_ || this.connect_()
-         }, WW.prototype.removeObserver = function(WW) {
-           var iW = this.observers_,
-             OW = iW.indexOf(WW);
-           ~OW && iW.splice(OW, 1), !iW.length && this.connected_ && this.disconnect_()
-         }, WW.prototype.refresh = function() {
-           this.updateObservers_() && this.refresh()
-         }, WW.prototype.updateObservers_ = function() {
-           var WW = this.observers_.filter((function(WW) {
-             return WW.gatherActive(), WW.hasActive()
-           }));
-           return WW.forEach((function(WW) {
-             return WW.broadcastActive()
-           })), WW.length > 0
-         }, WW.prototype.connect_ = function() {
- ... (27 more removed lines; see GitHub link above)
+       }), [hC, kC]), {
+         webGpuUsable: aC,
+         inUse: AC,
+         busy: LC,
+         errorKey: bC,
+         use: () => {
+           null !== CC && async function(CC) {
+             vC(!0), cC(null);
+             try {
+               const {
+                 installListedShaderPack: oC
+               } = await Promise.all([lC.e(92), lC.e(153), lC.e(131)]).then((() => lC(43027))), aC = await oC({
+                 packId: CC.packId,
+                 sourceHash: CC.sourceHash,
+                 name: CC.name,
+                 ownerName: CC.ownerName,
+ ... (12 more added lines; see GitHub link above)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L644-L649` → after: `L780-L781`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR780) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L780-L781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/129.js#L780-L781) · [Before (L644-L649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/129.js#L644-L649)

```diff
-         return WW
-       },
-       ZW = function(WW) {
-         return WW && WW.ownerDocument && WW.ownerDocument.defaultView || NW
-       },
-       xW = kW(0, 0, 0, 0);
+       }
+     }
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L652` → after: `L784-L812`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR784) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L784-L812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/129.js#L784-L812) · [Before (L652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/129.js#L652)

```diff
-       return parseFloat(WW) || 0
+       let {
+         packUse: DC
+       } = CC;
+       const {
+         t: lC
+       } = (0, EC.E)(), {
+         webGpuUsable: oC,
+         inUse: aC,
+         busy: PC,
+         errorKey: AC,
+         use: KC
+       } = DC;
+       return (0, BC.jsxs)("div", {
+         className: "ShaderPackUse",
+         children: [(0, BC.jsxs)(cC.k, {
+           disabled: !0 !== oC || aC,
+ ... (13 more added lines; see GitHub link above)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L655-L659` → after: `L815-L888`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR815) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L815-L888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/129.js#L815-L888) · [Before (L655-L659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/129.js#L655-L659)

```diff
-     function AW(WW) {
-       for (var iW = [], OW = 1; OW < arguments.length; OW++) iW[OW - 1] = arguments[OW];
-       return iW.reduce((function(iW, OW) {
-         return iW + lW(WW["border-" + OW + "-width"])
-       }), 0)
+     function YC() {
+       var CC;
+       const {
+         t: DC
+       } = (0, EC.E)(), lC = (0, bC.useNavigatePreserveSearch)(), {
+         packId: PC
+       } = (0, aC.z)(), {
+         userContext: AC,
+         isUserContextUpdating: KC
+       } = (0, iC.b)(), [hC, QC] = (0, oC.useState)(null), [rC, RC] = (0, oC.useState)(null), [xC, nC] = (0, oC.useState)(0), wC = (0, oC.useRef)(0);
+ 
+       function uC() {
+         var CC;
+         null !== (CC = (0, bC.getPreviousLocation)()) && void 0 !== CC && CC.startsWith(SC.P) ? lC(-1) : lC(SC.P)
+       }(0, yC.e)(uC), (0, eC.e)(), (0, oC.useEffect)((() => {
+         if (KC || void 0 === PC) return;
+ ... (58 more added lines; see GitHub link above)
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L663-L686` → after: `L892-L910`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR892) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L892-L910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/129.js#L892-L910) · [Before (L663-L686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/129.js#L663-L686)

```diff
-       var iW = WW.clientWidth,
-         OW = WW.clientHeight;
-       if (!iW && !OW) return xW;
-       var mW = ZW(WW).getComputedStyle(WW),
-         EW = function(WW) {
-           for (var iW = {}, OW = 0, mW = ["top", "right", "bottom", "left"]; OW < mW.length; OW++) {
-             var EW = mW[OW],
-               NW = WW["padding-" + EW];
-             iW[EW] = lW(NW)
-           }
-           return iW
-         }(mW),
-         NW = EW.left + EW.right,
-         PW = EW.top + EW.bottom,
-         LW = lW(mW.width),
-         cW = lW(mW.height);
- ... (8 more removed lines; see GitHub link above)
+       let {
+         item: DC,
+         favourites: lC,
+         packUse: oC
+       } = CC;
+       const aC = lC.isFavourite(DC.packId);
+       return (0, BC.jsxs)("div", {
+         className: "ShaderPackInformationActions",
+         children: [RC.featureFlags.settings.canUseShaderPacks && (0, BC.jsx)(zC, {
+           packUse: oC
+         }), (0, BC.jsx)(cC.t, {
+           className: "ShaderPackInformationLike",
+           onClick: () => {
+             lC.toggle(DC.packId)
+           },
+           isLiked: !0 === aC,
+ ... (3 more added lines; see GitHub link above)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L695-L698` → after: `L914-L1002`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR914) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L914-L1002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/129.js#L914-L1002) · [Before (L695-L698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/129.js#L695-L698)

```diff
-       return EW ? jW(WW) ? function(WW) {
-         var iW = WW.getBBox();
-         return kW(0, 0, iW.width, iW.height)
-       }(WW) : bW(WW) : xW
+       let {
+         item: DC,
+         ownerPreview: lC,
+         bloxdhubSlug: oC,
+         actions: aC
+       } = CC;
+       const {
+         t: KC
+       } = (0, EC.E)(), LC = (0, rC.q)(), vC = null === oC ? null : (0, PC.f)(oC);
+       return (0, BC.jsxs)("div", {
+         className: "ShaderPackFacts",
+         children: [DC.description && (0, BC.jsx)("p", {
+           className: "ShaderPackDescription",
+           children: DC.description
+         }), (0, BC.jsxs)("div", {
+           className: "ShaderPackFeatureList",
+ ... (73 more added lines; see GitHub link above)
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L701-L706` → after: `L1005-L1020`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR1005) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L1005-L1020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/129.js#L1005-L1020) · [Before (L701-L706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/129.js#L701-L706)

```diff
-     function kW(WW, iW, OW, mW) {
-       return {
-         x: WW,
-         y: iW,
-         width: OW,
-         height: mW
+     function CD(CC) {
+       let {
+         label: DC,
+         time: lC,
+         now: oC
+       } = CC;
+       const {
+         t: aC,
+         selectedLanguage: PC
+       } = (0, EC.E)(), AC = new Date(lC);
+       let LC = AC.toLocaleDateString();
+       if (oC - lC <= 30 * KC.k) {
+         const CC = (0, EC.o)(PC.code, "shaderPackListing:timeAgo");
+         LC = aC("shaderPackListing:timeAgo", {
+           time: (0, KC._)(CC, lC, oC)
+         })
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L708-L742` → after: `L1022-L1029`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR1022) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L1022-L1029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/129.js#L1022-L1029) · [Before (L708-L742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/129.js#L708-L742)

```diff
-     }
-     var sW = function() {
-         function WW(WW) {
-           this.broadcastWidth = 0, this.broadcastHeight = 0, this.contentRect_ = kW(0, 0, 0, 0), this.target = WW
-         }
-         return WW.prototype.isActive = function() {
-           var WW = UW(this.target);
-           return this.contentRect_ = WW, WW.width !== this.broadcastWidth || WW.height !== this.broadcastHeight
-         }, WW.prototype.broadcastRect = function() {
-           var WW = this.contentRect_;
-           return this.broadcastWidth = WW.width, this.broadcastHeight = WW.height, WW
-         }, WW
-       }(),
-       MW = function(WW, iW) {
-         var OW = function(WW) {
-           var iW = WW.x,
- ... (19 more removed lines; see GitHub link above)
+       return (0, BC.jsx)(hC.f, {
+         tooltipInner: AC.toLocaleString(),
+         children: (0, BC.jsxs)("div", {
+           children: [(0, BC.jsx)("dt", {
+             children: DC
+           }), (0, BC.jsx)("dd", {
+             children: LC
+           })]
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L744-L794` → after: `L1031-L1041`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR1031) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L1031-L1041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/129.js#L1031-L1041) · [Before (L744-L794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/129.js#L744-L794)

```diff
-       },
-       KW = function() {
-         function WW(WW, iW, OW) {
-           if (this.activeObservations_ = [], this.observations_ = new mW, "function" !== typeof WW) throw new TypeError("The callback provided as parameter 1 is not a function.");
-           this.callback_ = WW, this.controller_ = iW, this.callbackCtx_ = OW
-         }
-         return WW.prototype.observe = function(WW) {
-           if (!arguments.length) throw new TypeError("1 argument required, but only 0 present.");
-           if ("undefined" !== typeof Element && Element instanceof Object) {
-             if (!(WW instanceof ZW(WW).Element)) throw new TypeError('parameter 1 is not of type "Element".');
-             var iW = this.observations_;
-             iW.has(WW) || (iW.set(WW, new sW(WW)), this.controller_.addObserver(this), this.controller_.refresh())
-           }
-         }, WW.prototype.unobserve = function(WW) {
-           if (!arguments.length) throw new TypeError("1 argument required, but only 0 present.");
-           if ("undefined" !== typeof Element && Element instanceof Object) {
- ... (35 more removed lines; see GitHub link above)
+       })
+     }
+   },
+   6174: (CC, DC, lC) => {
+     lC.d(DC, {
+       c: () => PC,
+       g: () => AC
+     });
+     var oC = lC(81);
+     const aC = new WeakMap,
+       PC = CC => {
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L796` → after: `L1043-L1062`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR1043) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L1043-L1062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/129.js#L1043-L1062) · [Before (L796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/129.js#L796)

```diff
-         return (iW = SW.get(this))[WW].apply(iW, arguments)
+         const lC = CC.closest("[data-pad-slider]");
+         return lC && null !== (DC = aC.get(lC)) && void 0 !== DC ? DC : null
+       },
+       AC = (CC, DC) => {
+         const lC = (0, oC.useRef)(DC);
+         lC.current = DC, (0, oC.useEffect)((() => {
+           if (CC.current) return ((CC, DC) => (aC.set(CC, DC), () => {
+             aC.get(CC) === DC && aC.delete(CC)
+           }))(CC.current, {
+             adjust: CC => {
+               lC.current.adjust(CC)
+             },
+             setFraction: CC => {
+               lC.current.setFraction(CC)
+             },
+             endDrag: () => {
+ ... (4 more added lines; see GitHub link above)
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L798-L799` → after: `L1064-L1076`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR1064) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L1064-L1076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/129.js#L1064-L1076) · [Before (L798-L799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/129.js#L798-L799)

```diff
-     }));
-     const yW = "undefined" !== typeof NW.ResizeObserver ? NW.ResizeObserver : YW
+   },
+   7893: (CC, DC, lC) => {
+     lC.d(DC, {
+       d: () => aC,
+       h: () => PC
+     });
+     var oC = lC(46);
+     const aC = "shaderPack";
+     async function PC() {
+       var CC;
+       let DC = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
+       return null !== (CC = await oC.h.getItem(aC, DC)) && void 0 !== CC ? CC : null
+     }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/130.js` (1yqdn.8419f1e1 → u1vbvt.471173eb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/130.js` (15 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66)

#### 1. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/130.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/130.js#L2)

```diff
- export const ids = [130, 715];
+ export const ids = [130];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L4-L14` → after: `L4-L163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L4-L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/130.js#L4-L163) · [Before (L4-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/130.js#L4-L14)

```diff
-   5877: (WW, iW, OW) => {
-     var mW = OW(5886);
- 
-     function EW() {}
- 
-     function NW() {}
-     NW.resetWarningCache = EW, WW.exports = function() {
-       function WW(WW, iW, OW, EW, NW, PW) {
-         if (PW !== mW) {
-           var LW = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
-           throw LW.name = "Invariant Violation", LW
+   6214: (CC, DC, lC) => {
+     lC.d(DC, {
+       e: () => bC,
+       i: () => vC
+     });
+     var oC = lC(81),
+       aC = lC(1700),
+       PC = lC(1312),
+       AC = lC(125),
+       KC = lC(4573),
+       LC = lC(1431);
+ 
+     function vC() {
+       return !(0, AC.isMobile)()
+     }
+ 
+ ... (144 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L16-L64` → after: `L165-L314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L165-L314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/130.js#L165-L314) · [Before (L16-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/130.js#L16-L64)

```diff
-       }
- 
-       function iW() {
-         return WW
-       }
-       WW.isRequired = WW;
-       var OW = {
-         array: WW,
-         bigint: WW,
-         bool: WW,
-         func: WW,
-         number: WW,
-         object: WW,
-         string: WW,
-         symbol: WW,
-         any: WW,
- ... (33 more removed lines; see GitHub link above)
+       })), GC = !jC && !uC.isLoggedIn() && !PC.d.offlineMode, gC = UC.trim(), zC = gC.length < aC.D, YC = null !== SC && !1 !== (null === (cC = SC.validation) || void 0 === cC ? void 0 : cC.ok) && !HC && !zC && !GC && !jC;
+       return (0, XC.jsxs)("div", {
+         className: "ShaderPackPublishForm",
+         children: [(0, XC.jsx)("p", {
+           className: "ShaderPackPublishIntro",
+           children: RC ? wC("shaderPackListing:uploadIntro", {
+             minutes: String(aC.I / 6e4)
+           }) : wC("shaderPackListing:publishIntro")
+         }), (0, XC.jsx)(nC, {}), GC && (0, XC.jsx)("div", {
+           className: "ShaderPackPublishNote Warning",
+           children: wC("shaderPackListing:publishNeedsLogin")
+         }), (0, XC.jsx)(hC.b, {
+           busy: HC,
+           disabled: HC || OC,
+           onFiles: CC => {
+             BC(null), fC(CC)
+ ... (134 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L69-L90` → after: `L319-L330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L319-L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/130.js#L319-L330) · [Before (L69-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/130.js#L69-L90)

```diff
-       } = (0, NW.B)(), iW = (0, mW.useNavigatePreserveSearch)();
-       return (0, LW.b)(), (0, wW.jsxs)("div", {
-         className: "ShaderPackPublishPage AnimFadeIn",
-         children: [(0, wW.jsx)("div", {
-           className: "ShaderPackPublishBack",
-           children: (0, wW.jsx)(EW.b, {
-             onClick: () => {
-               iW(cW.W)
-             },
-             children: WW("shaderPackListing:backToPacks")
-           })
-         }), (0, wW.jsx)("h1", {
-           className: "ShaderPackPublishTitle",
-           children: WW("shaderPackListing:publishTitle")
-         }), (0, wW.jsx)(PW.ShaderPackPublishForm, {
-           existing: null,
- ... (6 more removed lines; see GitHub link above)
+       } = (0, QC.E)(), [DC, lC] = CC("shaderPackListing:bloxdhubHelp", {
+         site: xC
+       }).split(xC);
+       return (0, XC.jsxs)("p", {
+         className: "ShaderPackPublishIntro",
+         children: [DC, (0, XC.jsx)("a", {
+           className: "ShaderPackPublishLink",
+           href: aC.g,
+           target: "_blank",
+           rel: "noopener noreferrer",
+           children: aC.b
+         }), lC]
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L94` → after: `L334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R334) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/130.js#L334) · [Before (L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/130.js#L94)

```diff
-   7577: (WW, iW, OW) => {
+   6198: (CC, DC, lC) => {
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L96-L99` → after: `L336-L338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L336-L338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/130.js#L336-L338) · [Before (L96-L99)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/130.js#L96-L99)

```diff
-       b: () => xW,
-       c: () => lW,
-       f: () => ZW,
-       j: () => AW
+       d: () => oC.k,
+       g: () => aC,
+       i: () => oC.u
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L101-L161` → after: `L340-L344`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L340-L344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/130.js#L340-L344) · [Before (L101-L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/130.js#L101-L161)

```diff
-     var mW = OW(62),
-       EW = OW(7570),
-       NW = OW(1584),
-       PW = OW(7567),
-       LW = OW(7583),
-       cW = OW(1107);
-     const wW = "shaderPackListingView",
-       tW = "shaderPackListingFilterOpen";
- 
-     function ZW() {
-       var WW;
-       const [iW, OW] = (0, LW.d)(wW, EW.F[0]);
-       return [null !== (WW = EW.F.find((WW => WW === iW))) && void 0 !== WW ? WW : EW.F[0], OW]
-     }
- 
-     function xW() {
- ... (45 more removed lines; see GitHub link above)
+     var oC = lC(6206);
+     const aC = [!1, !0].flatMap((CC => ["terrain", "liquid", "model"].map((DC => ({
+       strict: CC,
+       program: DC
+     })))))
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L163` → after: `L346`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/130.js#L346) · [Before (L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/130.js#L163)

```diff
-   7567: (WW, iW, OW) => {
+   6206: (CC, DC, lC) => {
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L165` → after: `L348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/130.js#L348) · [Before (L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/130.js#L165)

```diff
-       $: () => cW,
+       A: () => bC,
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L180-L186` → after: `L351-L353`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L351-L353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/130.js#L351-L353) · [Before (L180-L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/130.js#L180-L186)

```diff
-       f: () => jW,
-       fb: () => vW,
-       j: () => xW,
-       jb: () => sW,
-       kb: () => HW,
-       l: () => ZW,
-       p: () => uW,
+       i: () => AC,
+       k: () => oC,
+       m: () => rC,
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L189-L412` → after: `L356`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/130.js#L356) · [Before (L189-L412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/130.js#L189-L412)

```diff
-       y: () => pW
-     });
-     var mW = OW(7570),
-       EW = OW(154),
-       NW = OW(5268);
-     const PW = "/shader-packs",
-       LW = `${PW}/publish`;
- 
-     function cW(WW) {
-       return `${PW}/${encodeURIComponent(WW)}`
-     }
-     let wW = null;
- 
-     function tW(WW) {
-       wW = WW
-     }
- ... (208 more removed lines; see GitHub link above)
+       w: () => PC,
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L415-L419` → after: `L359-L449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L359-L449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/130.js#L359-L449) · [Before (L415-L419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/130.js#L415-L419)

```diff
-     const mW = ["forest", "desert", "water", "night", "cave"];
-     const EW = {
-         full: {
-           width: 3840,
-           height: 2160
+     const oC = 5;
+ 
+     function aC(CC) {
+       return CC === oC
+     }
+ 
+     function PC(CC) {
+       return [...CC.features]
+     }
+     const AC = 262144,
+       KC = 256,
+       LC = 256;
+ 
+     function vC(CC) {
+       if ("object" !== typeof CC || null === CC || Array.isArray(CC)) return "The pack has no files.";
+       const DC = [];
+ ... (75 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L421-L423` → after: `L451-L457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L451-L457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/130.js#L451-L457) · [Before (L421-L423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/130.js#L421-L423)

```diff
-         large: {
-           width: 1920,
-           height: 1080
+         KC = new Set(aC.map((CC => {
+           let [DC] = CC;
+           return AC(DC)?.root ?? DC
+         }))),
+         LC = (CC, lC) => {
+           const oC = CC.replace(/_?0$/, "");
+           return (DC[lC]?.numAnimStates ?? 0) > 1 && !KC.has(oC) ? oC : CC
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L425-L427` → after: `L459-L487`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R459) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L459-L487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/130.js#L459-L487) · [Before (L425-L427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/130.js#L425-L427)

```diff
-         thumb: {
-           width: 640,
-           height: 360
+         vC = new Map;
+       for (const [QC, rC] of aC) vC.set(rC, LC(AC(QC)?.root ?? QC, rC));
+       const bC = aC.reduce(((CC, DC) => {
+           let [, lC] = DC;
+           return Math.max(CC, lC + 1)
+         }), 0),
+         cC = Array.from({
+           length: bC
+         }, ((CC, DC) => ({
+           id: DC + 1,
+           rotation: 0
+         }))),
+         hC = new Map,
+         kC = new Map;
+       for (const [QC, rC] of aC) {
+         const CC = AC(QC),
+ ... (13 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L429-L470` → after: `L489-L525`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R489) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L489-L525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/130.js#L489-L525) · [Before (L429-L470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/130.js#L429-L470)

```diff
-       },
-       NW = ["popular", "updated", "newest"],
-       PW = 3,
-       LW = 32,
-       cW = 300;
- 
-     function wW(WW, iW) {
-       return WW.slice(0, iW).replace(/[\uD800-\uDBFF]$/, "")
-     }
-     const tW = 64,
-       ZW = 512,
-       xW = 18e5;
- 
-     function lW(WW) {
-       const iW = WW,
-         OW = null === iW || void 0 === iW ? void 0 : iW.files;
- ... (26 more removed lines; see GitHub link above)
+         const lC = vC.get(rC),
+           aC = CC?.root ?? QC;
+         if (lC !== aC && kC.set(aC, {
+             name: aC,
+             texture: lC,
+             kind: "frame"
+           }), CC) {
+           const DC = PC.get(CC.root);
+           cC[rC] = {
+             id: DC,
+             rotation: CC.rotation
+           }, hC.set(lC, DC), kC.set(QC, {
+             name: QC,
+             texture: lC,
+             kind: "rotation"
+           })
+ ... (21 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/131.js` (1yqdn.8419f1e1 → u1vbvt.471173eb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/131.js` (54 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703)

#### 1. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/131.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/131.js#L2)

```diff
- export const ids = [131, 186];
+ export const ids = [131, 134, 155, 156];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L4` → after: `L4-L96`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L4-L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/131.js#L4-L96) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/131.js#L4)

```diff
-   10163: (WW, iW, OW) => {
+   6198: (CC, DC, lC) => {
+     lC.d(DC, {
+       d: () => oC.k,
+       g: () => aC,
+       i: () => oC.u
+     });
+     var oC = lC(6206);
+     const aC = [!1, !0].flatMap((CC => ["terrain", "liquid", "model"].map((DC => ({
+       strict: CC,
+       program: DC
+     })))))
+   },
+   43027: (CC, DC, lC) => {
+     lC.d(DC, {
+       d: () => cC,
+       installListedShaderPack: () => bC
+ ... (77 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L6` → after: `L98-L111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R98) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L98-L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/131.js#L98-L111) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/131.js#L6)

```diff
-       default: () => Mi
+       forgetShaderPackActiveHint: () => sC,
+       isOtherApiVersion: () => uC,
+       isShaderPackActive: () => EC,
+       isShaderPackChangePending: () => wC,
+       markShaderPackChangePending: () => nC,
+       pageShaderPackValidationVersion: () => jC,
+       reconcileStoredShaderPackHint: () => BC,
+       removeShaderPack: () => RC,
+       replaceShaderPack: () => yC,
+       saveShaderPack: () => rC,
+       shaderPackNeedsCheck: () => SC,
+       storedPackOutcome: () => xC,
+       storedShaderPackFiles: () => hC,
+       toStoredShaderPack: () => cC
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L8-L45` → after: `L113-L120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L113-L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/131.js#L113-L120) · [Before (L8-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/131.js#L8-L45)

```diff
-     var mW = OW(1616),
-       EW = OW(25),
-       NW = OW(5361),
-       PW = OW(62),
-       LW = OW(1526);
-     var cW = OW(2037),
-       wW = OW(1605),
-       tW = OW(1422),
-       ZW = OW(1172),
-       xW = OW(10167),
-       lW = OW(10176),
-       AW = OW(5282),
-       bW = OW(154),
-       jW = OW(1111),
-       UW = OW(27),
-       kW = OW(1239),
- ... (22 more removed lines; see GitHub link above)
+     var oC = lC(6206),
+       aC = lC(6198),
+       PC = lC(46),
+       AC = lC(4965),
+       KC = lC(7893),
+       LC = lC(7869);
+     const vC = "shaderPackChangePending";
+     let bC = null;
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L47-L76` → after: `L122-L128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L122-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/131.js#L122-L128) · [Before (L47-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/131.js#L47-L76)

```diff
-     function XW(WW) {
-       let {
-         onApply: iW,
-         onSkip: OW
-       } = WW;
-       const {
-         t: mW
-       } = (0, ZW.B)();
-       return (0, PW.useEffect)((() => {
-         fW.d.skipPlayWait()
-       }), []), (0, CW.jsx)(gW.i, {
-         icon: "download",
-         title: "customTexturePack:downloadTitle",
-         subtitle: (0, CW.jsxs)("div", {
-           className: "CustomTexturePackDownloaderSubtitleText",
-           children: [mW("customTexturePack:downloadPrompt"), (0, CW.jsx)("div", {
- ... (14 more removed lines; see GitHub link above)
+     function cC(CC, DC, lC) {
+       return {
+         manifest: CC.manifest,
+         files: (0, oC.A)(CC.files),
+         validation: DC,
+         ...lC && {
+           listing: lC
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L78-L92` → after: `L130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/131.js#L130) · [Before (L78-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/131.js#L78-L92)

```diff
-       })
-     }
-     async function BW() {
-       let WW = !1;
-       const iW = tW.NotificationProvider.showCustomPopup({
-         body: iW => (0, CW.jsx)(XW, {
-           onApply: () => {
-             WW = !0, iW()
-           },
-           onSkip: iW
-         }),
-         disableExitButton: !0,
-         disablePressBackgroundToClose: !0
-       });
-       return await iW.getResult(), WW
+       }
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L100` → after: `L134-L137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L134-L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/131.js#L134-L137) · [Before (L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/131.js#L100)

```diff
-       WW.setGamePackConfirm(BW), RW = WW
+       return Object.keys(CC.files).map((DC => ({
+         path: DC,
+         source: CC.files[DC]
+       })))
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L102-L105` → after: `L139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/131.js#L139) · [Before (L102-L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/131.js#L102-L105)

```diff
-     var IW = OW(4723),
-       aW = OW(1584),
-       rW = OW(39),
-       zW = OW(4431);
+     let kC = Promise.resolve();
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L108-L181` → after: `L142-L143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L142-L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/131.js#L142-L143) · [Before (L108-L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/131.js#L108-L181)

```diff
-       let {
-         schematicId: iW,
-         texturePackKey: OW,
-         onClose: mW
-       } = WW;
-       const [EW, NW] = (0, PW.useState)("prompt"), [LW, cW] = (0, PW.useState)(null), wW = (0, IW.c)();
- 
-       function tW() {
-         mW()
-       }
-       return "prompt" === EW ? (0, CW.jsx)(XW, {
-         onApply: async function() {
-           NW("downloading");
-           try {
-             const WW = await async function(WW, iW) {
-               const OW = await (0, VW.b)(iW);
- ... (58 more removed lines; see GitHub link above)
+       const DC = kC.then(CC);
+       return kC = DC.catch((() => {})), DC
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L200-L202` → after: `L146-L147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L146-L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/131.js#L146-L147) · [Before (L200-L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/131.js#L200-L202)

```diff
-     function bi() {
-       const WW = EW.d.get("clientEscMenuOptions");
-       cW.gameBridge.send("setLookSensitivity", EW.d.get("isTouchScreen") ? (0, li.s)(WW) : WW.mouseSensitivity)
+     function rC(CC, DC) {
+       return QC((() => iC(CC, DC)))
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L206-L209` → after: `L150-L151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L150-L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/131.js#L150-L151) · [Before (L206-L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/131.js#L206-L209)

```diff
-     function Ui(WW) {
-       if (null === WW || void 0 === WW || !WW.isError()) return !1;
-       const iW = WW.asError();
-       return iW.code === bW.k.REQUEST_TO_MATCHMAKING && !(0, ti.c)(iW.debugResult.error)
+     function yC(CC, DC, lC) {
+       return QC((async () => JSON.stringify(await (0, KC.h)()) === JSON.stringify(CC) && (null === DC ? (await XC(), !0) : iC(DC, lC))))
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L211-L213` → after: `L153-L155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L153-L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/131.js#L153-L155) · [Before (L211-L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/131.js#L211-L213)

```diff
- 
-     function ki(WW) {
-       return !0 === (null === WW || void 0 === WW ? void 0 : WW.isError()) && !0 === WW.asError().debugResult.serverWaitEnded
+     async function iC(CC, DC) {
+       const lC = await PC.h.setItem(KC.d, CC);
+       return lC && ZC(CC, DC), lC
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L215-L285` → after: `L157-L158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L157-L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/131.js#L157-L158) · [Before (L215-L285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/131.js#L215-L285)

```diff
-     async function si(WW, iW, OW, mW) {
-       const PW = (0, Li.P)(iW);
-       async function LW(WW, iW, OW, LW) {
-         if (LW.aborted) return null;
-         null === EW.d.get("gameEntrySource") && (0, EW.l)("directPlayUrl"), Zi.K && (0, pW.loadWasmPlay)().catch((() => {})), EW.d.set({
-           gameState: "findingLobby"
-         }), UW.l.iZ("loadingScreenState", "loadingPage:findingLobby");
-         const wW = await jW.userContextManager.getCurrentUserContext();
-         cW.gameBridge.send("setRequestedGame", {
-           gameNameWithVariation: iW,
-           discordContext: WW instanceof uW.g ? WW.getSerialisableParams() : null
-         });
-         const tW = fW.d.playInputAt();
-         (0, ii.f)(null !== tW && void 0 !== tW ? tW : performance.now()), mW.fromTap = null !== tW, mW.mark("phase_join_started");
-         const ZW = await async function(WW, iW, OW, mW, EW, PW, LW) {
-           try {
- ... (55 more removed lines; see GitHub link above)
+     async function XC() {
+       await PC.h.removeItem(KC.d), PC.i.removeItem(AC.e)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L289-L588` → after: `L162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/131.js#L162) · [Before (L289-L588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/131.js#L289-L588)

```diff
-       const {
-         t: WW
-       } = (0, ZW.B)(), iW = (0, wW.useNavigatePreserveSearch)(), OW = (0, mW.u)(), uW = (0, mW.z)(), eW = (0, PW.useRef)({
-         t: WW,
-         navigate: iW
-       });
-       eW.current = {
-         t: WW,
-         navigate: iW
-       };
-       const gW = (0, PW.useRef)("");
-       gW.current = OW.pathname + OW.search;
-       const {
-         gameState: DW,
-         clientEscMenuOptions: VW
-       } = (0, EW.p)(["gameState", "clientEscMenuOptions"]), fW = (0, PW.useRef)(null), XW = (0, PW.useRef)(!1), BW = (0, PW.useRef)(!1), [IW, rW] = (0, PW.useState)(0);
- ... (284 more removed lines; see GitHub link above)
+       return QC(XC)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L627-L654` → after: `L166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/131.js#L166) · [Before (L627-L654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/131.js#L627-L654)

```diff
-       const OW = !0 === iW.debugResult.gameRefused,
-         NW = OW || iW.code === mW.k.REQUEST_TO_MATCHMAKING ? (0, lW.h)(iW.message) : null;
-       if (null !== NW) return KW(WW, WW((0, lW.n)(NW)), WW(lW.k[NW])), !0;
-       if (OW) return async function(WW) {
-         const {
-           gameNameWithVariation: iW,
-           lobbyName: OW,
-           shownLobbyName: mW
-         } = cW.gameBridge.latest("connectedGame"), EW = "classic" === iW && (0, LW.M)(OW) ? mW : await (0, wW.i)(WW, iW, OW);
-         return "" !== EW ? WW("general:cantJoinGame", {
-           game: EW
-         }) : WW("general:cantJoinThisGame")
-       }(WW).then((OW => {
-         KW(WW, OW, iW.message)
-       })), !0;
-       const {
- ... (12 more removed lines; see GitHub link above)
+       return "active" === xC(CC, DC).kind
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L658-L678` → after: `L170-L190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L170-L190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/131.js#L170-L190) · [Before (L658-L678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/131.js#L658-L678)

```diff
-       !0 !== (null === iW || void 0 === iW ? void 0 : iW.takenDown) ? KW(WW, WW("general:cantJoinThisGame"), EW.e.customGameTakenDown.text) : sW(WW, "lock", WW("studio:gameTakenDownTitle", {
-         game: iW.name
-       }), WW("studio:viewInStudio"), iW.schematicId)
-     }
- 
-     function kW() {
-       return (0, NW.n)(cW.gameBridge.latest("connectedGame").gameNameWithVariation)
-     }
-     async function sW(WW, iW, OW, mW, EW) {
-       !0 === await ZW.NotificationProvider.showPromptPopup({
-         icon: iW,
-         title: OW,
-         confirmText: mW,
-         cancelText: WW("general:cancel")
-       }).getResult() && (0, AW.navigatePreserveSearch)((0, bW.v)((0, PW.d)(EW), "manage"))
-     }
- ... (5 more removed lines; see GitHub link above)
+       var lC;
+       return null === CC ? {
+         kind: "none",
+         reason: "nothingStored"
+       } : uC(CC) ? {
+         kind: "none",
+         reason: "otherApiVersion"
+       } : !1 !== (null === (lC = CC.validation) || void 0 === lC ? void 0 : lC.ok) || CC.validation.fromRecheck ? null === DC ? {
+         kind: "none",
+         reason: "noCompiler"
+       } : SC(CC, DC) ? {
+         kind: "blocked",
+         messageKey: "shaderPack:failedUnchecked"
+       } : CC.validation.ok ? {
+         kind: "active"
+       } : {
+ ... (5 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L682-L689` → after: `L194-L195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L194-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/131.js#L194-L195) · [Before (L682-L689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/131.js#L682-L689)

```diff
-     function KW(WW, iW, OW) {
-       ZW.NotificationProvider.showPromptPopup({
-         icon: "lock",
-         title: iW,
-         subtitle: OW,
-         confirmText: WW("general:ok"),
-         cancelText: ""
-       })
+     function nC() {
+       PC.m.setItem(vC, performance.timeOrigin)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L700-L747` → after: `L198-L199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L198-L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/131.js#L198-L199) · [Before (L700-L747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/131.js#L700-L747)

```diff
-     function PW(WW) {
-       return WW = function(WW, iW) {
-         var OW;
-         const mW = new URLSearchParams(iW),
-           EW = mW.get("lobby"),
-           NW = mW.get("vm"),
-           PW = null !== (OW = EW) && void 0 !== OW ? OW : WW.lobbyName,
-           LW = null !== NW && void 0 !== NW ? NW : WW.directJoinVmUrl;
-         if (PW === WW.lobbyName && LW === WW.directJoinVmUrl) return WW;
-         return {
-           ...WW,
-           lobbyName: PW,
-           directJoinVmUrl: LW
-         }
-       }(WW, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ""), WW = function(WW) {
-         if ((0, NW.K)(WW.directJoinVmUrl)) return WW;
- ... (32 more removed lines; see GitHub link above)
+     function wC() {
+       return PC.m.getItem(vC) === performance.timeOrigin
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L752` → after: `L203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/131.js#L203) · [Before (L752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/131.js#L752)

```diff
-       NW.mark(WW)
+       return !(0, aC.i)(CC.manifest.apiVersion)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L763` → after: `L207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/131.js#L207) · [Before (L763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/131.js#L763)

```diff
-       mW = WW
+       return bC ??= CC.tV((0, LC.shaderPackTextures)()), bC
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L780` → after: `L211-L212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L211-L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/131.js#L211-L212) · [Before (L780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/131.js#L780)

```diff
-       return `${iW}\n${null!==WW&&void 0!==WW?WW:""}`
+       var lC;
+       return (null === (lC = CC.validation) || void 0 === lC ? void 0 : lC.headerVersion) !== jC(DC)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L784` → after: `L216-L218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L216-L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/131.js#L216-L218) · [Before (L784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/131.js#L784)

```diff
-       mW = WW
+       return QC((async () => {
+         ZC(await (0, KC.h)(!0), CC)
+       }))
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L787-L789` → after: `L221-L224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L221-L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/131.js#L221-L224) · [Before (L787-L789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/131.js#L787-L789)

```diff
-     function PW(WW) {
-       const iW = mW;
-       return mW = null, null !== iW && iW.key === WW ? iW.settled : null
+     function sC() {
+       return QC((async () => {
+         PC.i.removeItem(AC.e)
+       }))
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L792-L799` → after: `L227-L228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L227-L228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/131.js#L227-L228) · [Before (L792-L799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/131.js#L792-L799)

```diff
-     function LW(WW, iW, OW, mW) {
-       let EW = !1;
-       const NW = () => {
-         null !== iW && !EW && mW() && (EW = !0, iW())
-       };
-       null !== iW && setTimeout(NW, 0), WW.then((WW => {
-         NW(), OW(WW)
-       }))
+     function ZC(CC, DC) {
+       EC(CC, DC) ? PC.i.setItem(AC.e, !0) : PC.i.removeItem(AC.e)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L802` → after: `L231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/131.js#L231) · [Before (L802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/131.js#L802)

```diff
-   10189: (WW, iW, OW) => {
+   7869: (CC, DC, lC) => {
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L804-L807` → after: `L233-L234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L233-L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/131.js#L233-L234) · [Before (L804-L807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/131.js#L804-L807)

```diff
-       importClientLoad: () => ZW,
-       loadWasmPlay: () => AW,
-       loadWasmPlayAhead: () => bW,
-       loadWasmPreviews: () => jW
+       loadShaderPackTextures: () => AC,
+       shaderPackTextures: () => KC
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L809-L816` → after: `L236-L238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L236-L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/131.js#L236-L238) · [Before (L809-L816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/131.js#L809-L816)

```diff
-     var mW = OW(4337),
-       EW = OW(3153),
-       NW = OW(2283),
-       PW = OW(5348),
-       LW = OW(4746),
-       cW = OW(5368),
-       wW = OW(10198);
-     let tW = null;
+     var oC = lC(6206);
+     let aC = null,
+       PC = null;
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L819-L831` → after: `L241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/131.js#L241) · [Before (L819-L831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/131.js#L819-L831)

```diff
-       return Promise.all([OW.e(91), OW.e(105), OW.e(240), OW.e(158), OW.e(244), OW.e(161), OW.e(255), OW.e(71)]).then((() => OW(42198)))
-     }
- 
-     function xW() {
-       return Promise.all([OW.e(88), OW.e(91), OW.e(105), OW.e(240), OW.e(158), OW.e(244), OW.e(222), OW.e(161), OW.e(250), OW.e(242), OW.e(103), OW.e(246), OW.e(255), OW.e(76)]).then((() => OW(42371)))
-     }
- 
-     function lW() {
-       Promise.all([OW.e(85), OW.e(89), OW.e(86), OW.e(87), OW.e(88), OW.e(105), OW.e(102), OW.e(306), OW.e(127), OW.e(280), OW.e(254), OW.e(246), OW.e(55)]).then((() => OW(42495))).catch((() => {}))
-     }
- 
-     function AW() {
-       return PW.b.cancelDownloadForJoin(), (0, LW.c)(), (0, EW.c)(), (0, cW.g)(), (0, NW.h)(), lW(), ZW().then((WW => {
+       return PC ??= Promise.all([lC.e(86), lC.e(215)]).then((() => lC(43023))).then((CC => {
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L833` → after: `L243-L245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L243-L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/131.js#L243-L245) · [Before (L833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/131.js#L833)

```diff
-           startJoinLoad: iW
+           FORMER_BLOCK_IMAGE_NAMES: DC,
+           textureNameToIndex: lC,
+           textureAnimationData: PC
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L835-L839` → after: `L247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/131.js#L247) · [Before (L835-L839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/131.js#L835-L839)

```diff
-         iW()
-       }), (() => {})), tW ??= xW().then((WW => ((0, wW.f)("phase_chunk"), WW.startWasmPlay(), (0, wW.f)("phase_start"), WW.followPageUiPack((WW => {
-         mW.d.showGamePack(WW)
-       })), WW)), (WW => {
-         throw tW = null, WW
+         return aC ??= (0, oC.m)(lC, PC, DC), aC
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L844-L852` → after: `L252-L253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L252-L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/131.js#L252-L253) · [Before (L844-L852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/131.js#L844-L852)

```diff
-       return lW(), OW.e(132).then((() => OW(42537))).catch((() => {})), xW().then((() => {
-         (0, wW.f)("phase_chunk")
-       }))
-     }
- 
-     function jW() {
-       return xW().then((WW => {
-         WW.startWasmPreviews(), WW.prefetchWasmPreviews()
-       }))
+       if (null === aC) throw new Error("Shader pack textures read before loadShaderPackTextures");
+       return aC
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L855` → after: `L256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/131.js#L256) · [Before (L855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/131.js#L855)

```diff
-   10209: (WW, iW, OW) => {
+   7882: (CC, DC, lC) => {
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L857-L858` → after: `L258-L259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L258-L259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/131.js#L258-L259) · [Before (L857-L858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/131.js#L857-L858)

```diff
-       d: () => wW,
-       h: () => tW
+       e: () => LC,
+       i: () => KC
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L860-L868` → after: `L261-L324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L261-L324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/131.js#L261-L324) · [Before (L860-L868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/131.js#L860-L868)

```diff
-     var mW = OW(154),
-       EW = OW(1888),
-       NW = OW(4426),
-       PW = OW(4981),
-       LW = OW(1850);
-     const cW = new WeakSet;
- 
-     function wW(WW) {
-       return !0 !== WW.uW && !(0, LW.c)(WW.error)
+     var oC = lC(7886),
+       aC = lC(7869),
+       PC = lC(143);
+     const AC = 100;
+     async function KC(CC, DC) {
+       var lC;
+       let oC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null !== (lC = navigator.gpu) && void 0 !== lC ? lC : null;
+       const AC = CC.FDC(DC, (0, aC.shaderPackTextures)());
+       if (AC.errors.length > 0) return vC(CC, AC.errors, AC.offInStrict);
+       const KC = await async function(CC) {
+         if (!CC) return null;
+         try {
+           const DC = await (0, PC.z)(CC);
+           return DC ? await DC.requestDevice() : null
+         } catch (DC) {
+           return console.error("Couldn't get a WebGPU device to validate the shader pack.", DC), null
+ ... (48 more added lines; see GitHub link above)
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L871-L885` → after: `L327-L333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L327-L333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/131.js#L327-L333) · [Before (L871-L885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/131.js#L871-L885)

```diff
-     function tW(WW) {
-       const iW = WW.asError(),
-         {
-           debugResult: OW
-         } = iW;
-       if (cW.has(OW) || !wW(OW)) return;
-       cW.add(OW), console.log("Failed to join lobby:", iW.message);
-       const LW = "timedOut" === OW.gameServerUnreachable;
-       (0, EW.reportClientError)("matchmake_failed", iW.message, LW ? "CONNECT_TO_GAME_SERVER_TIMEOUT" : mW.k[iW.code]);
-       const {
-         error: tW
-       } = OW;
-       if (tW instanceof NW.n && "default" !== tW.packSource) {
-         const WW = (0, PW.e)("js", "game" === tW.packSource ? "game" : "page", (0, PW.h)(tW));
-         (0, EW.reportClientError)("texture_pack", tW, WW)
+     function vC(CC, DC, lC) {
+       return {
+         headerVersion: (0, oC.pageShaderPackValidationVersion)(CC),
+         ok: 0 === DC.length,
+         errors: DC.slice(0, AC),
+         moreErrors: Math.max(0, DC.length - AC),
+         offInStrict: lC
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L889` → after: `L337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R337) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/131.js#L337) · [Before (L889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/131.js#L889)

```diff
-   10181: (WW, iW, OW) => {
+   6206: (CC, DC, lC) => {
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L891-L893` → after: `L339-L342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L339-L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/131.js#L339-L342) · [Before (L891-L893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/131.js#L891-L893)

```diff
-       c: () => NW,
-       f: () => PW,
-       h: () => LW,
+       A: () => bC,
+       B: () => hC,
+       e: () => KC,
+       i: () => AC,
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L895` → after: `L344-L348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L344-L348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/131.js#L344-L348) · [Before (L895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/131.js#L895)

```diff
-       n: () => cW
+       m: () => rC,
+       q: () => cC,
+       u: () => aC,
+       w: () => PC,
+       x: () => vC
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L897-L898` → after: `L350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/131.js#L350) · [Before (L897-L898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/131.js#L897-L898)

```diff
-     var mW = OW(182),
-       EW = OW(5318);
+     const oC = 5;
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L901` → after: `L353`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R353) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/131.js#L353) · [Before (L901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/131.js#L901)

```diff
-       return PW(WW) === mW.e.gameOrPluginOnPlayerAuthRejected.code
+       return CC === oC
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L905` → after: `L357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R357) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/131.js#L357) · [Before (L905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/131.js#L905)

```diff
-       return "object" === typeof WW && null !== WW ? WW.code : void 0
+       return [...CC.features]
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L909-L936` → after: `L364-L371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R364) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L364-L371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/131.js#L364-L371) · [Before (L909-L936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/131.js#L909-L936)

```diff
-       var iW;
-       return null !== (iW = Object.keys(EW.d).find((iW => EW.d[iW] === WW))) && void 0 !== iW ? iW : null
-     }
- 
-     function cW(WW) {
-       return "notWhitelisted" === WW ? "customLobby:cantJoinNotWhitelistedTitle" : "customLobby:cantJoinWorld"
-     }
-     const wW = {
-       private: "customLobby:cantJoinPrivate",
-       notWhitelisted: "customLobby:cantJoinNotWhitelisted",
-       banned: "customLobby:cantJoinBanned",
-       adminLocked: "customLobby:cantJoinAdminLocked"
-     }
-   },
-   10167: (WW, iW, OW) => {
-     OW.d(iW, {
- ... (12 more removed lines; see GitHub link above)
+       if ("object" !== typeof CC || null === CC || Array.isArray(CC)) return "The pack has no files.";
+       const DC = [];
+       for (const [lC, oC] of Object.entries(CC)) {
+         if ("string" !== typeof oC) return `${lC} isn't text.`;
+         DC.push({
+           path: lC,
+           source: oC
+         })
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L938-L944` → after: `L373-L388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R373) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L373-L388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/131.js#L373-L388) · [Before (L938-L944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/131.js#L938-L944)

```diff
-       return function(WW) {
-         if (null === (0, mW.ye)(WW)) return !1;
-         const {
-           params: iW
-         } = WW;
-         return void 0 === iW || "object" === typeof iW && null !== iW && Object.values(iW).every((WW => "string" === typeof WW))
-       }(iW) ? iW : WW
+       return DC.sort(((CC, DC) => cC(CC.path, DC.path))),
+         function(CC) {
+           if (0 === CC.length) return "The pack has no .wgsl files.";
+           if (CC.length > KC) return `The pack has more than ${KC} .wgsl files.`;
+           const DC = new Set;
+           for (const {
+               path: lC
+             }
+             of CC) {
+             const CC = kC(lC);
+             if (null !== CC) return CC;
+             if (DC.has(lC)) return `The pack has two files at ${lC}.`;
+             DC.add(lC)
+           }
+           return hC(CC) > AC ? `The pack's .wgsl files are over ${AC/1024} KB in total.` : null
+         }(DC) ?? DC
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L950` → after: `L392-L394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L392-L394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/131.js#L392-L394) · [Before (L950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/131.js#L950)

```diff
-       return (0, NW.u)(PW.e.get().getCurrentLanguageCode(), WW.translationKey, WW.params)
+       const DC = {};
+       for (const lC of CC) DC[lC.path] = lC.source;
+       return DC
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L953-L955` → after: `L397-L398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L397-L398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/131.js#L397-L398) · [Before (L953-L955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/131.js#L953-L955)

```diff
-     function cW(WW) {
-       const iW = EW(WW);
-       return "string" === typeof iW ? iW : LW(iW)
+     function cC(CC, DC) {
+       return CC < DC ? -1 : CC > DC ? 1 : 0
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L959-L963` → after: `L402-L405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R402) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L402-L405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/131.js#L402-L405) · [Before (L959-L963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/131.js#L959-L963)

```diff
-       const iW = EW(WW);
-       return "string" === typeof iW ? iW : LW({
-         translationKey: "moderation:kicked",
-         params: {
-           reason: LW(iW)
+       const DC = new TextEncoder;
+       let lC = 0;
+       for (const {
+           source: oC
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L965` → after: `L407-L408`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L407-L408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/131.js#L407-L408) · [Before (L965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/131.js#L965)

```diff
-       })
+         of CC) lC += DC.encode(oC).byteLength;
+       return lC
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L978` → after: `L412-L415`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R412) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L412-L415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/131.js#L412-L415) · [Before (L978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/131.js#L978)

```diff
-       EW.add(WW)
+       if (!CC.toLowerCase().endsWith(".wgsl")) return `${CC} isn't a .wgsl file.`;
+       if (CC.length > LC) return `A file path is over ${LC} characters.`;
+       if (CC.includes("\\") || /[\u0000-\u001f]/.test(CC)) return `${CC} isn't a valid file path.`;
+       return CC.split("/").some((CC => "" === CC || "." === CC || ".." === CC)) ? `${CC} isn't a valid file path.` : null
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L980-L982` → after: `L417-L433`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L417-L433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/131.js#L417-L433) · [Before (L980-L982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/131.js#L980-L982)

```diff
-     class PW {
-       constructor(WW, iW) {
-         this.joinSignal = WW, this.onWaiting = iW, this.deadline = null, this.waits = 0, EW.has(WW) && (this.deadline = performance.now())
+     const QC = /^(.*)\[rot\[([1-4])$/;
+ 
+     function rC(CC, DC) {
+       let lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new Map;
+       const oC = new Map;
+       DC.forEach(((CC, DC) => {
+         let {
+           numAnimStates: lC,
+           animStartIdx: aC
+         } = CC;
+         for (let PC = 1; PC < lC; PC++) oC.set(aC + PC - 1, DC)
+       }));
+       const aC = Object.entries(CC),
+         PC = new Map;
+       for (const [rC, yC] of aC) {
+         const CC = QC.exec(rC);
+ ... (1 more added lines; see GitHub link above)
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L984-L1006` → after: `L435-L496`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R435) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L435-L496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/131.js#L435-L496) · [Before (L984-L1006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/131.js#L984-L1006)

```diff
-       async waitToAskAgain(WW) {
-         if (this.joinSignal.aborted) return "left";
-         const iW = function(WW, iW) {
-             let OW = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random;
-             const mW = Math.min(Math.max(WW * 2 ** iW, 2e3), 15e3);
-             return Math.round(mW * (.75 + .5 * OW()))
-           }(WW, this.waits),
-           OW = performance.now();
-         return this.deadline ??= OW + 18e4, OW + iW > this.deadline ? "over" : (this.waits++, this.onWaiting(!0), await
-           function(WW, iW) {
-             if (iW.aborted) return Promise.resolve(!1);
-             return new Promise((OW => {
-               const mW = () => {
-                   clearTimeout(EW), OW(!1)
-                 },
-                 EW = setTimeout((() => {
- ... (7 more removed lines; see GitHub link above)
+       const AC = CC => {
+           const DC = QC.exec(CC);
+           return DC && PC.has(DC[1]) ? {
+             root: DC[1],
+             rotation: Number(DC[2]) - 1
+           } : null
+         },
+         KC = new Set(aC.map((CC => {
+           let [DC] = CC;
+           return AC(DC)?.root ?? DC
+         }))),
+         LC = (CC, lC) => {
+           const oC = CC.replace(/_?0$/, "");
+           return (DC[lC]?.numAnimStates ?? 0) > 1 && !KC.has(oC) ? oC : CC
+         },
+         vC = new Map;
+ ... (46 more added lines; see GitHub link above)
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L1008-L1009` → after: `L498-L501`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L498-L501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/131.js#L498-L501) · [Before (L1008-L1009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/131.js#L1008-L1009)

```diff
-       placed() {
-         this.waits > 0 && this.onWaiting(!1)
+       for (const QC of hC.keys()) kC.delete(QC);
+       for (const [QC, rC] of lC) {
+         const CC = hC.get(rC);
+         void 0 === CC || hC.has(QC) || (hC.set(QC, CC), kC.delete(QC))
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L1011-L1024` → after: `L503-L508`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R503) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L503-L508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/131.js#L503-L508) · [Before (L1011-L1024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/131.js#L1011-L1024)

```diff
-     }
-     async function LW(WW, iW, OW) {
-       let EW = WW;
-       for (;;) {
-         if (!EW.result.isError()) return OW.placed(), EW;
-         const WW = EW.result.asError(),
-           {
-             retryAfterMs: NW,
-             ...PW
-           } = WW.debugResult;
-         if (void 0 === NW) return EW;
-         const LW = await OW.waitToAskAgain(NW);
-         if ("left" === LW) return null;
-         if ("over" === LW) {
+       return {
+         named: [...hC].sort(((CC, DC) => {
+           let [lC] = CC, [oC] = DC;
+           return lC < oC ? -1 : lC > oC ? 1 : 0
+         })).map((CC => {
+           let [DC, lC] = CC;
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L1026-L1030` → after: `L510-L511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R510) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L510-L511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/131.js#L510-L511) · [Before (L1026-L1030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/131.js#L1026-L1030)

```diff
-             result: mW.b.errorWithCode(WW.message, WW.code, {
-               ...PW,
-               serverWaitEnded: !0
-             }),
-             at: EW.at
+             name: DC,
+             id: lC
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L1032-L1033` → after: `L513-L515`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R513) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L513-L515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/131.js#L513-L515) · [Before (L1032-L1033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/131.js#L1032-L1033)

```diff
-         }
-         EW = await iW()
+         })),
+         aliases: [...kC.values()],
+         layers: cC
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/132.js` (1yqdn.8419f1e1 → u1vbvt.471173eb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/132.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7)

#### 1. `bundles/preprod.bloxd.io/chunks/js/132.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/132.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/132.js#L2)

```diff
- export const ids = [132];
+ export const ids = [132, 134, 155, 156];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/132.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/132.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/132.js#L4)

```diff
-   5897: (WW, iW, OW) => {
+   6198: (CC, DC, lC) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/132.js` (Changed code · before: `L6-L12` → after: `L6-L48`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7) · [After (L6-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/132.js#L6-L48) · [Before (L6-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/132.js#L6-L12)

```diff
-       b: () => EW
-     });
-     var mW = OW(1185);
-     async function EW(WW) {
-       const iW = await fetch(`${mW.clientSideServerUrls.s3Url}/${WW}`, {
-         headers: {
-           Accept: "application/json"
+       d: () => oC.k,
+       g: () => aC,
+       i: () => oC.u
+     });
+     var oC = lC(6206);
+     const aC = [!1, !0].flatMap((CC => ["terrain", "liquid", "model"].map((DC => ({
+       strict: CC,
+       program: DC
+     })))))
+   },
+   7886: (CC, DC, lC) => {
+     lC.r(DC), lC.d(DC, {
+       forgetShaderPackActiveHint: () => sC,
+       isOtherApiVersion: () => uC,
+       isShaderPackActive: () => EC,
+       isShaderPackChangePending: () => wC,
+ ... (27 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/132.js` (Changed code · before: `L14-L17` → after: `L50-L148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7R50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7) · [After (L50-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/132.js#L50-L148) · [Before (L14-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/132.js#L14-L17)

```diff
-       });
-       if (404 === iW.status || 403 === iW.status) return null;
-       if (!iW.ok) throw new Error(`Failed to download the texture pack (${iW.status})`);
-       return await iW.json()
+       }
+     }
+ 
+     function hC(CC) {
+       return Object.keys(CC.files).map((DC => ({
+         path: DC,
+         source: CC.files[DC]
+       })))
+     }
+     let kC = Promise.resolve();
+ 
+     function QC(CC) {
+       const DC = kC.then(CC);
+       return kC = DC.catch((() => {})), DC
+     }
+ 
+ ... (83 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/132.js` (Changed code · before: `L20` → after: `L151-L164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7R151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7) · [After (L151-L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/132.js#L151-L164) · [Before (L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/132.js#L20)

```diff
-   42537: (WW, iW, OW) => {
+   7893: (CC, DC, lC) => {
+     lC.d(DC, {
+       d: () => aC,
+       h: () => PC
+     });
+     var oC = lC(46);
+     const aC = "shaderPack";
+     async function PC() {
+       var CC;
+       let DC = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
+       return null !== (CC = await oC.h.getItem(aC, DC)) && void 0 !== CC ? CC : null
+     }
+   },
+   7869: (CC, DC, lC) => {
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/132.js` (Changed code · before: `L22-L27` → after: `L166-L354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7R166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7) · [After (L166-L354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/132.js#L166-L354) · [Before (L22-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/132.js#L22-L27)

```diff
-       gamePackSource: () => NW
-     });
-     var mW = OW(5897),
-       EW = OW(1584);
- 
-     function NW(WW) {
+       loadShaderPackTextures: () => AC,
+       shaderPackTextures: () => KC
+     });
+     var oC = lC(6206);
+     let aC = null,
+       PC = null;
+ 
+     function AC() {
+       return PC ??= Promise.all([lC.e(86), lC.e(215)]).then((() => lC(43023))).then((CC => {
+         let {
+           FORMER_BLOCK_IMAGE_NAMES: DC,
+           textureNameToIndex: lC,
+           textureAnimationData: PC
+         } = CC;
+         return aC ??= (0, oC.m)(lC, PC, DC), aC
+       })), PC
+ ... (173 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/132.js` (Changed code · before: `L29-L30` → after: `L356-L367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7R356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7) · [After (L356-L367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/132.js#L356-L367) · [Before (L29-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/132.js#L29-L30)

```diff
-         packKey: async iW => (await EW.e.getGame(WW, iW, !0)).customTexturePackKey,
-         fetchPack: mW.b
+         named: [...hC].sort(((CC, DC) => {
+           let [lC] = CC, [oC] = DC;
+           return lC < oC ? -1 : lC > oC ? 1 : 0
+         })).map((CC => {
+           let [DC, lC] = CC;
+           return {
+             name: DC,
+             id: lC
+           }
+         })),
+         aliases: [...kC.values()],
+         layers: cC
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/133.js` (1yqdn.8419f1e1 → u1vbvt.471173eb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/133.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61)

#### 1. `bundles/preprod.bloxd.io/chunks/js/133.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/133.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/133.js#L2)

```diff
- export const ids = [132, 133];
+ export const ids = [133, 134, 155];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/133.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/133.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/133.js#L4)

```diff
-   5897: (WW, iW, OW) => {
+   6198: (CC, DC, lC) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/133.js` (Changed code · before: `L6-L12` → after: `L6-L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61) · [After (L6-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/133.js#L6-L40) · [Before (L6-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/133.js#L6-L12)

```diff
-       b: () => EW
-     });
-     var mW = OW(1185);
-     async function EW(WW) {
-       const iW = await fetch(`${mW.clientSideServerUrls.s3Url}/${WW}`, {
-         headers: {
-           Accept: "application/json"
+       d: () => oC.k,
+       g: () => aC,
+       i: () => oC.u
+     });
+     var oC = lC(6206);
+     const aC = [!1, !0].flatMap((CC => ["terrain", "liquid", "model"].map((DC => ({
+       strict: CC,
+       program: DC
+     })))))
+   },
+   41335: (CC, DC, lC) => {
+     lC.r(DC), lC.d(DC, {
+       ShaderPackPage: () => LC,
+       harnessShaderPackMode: () => hC,
+       setHarnessUrlShaderPack: () => cC,
+       shaderPackPage: () => bC
+ ... (19 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/133.js` (Changed code · before: `L14-L17` → after: `L42-L93`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61R42) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61) · [After (L42-L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/133.js#L42-L93) · [Before (L14-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/133.js#L14-L17)

```diff
-       });
-       if (404 === iW.status || 403 === iW.status) return null;
-       if (!iW.ok) throw new Error(`Failed to download the texture pack (${iW.status})`);
-       return await iW.json()
+         return this.stored
+       }
+       prefetchHint() {
+         return (0, PC.h)(oC.featureFlags.settings.canUseShaderPacks)
+       }
+       async loadActive() {
+         const CC = await this.load();
+         return "active" === CC.status ? CC.pack : null
+       }
+       load() {
+         return this.pagePack ??= this.read().catch((CC => (console.error("Failed to load the shader pack", CC), KC))).then((CC => (this.resolved ??= CC, CC))), this.pagePack
+       }
+       hasNone() {
+         var CC;
+         return "none" === (null === (CC = this.resolved) || void 0 === CC ? void 0 : CC.status)
+       }
+ ... (36 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/133.js` (Changed code · before: `L20` → after: `L96-L109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61R96) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61) · [After (L96-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/133.js#L96-L109) · [Before (L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/133.js#L20)

```diff
-   42537: (WW, iW, OW) => {
+   7893: (CC, DC, lC) => {
+     lC.d(DC, {
+       d: () => aC,
+       h: () => PC
+     });
+     var oC = lC(46);
+     const aC = "shaderPack";
+     async function PC() {
+       var CC;
+       let DC = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
+       return null !== (CC = await oC.h.getItem(aC, DC)) && void 0 !== CC ? CC : null
+     }
+   },
+   7869: (CC, DC, lC) => {
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/133.js` (Changed code · before: `L22-L71` → after: `L111-L114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61R111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61) · [After (L111-L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/133.js#L111-L114) · [Before (L22-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/133.js#L22-L71)

```diff
-       gamePackSource: () => NW
-     });
-     var mW = OW(5897),
-       EW = OW(1584);
- 
-     function NW(WW) {
-       return {
-         packKey: async iW => (await EW.e.getGame(WW, iW, !0)).customTexturePackKey,
-         fetchPack: mW.b
-       }
-     }
-   },
-   54807: (WW, iW, OW) => {
-     OW.r(iW), OW.d(iW, {
-       fetchGuestContext: () => xW,
-       guestJoinTarget: () => sW,
- ... (34 more removed lines; see GitHub link above)
+       loadShaderPackTextures: () => AC,
+       shaderPackTextures: () => KC
+     });
+     var oC = lC(6206);
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/133.js` (Changed code · before: `L74-L100` → after: `L117-L299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61R117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61) · [After (L117-L299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/133.js#L117-L299) · [Before (L74-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/133.js#L74-L100)

```diff
-     async function UW() {
-       if ((null === bW || bW.hasExpired()) && (jW ??= (0, LW.fetchAnonymousUserContext)(!0).then((WW => {
-           bW = WW
-         })).finally((() => {
-           jW = null
-         })), await jW), null === bW) throw new Error("no guest context to post as");
-       return bW.getMetricsCookies()
-     }
-     async function kW() {
-       var WW;
-       await (null === (WW = bW) || void 0 === WW ? void 0 : WW.invalidateTrafficCode())
-     }
-     async function sW(WW, iW, OW) {
-       let NW = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
-       ZW();
-       const cW = null !== NW && void 0 !== NW ? NW : await (0, LW.fetchAnonymousUserContext)(!0);
- ... (11 more removed lines; see GitHub link above)
+ 
+     function AC() {
+       return PC ??= Promise.all([lC.e(86), lC.e(215)]).then((() => lC(43023))).then((CC => {
+         let {
+           FORMER_BLOCK_IMAGE_NAMES: DC,
+           textureNameToIndex: lC,
+           textureAnimationData: PC
+         } = CC;
+         return aC ??= (0, oC.m)(lC, PC, DC), aC
+       })), PC
+     }
+ 
+     function KC() {
+       if (null === aC) throw new Error("Shader pack textures read before loadShaderPackTextures");
+       return aC
+     }
+ ... (167 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/133.js` (Changed code · before: `L102-L107` → after: `L301-L312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61R301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61) · [After (L301-L312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/133.js#L301-L312) · [Before (L102-L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/133.js#L102-L107)

```diff
-         target: {
-           ...await (0, tW.c)(cW, AW, OW, !1),
-           postCookies: UW
-         },
-         matchedAt: xW,
-         freshMs: tW.b
+         named: [...hC].sort(((CC, DC) => {
+           let [lC] = CC, [oC] = DC;
+           return lC < oC ? -1 : lC > oC ? 1 : 0
+         })).map((CC => {
+           let [DC, lC] = CC;
+           return {
+             name: DC,
+             id: lC
+           }
+         })),
+         aliases: [...kC.values()],
+         layers: cC
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/134.js` (1yqdn.8419f1e1 → u1vbvt.471173eb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/134.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85e)

#### 1. `bundles/preprod.bloxd.io/chunks/js/134.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85eR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85e) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/134.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/134.js#L2)

```diff
- export const ids = [134];
+ export const ids = [134, 155];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/134.js` (Changed code · before: `L4` → after: `L4-L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85eR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85e) · [After (L4-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/134.js#L4-L29) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/134.js#L4)

```diff
-   5910: (WW, iW, OW) => {
+   7869: (CC, DC, lC) => {
+     lC.r(DC), lC.d(DC, {
+       loadShaderPackTextures: () => AC,
+       shaderPackTextures: () => KC
+     });
+     var oC = lC(6206);
+     let aC = null,
+       PC = null;
+ 
+     function AC() {
+       return PC ??= Promise.all([lC.e(86), lC.e(215)]).then((() => lC(43023))).then((CC => {
+         let {
+           FORMER_BLOCK_IMAGE_NAMES: DC,
+           textureNameToIndex: lC,
+           textureAnimationData: PC
+         } = CC;
+ ... (10 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/134.js` (Changed code · before: `L7` → after: `L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85eR34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85e) · [After (L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/134.js#L34) · [Before (L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/134.js#L7)

```diff
-       h: () => MW,
+       i: () => AC,
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/134.js` (Changed code · before: `L9` → after: `L36-L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85eR36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85e) · [After (L36-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/134.js#L36-L40) · [Before (L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/134.js#L9)

```diff
-       n: () => sW
+       m: () => rC,
+       q: () => cC,
+       u: () => aC,
+       w: () => PC,
+       x: () => vC
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/134.js` (Changed code · before: `L11-L41` → after: `L42-L132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85eR42) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85e) · [After (L42-L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/134.js#L42-L132) · [Before (L11-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/134.js#L11-L41)

```diff
-     var mW = OW(62),
-       EW = OW(5919),
-       NW = OW(5041),
-       PW = OW(1434),
-       LW = OW(4171),
-       cW = OW(1089),
-       wW = OW.n(cW),
-       tW = OW(1422),
-       ZW = OW(1856),
-       xW = OW(5940),
-       lW = OW(1283);
- 
-     function AW(WW) {
-       let {
-         label: iW,
-         onClick: OW,
- ... (15 more removed lines; see GitHub link above)
+     const oC = 5;
+ 
+     function aC(CC) {
+       return CC === oC
+     }
+ 
+     function PC(CC) {
+       return [...CC.features]
+     }
+     const AC = 262144,
+       KC = 256,
+       LC = 256;
+ 
+     function vC(CC) {
+       if ("object" !== typeof CC || null === CC || Array.isArray(CC)) return "The pack has no files.";
+       const DC = [];
+ ... (75 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/134.js` (Changed code · before: `L43-L127` → after: `L134-L186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85eR134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85e) · [After (L134-L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/134.js#L134-L186) · [Before (L43-L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/134.js#L43-L127)

```diff
-         children: [(0, lW.jsxs)("div", {
-           className: "CheckboxInputAndText",
-           children: [(0, lW.jsx)("label", {
-             className: "CheckboxClickableLabel",
-             children: (0, lW.jsx)(NW.e, {
-               className: "SettingsCheckbox",
-               checked: mW,
-               disabled: cW,
-               onChange: () => {}
-             })
-           }), (0, lW.jsxs)("div", {
-             className: "CheckboxText",
-             children: [iW, EW && (0, lW.jsx)("span", {
-               onClick: WW => WW.stopPropagation(),
-               children: (0, lW.jsx)(PW.d, {
-                 className: "SettingsTextInputCircleInfo",
- ... (69 more removed lines; see GitHub link above)
+         KC = new Set(aC.map((CC => {
+           let [DC] = CC;
+           return AC(DC)?.root ?? DC
+         }))),
+         LC = (CC, lC) => {
+           const oC = CC.replace(/_?0$/, "");
+           return (DC[lC]?.numAnimStates ?? 0) > 1 && !KC.has(oC) ? oC : CC
+         },
+         vC = new Map;
+       for (const [QC, rC] of aC) vC.set(rC, LC(AC(QC)?.root ?? QC, rC));
+       const bC = aC.reduce(((CC, DC) => {
+           let [, lC] = DC;
+           return Math.max(CC, lC + 1)
+         }), 0),
+         cC = Array.from({
+           length: bC
+ ... (37 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/134.js` (Changed code · before: `L129-L229` → after: `L188-L203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85eR188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85e) · [After (L188-L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/134.js#L188-L203) · [Before (L129-L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/134.js#L129-L229)

```diff
-         }), JW && (0, lW.jsx)("div", {
-           className: "SettingNote",
-           children: JW
-         })]
-       })
-     }
-     const jW = new Set(["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"]);
- 
-     function UW(WW) {
-       var iW;
-       return (null !== (iW = String(WW).split(".")[1]) && void 0 !== iW ? iW : "").length
-     }
- 
-     function kW(WW) {
-       let {
-         value: iW,
- ... (85 more removed lines; see GitHub link above)
+         } else hC.set(lC, rC + 1)
+       }
+       for (const QC of hC.keys()) kC.delete(QC);
+       for (const [QC, rC] of lC) {
+         const CC = hC.get(rC);
+         void 0 === CC || hC.has(QC) || (hC.set(QC, CC), kC.delete(QC))
+       }
+       return {
+         named: [...hC].sort(((CC, DC) => {
+           let [lC] = CC, [oC] = DC;
+           return lC < oC ? -1 : lC > oC ? 1 : 0
+         })).map((CC => {
+           let [DC, lC] = CC;
+           return {
+             name: DC,
+             id: lC
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/134.js` (Changed code · before: `L231-L1041` → after: `L205-L208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85eR205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85e) · [After (L205-L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/134.js#L205-L208) · [Before (L231-L1041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/134.js#L231-L1041)

```diff
-         })
-       })
-     }
-     async function sW() {
-       const WW = tW.NotificationProvider.showPromptPopup({
-         title: "settingsMenu:reloadPagePopupTitle",
-         subtitle: "settingsMenu:reloadPagePopupSubtitle",
-         confirmText: "settingsMenu:reloadPagePopupConfirm",
-         confirmTooltip: "",
-         cancelText: "general:cancel",
-         cancelTooltip: ""
-       });
-       !0 === await WW.getResult() && (0, ZW.reloadBloxd)()
-     }
- 
-     function MW(WW) {
- ... (795 more removed lines; see GitHub link above)
+         })),
+         aliases: [...kC.values()],
+         layers: cC
+       }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/135.js` (1yqdn.8419f1e1 → u1vbvt.471173eb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/135.js` (39 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992e)

#### 1. `bundles/preprod.bloxd.io/chunks/js/135.js` (Changed code · before: `L4` → after: `L5-L19301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992eR5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992e) · [After (L5-L19301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/135.js#L5-L19301) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/135.js#L4)

```diff
-   5978: (WW, iW, OW) => {
+   7399: function(CC, DC, lC) {
+     var oC;
+     ! function() {
+       var aC, PC = 1e9,
+         AC = {
+           precision: 20,
+           rounding: 4,
+           toExpNeg: -7,
+           toExpPos: 21,
+           LN10: "2.302585092994045684017991454684364207601101488628772976033327900967572609677352480235997205089598298341967784042286"
+         },
+         KC = !0,
+         LC = "[DecimalError] ",
+         vC = LC + "Invalid argument: ",
+         bC = LC + "Exponent out of range: ",
+         cC = Math.floor,
+ ... (19281 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/135.js` (Changed code · before: `L6-L7` → after: `L19303-L19315`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992eR19303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992e) · [After (L19303-L19315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/135.js#L19303-L19315) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/135.js#L6-L7)

```diff
-       b: () => tW,
-       e: () => wW
+       C: () => iC,
+       E: () => rC,
+       H: () => QC,
+       J: () => kC,
+       L: () => RC,
+       e: () => SC,
+       i: () => uC,
+       m: () => xC,
+       q: () => jC,
+       s: () => EC,
+       u: () => nC,
+       w: () => wC,
+       z: () => yC
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/135.js` (Changed code · before: `L9-L14` → after: `L19317-L19376`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992eR19317) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992e) · [After (L19317-L19376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/135.js#L19317-L19376) · [Before (L9-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/135.js#L9-L14)

```diff
-     var mW = OW(62),
-       EW = OW(1532),
-       NW = OW(1172),
-       PW = OW(100),
-       LW = OW(4304),
-       cW = OW(1283);
+     var oC = lC(6357),
+       aC = lC.n(oC),
+       PC = lC(6366),
+       AC = lC.n(PC),
+       KC = lC(6379),
+       LC = lC.n(KC),
+       vC = lC(6372),
+       bC = lC.n(vC),
+       cC = lC(6615),
+       hC = lC.n(cC),
+       kC = function(CC) {
+         return 0 === CC ? 0 : CC > 0 ? 1 : -1
+       },
+       QC = function(CC) {
+         return aC()(CC) && CC.indexOf("%") === CC.length - 1
+       },
+ ... (44 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/135.js` (Changed code · before: `L16-L17` → after: `L19378-L19381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992eR19378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992e) · [After (L19378-L19381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/135.js#L19378-L19381) · [Before (L16-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/135.js#L16-L17)

```diff
-     function wW() {
-       return !(0, PW.isMobile)()
+     function uC(CC, DC, lC) {
+       return CC && CC.length ? CC.find((function(CC) {
+         return CC && ("function" === typeof DC ? DC(CC) : LC()(CC, DC)) === lC
+       })) : null
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/135.js` (Changed code · before: `L19-L52` → after: `L19383-L19425`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992eR19383) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992e) · [After (L19383-L19425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/135.js#L19383-L19425) · [Before (L19-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/135.js#L19-L52)

```diff
- 
-     function tW(WW) {
-       let {
-         disabled: iW,
-         openFolderPicker: OW,
-         onFiles: PW
-       } = WW;
-       const {
-         t: tW
-       } = (0, NW.B)(), ZW = (0, mW.useRef)(null);
-       return (0, cW.jsxs)("div", {
-         className: "PackPickButtons",
-         "data-pad-mouse-only": !0,
-         children: [(0, cW.jsx)("input", {
-           ref: ZW,
-           type: "file",
- ... (18 more removed lines; see GitHub link above)
+     var jC = function(CC) {
+         if (!CC || !CC.length) return null;
+         for (var DC = CC.length, lC = 0, oC = 0, aC = 0, PC = 0, AC = 1 / 0, KC = -1 / 0, LC = 0, vC = 0, bC = 0; bC < DC; bC++) lC += LC = CC[bC].cx || 0, oC += vC = CC[bC].cy || 0, aC += LC * vC, PC += LC * LC, AC = Math.min(AC, LC), KC = Math.max(KC, LC);
+         var cC = DC * PC !== lC * lC ? (DC * aC - lC * oC) / (DC * PC - lC * lC) : 0;
+         return {
+           xmin: AC,
+           xmax: KC,
+           a: cC,
+           b: (oC - cC * lC) / DC
+         }
+       },
+       SC = function(CC, DC) {
+         return rC(CC) && rC(DC) ? CC - DC : aC()(CC) && aC()(DC) ? CC.localeCompare(DC) : CC instanceof Date && DC instanceof Date ? CC.getTime() - DC.getTime() : String(CC).localeCompare(String(DC))
+       }
+   },
+   7167: (CC, DC, lC) => {
+ ... (27 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/135.js` (Changed code · before: `L55` → after: `L19428`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992eR19428) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992e) · [After (L19428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/135.js#L19428) · [Before (L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/135.js#L55)

```diff
-   5952: (WW, iW, OW) => {
+   6624: (CC, DC, lC) => {
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/135.js` (Changed code · before: `L61-L62` → after: `L19442`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992eR19442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992e) · [After (L19442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/135.js#L19442) · [Before (L61-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/135.js#L61-L62)

```diff
-     var mW = OW(5961);
-     const EW = [WW => WW.strict ? "strict" : "nonStrict", WW => WW.program];
+     lC(6615), lC(81), lC(6458);
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/135.js` (Changed code · before: `L64-L68` → after: `L19444-L19449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992eR19444) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992e) · [After (L19444-L19449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/135.js#L19444-L19449) · [Before (L64-L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/135.js#L64-L68)

```diff
-     function NW(WW, iW) {
-       let OW = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
-       const mW = {};
-       for (const EW in OW) mW[EW] = `\0${EW}\0`;
-       return WW(iW, mW).replace(/\0(\w+)\0/g, ((WW, iW) => OW[iW]))
+     function oC(CC) {
+       return oC = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(CC) {
+         return typeof CC
+       } : function(CC) {
+         return CC && "function" == typeof Symbol && CC.constructor === Symbol && CC !== Symbol.prototype ? "symbol" : typeof CC
+       }, oC(CC)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/135.js` (Changed code · before: `L71-L72` → after: `L19452-L19460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992eR19452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992e) · [After (L19452-L19460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/135.js#L19452-L19460) · [Before (L71-L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/135.js#L71-L72)

```diff
-     function PW(WW) {
-       return null === WW.file ? null : WW.line > 0 ? `${WW.file}:${WW.line}` : WW.file
+     function aC(CC, DC) {
+       var lC = Object.keys(CC);
+       if (Object.getOwnPropertySymbols) {
+         var oC = Object.getOwnPropertySymbols(CC);
+         DC && (oC = oC.filter((function(DC) {
+           return Object.getOwnPropertyDescriptor(CC, DC).enumerable
+         }))), lC.push.apply(lC, oC)
+       }
+       return lC
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/135.js` (Changed code · before: `L76-L79` → after: `L19464-L19472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992eR19464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992e) · [After (L19464-L19472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/135.js#L19464-L19472) · [Before (L76-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/135.js#L76-L79)

```diff
-       const iW = new Map(WW.map((WW => [cW(WW).join("."), WW])));
-       if (0 === iW.size) return [];
-       const OW = tW([...iW.values()]);
-       return 0 === OW[0].length ? [] : OW
+       for (var DC = 1; DC < arguments.length; DC++) {
+         var lC = null != arguments[DC] ? arguments[DC] : {};
+         DC % 2 ? aC(Object(lC), !0).forEach((function(DC) {
+           AC(CC, DC, lC[DC])
+         })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(CC, Object.getOwnPropertyDescriptors(lC)) : aC(Object(lC)).forEach((function(DC) {
+           Object.defineProperty(CC, DC, Object.getOwnPropertyDescriptor(lC, DC))
+         }))
+       }
+       return CC
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/135.js` (Changed code · before: `L82-L83` → after: `L19475-L19493`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992eR19475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992e) · [After (L19475-L19493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/135.js#L19475-L19493) · [Before (L82-L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/135.js#L82-L83)

```diff
-     function cW(WW) {
-       return EW.map((iW => iW(WW)))
+     function AC(CC, DC, lC) {
+       return (DC = function(CC) {
+         var DC = function(CC, DC) {
+           if ("object" != oC(CC) || !CC) return CC;
+           var lC = CC[Symbol.toPrimitive];
+           if (void 0 !== lC) {
+             var aC = lC.call(CC, DC || "default");
+             if ("object" != oC(aC)) return aC;
+             throw new TypeError("@@toPrimitive must return a primitive value.")
+           }
+           return ("string" === DC ? String : Number)(CC)
+         }(CC, "string");
+         return "symbol" == oC(DC) ? DC : DC + ""
+       }(DC)) in CC ? Object.defineProperty(CC, DC, {
+         value: lC,
+         enumerable: !0,
+ ... (3 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/135.js` (Changed code · before: `L85` → after: `L19495-L19612`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992eR19495) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992e) · [After (L19495-L19612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/135.js#L19495-L19612) · [Before (L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/135.js#L85)

```diff
-     const wW = EW.map((WW => new Set(mW.c.map(WW)).size));
+     var KC = Math.PI / 180,
+       LC = function(CC) {
+         return 180 * CC / Math.PI
+       },
+       vC = function(CC, DC, lC, oC) {
+         return {
+           x: CC + Math.cos(-KC * oC) * lC,
+           y: DC + Math.sin(-KC * oC) * lC
+         }
+       },
+       bC = function(CC, DC) {
+         var lC = CC.x,
+           oC = CC.y,
+           aC = DC.cx,
+           PC = DC.cy,
+           AC = function(CC, DC) {
+ ... (102 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/135.js` (Changed code · before: `L87-L96` → after: `L19614-L19627`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992eR19614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992e) · [After (L19614-L19627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/135.js#L19614-L19627) · [Before (L87-L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/135.js#L87-L96)

```diff
-     function tW(WW) {
-       const iW = EW.map((iW => new Set(WW.map(iW)))),
-         OW = iW.reduce(((WW, iW) => WW * iW.size), 1),
-         mW = iW.every(((WW, iW) => 1 === WW.size || WW.size === wW[iW]));
-       if (OW === WW.length && mW) return [EW.filter(((WW, OW) => 1 === iW[OW].size)).map((iW => iW(WW[0])))];
-       let NW = null;
-       for (let PW = 0; PW < EW.length; PW++) {
-         if (1 === iW[PW].size) continue;
-         const OW = ZW(WW, EW[PW]).flatMap(tW);
-         (null === NW || OW.length < NW.length) && (NW = OW)
+     function EC(CC, DC) {
+       if (null == CC) return {};
+       var lC, oC, aC = function(CC, DC) {
+         if (null == CC) return {};
+         var lC = {};
+         for (var oC in CC)
+           if (Object.prototype.hasOwnProperty.call(CC, oC)) {
+             if (DC.indexOf(oC) >= 0) continue;
+             lC[oC] = CC[oC]
+           } return lC
+       }(CC, DC);
+       if (Object.getOwnPropertySymbols) {
+         var PC = Object.getOwnPropertySymbols(CC);
+         for (oC = 0; oC < PC.length; oC++) lC = PC[oC], DC.indexOf(lC) >= 0 || Object.prototype.propertyIsEnumerable.call(CC, lC) && (aC[lC] = CC[lC])
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/135.js` (Changed code · before: `L102-L106` → after: `L19669-L19759`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992eR19669) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992e) · [After (L19669-L19759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/135.js#L19669-L19759) · [Before (L102-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/135.js#L102-L106)

```diff
-       const OW = new Map;
-       for (const EW of WW) {
-         var mW;
-         const WW = iW(EW);
-         OW.set(WW, [...null !== (mW = OW.get(WW)) && void 0 !== mW ? mW : [], EW])
+       var lC = [],
+         oC = [];
+       return oC = Array.isArray(DC) ? DC.map((function(CC) {
+         return wC(CC)
+       })) : [wC(DC)], SC(CC).forEach((function(CC) {
+         var DC = aC()(CC, "type.displayName") || aC()(CC, "type.name"); - 1 !== oC.indexOf(DC) && lC.push(CC)
+       })), lC
+     }
+ 
+     function sC(CC, DC) {
+       var lC = BC(CC, DC);
+       return lC && lC[0]
+     }
+     var ZC = function(CC) {
+         if (!CC || !CC.props) return !1;
+         var DC = CC.props,
+ ... (75 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/135.js` (Changed code · before: `L108` → after: `L19761-L19768`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992eR19761) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992e) · [After (L19761-L19768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/135.js#L19761-L19768) · [Before (L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/135.js#L108)

```diff
-       return [...OW.values()]
+   },
+   6647: (CC, DC, lC) => {
+     function oC(CC, DC) {
+       for (var lC in CC)
+         if ({}.hasOwnProperty.call(CC, lC) && (!{}.hasOwnProperty.call(DC, lC) || CC[lC] !== DC[lC])) return !1;
+       for (var oC in DC)
+         if ({}.hasOwnProperty.call(DC, oC) && !{}.hasOwnProperty.call(CC, oC)) return !1;
+       return !0
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/135.js` (Changed code · before: `L111-L113` → after: `L19774-L19776`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992eR19774) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992e) · [After (L19774-L19776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/135.js#L19774-L19776) · [Before (L111-L113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/135.js#L111-L113)

```diff
-   7600: (WW, iW, OW) => {
-     OW.r(iW), OW.d(iW, {
-       ShaderPackPublishForm: () => sW
+   7412: (CC, DC, lC) => {
+     lC.d(DC, {
+       b: () => bC
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/135.js` (Changed code · before: `L115-L269` → after: `L19778-L19798`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992eR19778) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992e) · [After (L19778-L19798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/135.js#L19778-L19798) · [Before (L115-L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/135.js#L115-L269)

```diff
-     var mW = OW(62),
-       EW = OW(7570),
-       NW = OW(190),
-       PW = OW(5970),
-       LW = OW(1391),
-       cW = OW(1532),
-       wW = OW(1782),
-       tW = OW(1107),
-       ZW = OW(7609),
-       xW = OW(7615),
-       lW = OW(1584),
-       AW = OW(1172),
-       bW = OW(7621),
-       jW = OW(7648),
-       UW = OW(7567),
-       kW = OW(1283);
- ... (139 more removed lines; see GitHub link above)
+     var oC = lC(7232),
+       aC = lC(7334),
+       PC = lC(6626);
+ 
+     function AC(CC) {
+       return AC = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(CC) {
+         return typeof CC
+       } : function(CC) {
+         return CC && "function" == typeof Symbol && CC.constructor === Symbol && CC !== Symbol.prototype ? "symbol" : typeof CC
+       }, AC(CC)
+     }
+ 
+     function KC(CC, DC) {
+       var lC = Object.keys(CC);
+       if (Object.getOwnPropertySymbols) {
+         var oC = Object.getOwnPropertySymbols(CC);
+ ... (5 more added lines; see GitHub link above)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/135.js` (Changed code · before: `L273-L312` → after: `L19802-L19810`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992eR19802) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992e) · [After (L19802-L19810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/135.js#L19802-L19810) · [Before (L273-L312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/135.js#L273-L312)

```diff
-       let {
-         picked: iW
-       } = WW;
-       const {
-         t: OW
-       } = (0, AW.B)(), {
-         validation: mW
-       } = iW;
-       return null === mW ? (0, kW.jsx)("div", {
-         className: "ShaderPackPublishNote",
-         children: OW("shaderPackListing:publishUnchecked")
-       }) : mW.ok ? (0, kW.jsxs)(kW.Fragment, {
-         children: [(0, kW.jsxs)("div", {
-           className: "ShaderPackPublishNote Ready",
-           children: [(0, kW.jsx)(LW.c, {
-             name: "circle-check"
- ... (24 more removed lines; see GitHub link above)
+       for (var DC = 1; DC < arguments.length; DC++) {
+         var lC = null != arguments[DC] ? arguments[DC] : {};
+         DC % 2 ? KC(Object(lC), !0).forEach((function(DC) {
+           vC(CC, DC, lC[DC])
+         })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(CC, Object.getOwnPropertyDescriptors(lC)) : KC(Object(lC)).forEach((function(DC) {
+           Object.defineProperty(CC, DC, Object.getOwnPropertyDescriptor(lC, DC))
+         }))
+       }
+       return CC
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/135.js` (Changed code · before: `L316-L330` → after: `L19813-L19871`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992eR19813) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992e) · [After (L19813-L19871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/135.js#L19813-L19871) · [Before (L316-L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/135.js#L316-L330)

```diff
-     function SW() {
-       const {
-         t: WW
-       } = (0, AW.B)(), [iW, OW] = WW("shaderPackListing:bloxdhubHelp", {
-         site: KW
-       }).split(KW);
-       return (0, kW.jsxs)("p", {
-         className: "ShaderPackPublishIntro",
-         children: [iW, (0, kW.jsx)("a", {
-           className: "ShaderPackPublishLink",
-           href: EW.e,
-           target: "_blank",
-           rel: "noopener noreferrer",
-           children: EW.c
-         }), OW]
+     function vC(CC, DC, lC) {
+       return (DC = function(CC) {
+         var DC = function(CC, DC) {
+           if ("object" != AC(CC) || !CC) return CC;
+           var lC = CC[Symbol.toPrimitive];
+           if (void 0 !== lC) {
+             var oC = lC.call(CC, DC || "default");
+             if ("object" != AC(oC)) return oC;
+             throw new TypeError("@@toPrimitive must return a primitive value.")
+           }
+           return ("string" === DC ? String : Number)(CC)
+         }(CC, "string");
+         return "symbol" == AC(DC) ? DC : DC + ""
+       }(DC)) in CC ? Object.defineProperty(CC, DC, {
+         value: lC,
+         enumerable: !0,
+ ... (43 more added lines; see GitHub link above)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/135.js` (Changed code · before: `L334` → after: `L19875`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992eR19875) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992e) · [After (L19875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/135.js#L19875) · [Before (L334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/135.js#L334)

```diff
-   5961: (WW, iW, OW) => {
+   7174: (CC, DC, lC) => {
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/135.js` (Changed code · before: `L336-L338` → after: `L19877`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992eR19877) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992e) · [After (L19877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/135.js#L19877) · [Before (L336-L338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/135.js#L336-L338)

```diff
-       b: () => mW.l,
-       c: () => EW,
-       g: () => mW.r
+       e: () => KC
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/135.js` (Changed code · before: `L340-L344` → after: `L19879-L19886`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992eR19879) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992e) · [After (L19879-L19886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/135.js#L19879-L19886) · [Before (L340-L344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/135.js#L340-L344)

```diff
-     var mW = OW(5970);
-     const EW = [!1, !0].flatMap((WW => ["terrain", "liquid", "model"].map((iW => ({
-       strict: WW,
-       program: iW
-     })))))
+     var oC = lC(7176),
+       aC = lC.n(oC),
+       PC = lC(6458),
+       AC = lC.n(PC);
+ 
+     function KC(CC, DC, lC) {
+       return !0 === DC ? aC()(CC, lC) : AC()(DC) ? aC()(CC, DC) : CC
+     }
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/135.js` (Changed code · before: `L346` → after: `L19888`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992eR19888) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992e) · [After (L19888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/135.js#L19888) · [Before (L346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/135.js#L346)

```diff
-   5970: (WW, iW, OW) => {
+   6655: (CC, DC, lC) => {
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/135.js` (Changed code · before: `L348-L357` → after: `L19890-L19894`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992eR19890) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992e) · [After (L19890-L19894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/135.js#L19890-L19894) · [Before (L348-L357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/135.js#L348-L357)

```diff
-       A: () => tW,
-       D: () => xW,
-       e: () => LW,
-       i: () => PW,
-       l: () => mW,
-       o: () => bW,
-       p: () => ZW,
-       r: () => EW,
-       v: () => NW,
-       x: () => wW
+       d: () => bC,
+       h: () => vC,
+       j: () => KC,
+       n: () => cC,
+       q: () => hC
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/135.js` (Changed code · before: `L359` → after: `L19896-L19898`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992eR19896) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992e) · [After (L19896-L19898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/135.js#L19896-L19898) · [Before (L359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/135.js#L359)

```diff
-     const mW = 5;
+     var oC = lC(81),
+       aC = lC(6281),
+       PC = lC.n(aC);
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/135.js` (Changed code · before: `L362` → after: `L19901-L19905`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992eR19901) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992e) · [After (L19901-L19905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/135.js#L19901-L19905) · [Before (L362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/135.js#L362)

```diff
-       return WW === mW
+       return AC = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(CC) {
+         return typeof CC
+       } : function(CC) {
+         return CC && "function" == typeof Symbol && CC.constructor === Symbol && CC !== Symbol.prototype ? "symbol" : typeof CC
+       }, AC(CC)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/135.js` (Changed code · before: `L366` → after: `L19956-L20068`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992eR19956) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992e) · [After (L19956-L20068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/135.js#L19956-L20068) · [Before (L366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/135.js#L366)

```diff
-       return [...WW.features]
+       if ("object" === typeof CC && null !== CC) {
+         var DC = CC.$$typeof;
+         switch (DC) {
+           case oC:
+             switch (CC = CC.type) {
+               case PC:
+               case KC:
+               case AC:
+               case hC:
+               case kC:
+                 return CC;
+               default:
+                 switch (CC = CC && CC.$$typeof) {
+                   case bC:
+                   case vC:
+                   case cC:
+ ... (97 more added lines; see GitHub link above)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/135.js` (Changed code · before: `L373-L380` → after: `L20072-L20091`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992eR20072) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992e) · [After (L20072-L20091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/135.js#L20072-L20091) · [Before (L373-L380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/135.js#L373-L380)

```diff
-       if ("object" !== typeof WW || null === WW || Array.isArray(WW)) return "The pack has no files.";
-       const iW = [];
-       for (const [OW, mW] of Object.entries(WW)) {
-         if ("string" !== typeof mW) return `${OW} isn't text.`;
-         iW.push({
-           path: OW,
-           source: mW
-         })
+       var DC = CC.copy;
+       return CC.padding = CC.paddingOuter, delete CC.paddingInner, delete CC.paddingOuter, CC.copy = function() {
+         return AC(DC())
+       }, CC
+     }
+ 
+     function KC() {
+       return AC(PC.apply(null, arguments).paddingInner(1))
+     }
+   },
+   7346: (CC, DC, lC) => {
+     function oC(CC, DC) {
+       switch (arguments.length) {
+         case 0:
+           break;
+         case 1:
+ ... (4 more added lines; see GitHub link above)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/135.js` (Changed code · before: `L382-L388` → after: `L20093-L20126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992eR20093) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992e) · [After (L20093-L20126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/135.js#L20093-L20126) · [Before (L382-L388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/135.js#L382-L388)

```diff
-       return iW.sort(((WW, iW) => ZW(WW.path, iW.path))),
-         function(WW) {
-           if (0 === WW.length) return "The pack has no .wgsl files.";
-           if (WW.length > LW) return `The pack has more than ${LW} .wgsl files.`;
-           const iW = new Set;
-           for (const {
-               path: OW
+       return this
+     }
+ 
+     function aC(CC, DC) {
+       switch (arguments.length) {
+         case 0:
+           break;
+         case 1:
+           "function" === typeof CC ? this.interpolator(CC) : this.range(CC);
+           break;
+         default:
+           this.domain(CC), "function" === typeof DC ? this.interpolator(DC) : this.range(DC)
+       }
+       return this
+     }
+     lC.d(DC, {
+ ... (18 more added lines; see GitHub link above)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/135.js` (Changed code · before: `L390-L397` → after: `L20128-L20142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992eR20128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992e) · [After (L20128-L20142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/135.js#L20128-L20142) · [Before (L390-L397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/135.js#L390-L397)

```diff
-             of WW) {
-             const WW = lW(OW);
-             if (null !== WW) return WW;
-             if (iW.has(OW)) return `The pack has two files at ${OW}.`;
-             iW.add(OW)
-           }
-           return xW(WW) > PW ? `The pack's .wgsl files are over ${PW/1024} KB in total.` : null
-         }(iW) ?? iW
+           }), null != CC)
+           for (const [lC, oC] of CC) this.set(lC, oC)
+       }
+       get(CC) {
+         return super.get(aC(this, CC))
+       }
+       has(CC) {
+         return super.has(aC(this, CC))
+       }
+       set(CC, DC) {
+         return super.set(PC(this, CC), DC)
+       }
+       delete(CC) {
+         return super.delete(AC(this, CC))
+       }
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/135.js` (Changed code · before: `L400-L403` → after: `L20146-L20161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992eR20146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992e) · [After (L20146-L20161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/135.js#L20146-L20161) · [Before (L400-L403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/135.js#L400-L403)

```diff
-     function tW(WW) {
-       const iW = {};
-       for (const OW of WW) iW[OW.path] = OW.source;
-       return iW
+     function aC(CC, DC) {
+       let {
+         _intern: lC,
+         _key: oC
+       } = CC;
+       const aC = oC(DC);
+       return lC.has(aC) ? lC.get(aC) : DC
+     }
+ 
+     function PC(CC, DC) {
+       let {
+         _intern: lC,
+         _key: oC
+       } = CC;
+       const aC = oC(DC);
+       return lC.has(aC) ? lC.get(aC) : (lC.set(aC, DC), DC)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/135.js` (Changed code · before: `L407` → after: `L20165-L20170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992eR20165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992e) · [After (L20165-L20170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/135.js#L20165-L20170) · [Before (L407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/135.js#L407)

```diff
-       return WW < iW ? -1 : WW > iW ? 1 : 0
+       let {
+         _intern: lC,
+         _key: oC
+       } = CC;
+       const aC = oC(DC);
+       return lC.has(aC) && (DC = lC.get(aC), lC.delete(aC)), DC
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/135.js` (Changed code · before: `L411-L414` → after: `L20174-L20189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992eR20174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992e) · [After (L20174-L20189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/135.js#L20174-L20189) · [Before (L411-L414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/135.js#L411-L414)

```diff
-       const iW = new TextEncoder;
-       let OW = 0;
-       for (const {
-           source: mW
+       return null !== CC && "object" === typeof CC ? CC.valueOf() : CC
+     }
+     var LC = lC(7346);
+     const vC = Symbol("implicit");
+ 
+     function bC() {
+       var CC = new oC,
+         DC = [],
+         lC = [],
+         aC = vC;
+ 
+       function PC(oC) {
+         let PC = CC.get(oC);
+         if (void 0 === PC) {
+           if (aC !== vC) return aC;
+           CC.set(oC, PC = DC.push(oC) - 1)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/135.js` (Changed code · before: `L416-L417` → after: `L20191-L20204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992eR20191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992e) · [After (L20191-L20204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/135.js#L20191-L20204) · [Before (L416-L417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/135.js#L416-L417)

```diff
-         of WW) OW += iW.encode(mW).byteLength;
-       return OW
+         return lC[PC % lC.length]
+       }
+       return PC.domain = function(lC) {
+         if (!arguments.length) return DC.slice();
+         DC = [], CC = new oC;
+         for (const oC of lC) CC.has(oC) || CC.set(oC, DC.push(oC) - 1);
+         return PC
+       }, PC.range = function(CC) {
+         return arguments.length ? (lC = Array.from(CC), PC) : lC.slice()
+       }, PC.unknown = function(CC) {
+         return arguments.length ? (aC = CC, PC) : aC
+       }, PC.copy = function() {
+         return bC(DC, lC).unknown(aC)
+       }, LC.f.apply(PC, arguments), PC
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/135.js` (Changed code · before: `L421-L424` → after: `L20214-L20221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992eR20214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992e) · [After (L20214-L20221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/135.js#L20214-L20221) · [Before (L421-L424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/135.js#L421-L424)

```diff
-       if (!WW.toLowerCase().endsWith(".wgsl")) return `${WW} isn't a .wgsl file.`;
-       if (WW.length > cW) return `A file path is over ${cW} characters.`;
-       if (WW.includes("\\") || /[\u0000-\u001f]/.test(WW)) return `${WW} isn't a valid file path.`;
-       return WW.split("/").some((WW => "" === WW || "." === WW || ".." === WW)) ? `${WW} isn't a valid file path.` : null
+       return "object" === typeof CC && "length" in CC ? CC : Array.from(CC)
+     }
+   },
+   7288: (CC, DC, lC) => {
+     function oC(CC) {
+       return function() {
+         return CC
+       }
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/135.js` (Changed code · before: `L426` → after: `L20223-L20234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992eR20223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992e) · [After (L20223-L20234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/135.js#L20223-L20234) · [Before (L426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/135.js#L426)

```diff
-     const AW = /^(.*)\[rot\[([1-4])$/;
+     lC.d(DC, {
+       c: () => oC
+     })
+   },
+   7293: (CC, DC, lC) => {
+     lC.d(DC, {
+       d: () => vC
+     });
+     const oC = Math.PI,
+       aC = 2 * oC,
+       PC = 1e-6,
+       AC = aC - PC;
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/135.js` (Changed code · before: `L428-L505` → after: `L20236-L20251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992eR20236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992e) · [After (L20236-L20251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/135.js#L20236-L20251) · [Before (L428-L505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/135.js#L428-L505)

```diff
-     function bW(WW, iW) {
-       let OW = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new Map;
-       const mW = new Map;
-       iW.forEach(((WW, iW) => {
-         let {
-           numAnimStates: OW,
-           animStartIdx: EW
-         } = WW;
-         for (let NW = 1; NW < OW; NW++) mW.set(EW + NW - 1, iW)
-       }));
-       const EW = Object.entries(WW),
-         NW = new Map;
-       for (const [bW, jW] of EW) {
-         const WW = AW.exec(bW);
-         "1" === WW?.[2] && NW.set(WW[1], jW + 1)
-       }
- ... (62 more removed lines; see GitHub link above)
+     function KC(CC) {
+       this._ += CC[0];
+       for (let DC = 1, lC = CC.length; DC < lC; ++DC) this._ += arguments[DC] + CC[DC]
+     }
+     class LC {
+       constructor(CC) {
+         this._x0 = this._y0 = this._x1 = this._y1 = null, this._ = "", this._append = null == CC ? KC : function(CC) {
+           let DC = Math.floor(CC);
+           if (!(DC >= 0)) throw new Error(`invalid digits: ${CC}`);
+           if (DC > 15) return KC;
+           const lC = 10 ** DC;
+           return function(CC) {
+             this._ += CC[0];
+             for (let DC = 1, oC = CC.length; DC < oC; ++DC) this._ += Math.round(arguments[DC] * lC) / lC + CC[DC]
+           }
+         }(CC)
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/135.js` (Changed code · before: `L507-L510` → after: `L20253-L20254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992eR20253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992e) · [After (L20253-L20254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/135.js#L20253-L20254) · [Before (L507-L510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/135.js#L507-L510)

```diff
-       for (const AW of xW.keys()) lW.delete(AW);
-       for (const [AW, bW] of OW) {
-         const WW = xW.get(bW);
-         void 0 === WW || xW.has(AW) || (xW.set(AW, WW), lW.delete(AW))
+       moveTo(CC, DC) {
+         this._append`M${this._x0=this._x1=+CC},${this._y0=this._y1=+DC}`
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/135.js` (Changed code · before: `L512-L524` → after: `L20256-L20338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992eR20256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992e) · [After (L20256-L20338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/135.js#L20256-L20338) · [Before (L512-L524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/135.js#L512-L524)

```diff
-       return {
-         named: [...xW].sort(((WW, iW) => {
-           let [OW] = WW, [mW] = iW;
-           return OW < mW ? -1 : OW > mW ? 1 : 0
-         })).map((WW => {
-           let [iW, OW] = WW;
-           return {
-             name: iW,
-             id: OW
-           }
-         })),
-         aliases: [...lW.values()],
-         layers: ZW
+       closePath() {
+         null !== this._x1 && (this._x1 = this._x0, this._y1 = this._y0, this._append`Z`)
+       }
+       lineTo(CC, DC) {
+         this._append`L${this._x1=+CC},${this._y1=+DC}`
+       }
+       quadraticCurveTo(CC, DC, lC, oC) {
+         this._append`Q${+CC},${+DC},${this._x1=+lC},${this._y1=+oC}`
+       }
+       bezierCurveTo(CC, DC, lC, oC, aC, PC) {
+         this._append`C${+CC},${+DC},${+lC},${+oC},${this._x1=+aC},${this._y1=+PC}`
+       }
+       arcTo(CC, DC, lC, aC, AC) {
+         if (CC = +CC, DC = +DC, lC = +lC, aC = +aC, (AC = +AC) < 0) throw new Error(`negative radius: ${AC}`);
+         let KC = this._x1,
+           LC = this._y1,
+ ... (67 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/136.js` (1yqdn.8419f1e1 → u1vbvt.471173eb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/136.js` (51 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00)

#### 1. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L2` → after: `L3`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R3) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L3)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/136.js#L3) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/136.js#L2)

```diff
- export const ids = [136, 139, 159, 160];
+ export const ids = [136];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L4-L8` → after: `L5-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L5-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/136.js#L5-L13) · [Before (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/136.js#L4-L8)

```diff
-   5961: (WW, iW, OW) => {
-     OW.d(iW, {
-       b: () => mW.l,
-       c: () => EW,
-       g: () => mW.r
+   7642: (CC, DC, lC) => {
+     lC.r(DC), lC.d(DC, {
+       Graph: () => JC,
+       debug: () => Zl,
+       default: () => Tl,
+       graphlib: () => PC,
+       layout: () => kl,
+       util: () => Ul,
+       version: () => PD
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L10-L19` → after: `L15-L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L15-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/136.js#L15-L30) · [Before (L10-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/136.js#L10-L19)

```diff
-     var mW = OW(5970);
-     const EW = [!1, !0].flatMap((WW => ["terrain", "liquid", "model"].map((iW => ({
-       strict: WW,
-       program: iW
-     })))))
-   },
-   42022: (WW, iW, OW) => {
-     OW.d(iW, {
-       e: () => ZW,
-       installListedShaderPack: () => tW
+     var oC = Object.defineProperty,
+       aC = (CC, DC, lC) => ((CC, DC, lC) => DC in CC ? oC(CC, DC, {
+         enumerable: !0,
+         configurable: !0,
+         writable: !0,
+         value: lC
+       }) : CC[DC] = lC)(CC, "symbol" != typeof DC ? DC + "" : DC, lC),
+       PC = {};
+     ((CC, DC) => {
+       for (var lC in DC) oC(CC, lC, {
+         get: DC[lC],
+         enumerable: !0
+       })
+     })(PC, {
+       Graph: () => JC,
+       alg: () => iC
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L21-L32` → after: `L32-L241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L32-L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/136.js#L32-L241) · [Before (L21-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/136.js#L21-L32)

```diff
-     var mW = OW(7570),
-       EW = OW(5970),
-       NW = OW(1185),
-       PW = OW(7621),
-       LW = OW(5961),
-       cW = OW(7656),
-       wW = OW(7648);
-     async function tW(WW) {
-       const iW = await (0, PW.loadPageShaderPackCompiler)();
-       if (null === iW) return {
-         kind: "failed",
-         reason: "compiler"
+     var AC = Object.defineProperty,
+       KC = (CC, DC) => {
+         for (var lC in DC) AC(CC, lC, {
+           get: DC[lC],
+           enumerable: !0
+         })
+       },
+       LC = class {
+         constructor(CC) {
+           this._isDirected = !0, this._isMultigraph = !1, this._isCompound = !1, this._nodes = {}, this._in = {}, this._preds = {}, this._out = {}, this._sucs = {}, this._edgeObjs = {}, this._edgeLabels = {}, this._nodeCount = 0, this._edgeCount = 0, this._defaultNodeLabelFn = () … [truncated]
+         }
+         isDirected() {
+           return this._isDirected
+         }
+         isMultigraph() {
+           return this._isMultigraph
+ ... (194 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L34-L37` → after: `L243-L257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L243-L257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/136.js#L243-L257) · [Before (L34-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/136.js#L34-L37)

```diff
-       const OW = await ZW(WW, iW);
-       return "failed" === OW.kind ? OW : await (0, cW.saveShaderPack)(OW.stored, iW) ? ((0, cW.markShaderPackChangePending)(), OW) : {
-         kind: "failed",
-         reason: "save"
+ 
+     function vC(CC, DC) {
+       CC[DC] ? CC[DC]++ : CC[DC] = 1
+     }
+ 
+     function bC(CC, DC) {
+       void 0 !== CC[DC] && !--CC[DC] && delete CC[DC]
+     }
+ 
+     function cC(CC, DC, lC, oC) {
+       let aC = "" + DC,
+         PC = "" + lC;
+       if (!CC && aC > PC) {
+         let CC = aC;
+         aC = PC, PC = CC
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L40-L83` → after: `L261-L274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L261-L274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/136.js#L261-L274) · [Before (L40-L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/136.js#L40-L83)

```diff
-     async function ZW(WW, iW) {
-       const OW = await async function(WW) {
-         let {
-           packId: iW,
-           sourceHash: OW
-         } = WW;
-         try {
-           const WW = await fetch(`${NW.clientSideServerUrls.s3Url}/${(0,mW.L)(iW,OW)}`, {
-             headers: {
-               Accept: "application/json"
-             }
-           });
-           if (!WW.ok) return console.error(`Failed to download shader pack ${iW} (${WW.status})`), null;
-           const EW = await WW.json();
-           return "object" !== typeof EW || null === EW ? (console.error(`Shader pack ${iW}'s source isn't an object`), null) : EW
-         } catch (EW) {
- ... (28 more removed lines; see GitHub link above)
+ 
+     function hC(CC, DC) {
+       return cC(CC, DC.v, DC.w, DC.name)
+     }
+ 
+     function kC(CC) {
+       let DC = {
+           options: {
+             directed: CC.isDirected(),
+             multigraph: CC.isMultigraph(),
+             compound: CC.isCompound()
+           },
+           nodes: QC(CC),
+           edges: rC(CC)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L85-L93` → after: `L276-L277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L276-L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/136.js#L276-L277) · [Before (L85-L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/136.js#L85-L93)

```diff
-         files: PW
-       };
-       return {
-         kind: "loaded",
-         stored: (0, cW.toStoredShaderPack)(ZW, tW, {
-           packId: WW.packId,
-           sourceHash: WW.sourceHash
-         })
-       }
+         lC = CC.graph();
+       return void 0 !== lC && (DC.value = structuredClone(lC)), DC
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L95-L111` → after: `L279-L316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L279-L316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/136.js#L279-L316) · [Before (L95-L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/136.js#L95-L111)

```diff
-   },
-   7656: (WW, iW, OW) => {
-     OW.r(iW), OW.d(iW, {
-       forgetShaderPackActiveHint: () => HW,
-       isOtherApiVersion: () => yW,
-       isShaderPackActive: () => MW,
-       isShaderPackChangePending: () => YW,
-       markShaderPackChangePending: () => SW,
-       pageShaderPackValidationVersion: () => TW,
-       reconcileStoredShaderPackHint: () => hW,
-       removeShaderPack: () => sW,
-       replaceShaderPack: () => jW,
-       saveShaderPack: () => bW,
-       shaderPackNeedsCheck: () => JW,
-       storedPackOutcome: () => KW,
-       storedShaderPackFiles: () => xW,
- ... (1 more removed lines; see GitHub link above)
+ 
+     function QC(CC) {
+       return CC.nodes().map((DC => {
+         let lC = CC.node(DC),
+           oC = CC.parent(DC),
+           aC = {
+             v: DC
+           };
+         return void 0 !== lC && (aC.value = lC), void 0 !== oC && (aC.parent = oC), aC
+       }))
+     }
+ 
+     function rC(CC) {
+       return CC.edges().map((DC => {
+         let lC = CC.edge(DC),
+           oC = {
+ ... (22 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L113-L120` → after: `L318-L492`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R318) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L318-L492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/136.js#L318-L492) · [Before (L113-L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/136.js#L113-L120)

```diff
-     var mW = OW(5970),
-       EW = OW(5961),
-       NW = OW(39),
-       PW = OW(4666),
-       LW = OW(7659),
-       cW = OW(7637);
-     const wW = "shaderPackChangePending";
-     let tW = null;
+     var iC = {};
+     KC(iC, {
+       CycleException: () => ZC,
+       bellmanFord: () => RC,
+       components: () => EC,
+       dijkstra: () => wC,
+       dijkstraAll: () => uC,
+       findCycles: () => SC,
+       floydWarshall: () => sC,
+       isAcyclic: () => TC,
+       postorder: () => eC,
+       preorder: () => qC,
+       prim: () => tC,
+       shortestPaths: () => FC,
+       tarjan: () => jC,
+       topsort: () => UC
+ ... (159 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L123-L128` → after: `L495-L529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R495) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L495-L529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/136.js#L495-L529) · [Before (L123-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/136.js#L123-L128)

```diff
-       return {
-         manifest: WW.manifest,
-         files: (0, mW.A)(WW.files),
-         validation: iW,
-         ...OW && {
-           listing: OW
+       return CC.nodes().reduce((function(oC, aC) {
+         return oC[aC] = wC(CC, aC, DC, lC), oC
+       }), {})
+     }
+ 
+     function jC(CC) {
+       let DC = 0,
+         lC = [],
+         oC = {},
+         aC = [];
+ 
+       function PC(AC) {
+         var KC;
+         let LC = oC[AC] = {
+           onStack: !0,
+           lowlink: DC,
+ ... (19 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L134-L137` → after: `L538-L586`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R538) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L538-L586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/136.js#L538-L586) · [Before (L134-L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/136.js#L134-L137)

```diff
-       return Object.keys(WW.files).map((iW => ({
-         path: iW,
-         source: WW.files[iW]
-       })))
+       return jC(CC).filter((function(DC) {
+         var lC;
+         let oC = DC[0];
+         return !!oC && (DC.length > 1 || 1 === DC.length && (null != (lC = CC.outEdges(oC, oC)) ? lC : []).length > 0)
+       }))
+     }
+     var BC = () => 1;
+ 
+     function sC(CC, DC, lC) {
+       return function(CC, DC, lC) {
+         let oC = {},
+           aC = CC.nodes();
+         return aC.forEach((function(CC) {
+           let PC = {};
+           oC[CC] = PC, PC[CC] = {
+             distance: 0,
+ ... (33 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L139` → after: `L588-L592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R588) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L588-L592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/136.js#L588-L592) · [Before (L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/136.js#L139)

```diff
-     let lW = Promise.resolve();
+     var ZC = class extends Error {
+       constructor(CC) {
+         super(CC), this.name = "CycleException"
+       }
+     };
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L142-L143` → after: `L595-L603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L595-L603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/136.js#L595-L603) · [Before (L142-L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/136.js#L142-L143)

```diff
-       const iW = lW.then(WW);
-       return lW = iW.catch((() => {})), iW
+       let DC = {},
+         lC = {},
+         oC = [];
+       if (CC.sinks().forEach((function aC(PC) {
+           var AC;
+           if (PC in lC) throw new ZC;
+           PC in DC || (lC[PC] = !0, DC[PC] = !0, null == (AC = CC.predecessors(PC)) || AC.forEach(aC), delete lC[PC], oC.push(PC))
+         })), Object.keys(DC).length !== CC.nodeCount()) throw new ZC;
+       return oC
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L146-L147` → after: `L606-L613`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R606) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L606-L613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/136.js#L606-L613) · [Before (L146-L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/136.js#L146-L147)

```diff
-     function bW(WW, iW) {
-       return AW((() => UW(WW, iW)))
+     function TC(CC) {
+       try {
+         UC(CC)
+       } catch (DC) {
+         if (DC instanceof ZC) return !1;
+         throw DC
+       }
+       return !0
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L150-L151` → after: `L616-L626`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R616) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L616-L626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/136.js#L616-L626) · [Before (L150-L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/136.js#L150-L151)

```diff
-     function jW(WW, iW, OW) {
-       return AW((async () => JSON.stringify(await (0, LW.g)()) === JSON.stringify(WW) && (null === iW ? (await kW(), !0) : UW(iW, OW))))
+     function dC(CC, DC, lC, oC, aC) {
+       Array.isArray(DC) || (DC = [DC]);
+       let PC = DC => {
+           var lC;
+           return null != (lC = CC.isDirected() ? CC.successors(DC) : CC.neighbors(DC)) ? lC : []
+         },
+         AC = {};
+       return DC.forEach((function(DC) {
+         if (!CC.hasNode(DC)) throw new Error("Graph does not have node: " + DC);
+         aC = MC(CC, DC, "post" === lC, AC, PC, oC, aC)
+       })), aC
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L153-L155` → after: `L628-L632`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R628) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L628-L632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/136.js#L628-L632) · [Before (L153-L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/136.js#L153-L155)

```diff
-     async function UW(WW, iW) {
-       const OW = await NW.f.setItem(LW.c, WW);
-       return OW && nW(WW, iW), OW
+ 
+     function MC(CC, DC, lC, oC, aC, PC, AC) {
+       return DC in oC || (oC[DC] = !0, lC || (AC = PC(AC, DC)), aC(DC).forEach((function(DC) {
+         AC = MC(CC, DC, lC, oC, aC, PC, AC)
+       })), lC && (AC = PC(AC, DC))), AC
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L157-L158` → after: `L634-L638`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R634) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L634-L638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/136.js#L634-L638) · [Before (L157-L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/136.js#L157-L158)

```diff
-     async function kW() {
-       await NW.f.removeItem(LW.c), NW.i.removeItem(PW.b)
+ 
+     function IC(CC, DC, lC) {
+       return dC(CC, DC, lC, (function(CC, DC) {
+         return CC.push(DC), CC
+       }), [])
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L161-L162` → after: `L641-L642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R641) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L641-L642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/136.js#L641-L642) · [Before (L161-L162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/136.js#L161-L162)

```diff
-     function sW() {
-       return AW(kW)
+     function eC(CC, DC) {
+       return IC(CC, DC, "post")
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L166` → after: `L646`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R646) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/136.js#L646) · [Before (L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/136.js#L166)

```diff
-       return "active" === KW(WW, iW).kind
+       return IC(CC, DC, "pre")
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L171-L190` → after: `L651-L661`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R651) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L651-L661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/136.js#L651-L661) · [Before (L171-L190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/136.js#L171-L190)

```diff
-       return null === WW ? {
-         kind: "none",
-         reason: "nothingStored"
-       } : yW(WW) ? {
-         kind: "none",
-         reason: "otherApiVersion"
-       } : !1 !== (null === (OW = WW.validation) || void 0 === OW ? void 0 : OW.ok) || WW.validation.fromRecheck ? null === iW ? {
-         kind: "none",
-         reason: "noCompiler"
-       } : JW(WW, iW) ? {
-         kind: "blocked",
-         messageKey: "shaderPack:failedUnchecked"
-       } : WW.validation.ok ? {
-         kind: "active"
-       } : {
-         kind: "blocked",
- ... (4 more removed lines; see GitHub link above)
+       let oC, aC = new LC,
+         PC = {},
+         AC = new xC;
+ 
+       function KC(CC) {
+         let lC = CC.v === oC ? CC.w : CC.v,
+           aC = AC.priority(lC);
+         if (void 0 !== aC) {
+           let KC = DC(CC);
+           KC < aC && (PC[lC] = oC, AC.decrease(lC, KC))
+         }
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L194-L195` → after: `L681-L705`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R681) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L681-L705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/136.js#L681-L705) · [Before (L194-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/136.js#L194-L195)

```diff
-     function SW() {
-       NW.j.setItem(wW, performance.timeOrigin)
+     function FC(CC, DC, lC, oC) {
+       return function(CC, DC, lC, oC) {
+         if (void 0 === lC) return wC(CC, DC, lC, oC);
+         let aC = !1,
+           PC = CC.nodes();
+         for (let AC = 0; AC < PC.length; AC++) {
+           let KC = PC[AC];
+           if (void 0 === KC) continue;
+           let LC = oC(KC);
+           for (let CC = 0; CC < LC.length; CC++) {
+             let DC = LC[CC];
+             if (!DC) continue;
+             let oC = DC.v === KC ? DC.v : DC.w;
+             lC({
+               v: oC,
+               w: oC === DC.v ? DC.w : DC.v
+ ... (9 more added lines; see GitHub link above)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L198-L199` → after: `L709-L712`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R709) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L709-L712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/136.js#L709-L712) · [Before (L198-L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/136.js#L198-L199)

```diff
-     function YW() {
-       return NW.j.getItem(wW) === performance.timeOrigin
+     function OC(CC, DC, lC, oC) {
+       let aC = oC;
+       for (; CC.hasNode(aC);) aC = pC(oC);
+       return lC.dummy = DC, CC.setNode(aC, lC), aC
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L203` → after: `L716-L737`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R716) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L716-L737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/136.js#L716-L737) · [Before (L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/136.js#L203)

```diff
-       return !(0, EW.g)(WW.manifest.apiVersion)
+       let DC = new JC({
+         multigraph: CC.isMultigraph()
+       }).setGraph(CC.graph());
+       return CC.nodes().forEach((lC => {
+         CC.children(lC).length || DC.setNode(lC, CC.node(lC))
+       })), CC.edges().forEach((lC => {
+         DC.setEdge(lC, CC.edge(lC))
+       })), DC
+     }
+ 
+     function HC(CC, DC) {
+       let lC, oC, aC = CC.x,
+         PC = CC.y,
+         AC = DC.x - aC,
+         KC = DC.y - PC,
+         LC = CC.width / 2,
+ ... (6 more added lines; see GitHub link above)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L207` → after: `L741-L754`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R741) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L741-L754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/136.js#L741-L754) · [Before (L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/136.js#L207)

```diff
-       return tW ??= WW.IH((0, cW.shaderPackTextures)()), tW
+       let DC = CD(gC(CC) + 1).map((() => []));
+       return CC.nodes().forEach((lC => {
+         let oC = CC.node(lC),
+           aC = oC.rank;
+         void 0 !== aC && (DC[aC] || (DC[aC] = []), DC[aC][oC.order] = lC)
+       })), DC
+     }
+ 
+     function mC(CC, DC, lC, oC) {
+       let aC = {
+         width: 0,
+         height: 0
+       };
+       return arguments.length >= 4 && (aC.rank = lC, aC.order = oC), OC(CC, "border", aC, DC)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L211-L212` → after: `L759-L813`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R759) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L759-L813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/136.js#L759-L813) · [Before (L211-L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/136.js#L211-L212)

```diff
-       var OW;
-       return (null === (OW = WW.validation) || void 0 === OW ? void 0 : OW.headerVersion) !== TW(iW)
+       if (DC.length > fC) {
+         let lC = function(CC) {
+           let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : fC,
+             lC = [];
+           for (let oC = 0; oC < CC.length; oC += DC) {
+             let aC = CC.slice(oC, oC + DC);
+             lC.push(aC)
+           }
+           return lC
+         }(DC);
+         return CC(...lC.map((DC => CC(...DC))))
+       }
+       return CC(...DC)
+     }
+ 
+     function gC(CC) {
+ ... (39 more added lines; see GitHub link above)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L216-L217` → after: `L847-L991`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R847) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L847-L991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/136.js#L847-L991) · [Before (L216-L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/136.js#L216-L217)

```diff
-       return AW((async () => {
-         nW(await (0, LW.g)(!0), WW)
+       CC._prev._next = CC._next, CC._next._prev = CC._prev, delete CC._next, delete CC._prev
+     }
+ 
+     function KD(CC, DC) {
+       if ("_next" !== CC && "_prev" !== CC) return DC
+     }
+     var LD = class {
+         constructor() {
+           aC(this, "_sentinel");
+           let CC = {};
+           CC._next = CC._prev = CC, this._sentinel = CC
+         }
+         dequeue() {
+           let CC = this._sentinel,
+             DC = CC._prev;
+           if (DC !== CC) return AD(DC), DC
+ ... (129 more added lines; see GitHub link above)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L221-L223` → after: `L995-L1029`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R995) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L995-L1029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/136.js#L995-L1029) · [Before (L221-L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/136.js#L221-L223)

```diff
-     function HW() {
-       return AW((async () => {
-         NW.i.removeItem(PW.b)
+     function QD(CC) {
+       CC.graph().dummyChains = [], CC.edges().forEach((DC => function(CC, DC) {
+         let lC, oC, aC, PC = DC.v,
+           AC = CC.node(PC).rank,
+           KC = DC.w,
+           LC = CC.node(KC).rank,
+           vC = DC.name,
+           bC = CC.edge(DC),
+           cC = bC.labelRank;
+         if (LC === AC + 1) return;
+         for (CC.removeEdge(DC), aC = 0, ++AC; AC < LC; ++aC, ++AC) bC.points = [], oC = {
+           width: 0,
+           height: 0,
+           edgeLabel: bC,
+           edgeObj: DC,
+           rank: AC
+ ... (19 more added lines; see GitHub link above)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L228` → after: `L1034`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R1034) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L1034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/136.js#L1034) · [Before (L228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/136.js#L228)

```diff
-       MW(WW, iW) ? NW.i.setItem(PW.b, !0) : NW.i.removeItem(PW.b)
+       return CC.node(DC.w).rank - CC.node(DC.v).rank - CC.edge(DC).minlen
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L230-L238` → after: `L1036-L1046`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R1036) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L1036-L1046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/136.js#L1036-L1046) · [Before (L230-L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/136.js#L230-L238)

```diff
-   },
-   7637: (WW, iW, OW) => {
-     OW.r(iW), OW.d(iW, {
-       loadShaderPackTextures: () => PW,
-       shaderPackTextures: () => LW
-     });
-     var mW = OW(5970);
-     let EW = null,
-       NW = null;
+     var iD = function(CC) {
+       let DC = new JC({
+           directed: !1
+         }),
+         lC = CC.nodes();
+       if (0 === lC.length) throw new Error("Graph must have at least one node");
+       let oC, aC, PC = lC[0],
+         AC = CC.nodeCount();
+       for (DC.setNode(PC, {}); XD(DC, CC) < AC && (oC = RD(DC, CC), oC);) aC = DC.hasNode(oC.v) ? yD(CC, oC) : -yD(CC, oC), ED(DC, CC, aC);
+       return DC
+     };
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L240-L247` → after: `L1048-L1121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R1048) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L1048-L1121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/136.js#L1048-L1121) · [Before (L240-L247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/136.js#L240-L247)

```diff
-     function PW() {
-       return NW ??= Promise.all([OW.e(85), OW.e(126)]).then((() => OW(42015))).then((WW => {
-         let {
-           FORMER_BLOCK_IMAGE_NAMES: iW,
-           textureNameToIndex: OW,
-           textureAnimationData: NW
-         } = WW;
-         return EW ??= (0, mW.o)(OW, NW, iW), EW
+     function XD(CC, DC) {
+       return CC.nodes().forEach((function lC(oC) {
+         let aC = DC.nodeEdges(oC);
+         aC && aC.forEach((aC => {
+           let PC = aC.v,
+             AC = oC === PC ? aC.w : PC;
+           !CC.hasNode(AC) && !yD(DC, aC) && (CC.setNode(AC, {}), CC.setEdge(oC, AC, {}), lC(AC))
+         }))
+       })), CC.nodeCount()
+     }
+ 
+     function RD(CC, DC) {
+       return DC.edges().reduce(((lC, oC) => {
+         let aC = Number.POSITIVE_INFINITY;
+         return CC.hasNode(oC.v) !== CC.hasNode(oC.w) && (aC = yD(DC, oC)), aC < lC[0] ? [aC, oC] : lC
+       }), [Number.POSITIVE_INFINITY, null])[1]
+ ... (58 more added lines; see GitHub link above)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L251-L253` → after: `L1125-L1126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R1125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L1125-L1126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/136.js#L1125-L1126) · [Before (L251-L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/136.js#L251-L253)

```diff
-     function LW() {
-       if (null === EW) throw new Error("Shader pack textures read before loadShaderPackTextures");
-       return EW
+     function BD(CC, DC) {
+       arguments.length < 2 && (DC = CC.nodes()[0]), sD(CC, {}, 1, DC)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L255-L265` → after: `L1128-L1278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R1128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L1128-L1278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/136.js#L1128-L1278) · [Before (L255-L265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/136.js#L255-L265)

```diff
-   },
-   7648: (WW, iW, OW) => {
-     OW.d(iW, {
-       c: () => cW,
-       g: () => LW
-     });
-     var mW = OW(7656),
-       EW = OW(7637),
-       NW = OW(119);
-     const PW = 100;
-     async function LW(WW, iW) {
+ 
+     function sD(CC, DC, lC, oC, aC) {
+       let PC = lC,
+         AC = CC.node(oC);
+       DC[oC] = !0;
+       let KC = CC.neighbors(oC);
+       return KC && KC.forEach((aC => {
+         Object.hasOwn(DC, aC) || (lC = sD(CC, DC, lC, aC, oC))
+       })), AC.low = PC, AC.lim = lC++, aC ? AC.parent = aC : delete AC.parent, lC
+     }
+ 
+     function ZD(CC) {
+       return CC.edges().find((DC => CC.edge(DC).cutvalue < 0))
+     }
+ 
+     function UD(CC, DC, lC) {
+ ... (135 more added lines; see GitHub link above)
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L267-L282` → after: `L1280-L1283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R1280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L1280-L1283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/136.js#L1280-L1283) · [Before (L267-L282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/136.js#L267-L282)

```diff
-       let mW = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null !== (OW = navigator.gpu) && void 0 !== OW ? OW : null;
-       const PW = WW.dWW(iW, (0, EW.shaderPackTextures)());
-       if (PW.errors.length > 0) return wW(WW, PW.errors, PW.offInStrict);
-       const LW = await async function(WW) {
-         if (!WW) return null;
-         try {
-           const iW = await (0, NW.r)(WW);
-           return iW ? await iW.requestDevice() : null
-         } catch (iW) {
-           return console.error("Couldn't get a WebGPU device to validate the shader pack.", iW), null
-         }
-       }(mW);
-       if (!LW) return null;
-       let cW = !1;
-       LW.lost.then((() => {
-         cW = !0
+       let LC = CC.children(AC);
+       if (!LC.length) return void(AC !== DC && CC.setEdge(DC, AC, {
+         weight: 0,
+         minlen: lC
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L284-L309` → after: `L1285-L1308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R1285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L1285-L1308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/136.js#L1285-L1308) · [Before (L284-L309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/136.js#L284-L309)

```diff
-       try {
-         const iW = await Promise.all(PW.validationModules.map((iW => async function(WW, iW, OW) {
-           iW.pushErrorScope("validation");
-           const mW = iW.createShaderModule({
-               code: OW.code
-             }),
-             EW = iW.popErrorScope(),
-             {
-               messages: NW
-             } = await mW.getCompilationInfo(),
-             PW = NW.filter((WW => "error" === WW.type)).map((iW => WW.mapValidationMessage(OW, iW))),
-             LW = await EW;
-           LW && 0 === PW.length && PW.push({
-             file: null,
-             line: 0,
-             message: LW.message,
- ... (10 more removed lines; see GitHub link above)
+       let vC = mC(CC, "_bt"),
+         bC = mC(CC, "_bb"),
+         cC = CC.node(AC);
+       CC.setParent(vC, AC), cC.borderTop = vC, CC.setParent(bC, AC), cC.borderBottom = bC, LC.forEach((KC => {
+         var LC;
+         FD(CC, DC, lC, oC, aC, PC, KC);
+         let cC = CC.node(KC),
+           hC = cC.borderTop ? cC.borderTop : KC,
+           kC = cC.borderBottom ? cC.borderBottom : KC,
+           QC = cC.borderTop ? oC : 2 * oC,
+           rC = hC !== kC ? 1 : aC - (null != (LC = PC[AC]) ? LC : 0) + 1;
+         CC.setEdge(vC, hC, {
+           weight: QC,
+           minlen: rC,
+           nestingEdge: !0
+         }), CC.setEdge(kC, bC, {
+ ... (8 more added lines; see GitHub link above)
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L311` → after: `L1310-L1335`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R1310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L1310-L1335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/136.js#L1310-L1335) · [Before (L311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/136.js#L311)

```diff
-     async function cW(WW, iW) {
+     var JD = function(CC) {
+       CC.children(oD).forEach((function DC(lC) {
+         let oC = CC.children(lC),
+           aC = CC.node(lC);
+         if (oC.length && oC.forEach(DC), aC && Object.hasOwn(aC, "minRank")) {
+           aC.borderLeft = [], aC.borderRight = [];
+           for (let DC = aC.minRank, oC = aC.maxRank + 1; DC < oC; ++DC) OD(CC, "borderLeft", "_bl", lC, aC, DC), OD(CC, "borderRight", "_br", lC, aC, DC)
+         }
+       }))
+     };
+ 
+     function OD(CC, DC, lC, oC, aC, PC) {
+       let AC = {
+           width: 0,
+           height: 0,
+           rank: PC,
+ ... (10 more added lines; see GitHub link above)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L313-L324` → after: `L1337-L1350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R1337) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L1337-L1350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/136.js#L1337-L1350) · [Before (L313-L324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/136.js#L313-L324)

```diff
-       if (!(0, mW.shaderPackNeedsCheck)(WW, iW) || (0, mW.isOtherApiVersion)(WW)) return WW;
-       const EW = await LW(iW, (0, mW.storedShaderPackFiles)(WW));
-       if (!EW) return WW;
-       const NW = !1 === (null === (OW = WW.validation) || void 0 === OW ? void 0 : OW.ok) && !WW.validation.fromRecheck,
-         PW = {
-           ...WW,
-           validation: NW ? EW : {
-             ...EW,
-             fromRecheck: !0
-           }
-         };
-       return await (0, mW.replaceShaderPack)(WW, PW, iW) || console.warn("Didn't save the shader pack's validation result: the stored pack changed or couldn't be written"), PW
+       let lC = null == (DC = CC.graph().rankdir) ? void 0 : DC.toLowerCase();
+       ("bt" === lC || "rl" === lC) && function(CC) {
+         CC.nodes().forEach((DC => mD(CC.node(DC)))), CC.edges().forEach((DC => {
+           var lC;
+           let oC = CC.edge(DC);
+           null == (lC = oC.points) || lC.forEach(mD), Object.hasOwn(oC, "y") && mD(oC)
+         }))
+       }(CC), ("lr" === lC || "rl" === lC) && (function(CC) {
+         CC.nodes().forEach((DC => fD(CC.node(DC)))), CC.edges().forEach((DC => {
+           var lC;
+           let oC = CC.edge(DC);
+           null == (lC = oC.points) || lC.forEach(fD), Object.hasOwn(oC, "x") && fD(oC)
+         }))
+       }(CC), HD(CC))
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L327-L334` → after: `L1353-L1354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R1353) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L1353-L1354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/136.js#L1353-L1354) · [Before (L327-L334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/136.js#L327-L334)

```diff
-     function wW(WW, iW, OW) {
-       return {
-         headerVersion: (0, mW.pageShaderPackValidationVersion)(WW),
-         ok: 0 === iW.length,
-         errors: iW.slice(0, PW),
-         moreErrors: Math.max(0, iW.length - PW),
-         offInStrict: OW
-       }
+     function HD(CC) {
+       CC.nodes().forEach((DC => WD(CC.node(DC)))), CC.edges().forEach((DC => WD(CC.edge(DC))))
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L353` → after: `L1358-L1359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R1358) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L1358-L1359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/136.js#L1358-L1359) · [Before (L353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/136.js#L353)

```diff
-       return WW === mW
+       let DC = CC.width;
+       CC.width = CC.height, CC.height = DC
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L357` → after: `L1363`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R1363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L1363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/136.js#L1363) · [Before (L357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/136.js#L357)

```diff
-       return [...WW.features]
+       CC.y = -CC.y
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L364-L388` → after: `L1367-L1368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R1367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L1367-L1368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/136.js#L1367-L1368) · [Before (L364-L388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/136.js#L364-L388)

```diff
-       if ("object" !== typeof WW || null === WW || Array.isArray(WW)) return "The pack has no files.";
-       const iW = [];
-       for (const [OW, mW] of Object.entries(WW)) {
-         if ("string" !== typeof mW) return `${OW} isn't text.`;
-         iW.push({
-           path: OW,
-           source: mW
-         })
-       }
-       return iW.sort(((WW, iW) => ZW(WW.path, iW.path))),
-         function(WW) {
-           if (0 === WW.length) return "The pack has no .wgsl files.";
-           if (WW.length > LW) return `The pack has more than ${LW} .wgsl files.`;
-           const iW = new Set;
-           for (const {
-               path: OW
- ... (9 more removed lines; see GitHub link above)
+       let DC = CC.x;
+       CC.x = CC.y, CC.y = DC
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L392-L393` → after: `L1372-L1393`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R1372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L1372-L1393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/136.js#L1372-L1393) · [Before (L392-L393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/136.js#L392-L393)

```diff
-       const iW = {};
-       for (const OW of WW) iW[OW.path] = OW.source;
+       let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
+         lC = {},
+         oC = CC.nodes().filter((DC => !CC.children(DC).length)),
+         aC = oC.map((DC => CC.node(DC).rank)),
+         PC = CD(GC(Math.max, aC) + 1).map((() => []));
+       return oC.sort(((DC, lC) => CC.node(DC).rank - CC.node(lC).rank)).forEach((function oC(aC) {
+         if (lC[aC]) return;
+         lC[aC] = !0;
+         let AC = CC.node(aC);
+         PC[AC.rank].push(aC);
+         let KC = CC.successors(aC);
+         KC && [...KC].sort(((lC, oC) => function(lC, oC) {
+           let aC = CC.node(lC),
+             PC = CC.node(oC);
+           return aD(DC, aC, PC)
+         }(lC, oC))).forEach(oC)
+ ... (6 more added lines; see GitHub link above)
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L398` → after: `L1424-L1462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R1424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L1424-L1462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/136.js#L1424-L1462) · [Before (L398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/136.js#L398)

```diff
-       return WW < iW ? -1 : WW > iW ? 1 : 0
+       let lC = {};
+       return CC.forEach(((CC, DC) => {
+           let oC = {
+             indegree: 0,
+             in: [],
+             out: [],
+             vs: [CC.v],
+             i: DC
+           };
+           void 0 !== CC.barycenter && (oC.barycenter = CC.barycenter, oC.weight = CC.weight), lC[CC.v] = oC
+         })), DC.edges().forEach((CC => {
+           let DC = lC[CC.v],
+             oC = lC[CC.w];
+           void 0 !== DC && void 0 !== oC && (oC.indegree++, DC.out.push(oC))
+         })),
+         function(CC) {
+ ... (23 more added lines; see GitHub link above)
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L401-L405` → after: `L1465-L1496`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R1465) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L1465-L1496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/136.js#L1465-L1496) · [Before (L401-L405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/136.js#L401-L405)

```diff
-     function xW(WW) {
-       const iW = new TextEncoder;
-       let OW = 0;
-       for (const {
-           source: mW
+     function ND(CC, DC, lC, oC, aC) {
+       let PC = {},
+         AC = null,
+         KC = null,
+         LC = aC;
+       "boolean" == typeof DC ? (LC = DC, PC = {}) : DC && (PC = DC, AC = null != lC ? lC : null, KC = null != oC ? oC : null);
+       let vC = function(CC, DC) {
+           let lC = {
+             lhs: [],
+             rhs: []
+           };
+           return CC.forEach((CC => {
+             DC(CC) ? lC.lhs.push(CC) : lC.rhs.push(CC)
+           })), lC
+         }(CC, (CC => Object.hasOwn(CC, "barycenter"))),
+         bC = vC.lhs,
+ ... (16 more added lines; see GitHub link above)
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L407` → after: `L1498-L1514`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R1498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L1498-L1514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/136.js#L1498-L1514) · [Before (L407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/136.js#L407)

```diff
-         of WW) OW += iW.encode(mW).byteLength;
+       }(KC, AC, !!LC));
+       for (let [iC, XC] of Object.entries(PC)) {
+         let CC = bC.findIndex((CC => CC.vs[0] === iC));
+         bC.splice(CC + 1, 0, XC)
+       }
+       rC = pD(hC, cC, rC), bC.forEach((CC => {
+         rC += CC.vs.length, hC.push(CC.vs), kC += CC.barycenter * CC.weight, QC += CC.weight, rC = pD(hC, cC, rC)
+       }));
+       let yC = {
+         vs: hC.flat(1)
+       };
+       return QC && (yC.barycenter = kC / QC, yC.weight = QC), yC
+     }
+ 
+     function pD(CC, DC, lC) {
+       let oC;
+ ... (1 more added lines; see GitHub link above)
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L412-L415` → after: `L1645-L1699`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R1645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L1645-L1699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/136.js#L1645-L1699) · [Before (L412-L415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/136.js#L412-L415)

```diff
-       if (!WW.toLowerCase().endsWith(".wgsl")) return `${WW} isn't a .wgsl file.`;
-       if (WW.length > cW) return `A file path is over ${cW} characters.`;
-       if (WW.includes("\\") || /[\u0000-\u001f]/.test(WW)) return `${WW} isn't a valid file path.`;
-       return WW.split("/").some((WW => "" === WW || "." === WW || ".." === WW)) ? `${WW} isn't a valid file path.` : null
+       let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
+         lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
+       if ("function" == typeof DC.customOrder) return void DC.customOrder(CC, ll);
+       let oC = gC(CC),
+         aC = ol(CC, CD(1, oC + 1), "inEdges"),
+         PC = ol(CC, CD(oC - 1, -1, -1), "outEdges"),
+         AC = GD(CC, lC);
+       if (Pl(CC, AC), DC.disableOptimalOrderHeuristic) return;
+       let KC, LC = Number.POSITIVE_INFINITY,
+         vC = DC.constraints || [];
+       for (let bC = 0, cC = 0; cC < 4; ++bC, ++cC) {
+         al(bC % 2 ? aC : PC, bC % 4 >= 2, vC, lC), AC = WC(CC);
+         let DC = gD(CC, AC);
+         DC < LC ? (cC = 0, KC = Object.assign({}, AC), LC = DC) : DC === LC && (KC = structuredClone(AC))
+       }
+       Pl(CC, KC)
+ ... (39 more added lines; see GitHub link above)
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L420-L427` → after: `L1703-L1920`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R1703) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L1703-L1920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/136.js#L1703-L1920) · [Before (L420-L427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/136.js#L420-L427)

```diff
-       let OW = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new Map;
-       const mW = new Map;
-       iW.forEach(((WW, iW) => {
-         let {
-           numAnimStates: OW,
-           animStartIdx: EW
-         } = WW;
-         for (let NW = 1; NW < OW; NW++) mW.set(EW + NW - 1, iW)
+       Object.values(DC).forEach((DC => DC.forEach(((DC, lC) => CC.node(DC).order = lC))))
+     }
+ 
+     function Al(CC, DC, lC) {
+       if (DC > lC) {
+         let CC = DC;
+         DC = lC, lC = CC
+       }
+       let oC = CC[DC];
+       oC || (CC[DC] = oC = {}), oC[lC] = !0
+     }
+ 
+     function Kl(CC, DC, lC) {
+       if (DC > lC) {
+         let CC = DC;
+         DC = lC, lC = CC
+ ... (202 more added lines; see GitHub link above)
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L429-L433` → after: `L1922-L2014`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R1922) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L1922-L2014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/136.js#L1922-L2014) · [Before (L429-L433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/136.js#L429-L433)

```diff
-       const EW = Object.entries(WW),
-         NW = new Map;
-       for (const [bW, jW] of EW) {
-         const WW = AW.exec(bW);
-         "1" === WW?.[2] && NW.set(WW[1], jW + 1)
+       let AC = function(CC, DC) {
+         return Object.values(DC).reduce(((DC, lC) => {
+           let oC = Number.NEGATIVE_INFINITY,
+             aC = Number.POSITIVE_INFINITY;
+           Object.entries(lC).forEach((DC => {
+             let [lC, PC] = DC, AC = function(CC, DC) {
+               return CC.node(DC).width
+             }(CC, lC) / 2;
+             oC = Math.max(PC + AC, oC), aC = Math.min(PC - AC, aC)
+           }));
+           let PC = oC - aC;
+           return PC < DC[0] && (DC = [PC, lC]), DC
+         }), [Number.POSITIVE_INFINITY, null])[1]
+       }(CC, PC);
+       return function(CC, DC) {
+           let lC = Object.values(DC),
+ ... (77 more added lines; see GitHub link above)
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L435-L476` → after: `L2016-L2027`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R2016) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L2016-L2027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/136.js#L2016-L2027) · [Before (L435-L476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/136.js#L435-L476)

```diff
-       const PW = WW => {
-           const iW = AW.exec(WW);
-           return iW && NW.has(iW[1]) ? {
-             root: iW[1],
-             rotation: Number(iW[2]) - 1
-           } : null
-         },
-         LW = new Set(EW.map((WW => {
-           let [iW] = WW;
-           return PW(iW)?.root ?? iW
-         }))),
-         cW = (WW, OW) => {
-           const mW = WW.replace(/_?0$/, "");
-           return (iW[OW]?.numAnimStates ?? 0) > 1 && !LW.has(mW) ? mW : WW
-         },
-         wW = new Map;
- ... (26 more removed lines; see GitHub link above)
+     }
+ 
+     function rl(CC, DC, lC) {
+       var oC;
+       let aC = CC.nodes().filter((DC => CC.children(DC).length)),
+         PC = {};
+       aC.forEach((oC => {
+         let aC = CC.node(oC);
+         if (aC && aC.rankdir) {
+           let AC = new JC({
+             multigraph: !0,
+             compound: !0
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L478-L487` → after: `L2029-L2064`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R2029) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L2029-L2064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/136.js#L2029-L2064) · [Before (L478-L487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/136.js#L478-L487)

```diff
-           continue
-         }
-         const OW = wW.get(bW),
-           EW = WW?.root ?? AW;
-         if (OW !== EW && lW.set(EW, {
-             name: EW,
-             texture: OW,
-             kind: "frame"
-           }), WW) {
-           const iW = NW.get(WW.root);
+           AC.setGraph({
+             rankdir: aC.rankdir
+           });
+           let KC = CC.children(oC);
+           KC.forEach((DC => {
+             let lC = {
+               ...CC.node(DC)
+             };
+             AC.setNode(DC, lC);
+             let aC = CC.parent(DC);
+             aC && aC !== oC && KC.includes(aC) && AC.setParent(DC, aC)
+           }));
+           let LC = new Set;
+           CC.edges().forEach((DC => {
+             let lC = Ql(CC, DC.v, oC),
+               aC = Ql(CC, DC.w, oC);
+ ... (20 more added lines; see GitHub link above)
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L490-L511` → after: `L2120-L2239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R2120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L2120-L2239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/136.js#L2120-L2239) · [Before (L490-L511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/136.js#L490-L511)

```diff
-             rotation: WW.rotation
-           }, xW.set(OW, iW), lW.set(AW, {
-             name: AW,
-             texture: OW,
-             kind: "rotation"
-           })
-         } else xW.set(OW, bW + 1)
-       }
-       for (const AW of xW.keys()) lW.delete(AW);
-       for (const [AW, bW] of OW) {
-         const WW = xW.get(bW);
-         void 0 === WW || xW.has(AW) || (xW.set(AW, WW), lW.delete(AW))
-       }
-       return {
-         named: [...xW].sort(((WW, iW) => {
-           let [OW] = WW, [mW] = iW;
- ... (6 more removed lines; see GitHub link above)
+             node: lC,
+             parent: kC.get(DC)
+           }), CC.removeNode(DC))
+         }));
+         let KC = hC.filter((CC => {
+             let {
+               edge: lC
+             } = CC;
+             return DC.includes(lC.v) || DC.includes(lC.w)
+           })),
+           LC = PC[lC];
+         oC && (AC.push({
+           clusterId: lC,
+           subgraph: oC._dagreClusterSubgraph,
+           bounds: LC,
+           children: DC,
+ ... (104 more added lines; see GitHub link above)
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L513-L515` → after: `L2241-L2493`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R2241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L2241-L2493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/136.js#L2241-L2493) · [Before (L513-L515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/136.js#L513-L515)

```diff
-         })),
-         aliases: [...lW.values()],
-         layers: ZW
+         }))
+       }(CC))), DC("    acyclic", (() => kD(CC, KC))), DC("    nestingGraph.run", (() => tD(CC))), DC("    rank", (() => MD(VC(CC)))), DC("    injectEdgeLabelProxies", (() => function(CC) {
+         CC.edges().forEach((DC => {
+           let lC = CC.edge(DC);
+           if (lC.width && lC.height) {
+             let lC = CC.node(DC.v),
+               oC = {
+                 rank: (CC.node(DC.w).rank - lC.rank) / 2 + lC.rank,
+                 e: DC
+               };
+             OC(CC, "edge-proxy", oC, "_ep")
+           }
+         }))
+       }(CC))), DC("    removeEmptyRanks", (() => function(CC) {
+         let DC = CC.nodes().map((DC => CC.node(DC).rank)).filter((CC => void 0 !== CC)),
+           lC = GC(Math.min, DC),
+ ... (237 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/137.js` (1yqdn.8419f1e1 → u1vbvt.471173eb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/137.js` (41 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4)

#### 1. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/137.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/137.js#L2)

```diff
- export const ids = [137, 139, 159, 160];
+ export const ids = [137];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L4` → after: `L4-L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L4-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/137.js#L4-L15) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/137.js#L4)

```diff
-   5961: (WW, iW, OW) => {
+   38783: (CC, DC, lC) => {
+     function oC(CC, DC, lC, oC) {
+       return !(lC && !CC.aimable) && (!DC || CC.gun && "head" !== oC)
+     }
+ 
+     function aC(CC) {
+       return Math.max(.1 * CC, 1)
+     }
+ 
+     function PC(CC, DC) {
+       return !CC && DC
+     }
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L6-L14` → after: `L17-L20`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L17-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/137.js#L17-L20) · [Before (L6-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/137.js#L6-L14)

```diff
-       b: () => mW.l,
-       c: () => EW,
-       g: () => mW.r
-     });
-     var mW = OW(5970);
-     const EW = [!1, !0].flatMap((WW => ["terrain", "liquid", "model"].map((iW => ({
-       strict: WW,
-       program: iW
-     })))))
+       e: () => PC,
+       h: () => aC,
+       j: () => oC
+     })
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L16-L31` → after: `L22-L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R22) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L22-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/137.js#L22-L25) · [Before (L16-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/137.js#L16-L31)

```diff
-   7656: (WW, iW, OW) => {
-     OW.r(iW), OW.d(iW, {
-       forgetShaderPackActiveHint: () => HW,
-       isOtherApiVersion: () => yW,
-       isShaderPackActive: () => MW,
-       isShaderPackChangePending: () => YW,
-       markShaderPackChangePending: () => SW,
-       pageShaderPackValidationVersion: () => TW,
-       reconcileStoredShaderPackHint: () => hW,
-       removeShaderPack: () => sW,
-       replaceShaderPack: () => jW,
-       saveShaderPack: () => bW,
-       shaderPackNeedsCheck: () => JW,
-       storedPackOutcome: () => KW,
-       storedShaderPackFiles: () => xW,
-       toStoredShaderPack: () => ZW
+   38785: (CC, DC, lC) => {
+     lC.d(DC, {
+       b: () => KC,
+       d: () => AC
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L41-L48` → after: `L28-L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R28) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L28-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/137.js#L28-L44) · [Before (L41-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/137.js#L41-L48)

```diff
- 
-     function ZW(WW, iW, OW) {
-       return {
-         manifest: WW.manifest,
-         files: (0, mW.A)(WW.files),
-         validation: iW,
-         ...OW && {
-           listing: OW
+     const aC = {
+         crosshairAccuracy: [],
+         turnDamageIndicators: [],
+         turnSoundCues: []
+       },
+       PC = {
+         crosshairAccuracy: CC => {
+           const DC = aC.crosshairAccuracy.at(-1);
+           DC ? DC.hook(CC) : oC = CC
+         },
+         turnDamageIndicators: CC => {
+           var DC;
+           null === (DC = aC.turnDamageIndicators.at(-1)) || void 0 === DC || DC.hook(CC)
+         },
+         turnSoundCues: CC => {
+           var DC;
+ ... (1 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L50-L51` → after: `L46`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R46) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/137.js#L46) · [Before (L50-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/137.js#L50-L51)

```diff
-       }
-     }
+       };
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L53-L57` → after: `L48-L59`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L48-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/137.js#L48-L59) · [Before (L53-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/137.js#L53-L57)

```diff
-     function xW(WW) {
-       return Object.keys(WW.files).map((iW => ({
-         path: iW,
-         source: WW.files[iW]
-       })))
+     function AC(CC, DC) {
+       const lC = {
+           hook: DC
+         },
+         AC = aC[CC];
+       if (AC.push(lC), "crosshairAccuracy" === CC && null !== oC) {
+         const CC = oC;
+         oC = null, PC.crosshairAccuracy(CC)
+       }
+       return () => {
+         const CC = AC.indexOf(lC); - 1 !== CC && AC.splice(CC, 1)
+       }
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L61-L63` → after: `L62-L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R62) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L62-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/137.js#L62-L63) · [Before (L61-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/137.js#L61-L63)

```diff
-     function AW(WW) {
-       const iW = lW.then(WW);
-       return lW = iW.catch((() => {})), iW
+     function KC() {
+       return PC
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L67` → after: `L74`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R74) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/137.js#L74) · [Before (L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/137.js#L67)

```diff
-       return AW((() => UW(WW, iW)))
+       return CC && !DC
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L70-L75` → after: `L77-L78`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R77) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L77-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/137.js#L77-L78) · [Before (L70-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/137.js#L70-L75)

```diff
-     function jW(WW, iW, OW) {
-       return AW((async () => JSON.stringify(await (0, LW.g)()) === JSON.stringify(WW) && (null === iW ? (await kW(), !0) : UW(iW, OW))))
-     }
-     async function UW(WW, iW) {
-       const OW = await NW.f.setItem(LW.c, WW);
-       return OW && nW(WW, iW), OW
+     function PC() {
+       return aC(oC.e.get("isTouchScreen"), oC.e.get("clientEscMenuOptions").touchActionButtons)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L77-L78` → after: `L80-L3643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R80) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L80-L3643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/137.js#L80-L3643) · [Before (L77-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/137.js#L77-L78)

```diff
-     async function kW() {
-       await NW.f.removeItem(LW.c), NW.i.removeItem(PW.b)
+   },
+   39914: (CC, DC, lC) => {
+     lC.d(DC, {
+       e: () => cC,
+       f: () => AC
+     });
+     var oC = lC(10727),
+       aC = lC(10709),
+       PC = lC(382);
+     const AC = {
+       "Maple Door": {
+         positions: [{
+           block: "Maple Door",
+           x: 0,
+           y: 0,
+           z: 0
+ ... (3548 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L81-L82` → after: `L3646-L3741`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R3646) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L3646-L3741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/137.js#L3646-L3741) · [Before (L81-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/137.js#L81-L82)

```diff
-     function sW() {
-       return AW(kW)
+     function LC(CC) {
+       const DC = (0, PC.ec)(CC);
+       return {
+         [DC]: {
+           positions: [{
+             block: DC,
+             x: 0,
+             y: 0,
+             z: 0
+           }, {
+             block: `_${DC} Top Left`,
+             x: 0,
+             y: 1,
+             z: 0
+           }, {
+             block: `_${DC} Top Right`,
+ ... (80 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L85-L86` → after: `L3744-L3820`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R3744) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L3744-L3820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/137.js#L3744-L3820) · [Before (L85-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/137.js#L85-L86)

```diff
-     function MW(WW, iW) {
-       return "active" === KW(WW, iW).kind
+     function vC(CC) {
+       const DC = `_${CC} Back`,
+         lC = `_${CC} Dish`;
+       return {
+         [CC]: {
+           positions: [{
+             block: CC,
+             x: 0,
+             y: 0,
+             z: 0
+           }, {
+             block: DC,
+             x: 0,
+             y: 0,
+             z: -1
+           }, {
+ ... (61 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L89-L110` → after: `L3823-L3843`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R3823) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L3823-L3843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/137.js#L3823-L3843) · [Before (L89-L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/137.js#L89-L110)

```diff
-     function KW(WW, iW) {
-       var OW;
-       return null === WW ? {
-         kind: "none",
-         reason: "nothingStored"
-       } : yW(WW) ? {
-         kind: "none",
-         reason: "otherApiVersion"
-       } : !1 !== (null === (OW = WW.validation) || void 0 === OW ? void 0 : OW.ok) || WW.validation.fromRecheck ? null === iW ? {
-         kind: "none",
-         reason: "noCompiler"
-       } : JW(WW, iW) ? {
-         kind: "blocked",
-         messageKey: "shaderPack:failedUnchecked"
-       } : WW.validation.ok ? {
-         kind: "active"
- ... (6 more removed lines; see GitHub link above)
+     function bC(CC) {
+       const DC = `Small ${CC} Pod`;
+       return {
+         [DC]: {
+           positions: [{
+             block: DC,
+             x: 0,
+             y: 0,
+             z: 0
+           }, {
+             block: `_Small ${CC} Pod Mid`,
+             x: 0,
+             y: 1,
+             z: 0
+           }, {
+             block: `_Small ${CC} Pod Top`,
+ ... (5 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L114-L115` → after: `L3885-L3887`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R3885) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L3885-L3887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/137.js#L3885-L3887) · [Before (L114-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/137.js#L114-L115)

```diff
-     function SW() {
-       NW.j.setItem(wW, performance.timeOrigin)
+     function KC(CC) {
+       const DC = oC.j[CC];
+       return !!DC && CC !== oC.e && !DC.model && !DC.Bk && !1 !== DC.solid && !DC.jy
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L118-L119` → after: `L3965-L3966`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R3965) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L3965-L3966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/137.js#L3965-L3966) · [Before (L118-L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/137.js#L118-L119)

```diff
-     function YW() {
-       return NW.j.getItem(wW) === performance.timeOrigin
+     function LC(CC) {
+       return AC <= CC && CC <= KC
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L123` → after: `L3975-L3976`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R3975) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L3975-L3976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/137.js#L3975-L3976) · [Before (L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/137.js#L123)

```diff
-       return !(0, EW.g)(WW.manifest.apiVersion)
+       var DC, lC;
+       return "string" === typeof(null === CC || void 0 === CC || null === (DC = CC.persisted) || void 0 === DC || null === (lC = DC.shared) || void 0 === lC ? void 0 : lC.text)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L127` → after: `L3980`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R3980) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L3980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/137.js#L3980) · [Before (L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/137.js#L127)

```diff
-       return tW ??= WW.IH((0, cW.shaderPackTextures)()), tW
+       return yC(CC) && "" !== CC.persisted.shared.text.trim()
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L131-L132` → after: `L3984-L3986`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R3984) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L3984-L3986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/137.js#L3984-L3986) · [Before (L131-L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/137.js#L131-L132)

```diff
-       var OW;
-       return (null === (OW = WW.validation) || void 0 === OW ? void 0 : OW.headerVersion) !== TW(iW)
+       let [lC, , oC] = DC;
+       const [PC, , AC] = aC.x[CC][kC];
+       return lC * PC + oC * AC
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L135-L138` → after: `L3989-L3990`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R3989) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L3989-L3990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/137.js#L3989-L3990) · [Before (L135-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/137.js#L135-L138)

```diff
-     function hW(WW) {
-       return AW((async () => {
-         nW(await (0, LW.g)(!0), WW)
-       }))
+     function RC(CC, DC, lC) {
+       return lC[1] - DC[1] || XC(CC, DC) - XC(CC, lC)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L141-L144` → after: `L3993-L3998`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R3993) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L3993-L3998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/137.js#L3993-L3998) · [Before (L141-L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/137.js#L141-L144)

```diff
-     function HW() {
-       return AW((async () => {
-         NW.i.removeItem(PW.b)
-       }))
+     function EC(CC, DC, lC, PC, KC) {
+       var LC;
+       let bC = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : CC(DC[0], DC[1], DC[2]);
+       if (!(vC[bC - AC] & 1 << lC)) return null;
+       const [cC, hC, kC] = aC.x[KC][lC], QC = [DC[0] + cC, DC[1] + hC, DC[2] + kC], rC = CC(QC[0], QC[1], QC[2]), yC = null === (LC = oC.j[rC]) || void 0 === LC ? void 0 : LC.meta;
+       return (null === yC || void 0 === yC ? void 0 : yC.rootId) === PC && yC.rot === KC && vC[rC - AC] & 1 << (1 ^ lC) ? QC : null
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L147-L148` → after: `L4001-L4026`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R4001) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L4001-L4026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/137.js#L4001-L4026) · [Before (L147-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/137.js#L147-L148)

```diff
-     function nW(WW, iW) {
-       MW(WW, iW) ? NW.i.setItem(PW.b, !0) : NW.i.removeItem(PW.b)
+     function xC(CC, DC, lC, PC) {
+       const AC = CC(DC, lC, PC);
+       if (!LC(AC)) return null;
+       const {
+         rootId: KC,
+         rot: vC
+       } = oC.j[AC].meta, cC = (DC, lC) => {
+         let oC = DC,
+           aC = 1;
+         for (let PC = EC(CC, oC, lC, KC, vC); PC && aC < bC; PC = EC(CC, oC, lC, KC, vC)) oC = PC, aC++;
+         return {
+           end: oC,
+           cells: aC
+         }
+       }, yC = cC(cC([DC, lC, PC], hC).end, QC).end, iC = cC(yC, kC).cells, [XC, , RC] = aC.x[vC][kC];
+       let xC = 1;
+ ... (10 more added lines; see GitHub link above)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L150-L161` → after: `L4028-L4043`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R4028) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L4028-L4043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/137.js#L4028-L4043) · [Before (L150-L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/137.js#L150-L161)

```diff
-   },
-   7659: (WW, iW, OW) => {
-     OW.d(iW, {
-       c: () => EW,
-       g: () => NW
-     });
-     var mW = OW(39);
-     const EW = "shaderPack";
-     async function NW() {
-       var WW;
-       let iW = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-       return null !== (WW = await mW.f.getItem(EW, iW)) && void 0 !== WW ? WW : null
+ 
+     function nC(CC, DC) {
+       for (const lC of function(CC) {
+           let {
+             anchor: DC,
+             rot: lC,
+             width: oC,
+             height: PC
+           } = CC;
+           const [AC, , KC] = aC.x[lC][kC], LC = [];
+           for (let aC = 0; aC < PC; aC++)
+             for (let CC = 0; CC < oC; CC++) LC.push([DC[0] + AC * CC, DC[1] - aC, DC[2] + KC * CC]);
+           return LC
+         }(CC))
+         if (yC(DC(lC[0], lC[1], lC[2]))) return lC;
+       return null
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L173-L181` → after: `L4046-L4073`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R4046) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L4046-L4073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/137.js#L4046-L4073) · [Before (L173-L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/137.js#L173-L181)

```diff
-     function PW() {
-       return NW ??= Promise.all([OW.e(85), OW.e(126)]).then((() => OW(42015))).then((WW => {
-         let {
-           FORMER_BLOCK_IMAGE_NAMES: iW,
-           textureNameToIndex: OW,
-           textureAnimationData: NW
-         } = WW;
-         return EW ??= (0, mW.o)(OW, NW, iW), EW
-       })), NW
+     function wC(CC, DC, lC, aC, PC) {
+       const AC = CC(lC, aC, PC);
+       if (!LC(AC)) return null;
+       const {
+         rootId: KC,
+         rot: vC
+       } = oC.j[AC].meta, bC = [
+         [lC, aC, PC]
+       ], hC = new Set([bC[0].join()]);
+       let kC = bC[0],
+         QC = null;
+       for (let oC = 0; oC < bC.length; oC++) {
+         const lC = bC[oC];
+         if (RC(vC, lC, kC) < 0 && (kC = lC), yC(DC(lC[0], lC[1], lC[2]))) {
+           const DC = xC(CC, lC[0], lC[1], lC[2]);
+           (!QC || RC(vC, DC.anchor, QC.anchor) < 0) && (QC = DC)
+ ... (12 more added lines; see GitHub link above)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L184-L186` → after: `L4076-L4094`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R4076) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L4076-L4094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/137.js#L4076-L4094) · [Before (L184-L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/137.js#L184-L186)

```diff
-     function LW() {
-       if (null === EW) throw new Error("Shader pack textures read before loadShaderPackTextures");
-       return EW
+     function uC(CC, DC, lC, AC, KC) {
+       if (null !== lC && LC(lC)) {
+         const {
+           rootName: CC,
+           rot: DC
+         } = oC.j[lC].meta;
+         if (aC.x[DC].some((CC => {
+             let [DC, lC, oC] = CC;
+             return DC === AC[0] && lC === AC[1] && oC === AC[2]
+           }))) return {
+           root: CC,
+           rot: DC
+         }
+       }
+       const [vC, bC] = aC.l[KC], cC = CC(DC[0] - vC, DC[1], DC[2] - bC);
+       return {
+ ... (3 more added lines; see GitHub link above)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L189` → after: `L4097`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R4097) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L4097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/137.js#L4097) · [Before (L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/137.js#L189)

```diff
-   5970: (WW, iW, OW) => {
+   40283: (CC, DC, lC) => {
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L191-L193` → after: `L4099-L4100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R4099) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L4099-L4100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/137.js#L4099-L4100) · [Before (L191-L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/137.js#L191-L193)

```diff
-       A: () => tW,
-       D: () => xW,
-       e: () => LW,
+       b: () => iC,
+       f: () => EC,
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L195-L196` → after: `L4102-L4103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R4102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L4102-L4103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/137.js#L4102-L4103) · [Before (L195-L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/137.js#L195-L196)

```diff
-       l: () => mW,
-       o: () => bW,
+       k: () => uC,
+       n: () => QC,
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L199-L200` → after: `L4106-L4108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R4106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L4106-L4108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/137.js#L4106-L4108) · [Before (L199-L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/137.js#L199-L200)

```diff
-       v: () => NW,
-       x: () => wW
+       u: () => jC,
+       x: () => SC,
+       z: () => hC
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L202` → after: `L4110-L4316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R4110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L4110-L4316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/137.js#L4110-L4316) · [Before (L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/137.js#L202)

```diff
-     const mW = 5;
+     var oC = lC(7668),
+       aC = lC(39108),
+       PC = lC(10709);
+     const AC = (0, PC.m)("Water"),
+       KC = (0, PC.m)("Lava"),
+       LC = (0, PC.m)("Air"),
+       vC = {
+         physicsState: {
+           type: oC.k.CAR,
+           tier: oC.g.KART
+         },
+         validBlockIds: "solidBlocks",
+         meshSize: 4,
+         placeSound: null
+       },
+       bC = {
+ ... (191 more added lines; see GitHub link above)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L205` → after: `L4319-L4321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R4319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L4319-L4321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/137.js#L4319-L4321) · [Before (L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/137.js#L205)

```diff
-       return WW === mW
+       for (const DC of aC.c)
+         if (cC[DC].meshItemName === CC) return DC;
+       return null
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L208-L209` → after: `L4324-L4330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R4324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L4324-L4330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/137.js#L4324-L4330) · [Before (L208-L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/137.js#L208-L209)

```diff
-     function NW(WW) {
-       return [...WW.features]
+     function QC(CC, DC) {
+       const lC = CC.validBlockIds;
+       if (Array.isArray(lC)) return lC.includes(DC);
+       if (DC === LC) return !1;
+       if ("solidBlocks" === lC) return !0 !== PC.j[DC].Bk;
+       if ("solidBlocksOrFluid" === lC) return !0;
+       throw new Error(`Unsupported validBlockIds for ${DC}: ${JSON.stringify(lC)}`)
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L211-L213` → after: `L4332-L4452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R4332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L4332-L4452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/137.js#L4332-L4452) · [Before (L211-L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/137.js#L211-L213)

```diff
-     const PW = 262144,
-       LW = 256,
-       cW = 256;
+     const rC = {
+         meshAttachment: {
+           size: .12,
+           offset: [0, 1.8, -.24],
+           rotation: [0, 0, 0]
+         }
+       },
+       yC = {
+         "Yellow Balloon": {
+           ...rC,
+           physicsState: {
+             type: oC.k.BALLOON,
+             tier: oC.c.YELLOW
+           }
+         },
+         "White Balloon": {
+ ... (105 more added lines; see GitHub link above)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L216-L237` → after: `L4455-L4484`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R4455) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L4455-L4484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/137.js#L4455-L4484) · [Before (L216-L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/137.js#L216-L237)

```diff
-       if ("object" !== typeof WW || null === WW || Array.isArray(WW)) return "The pack has no files.";
-       const iW = [];
-       for (const [OW, mW] of Object.entries(WW)) {
-         if ("string" !== typeof mW) return `${OW} isn't text.`;
-         iW.push({
-           path: OW,
-           source: mW
-         })
-       }
-       return iW.sort(((WW, iW) => ZW(WW.path, iW.path))),
-         function(WW) {
-           if (0 === WW.length) return "The pack has no .wgsl files.";
-           if (WW.length > LW) return `The pack has more than ${LW} .wgsl files.`;
-           const iW = new Set;
-           for (const {
-               path: OW
- ... (6 more removed lines; see GitHub link above)
+       var DC;
+       return null === CC || void 0 === CC ? null : null !== (DC = yC[CC]) && void 0 !== DC ? DC : null
+     }
+     const XC = {
+         meshAttachment: {
+           size: 3,
+           offset: [0, .72, .3],
+           rotation: [-Math.PI / 2, Math.PI, Math.PI]
+         }
+       },
+       RC = {
+         "Wood Hang Glider": {
+           ...XC,
+           physicsState: {
+             type: oC.k.GLIDER,
+             tier: oC.i.WOOD
+ ... (14 more added lines; see GitHub link above)
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L239-L240` → after: `L4486-L4498`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R4486) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L4486-L4498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/137.js#L4486-L4498) · [Before (L239-L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/137.js#L239-L240)

```diff
-           return xW(WW) > PW ? `The pack's .wgsl files are over ${PW/1024} KB in total.` : null
-         }(iW) ?? iW
+         },
+         "Diamond Hang Glider": {
+           ...XC,
+           physicsState: {
+             type: oC.k.GLIDER,
+             tier: oC.i.DIAMOND
+           }
+         }
+       };
+ 
+     function EC(CC) {
+       var DC;
+       return null === CC || void 0 === CC ? null : null !== (DC = RC[CC]) && void 0 !== DC ? DC : null
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L244-L246` → after: `L4504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R4504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L4504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/137.js#L4504) · [Before (L244-L246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/137.js#L244-L246)

```diff
-       const iW = {};
-       for (const OW of WW) iW[OW.path] = OW.source;
-       return iW
+       return xC.has(CC)
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L249-L250` → after: `L4507-L4508`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R4507) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L4507-L4508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/137.js#L4507-L4508) · [Before (L249-L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/137.js#L249-L250)

```diff
-     function ZW(WW, iW) {
-       return WW < iW ? -1 : WW > iW ? 1 : 0
+     function uC(CC) {
+       return nC.has(CC)
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L254-L260` → after: `L4512-L4514`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R4512) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L4512-L4514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/137.js#L4512-L4514) · [Before (L254-L260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/137.js#L254-L260)

```diff
-       const iW = new TextEncoder;
-       let OW = 0;
-       for (const {
-           source: mW
-         }
-         of WW) OW += iW.encode(mW).byteLength;
-       return OW
+       return CC === oC.k.DEFAULT || function(CC) {
+         return xC.has(CC) || nC.has(CC)
+       }(CC)
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L264-L267` → after: `L4518`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R4518) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L4518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/137.js#L4518) · [Before (L264-L267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/137.js#L264-L267)

```diff
-       if (!WW.toLowerCase().endsWith(".wgsl")) return `${WW} isn't a .wgsl file.`;
-       if (WW.length > cW) return `A file path is over ${cW} characters.`;
-       if (WW.includes("\\") || /[\u0000-\u001f]/.test(WW)) return `${WW} isn't a valid file path.`;
-       return WW.split("/").some((WW => "" === WW || "." === WW || ".." === WW)) ? `${WW} isn't a valid file path.` : null
+       return !jC(CC) && CC !== oC.k.SLEEPING
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L269` → after: `L4520-L4563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R4520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L4520-L4563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/137.js#L4520-L4563) · [Before (L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/137.js#L269)

```diff
-     const AW = /^(.*)\[rot\[([1-4])$/;
+   },
+   7668: (CC, DC, lC) => {
+     lC.d(DC, {
+       c: () => AC,
+       d: () => aC,
+       g: () => LC,
+       i: () => PC,
+       j: () => vC,
+       k: () => oC,
+       l: () => KC
+     });
+     let oC = function(CC) {
+         return CC[CC.DEFAULT = 0] = "DEFAULT", CC[CC.BOAT = 1] = "BOAT", CC[CC.GLIDER = 2] = "GLIDER", CC[CC.BALLOON = 3] = "BALLOON", CC[CC.SLEEPING = 4] = "SLEEPING", CC[CC.RIDING_MOB = 5] = "RIDING_MOB", CC[CC.CAR = 6] = "CAR", CC[CC.HOVERCRAFT = 7] = "HOVERCRAFT", CC
+       }({}),
+       aC = function(CC) {
+         return CC[CC.WOOD = 0] = "WOOD", CC[CC.OBSIDIAN = 1] = "OBSIDIAN", CC[CC.SPEED = 2] = "SPEED", CC
+ ... (28 more added lines; see GitHub link above)
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L271-L367` → after: `L4565-L4572`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R4565) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L4565-L4572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/137.js#L4565-L4572) · [Before (L271-L367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/137.js#L271-L367)

```diff
-     function bW(WW, iW) {
-       let OW = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new Map;
-       const mW = new Map;
-       iW.forEach(((WW, iW) => {
-         let {
-           numAnimStates: OW,
-           animStartIdx: EW
-         } = WW;
-         for (let NW = 1; NW < OW; NW++) mW.set(EW + NW - 1, iW)
-       }));
-       const EW = Object.entries(WW),
-         NW = new Map;
-       for (const [bW, jW] of EW) {
-         const WW = AW.exec(bW);
-         "1" === WW?.[2] && NW.set(WW[1], jW + 1)
-       }
- ... (81 more removed lines; see GitHub link above)
+     function AC(CC) {
+       const DC = CC.indexOf("|");
+       return -1 === DC ? {
+         item: CC,
+         clientPredictedThrower: null
+       } : {
+         item: CC.slice(0, DC),
+         clientPredictedThrower: CC.slice(DC + 1)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/138.js` (1yqdn.8419f1e1 → u1vbvt.471173eb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/138.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad)

#### 1. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/138.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/138.js#L2)

```diff
- export const ids = [138, 139, 159];
+ export const ids = [138];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/138.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/138.js#L4)

```diff
-   5961: (WW, iW, OW) => {
+   7675: (CC, DC, lC) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L6-L8` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/138.js#L6) · [Before (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/138.js#L6-L8)

```diff
-       b: () => mW.l,
-       c: () => EW,
-       g: () => mW.r
+       d: () => oC
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L29-L40` → after: `L9-L47`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L9-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/138.js#L9-L47) · [Before (L29-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/138.js#L29-L40)

```diff
-       status: "none"
-     };
-     class cW {
-       constructor() {
-         this.stored = null, this.compiling = null, this.pagePack = null, this.resolved = null
-       }
-       preload() {
-         if (null === this.stored) {
-           if ((0, NW.g)(mW.featureFlags.settings.canUseShaderPacks)) return this.stored = Promise.resolve(null), wW().then((WW => {
-             WW && EW.i.removeItem(NW.b)
-           })), this.stored;
-           this.prefetchHint() && this.compiler().catch((() => {})), this.stored = this.readStored()
+       canChange: !0,
+       blockReach: 6,
+       ezBridging: !0,
+       ezBridgingGrowMs: null,
+       ezTowering: !0,
+       ezToweringGrowMs: null,
+       speedMultiplier: 1,
+       crouchingSpeed: 2,
+       walkingSpeed: 4,
+       runningSpeed: 7,
+       jumpAmount: 8,
+       airJumpCount: 0,
+       jumpHoldThrust: null,
+       bunnyhopMaxMultiplier: 1.3,
+       music: null,
+       musicVolumeLevel: .6,
+ ... (23 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L42-L313` → after: `L49-L174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR49) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L49-L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/138.js#L49-L174) · [Before (L42-L313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/138.js#L42-L313)

```diff
-         return this.stored
-       }
-       prefetchHint() {
-         return (0, NW.c)(mW.featureFlags.settings.canUseShaderPacks)
-       }
-       async loadActive() {
-         const WW = await this.load();
-         return "active" === WW.status ? WW.pack : null
-       }
-       load() {
-         return this.pagePack ??= this.read().catch((WW => (console.error("Failed to load the shader pack", WW), LW))).then((WW => (this.resolved ??= WW, WW))), this.pagePack
-       }
-       hasNone() {
-         var WW;
-         return "none" === (null === (WW = this.resolved) || void 0 === WW ? void 0 : WW.status)
-       }
- ... (256 more removed lines; see GitHub link above)
+       },
+       canCustomiseChar: !0,
+       defaultBlock: "Block of Gold",
+       cantChangeError: "You cannot modify this block",
+       cantBreakError: null,
+       cantBuildError: null,
+       touchscreenActionButton: null,
+       strictFluidBuckets: !0,
+       preserveProtectedFluidSources: !1,
+       fillBrokenBlocksWithWater: !1,
+       fluidFlow: !1,
+       canUseZoomKey: !0,
+       canAltAction: !0,
+       canSeeNametagsThroughWalls: !0,
+       showBasicMovementControls: !0,
+       survivalOnboarding: null,
+ ... (110 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/139.js` (1yqdn.8419f1e1 → u1vbvt.471173eb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/139.js` (21 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226)

#### 1. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/139.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/139.js#L2)

```diff
- export const ids = [139, 159];
+ export const ids = [139, 720];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/139.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/139.js#L4)

```diff
-   7637: (WW, iW, OW) => {
+   38382: (CC, DC, lC) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L6-L7` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/139.js#L6) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/139.js#L6-L7)

```diff
-       loadShaderPackTextures: () => PW,
-       shaderPackTextures: () => LW
+       default: () => eD
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L9-L11` → after: `L8-L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L8-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/139.js#L8-L40) · [Before (L9-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/139.js#L9-L11)

```diff
-     var mW = OW(5970);
-     let EW = null,
-       NW = null;
+     var oC = lC(368),
+       aC = lC(5039),
+       PC = lC(5103),
+       AC = lC(5081),
+       KC = lC(5075),
+       LC = lC(1312),
+       vC = lC(46),
+       bC = lC(2004),
+       cC = lC(1621),
+       hC = lC(1700),
+       kC = lC(1214),
+       QC = lC.n(kC),
+       rC = lC(1929),
+       yC = lC(81),
+       iC = lC(100),
+       XC = lC(3466),
+ ... (17 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L13-L21` → after: `L42-L245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R42) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L42-L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/139.js#L42-L245) · [Before (L13-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/139.js#L13-L21)

```diff
-     function PW() {
-       return NW ??= Promise.all([OW.e(85), OW.e(126)]).then((() => OW(42015))).then((WW => {
-         let {
-           FORMER_BLOCK_IMAGE_NAMES: iW,
-           textureNameToIndex: OW,
-           textureAnimationData: NW
-         } = WW;
-         return EW ??= (0, mW.o)(OW, NW, iW), EW
-       })), NW
+     function qC(CC) {
+       var DC;
+       let {
+         eventName: lC
+       } = CC;
+       const {
+         t: oC
+       } = (0, LC.E)(), aC = BC.d[lC], [PC, AC] = (0, yC.useState)((() => Date.now() >= aC.endsAt.getTime())), [KC, vC] = (0, yC.useState)("overall"), bC = function(CC, DC) {
+         const {
+           userContext: lC,
+           isUserContextUpdating: oC
+         } = (0, xC.b)(), aC = `${CC}:${DC}`, [PC, AC] = (0, yC.useState)({
+           requestKey: aC,
+           leaderboard: {
+             status: "loading"
+           }
+ ... (188 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L24-L26` → after: `L248-L292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L248-L292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/139.js#L248-L292) · [Before (L24-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/139.js#L24-L26)

```diff
-     function LW() {
-       if (null === EW) throw new Error("Shader pack textures read before loadShaderPackTextures");
-       return EW
+     function tC(CC) {
+       let {
+         event: DC,
+         progress: lC
+       } = CC;
+       const {
+         t: oC
+       } = (0, LC.E)(), aC = null !== lC && DC.prizeGoals.some(((CC, DC) => lC[DC] >= CC.target));
+       return (0, MC.jsxs)("div", {
+         className: "GameEventPanelGoals",
+         children: [(0, MC.jsx)("div", {
+           className: "GameEventPanelGoalsHeading",
+           children: oC(aC ? "gameEvents:prizeEarned" : "gameEvents:goalsHeading")
+         }), (0, MC.jsx)("div", {
+           className: "GameEventPanelGoalRow",
+           children: DC.prizeGoals.map(((CC, DC) => {
+ ... (29 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L28-L42` → after: `L294-L298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L294-L298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/139.js#L294-L298) · [Before (L28-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/139.js#L28-L42)

```diff
-   },
-   5970: (WW, iW, OW) => {
-     OW.d(iW, {
-       A: () => tW,
-       D: () => xW,
-       e: () => LW,
-       i: () => PW,
-       l: () => mW,
-       o: () => bW,
-       p: () => ZW,
-       r: () => EW,
-       v: () => NW,
-       x: () => wW
-     });
-     const mW = 5;
+     var FC = lC(1795),
+       JC = lC(1853),
+       OC = lC(1205),
+       VC = lC(861),
+       HC = lC(5018);
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L45` → after: `L301-L394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L301-L394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/139.js#L301-L394) · [Before (L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/139.js#L45)

```diff
-       return WW === mW
+       let {
+         gameNameWithVariation: DC
+       } = CC;
+       const lC = (0, FC.x)(DC),
+         [oC, aC] = (0, yC.useState)(null);
+       if ((0, yC.useEffect)((() => {
+           if (!lC) return;
+           let CC = !0;
+           return (0, JC.f)(lC).then((DC => {
+             CC && aC(DC)
+           })).catch((CC => {
+             console.error(`Failed to load the page copy for ${lC.name}`, CC)
+           })), () => {
+             CC = !1
+           }
+         }), [lC]), !lC || !oC || oC.name !== lC.name) return null;
+ ... (78 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L49` → after: `L421-L442`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R421) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L421-L442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/139.js#L421-L442) · [Before (L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/139.js#L49)

```diff
-       return [...WW.features]
+       let {
+         preview: DC,
+         isBroken: lC
+       } = CC;
+       const oC = null === DC ? null : (0, PC.h)(DC, "small"),
+         AC = (0, aC.h)(null !== oC && void 0 !== oC ? oC : PC.t);
+       return null === DC ? (0, MC.jsx)("div", {
+         className: QC()("FeaturedGamesPopupSlotThumbnail FeaturedGamesPopupSlotThumbnailEmpty", {
+           FeaturedGamesPopupSlotThumbnailBroken: lC
+         }),
+         children: (0, MC.jsx)(mC.b, {
+           name: lC ? "triangle-exclamation" : "star"
+         })
+       }) : (0, MC.jsx)("div", {
+         className: QC()("FeaturedGamesPopupSlotThumbnail", KC.j),
+         style: (0, KC.i)(AC),
+ ... (6 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L56-L80` → after: `L446-L551`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R446) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L446-L551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/139.js#L446-L551) · [Before (L56-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/139.js#L56-L80)

```diff
-       if ("object" !== typeof WW || null === WW || Array.isArray(WW)) return "The pack has no files.";
-       const iW = [];
-       for (const [OW, mW] of Object.entries(WW)) {
-         if ("string" !== typeof mW) return `${OW} isn't text.`;
-         iW.push({
-           path: OW,
-           source: mW
-         })
-       }
-       return iW.sort(((WW, iW) => ZW(WW.path, iW.path))),
-         function(WW) {
-           if (0 === WW.length) return "The pack has no .wgsl files.";
-           if (WW.length > LW) return `The pack has more than ${LW} .wgsl files.`;
-           const iW = new Set;
-           for (const {
-               path: OW
- ... (9 more removed lines; see GitHub link above)
+       let {
+         schematicId: DC,
+         gameName: lC
+       } = CC;
+       const {
+         userContext: aC
+       } = (0, xC.b)(), PC = (0, QD.c)(), [AC, KC] = (0, yC.useState)(null), [LC, vC] = (0, yC.useState)(null), [bC, cC] = (0, yC.useState)(!1), kC = (0, yC.useCallback)((() => {
+         vC(null), sC.e.getFeaturedGames(aC).then((CC => {
+           PC.current && KC(CC.slots)
+         })).catch((CC => {
+           console.error("Failed to get featured games", CC), PC.current && vC("Failed to load featured games")
+         }))
+       }), [aC, PC]);
+       (0, yC.useEffect)((() => {
+         kC()
+       }), [kC]);
+ ... (90 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L84-L86` → after: `L560-L582`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R560) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L560-L582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/139.js#L560-L582) · [Before (L84-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/139.js#L84-L86)

```diff
-       const iW = {};
-       for (const OW of WW) iW[OW.path] = OW.source;
-       return iW
+       let {
+         customLobbies: DC,
+         favouriteLobbies: lC,
+         toggleLikeLobby: oC,
+         showReport: aC
+       } = CC;
+       const [PC, AC] = (0, yC.useState)(ED);
+       return (0, yC.useEffect)((() => {
+         if (PC >= DC.length) return;
+         let CC = !0;
+         return (0, RD.f)().then((() => {
+           CC && AC(PC + xD)
+         })), () => {
+           CC = !1
+         }
+       }), [PC, DC.length]), (0, MC.jsx)(MC.Fragment, {
+ ... (7 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L90` → after: `L614-L631`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L614-L631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/139.js#L614-L631) · [Before (L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/139.js#L90)

```diff
-       return WW < iW ? -1 : WW > iW ? 1 : 0
+       const lC = cD.f[CC.schematicId];
+       return {
+         listedVariations: [],
+         backgroundImage: (0, PC.h)(CC, "large"),
+         badges: [],
+         category: CC.gameCategory,
+         title: void 0 !== (null === lC || void 0 === lC ? void 0 : lC.title) ? DC(lC.title) : CC.name,
+         variationTitle: null,
+         description: void 0 !== (null === lC || void 0 === lC ? void 0 : lC.description) ? DC(lC.description) : CC.description,
+         ownerSocialPreviewWithoutLocation: "owner" in CC ? CC.owner : null,
+         ccu: CC.ccu,
+         favourites: CC.favourites,
+         isFavourite: null,
+         useRejoinLastLobbyButton: "persistWorld" in CC ? CC.persistWorld : null,
+         showWorldsInsteadOfCustomLobbies: !1,
+         canCreateCustomLobbies: !0,
+ ... (2 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L94-L97` → after: `L635-L639`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R635) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L635-L639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/139.js#L635-L639) · [Before (L94-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/139.js#L94-L97)

```diff
-       const iW = new TextEncoder;
-       let OW = 0;
-       for (const {
-           source: mW
+       var DC, lC, oC;
+       return null !== (DC = null !== (lC = (0, ZD.n)() ? function(CC) {
+         for (const [DC, lC] of Object.entries(UD)) {
+           const oC = [DC, ...lC.map((CC => (0, PD.Xb)(DC, CC)))];
+           if (oC.includes(CC)) return oC
```
