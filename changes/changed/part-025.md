# Changed — Bundle Modifications Report (Part 025 / 106)

- **Updated at**: `2026-12-18T01:11 JST`
- **Part**: `25 / 106` (**317** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 024](part-024.md) · [Part 026 →](part-026.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/130.js` (kqlyxh.90a31328 → kq0h7.48001e13 · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/130.js` (86 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66)

#### 30. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L258-L260` → after: `L495-L502`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R495) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L495-L502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/130.js#L495-L502) · [Before (L258-L260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/130.js#L258-L260)

```diff
- 
-     function KI(II) {
-       return ZI(II.width, xI)
+     async function kO(OO, DO, MO, TO) {
+       return await IO(MO, (() => (0, HO.g)(OO, {
+         schematicId: DO.schematicId,
+         sku: DO.sku,
+         decision: MO,
+         reason: TO,
+         expectedVersion: DO.version
+       })))
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L262-L266` → after: `L504-L521`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L504-L521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/130.js#L504-L521) · [Before (L262-L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/130.js#L262-L266)

```diff
- 
-     function yI(II, JI) {
-       var iI;
-       const pI = null !== (iI = II.applyTo) && void 0 !== iI ? iI : "both";
-       return "both" === pI || pI === JI
+     async function aO(OO) {
+       var DO, MO;
+       const SO = await TO.NotificationProvider.showInputPopup({
+         title: "creatorMonetise:rejectTitle",
+         subtitle: "creatorMonetise:rejectLine",
+         textOpts: {
+           title: {
+             name: null !== (DO = null === (MO = OO.draft) || void 0 === MO ? void 0 : MO.name) && void 0 !== DO ? DO : OO.sku
+           }
+         },
+         maxLength: 500,
+         multiline: !0,
+         submitText: "creatorMonetise:reject",
+         secondaryButtonText: "general:cancel",
+         tone: "destructive",
+         disableExitButton: !0
+ ... (2 more added lines; see GitHub link above)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L345-L379` → after: `L527-L531`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R527) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L527-L531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/130.js#L527-L531) · [Before (L345-L379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/130.js#L345-L379)

```diff
-         width: BI,
-         height: IJ,
-         draw: II => {
-           const JI = [],
-             pI = {
-               x: rJ,
-               y: mJ,
-               width: pJ,
-               height: aI.height
-             };
-           if ((0, gI.y)(II, nI.backgroundColor, pI, wI), (0, DI.l)(GI, (BI - JJ) / 2 + DI.b.HORIZONTAL_PADDING / 2, mJ, aI.height, II, iI, JI), sI) {
-             const pI = mJ + aI.height,
-               rI = {
-                 x: rJ,
-                 y: pI,
-                 width: pJ,
- ... (19 more removed lines; see GitHub link above)
+         title: "creatorMonetise:stopTitle",
+         subtitle: `creatorMonetise:stopLine_${OO.kind}`,
+         textOpts: {
+           title: {
+             name: null !== (DO = null === (MO = OO.live) || void 0 === MO ? void 0 : MO.name) && void 0 !== DO ? DO : OO.sku
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L381-L427` → after: `L533-L536`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R533) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L533-L536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/130.js#L533-L536) · [Before (L381-L427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/130.js#L381-L427)

```diff
-           if (SI) {
-             const JI = [];
-             yI(SI, "nametag") && JI.push({
-               x: rJ,
-               y: mJ,
-               width: pJ,
-               height: aI.height + (sI ? OI.height : 0)
-             }), rI && yI(SI, "healthbar") && JI.push(rI), JI.length > 0 && function(II, JI, iI) {
-               const pI = KI(JI),
-                 rI = pI / 2,
-                 mI = II => II.width > 0 && II.height > 0,
-                 wI = iI.map((II => ({
-                   x: II.x + rI,
-                   y: II.y + rI,
-                   width: II.width - pI,
-                   height: II.height - pI
- ... (31 more removed lines; see GitHub link above)
+         },
+         confirmText: "creatorMonetise:stop",
+         cancelText: "creatorMonetise:keepSelling",
+         tone: "destructive"
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L431` → after: `L549`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R549) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/130.js#L549) · [Before (L431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/130.js#L431)

```diff
-   41649: (II, JI, iI) => {
+   9545: (OO, DO, MO) => {
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L433-L434` → after: `L551`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R551) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/130.js#L551) · [Before (L433-L434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/130.js#L433-L434)

```diff
-       b: () => wI,
-       d: () => ZI,
+       c: () => aO,
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L438-L440` → after: `L555-L559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R555) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L555-L559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/130.js#L555-L559) · [Before (L438-L440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/130.js#L438-L440)

```diff
-       l: () => KI,
-       n: () => kI,
-       o: () => PI
+       k: () => PO,
+       o: () => QO,
+       s: () => xO,
+       w: () => EO,
+       z: () => uO
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L442-L446` → after: `L561-L562`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R561) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L561-L562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/130.js#L561-L562) · [Before (L442-L446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/130.js#L442-L446)

```diff
-     var pI = iI(756),
-       rI = iI(453),
-       mI = iI(2858),
-       EI = iI(2849),
-       gI = iI(41658);
+     var TO = MO(9543),
+       SO = MO(9552);
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L448-L454` → after: `L564-L571`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R564) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L564-L571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/130.js#L564-L571) · [Before (L448-L454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/130.js#L448-L454)

```diff
-         DEFAULT_FONT_SIZE: 47,
-         DEFAULT_SUBTITLE_FONT_SIZE: 30,
-         HORIZONTAL_PADDING: 30,
-         VERTICAL_PADDING: 22,
-         TEXT_SHADOW_WIDTH: 2,
-         LINE_SPACING: 8,
-         EFFECT_ICON_SIZE: 70
+         nameMax: TO.k,
+         descriptionMax: TO.d,
+         productMin: TO.n.product.min.toLocaleString(),
+         productMax: TO.n.product.max.toLocaleString(),
+         membershipMin: TO.n.membership.min,
+         membershipMax: TO.n.membership.max,
+         skusMax: TO.j,
+         pendingMax: TO.g
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L456` → after: `L573-L576`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R573) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L573-L576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/130.js#L573-L576) · [Before (L456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/130.js#L456)

```diff
-       MI = 41;
+       IO = {
+         product: "Gold Coin",
+         membership: "Gold Trophy"
+       };
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L459` → after: `L579-L585`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R579) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L579-L585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/130.js#L579-L585) · [Before (L459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/130.js#L459)

```diff
-       return (0, mI.r)(II.size, II.face)
+       return {
+         sku: "",
+         name: "",
+         description: "",
+         icon: IO[OO],
+         price: String(TO.n[OO].min)
+       }
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L463-L468` → after: `L589-L590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R589) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L589-L590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/130.js#L589-L590) · [Before (L463-L468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/130.js#L463-L468)

```diff
-       return "object" === typeof II && null !== II
-     }
- 
-     function kI(II, JI) {
-       const iI = "number" === typeof II ? II : "string" === typeof II ? Number(II.replace("px", "")) : NaN;
-       return Number.isFinite(iI) && iI > 0 ? iI : JI
+       var DO;
+       return null !== (DO = OO.draft) && void 0 !== DO ? DO : OO.live
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L472` → after: `L594-L604`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R594) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L594-L604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/130.js#L594-L604) · [Before (L472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/130.js#L472)

```diff
-       return xI(II) ? II : void 0
+       const DO = kO(OO);
+       return null === DO ? {
+         ...uO(OO.kind),
+         sku: OO.sku
+       } : {
+         sku: OO.sku,
+         name: DO.name,
+         description: DO.description,
+         icon: DO.icon,
+         price: String(DO.price)
+       }
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L476-L477` → after: `L608`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/130.js#L608) · [Before (L476-L477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/130.js#L476-L477)

```diff
-       const JI = "number" === typeof II ? pI.x[II] : II;
-       return "string" === typeof JI && Object.hasOwn(pI.l, JI) ? pI.l[JI] : void 0
+       return OO.toLowerCase().replace(/[^a-z0-9]+/g, "_").replace(/^_+|_+$/g, "").slice(0, TO.o).replace(/_+$/, "")
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L480-L481` → after: `L611-L613`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R611) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L611-L613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/130.js#L611-L613) · [Before (L480-L481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/130.js#L480-L481)

```diff
-     function DI(II, JI) {
-       return "string" === typeof II ? II : xI(II) ? "string" === typeof II.translationKey ? JI.translate(II.translationKey, II.params).map((II => "string" === typeof II ? II : II.icon)).join("") : "string" === typeof II.entityName ? JI.shownPlayerName(II.entityName) : "" : void 0 … [truncated]
+     function LO(OO) {
+       const DO = OO.replace(/\s/g, "");
+       return /^\d+$|^\d{1,3}([,.']\d{3})+$/.test(DO) ? Number(DO.replace(/[,.']/g, "")) : NaN
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L484-L553` → after: `L616-L621`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R616) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L616-L621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/130.js#L616-L621) · [Before (L484-L553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/130.js#L484-L553)

```diff
-     function LI(II, JI, iI, pI) {
-       if (!Array.isArray(II)) return [];
-       const EI = [];
-       for (const XI of II) {
-         var gI, MI, uI, PI, LI;
-         if (xI(XI) && "chatTag" in XI) {
-           EI.push({
-             kind: "rank",
-             rank: XI
-           });
-           continue
-         }
-         if (xI(XI) && "icon" in XI && !("mainRGB" in XI)) {
-           const II = eI(XI.style);
-           EI.push({
-             kind: "icon",
- ... (54 more removed lines; see GitHub link above)
+     function gO(OO) {
+       return {
+         name: OO.name.trim(),
+         description: OO.description.trim(),
+         icon: OO.icon,
+         price: LO(OO.price)
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L558-L559` → after: `L625-L634`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R625) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L625-L634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/130.js#L625-L634) · [Before (L558-L559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/130.js#L558-L559)

```diff
-     function XI(II) {
-       return void 0 !== II && "rank" !== II.kind
+     function zO(OO, DO, MO) {
+       const HO = {};
+       null !== MO && ((0, TO.r)(DO.sku) ? MO.some((OO => OO.sku === DO.sku)) && (HO.sku = "creatorMonetise:skuTaken") : HO.sku = "" === DO.sku ? "creatorMonetise:skuMissing" : "creatorMonetise:skuFormat");
+       const IO = DO.name.trim();
+       "" === IO ? HO.name = "creatorMonetise:nameMissing" : IO.length > TO.k && (HO.name = "creatorMonetise:nameTooLong"), DO.description.trim().length > TO.d && (HO.description = "creatorMonetise:descriptionTooLong");
+       const {
+         min: uO,
+         max: kO
+       } = TO.n[OO], aO = LO(DO.price);
+       return aO >= uO && aO <= kO || (HO.price = `creatorMonetise:priceRange_${OO}`), (0, SO.j)(DO.icon) || (HO.icon = "creatorMonetise:iconMissing"), HO
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L563-L565` → after: `L638-L641`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R638) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L638-L641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/130.js#L638-L641) · [Before (L563-L565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/130.js#L563-L565)

```diff
-       const iI = XI(II),
-         pI = XI(JI);
-       return void 0 === II && !pI || !iI && void 0 === JI ? 0 : iI !== pI ? .5 * wI.HORIZONTAL_PADDING : 0
+       const MO = OO && kO(OO);
+       if (!MO) return !1;
+       const TO = gO(DO);
+       return TO.name === MO.name && TO.description === MO.description && TO.icon === MO.icon && TO.price === MO.price
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L569-L576` → after: `L645-L655`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L645-L655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/130.js#L645-L655) · [Before (L569-L576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/130.js#L569-L576)

```diff
-       return "bar" === II.kind ? II.height : "rank" === II.kind ? wI.DEFAULT_FONT_SIZE : II.size
-     }
- 
-     function hI(II, JI, iI) {
-       return "icon" === II.kind ? II.size : "bar" === II.kind ? II.width : "rank" === II.kind ? II.rank.icon === pI.p ? EI.b + wI.HORIZONTAL_PADDING : function(II, JI) {
-         const iI = JI.rankIcon(II.rank.icon);
-         return iI ? MI * (iI.width / iI.height) : MI
-       }(II, iI) + wI.HORIZONTAL_PADDING : (iI.glyphsShown(II.text), JI.font = uI(II), JI.measureText(II.text).width)
+       switch (OO.outcome) {
+         case "conflict":
+           return "creatorMonetise:saveConflict";
+         case "limit":
+           return `creatorMonetise:limit_${OO.limit}`;
+         case "notAllowed":
+           return "creatorMonetise:saveNotAllowed";
+         case "failed":
+           return "creatorMonetise:saveFailed"
+       }
+       return console.warn("Unknown creator product write outcome", OO), "creatorMonetise:saveFailed"
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L579-L594` → after: `L658-L675`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R658) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L658-L675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/130.js#L658-L675) · [Before (L579-L594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/130.js#L579-L594)

```diff
-     function ZI(II, JI, iI) {
-       if (0 === II.length) return {
-         width: 0,
-         height: 0,
-         sizes: []
-       };
-       let pI = 0;
-       for (const EI of II) pI = Math.max(pI, qI(EI));
-       const rI = [];
-       let mI = HI(void 0, II[0]);
-       for (let EI = 0; EI < II.length; EI++) {
-         const pI = mI;
-         mI += hI(II[EI], JI, iI), mI += HI(II[EI], II[EI + 1]), rI.push({
-           x: pI,
-           width: mI - pI
-         })
+     function xO(OO, DO) {
+       if ("invalid" === OO.outcome) switch (OO.problem) {
+         case "name":
+         case "description":
+         case "price":
+         case "icon":
+         case "sku":
+           return {
+             field: OO.problem, key: `creatorMonetise:invalid_${OO.problem}`
+           };
+         case "membershipPrice":
+           return {
+             field: "price", key: "creatorMonetise:membershipPriceLocked"
+           };
+         case "kindChange":
+           return {
+ ... (2 more added lines; see GitHub link above)
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L596-L599` → after: `L677-L682`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R677) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L677-L682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/130.js#L677-L682) · [Before (L596-L599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/130.js#L596-L599)

```diff
-       return {
-         width: mI,
-         height: pI + wI.VERTICAL_PADDING,
-         sizes: rI
+       return "conflict" === OO.outcome && DO ? {
+         field: "sku",
+         key: "creatorMonetise:skuTaken"
+       } : {
+         field: null,
+         key: PO(OO)
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L603-L608` → after: `L693-L694`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R693) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L693-L694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/130.js#L693-L694) · [Before (L603-L608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/130.js#L603-L608)

```diff
-     function KI(II, JI, iI, pI, rI, mI, EI) {
-       JI += HI(void 0, II[0]);
-       for (let gI = 0; gI < II.length; gI++) {
-         const wI = yI(II[gI], JI, iI, pI, rI, mI, EI);
-         JI += 0 === wI ? 0 : wI + HI(II[gI], II[gI + 1])
-       }
+     function SO(OO, DO) {
+       return OO.some((OO => OO.sku === DO.sku)) ? OO.map((OO => OO.sku === DO.sku ? DO : OO)) : [...OO, DO]
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L611-L673` → after: `L697-L698`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R697) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L697-L698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/130.js#L697-L698) · [Before (L611-L673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/130.js#L611-L673)

```diff
-     function yI(II, JI, iI, rI, xI, kI, eI, PI) {
-       var DI;
-       if ("icon" === II.kind) {
-         var LI;
-         const pI = iI + wI.VERTICAL_PADDING / 2,
-           rI = null !== (LI = II.opacity) && void 0 !== LI ? LI : 1,
-           mI = (0, gI.h)(II.icon);
-         var XI;
-         if (mI) return nI(mI, JI, pI, II.size, null !== (XI = II.colour) && void 0 !== XI ? XI : "white", rI, xI), II.size;
-         if ((0, gI.p)(II.icon, kI.isItemName)) {
-           const iI = kI.rankIcon(II.icon);
-           var HI;
-           if (iI) nI(iI, JI, pI, II.size, null !== (HI = II.colour) && void 0 !== HI ? HI : "white", rI, xI);
-           return II.size
-         }
-         const EI = kI.iconImage(II.icon);
- ... (47 more removed lines; see GitHub link above)
+     function HO(OO) {
+       return OO.reduce(((OO, DO) => OO + DO.products.filter(TO.c).length), 0)
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L677-L686` → after: `L711-L712`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R711) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L711-L712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/130.js#L711-L712) · [Before (L677-L686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/130.js#L677-L686)

```diff
-       for (const {
-           image: iI,
-           x: pI,
-           y: rI,
-           size: EI,
-           opacity: gI
-         }
-         of II) JI.imageSmoothingEnabled = !1, (0, mI.I)(JI, gI, (() => {
-         JI.drawImage(iI, pI, rI, EI, EI)
-       }))
+       const MO = [];
+       return "disabled" === OO.status ? MO.push(OO.disabledByDeveloper ? "disabledByDeveloper" : "disabled") : ("rejected" === OO.status || "pendingReview" === OO.status && !DO) && MO.push(OO.status), null === OO.draft || null === OO.live || DO || MO.push("editPending"), MO
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L689-L693` → after: `L715-L716`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R715) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L715-L716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/130.js#L715-L716) · [Before (L689-L693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/130.js#L689-L693)

```diff
-     function nI(II, JI, iI, pI, rI, EI, gI) {
-       const wI = pI / Math.max(II.width, II.height);
-       (0, mI.I)(gI, EI, (() => {
-         CI(gI, new Path2D(II.path), JI + (pI - II.width * wI) / 2, iI + (pI - II.height * wI) / 2, wI, rI, "black")
-       }))
+     function HO(OO) {
+       return "approved" === OO.status || "disabled" === OO.status
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L696-L700` → after: `L719-L720`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R719) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L719-L720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/130.js#L719-L720) · [Before (L696-L700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/130.js#L696-L700)

```diff
-     function CI(II, JI, iI, pI, rI, mI, EI) {
-       const gI = wI.TEXT_SHADOW_WIDTH;
-       for (const wI of [-1, 1])
-         for (const mI of [-1, 1]) FI(II, JI, iI + gI * wI, pI + gI * mI, rI, EI);
-       FI(II, JI, iI, pI, rI, mI)
+     function IO(OO, DO) {
+       return (0, TO.c)(OO) || DO && HO(OO)
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L703-L704` → after: `L729-L734`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R729) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L729-L734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/130.js#L729-L734) · [Before (L703-L704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/130.js#L703-L704)

```diff
-     function FI(II, JI, iI, pI, rI, mI) {
-       II.save(), II.translate(iI, pI), II.scale(rI, rI), II.fillStyle = mI, II.fill(JI), II.restore()
+     function kO(OO) {
+       return [...OO].sort(((OO, DO) => {
+         const MO = (0, TO.c)(OO) ? 0 : 1,
+           SO = (0, TO.c)(DO) ? 0 : 1;
+         return uO[OO.status] - uO[DO.status] || MO - SO
+       }))
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L707` → after: `L737`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R737) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/130.js#L737) · [Before (L707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/130.js#L707)

```diff
-   41732: (II, JI, iI) => {
+   9533: (OO, DO, MO) => {
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L711-L717` → after: `L742-L745`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R742) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L742-L745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/130.js#L742-L745) · [Before (L711-L717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/130.js#L711-L717)

```diff
-       h: () => lI,
-       l: () => zI,
-       p: () => BI,
-       q: () => IJ,
-       s: () => uJ,
-       w: () => vI,
-       x: () => QI
+       j: () => aO,
+       k: () => kO,
+       n: () => zO,
+       q: () => EO
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L719-L740` → after: `L747-L753`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R747) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L747-L753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/130.js#L747-L753) · [Before (L719-L740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/130.js#L719-L740)

```diff
-     var pI = iI(7895),
-       rI = iI(41777),
-       mI = iI(39084),
-       EI = iI(6334),
-       gI = iI(6327),
-       wI = iI(1923),
-       MI = iI(41645),
-       uI = iI(114),
-       xI = iI(1622),
-       kI = iI(41669),
-       eI = iI(41741),
-       PI = iI(468),
-       DI = iI(41748);
-     const LI = "Jetbrains Mono",
-       XI = "U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2190-2193,U+2212,U+2215,U+2248,U+26A1,U+2713,U+FEFF,U+FFFD",
-       HI = "U+0100-0130,U+0132-0151,U+0154-017F,U+018F-0190,U+0192,U+019B,U+01A0-01A1,U+01AF-01B0,U+01CD-01CE,U+01D0,U+01D2,U+01D4,U+01D6,U+01D8,U+01DA,U+01DC,U+01E6-01E7,U+01EA-01EB,U+01F4-01F5,U+01FC-01FF,U+0218-021B,U+0232-0233,U+0237,U+0259,U+02B9-02BA,U+02C7,U+02C9,U+02D8-02 … [truncated]
- ... (6 more removed lines; see GitHub link above)
+     var TO = MO(63),
+       SO = MO(1989),
+       HO = MO(1410),
+       IO = MO(9398),
+       uO = MO(9539);
+     async function kO(OO, DO) {
+       return await SO.d.makeSocialApiRequest("/social/creator-products/upsert", OO, DO)
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L742-L751` → after: `L755-L756`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R755) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L755-L756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/130.js#L755-L756) · [Before (L742-L751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/130.js#L742-L751)

```diff
-     const hI = {
-         latin: qI(XI),
-         rest: qI(HI)
-       },
-       ZI = new RegExp(`[${hI.rest.map((II=>{let[JI,iI]=II;return`\\u{${JI.toString(16)}}-\\u{${iI.toString(16)}}`})).join("")}]`, "u");
- 
-     function KI(II) {
-       return JI => {
-         console.warn(`[bloxd-wasm-client] the text font's ${II} file did not load`, JI)
-       }
+     async function aO(OO, DO) {
+       return await SO.d.makeSocialApiRequest("/social/creator-products/set-enabled", OO, DO)
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L753-L796` → after: `L758-L759`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R758) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L758-L759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/130.js#L758-L759) · [Before (L753-L796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/130.js#L753-L796)

```diff
-     const yI = ["latin", "rest"];
-     const cI = new Set,
-       nI = new Set;
-     let CI = !1;
-     var FI = iI(41764),
-       NI = iI(11681),
-       AI = iI(11095),
-       VI = iI(11287),
-       bI = iI(11408),
-       WI = iI(11520),
-       GI = iI(11542),
-       jI = iI(11557),
-       oI = iI(41658);
-     const fI = {
-         youtube: NI.d,
-         "person-military-pointing": AI.c,
- ... (28 more removed lines; see GitHub link above)
+     async function QO(OO, DO) {
+       return await SO.d.makeSocialApiRequest("/social/creator-products/review", OO, DO)
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L798-L802` → after: `L761-L770`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R761) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L761-L770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/130.js#L761-L770) · [Before (L798-L802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/130.js#L798-L802)

```diff
-     const UI = new Set;
- 
-     function lI(II) {
-       return UI.add(II), () => {
-         UI.delete(II)
+     async function LO(OO, DO) {
+       const MO = await SO.d.makeSocialApiRequest("/social/creator-products/review-queue", OO, {
+         cursor: DO
+       }, {
+         retries: 2
+       });
+       if ("ok" !== MO.outcome) throw new Error(`Creator product review queue answered ${MO.outcome}`);
+       return {
+         items: MO.items,
+         cursor: MO.cursor
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L806-L834` → after: `L781-L795`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R781) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L781-L795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/130.js#L781-L795) · [Before (L806-L834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/130.js#L806-L834)

```diff
-     function vI() {
-       YI++, !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0] ? (cI.clear(), nI.clear(), CI = !1, RI = "all") : "none" === RI && (RI = "notBoards");
-       for (const II of UI) II()
-     }(0, kI.h)((() => {
-       vI(!1)
-     })), (0, wI.u)((() => {
-       (function() {
-         const II = tI;
-         return tI = !1, II
-       })() && vI(!1)
-     }));
-     const zI = new class {
-       constructor(II) {
-         this.loaded = II, this.latin = null, this.landed = new Set, this.rest = null, this.restWanted = !1
-       }
-       load() {
- ... (13 more removed lines; see GitHub link above)
+     function zO(OO) {
+       const {
+         userContext: DO,
+         isUserContextUpdating: MO
+       } = (0, HO.d)(), [kO, aO] = (0, IO.h)((async () => await async function(OO, DO) {
+         const MO = await SO.d.makeSocialApiRequest("/social/creator-products/list", OO, {
+           schematicId: DO
+         }, {
+           retries: 2
+         });
+         if ("ok" !== MO.outcome) throw new Error(`Creator products answered ${MO.outcome}`);
+         return {
+           schematicId: DO,
+           ownerDbId: MO.ownerDbId,
+           products: MO.products
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L836-L854` → after: `L797-L807`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R797) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L797-L807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/130.js#L797-L807) · [Before (L836-L854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/130.js#L836-L854)

```diff
-         return this.latin
-       }
-       land(II) {
-         this.landed.add(II), this.loaded(II)
-       }
-       drawsWithout(II, JI) {
-         return !this.landed.has(II) && ("latin" === II || ZI.test(JI) || JI.includes("\\u"))
-       }
-       loadRest() {
-         var II;
-         this.restWanted || (this.restWanted = !0, null === (II = this.rest) || void 0 === II || II.load())
-       }
-       async untilLoadedFor(II) {
-         await this.load(), this.loadFor(II), await document.fonts.load(`16px '${LI}'`, II).catch((JI => {
-           console.warn("[bloxd-wasm-client] the text font did not load for", II, JI)
-         }))
- ... (3 more removed lines; see GitHub link above)
+       }(DO, OO)), [DO, OO], !MO, "Failed to load creator products", {
+         keepOnReload: DO => DO.schematicId === OO
+       });
+       return {
+         state: kO,
+         onProduct: (0, TO.useCallback)((OO => {
+           aO((DO => ({
+             ...DO,
+             products: (0, uO.g)(DO.products, OO)
+           })))
+         }), [aO])
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L866-L877` → after: `L811-L832`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R811) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L811-L832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/130.js#L811-L832) · [Before (L866-L877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/130.js#L866-L877)

```diff
-     function IJ(II) {
-       if (II === OI) return;
-       const JI = OI;
-       OI = II,
-         function(II) {
-           if (CI) return !0;
-           const JI = II.flatMap((II => null === II ? [] : [(0, PI.zc)(II)]));
-           for (const iI of nI)
-             for (const II of JI)
-               if (iI.includes(II)) return !0;
-           return !1
-         }([JI, II]) && vI()
+     function EO(OO, DO) {
+       const {
+         userContext: MO,
+         isUserContextUpdating: kO
+       } = (0, HO.d)(), [aO, QO] = (0, IO.h)((async () => await async function(OO, DO) {
+         const MO = await SO.d.makeSocialApiRequest("/social/creator-products/games", OO, void 0 === DO ? {} : {
+           ownerDbId: DO
+         }, {
+           retries: 2
+         });
+         if ("ok" !== MO.outcome) throw new Error(`Creator product games answered ${MO.outcome}`);
+         return MO.games
+       }(MO, OO)), [MO, OO], DO && !kO, "Failed to load creator products");
+       return {
+         state: aO,
+         onProduct: (0, TO.useCallback)((OO => {
+ ... (6 more added lines; see GitHub link above)
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L881-L929` → after: `L845`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R845) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/130.js#L845) · [Before (L881-L929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/130.js#L881-L929)

```diff
-       if ("none" === RI || null === II) return;
-       II(TI, "all" === RI ? 0 : dI, new Uint8Array(0)) && (RI = "none")
-     }
-     const iJ = new Map,
-       pJ = new Map;
- 
-     function rJ(II, JI, iI) {
-       var pI;
-       const rI = iI ? `${II}#${iI.join(",")}` : II,
-         mI = iJ.get(rI);
-       if (mI) return mI.image;
-       const EI = {
-         image: null !== (pI = pJ.get(rI)) && void 0 !== pI ? pI : null
-       };
-       return iJ.set(rI, EI), JI().then((async II => {
-         if (null === II) return null;
- ... (33 more removed lines; see GitHub link above)
+       return (0, SO.r)((0, TO.e)(OO), "monetise")
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L933-L994` → after: `L849`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R849) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/130.js#L849) · [Before (L933-L994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/130.js#L933-L994)

```diff
-       return mJ.has(II) ? rJ(`icon:${II}`, (async () => {
-         var JI, iI;
-         return null !== (JI = null === (iI = (0, eI.j)()) || void 0 === iI ? void 0 : iI.textureUrl(II)) && void 0 !== JI ? JI : (await (0, FI.c)()).ingameIconUrl(II)
-       })) : null
-     }
-     let MJ = "unasked";
-     const uJ = {
-       get canSeeRealPlayerNames() {
-         return uI.featureFlags.canSeeRealPlayerNames
-       },
-       get canSeePlayerWrittenText() {
-         return uI.featureFlags.canSeePlayerWrittenText
-       },
-       get localPlayerDbId() {
-         return OI
-       },
- ... (46 more removed lines; see GitHub link above)
+       return `${SO.v.monetise}/${encodeURIComponent(OO)}`
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L997-L1000` → after: `L853-L858`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R853) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L853-L858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/130.js#L853-L858) · [Before (L997-L1000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/130.js#L997-L1000)

```diff
-   41748: (II, JI, iI) => {
-     function pI() {
-       return iI(41755)
-     }
+   7753: (OO, DO, MO) => {
+     MO.d(DO, {
+       b: () => HO
+     });
+     var TO = MO(63);
+     let SO = null;
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L1003-L1007` → after: `L861-L871`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R861) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L861-L871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/130.js#L861-L871) · [Before (L1003-L1007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/130.js#L1003-L1007)

```diff
-       return iI(41758)
-     }
- 
-     function mI(II) {
-       return ["pl", "ru", "tr", "uk", "vi"].includes(II)
+       const [OO, DO] = (0, TO.useState)(null);
+       return (0, TO.useEffect)((() => {
+         let OO = !1;
+         return SO ??= Promise.all([MO.e(104), MO.e(105), MO.e(107), MO.e(106), MO.e(108), MO.e(103), MO.e(178), MO.e(40), MO.e(181)]).then((() => MO(42724))), SO.then((MO => {
+           OO || DO(MO)
+         }), (OO => {
+           console.error("Could not load the default textures", OO), SO = null
+         })), () => {
+           OO = !0
+         }
+       }), []), OO
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L1015` → after: `L874`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R874) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/130.js#L874) · [Before (L1015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/130.js#L1015)

```diff
-   41777: (II, JI, iI) => {
+   9569: (OO, DO, MO) => {
```

#### 71. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L1027-L1028` → after: `L886-L887`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R886) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L886-L887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/130.js#L886-L887) · [Before (L1027-L1028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/130.js#L1027-L1028)

```diff
-       c: () => mI,
-       e: () => pI
+       d: () => HO,
+       f: () => TO
```

#### 72. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L1056` → after: `L915-L1079`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R915) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L915-L1079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/130.js#L915-L1079) · [Before (L1056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/130.js#L1056)

```diff
-   41661: (II, JI, iI) => {
+   9758: (OO, DO, MO) => {
+     MO.d(DO, {
+       e: () => TO
+     });
+     const TO = {
+       "skyblock:forged:astral-astral-astral": {
+         name: "Heart of the Cosmos",
+         lore: "Three shards of the night sky, forged as one. The stars answer whoever holds it.",
+         damageMultiplier: 1.8,
+         cooldownMultiplier: .8,
+         ability: "starfall"
+       },
+       "skyblock:forged:astral-moonstone-sanguine": {
+         name: "Eclipse Edge",
+         lore: "Moonlight over starlight over blood: the sky goes dark wherever it is drawn.",
+         damageMultiplier: 1.7,
+ ... (149 more added lines; see GitHub link above)
```

#### 73. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L1060-L1061` → after: `L1082-L1084`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R1082) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L1082-L1084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/130.js#L1082-L1084) · [Before (L1060-L1061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/130.js#L1060-L1061)

```diff
-       d: () => PI,
-       g: () => xI
+       g: () => PO,
+       h: () => LO,
+       j: () => gO
```

#### 74. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L1063-L1074` → after: `L1086-L1092`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R1086) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L1086-L1092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/130.js#L1086-L1092) · [Before (L1063-L1074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/130.js#L1063-L1074)

```diff
-     var pI = iI(39331);
-     const rI = !1,
-       mI = 12e3,
-       EI = 101,
-       gI = pI.d,
-       wI = (() => {
-         const II = (mI / 1e3) ** (1 / (EI - 2)),
-           JI = 1e3 / gI,
-           iI = [0, 0];
-         for (let pI = 2; pI <= EI; pI++) iI.push(iI[pI - 1] + Math.round(JI * II ** (pI - 2)) * gI);
-         return iI
-       })();
+     var TO = MO(9561),
+       SO = MO(9572),
+       HO = MO(9569),
+       IO = MO(115);
+     const uO = new Set(["Air", "Unloaded", "temp"]),
+       kO = /[|_]|^Caught Mob |^Reserved|^UNUSED |Projectile$|placeholder/i,
+       aO = new Set(TO.c);
```

#### 75. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L1077` → after: `L1095-L1096`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R1095) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L1095-L1096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/130.js#L1095-L1096) · [Before (L1077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/130.js#L1077)

```diff
-       return II < EI ? wI[II + 1] - wI[II] : mI
+       var DO;
+       return !uO.has(OO) && !kO.test(OO) && (null === (DO = (0, IO.e)(SO.l, OO)) || void 0 === DO ? void 0 : DO.name) === OO
```

#### 76. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L1081` → after: `L1100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R1100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L1100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/130.js#L1100) · [Before (L1081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/130.js#L1081)

```diff
-       return II <= EI ? wI[Math.max(II, 1)] : wI[EI] + (II - EI) * mI
+       return aO.has(OO)
```

#### 77. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L1085-L1093` → after: `L1104-L1109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R1104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L1104-L1109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/130.js#L1104-L1109) · [Before (L1085-L1093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/130.js#L1085-L1093)

```diff
-       let JI;
-       if (II >= wI[EI]) JI = EI + Math.floor((II - wI[EI]) / mI);
-       else
-         for (JI = 1; wI[JI + 1] <= II;) JI++;
-       return {
-         level: JI,
-         xpIntoLevel: II - uI(JI),
-         xpForNextLevel: MI(JI)
-       }
+       return QO(OO) || LO(OO)
+     }
+     let zO = null;
+ 
+     function EO() {
+       return zO ??= Object.keys(SO.l).filter(QO).sort(((OO, DO) => Number(void 0 === SO.l[OO].type) - Number(void 0 === SO.l[DO].type))), zO
```

#### 78. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L1117-L1123` → after: `L1113-L1114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R1113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L1113-L1114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/130.js#L1113-L1114) · [Before (L1117-L1123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/130.js#L1117-L1123)

```diff
-       return eI[function(II) {
-         var JI;
-         return (null !== (JI = kI.findLast((JI => {
-           let [, iI] = JI;
-           return II >= iI
-         }))) && void 0 !== JI ? JI : kI[0])[0]
-       }(II)]
+       var DO, MO;
+       return ("GrayscaleArmour" === (null === (DO = (0, IO.e)(SO.l, OO)) || void 0 === DO ? void 0 : DO.type) || Object.hasOwn(HO.d, OO)) && null !== (MO = (0, HO.f)(OO)) && void 0 !== MO ? MO : null
```

#### 79. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L1127` → after: `L1117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R1117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L1117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/130.js#L1117) · [Before (L1127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/130.js#L1127)

```diff
-   39331: (II, JI, iI) => {
+   9543: (OO, DO, MO) => {
```

#### 80. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L1129` → after: `L1119-L1127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R1119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L1119-L1127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/130.js#L1119-L1127) · [Before (L1129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/130.js#L1129)

```diff
-       d: () => pI
+       c: () => gO,
+       d: () => uO,
+       g: () => LO,
+       h: () => aO,
+       j: () => QO,
+       k: () => IO,
+       n: () => kO,
+       o: () => TO,
+       r: () => HO
```

#### 81. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L1131` → after: `L1129-L1156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R1129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L1129-L1156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/130.js#L1129-L1156) · [Before (L1131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/130.js#L1131)

```diff
-     const pI = 10
+     const TO = 32,
+       SO = new RegExp(`^[a-z0-9_]{1,${TO}}$`);
+ 
+     function HO(OO) {
+       return "string" === typeof OO && SO.test(OO)
+     }
+     const IO = 40,
+       uO = 200,
+       kO = {
+         product: {
+           min: 250,
+           max: 1e4
+         },
+         membership: {
+           min: 1,
+           max: 10
+ ... (12 more added lines; see GitHub link above)
```

#### 82. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L1133` → after: `L1158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R1158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L1158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/130.js#L1158) · [Before (L1133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/130.js#L1133)

```diff
-   7895: (II, JI, iI) => {
+   9561: (OO, DO, MO) => {
```

#### 83. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L1135` → after: `L1160-L1161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R1160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L1160-L1161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/130.js#L1160-L1161) · [Before (L1135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/130.js#L1135)

```diff
-       e: () => pI
+       b: () => TO,
+       c: () => SO
```

#### 84. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L1137` → after: `L1163-L1164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R1163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L1163-L1164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/130.js#L1163-L1164) · [Before (L1137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/130.js#L1137)

```diff
-     const pI = ["Damage", "Damage Reduction", "Speed", "VoidJump", "Fist", "Frozen", "Hydrated", "Invisible", "Jump Boost", "Poisoned", "Slowness", "Weakness", "Health Regen", "Healing Pulse", "Haste", "Double Jump", "Heat Resistance", "Gliding", "Boating", "Obsidian Boating", "R … [truncated]
+     const TO = ["add", "alarm-clock", "angle-double-up", "angle-down", "angle-up", "angles-up", "apple", "archway", "arrow-down-to-line", "arrow-left", "arrow-right", "arrow-up", "arrow-up-from-line", "arrow-up-right-from-square", "arrows", "arrows-h", "arrows-left-right", "arrow … [truncated]
+       SO = ["alarm-clock", "angle-down", "angle-up", "angles-up", "archway", "arrow-down-to-line", "arrow-left", "arrow-right", "arrow-up", "arrow-up-from-line", "arrow-up-right-from-square", "arrows-left-right", "arrows-rotate", "arrows-up-down-left-right", "award", "backpack",  … [truncated]
```

#### 85. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L1139-L1140` → after: `L1166-L1173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R1166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L1166-L1173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/130.js#L1166-L1173) · [Before (L1139-L1140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/130.js#L1139-L1140)

```diff
-   41755: (II, JI, iI) => {
-     II.exports = iI.p + "static/media/JetBrainsMonoNL-ExtraBold-latin.68689f5c710b4650e4b8.woff2"
+   9713: (OO, DO, MO) => {
+     MO.d(DO, {
+       d: () => SO,
+       h: () => HO
+     });
+     var TO = MO(9620);
+     const SO = "Air",
+       HO = Object.freeze(new TO.h(SO, 0, "", null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null))
```

#### 86. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L1142-L1144` → after: `L1175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R1175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L1175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/130.js#L1175) · [Before (L1142-L1144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/130.js#L1142-L1144)

```diff
-   41758: (II, JI, iI) => {
-     II.exports = iI.p + "static/media/JetBrainsMonoNL-ExtraBold-rest.d152b95e9e75f7dca56d.woff2"
-   }
+   9531: () => {}
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/131.js` (kqlyxh.90a31328 → kq0h7.48001e13)

- **File**: `bundles/preprod.bloxd.io/chunks/js/131.js` (52 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703)

#### 1. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/131.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/131.js#L2)

```diff
- export const ids = [131];
+ export const ids = [131, 725];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/131.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/131.js#L4)

```diff
-   7915: (II, JI, iI) => {
+   55821: (OO, DO, MO) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L6-L7` → after: `L6-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L6-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/131.js#L6-L12) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/131.js#L6-L7)

```diff
-       c: () => GI,
-       e: () => WI
+       d: () => zO,
+       g: () => gO,
+       i: () => LO,
+       m: () => aO,
+       p: () => IO,
+       q: () => QO,
+       t: () => uO
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L9-L28` → after: `L14-L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L14-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/131.js#L14-L34) · [Before (L9-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/131.js#L9-L28)

```diff
-     var pI = iI(7921),
-       rI = iI(453);
-     const mI = 120,
-       EI = 260,
-       gI = 1.15,
-       wI = 1.2,
-       MI = 2,
-       uI = 1.08,
-       xI = .8,
-       kI = .95,
-       eI = 8,
-       PI = "[\"')\\]\u300d\u300f\uff09]*",
-       DI = new RegExp(`[.!?\u2026\u3002\uff01\uff1f]${PI}$`),
-       LI = new RegExp(`[?\uff1f]${PI}$`),
-       XI = new RegExp(`[!\uff01]${PI}$`),
-       HI = /[,;:\u3001\uff0c\uff1b\uff1a]$/,
- ... (4 more removed lines; see GitHub link above)
+     var TO = MO(63),
+       SO = MO(55785),
+       HO = MO(55798);
+     const IO = new class {
+       constructor() {
+         this.status = null, this.listeners = new Set, this.statusRequest = new SO.ServerBotStatusRequest("/ai-helper/bot-xd/status", "Bot.xd", (OO => {
+           this.setStatus(OO)
+         }), (() => {
+           this.setStatus(null)
+         })), this.getStatus = () => this.status, this.subscribe = OO => (this.listeners.add(OO), () => {
+           this.listeners.delete(OO)
+         })
+       }
+       setStatus(OO) {
+         this.status = OO;
+         for (const DO of this.listeners) DO()
+ ... (5 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L30-L33` → after: `L36-L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L36-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/131.js#L36-L40) · [Before (L30-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/131.js#L30-L33)

```diff
-     function yI(II) {
-       let JI = 2166136261;
-       for (let iI = 0; iI < II.length; iI++) JI ^= II.charCodeAt(iI), JI = Math.imul(JI, 16777619);
-       return (JI >>> 0) / 4294967295 * 2 - 1
+     function uO() {
+       const [OO, DO] = (0, TO.useState)(IO.getStatus);
+       return (0, TO.useEffect)((() => (DO(IO.getStatus()), IO.subscribe((() => {
+         DO(IO.getStatus())
+       })))), []), OO
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L36-L50` → after: `L43-L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L43-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/131.js#L43-L45) · [Before (L36-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/131.js#L36-L50)

```diff
-     function cI(II) {
-       var JI;
-       if (hI.test(II)) return 1;
-       const iI = II.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase(),
-         pI = iI.replace(/[^0-9]/g, "");
-       if (pI.length > 0 && !/\p{L}/u.test(iI)) return Math.min(pI.length, 4);
-       const rI = null !== (JI = iI.match(KI)) && void 0 !== JI ? JI : [];
-       if (0 === rI.length) {
-         var mI, EI;
-         const II = null !== (mI = null === (EI = iI.match(/\p{L}/gu)) || void 0 === EI ? void 0 : EI.length) && void 0 !== mI ? mI : 0;
-         return 0 === II ? 0 : Math.min(Math.max(1, Math.round(II / 2.5)), eI)
-       }
-       const gI = iI.replace(/[^\p{L}]/gu, ""),
-         wI = rI.length > 1 && "e" === rI.at(-1) && gI.endsWith("e") && !gI.endsWith("le") && !/[\u00e9\u00e8\u00ea]$/i.test(II.replace(/[^\p{L}]/gu, ""));
-       return Math.min(rI.length - (wI ? 1 : 0), eI)
+     function kO(OO, DO) {
+       const MO = (0, HO.M)(OO.resetsAt, DO);
+       return null === MO ? "" : ` ${MO}.`
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L54` → after: `L49-L61`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R49) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L49-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/131.js#L49-L61) · [Before (L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/131.js#L54)

```diff
-       return II.toLowerCase().replace(/[^\p{L}\p{N}]/gu, "")
+       var DO;
+       let MO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
+       switch (OO.availability) {
+         case "guest":
+           return "Sign in and play for a week to use Bot.xd.";
+         case "tooNew":
+           return `Bot.xd unlocks in ${(0,HO.c)((null!==(DO=OO.availableFrom)&&void 0!==DO?DO:MO)-MO)}.`;
+         case "noUsageLeft":
+           return `You've used this week's Bot.xd usage.${kO(OO,MO)}`;
+         case "ok":
+         case "unavailable":
+           return null
+       }
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L64-L154` → after: `L66-L76`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R66) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L66-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/131.js#L66-L76) · [Before (L64-L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/131.js#L64-L154)

```diff
-       const eI = JI && (0, pI.i)(JI),
-         PI = null !== (iI = null === eI || void 0 === eI ? void 0 : eI.syllableMs) && void 0 !== iI ? iI : pI.c,
-         qI = function(II) {
-           const JI = [];
-           for (const pI of (0, rI.Jc)(II))
-             if ("string" === typeof pI)
-               for (const II of pI.split(/(\s+)/)) {
-                 if ("" === II) continue;
-                 if (/^\s+$/.test(II)) {
-                   JI.push({
-                     kind: "space",
-                     text: II
-                   });
-                   continue
-                 }
-                 if (!hI.test(II)) {
- ... (75 more removed lines; see GitHub link above)
+       let MO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
+       switch (OO.availability) {
+         case "guest":
+           return !0;
+         case "tooNew":
+           return (null !== (DO = OO.availableFrom) && void 0 !== DO ? DO : 0) > MO;
+         case "noUsageLeft":
+           return OO.resetsAt > MO;
+         case "ok":
+         case "unavailable":
+           return !1
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L162-L164` → after: `L81`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R81) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/131.js#L81) · [Before (L162-L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/131.js#L162-L164)

```diff
-       if ("string" === typeof II) return II;
-       const JI = AI.i.get().getCurrentLanguageCode();
-       return (0, NI.s)(JI, II.translationKey, (0, NI.o)(II.params, VI.b.shown))
+       return `This needs more Bot.xd usage than you have left. Start a new chat or ask in fewer words.${kO(OO,arguments.length>1&&void 0!==arguments[1]?arguments[1]:Date.now())}`
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L168-L173` → after: `L85`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R85) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/131.js#L85) · [Before (L168-L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/131.js#L168-L173)

```diff
-       const JI = void 0 === II.voice ? null : (0, pI.k)(II.voice),
-         iI = JI && (0, pI.i)(JI);
-       return {
-         plan: FI(bI(II.line), iI),
-         synth: iI
-       }
+       return "guest" === (null === OO || void 0 === OO ? void 0 : OO.availability) ? "Log in to use Bot.xd." : null
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L177-L183` → after: `L89-L91`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R89) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L89-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/131.js#L89-L91) · [Before (L177-L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/131.js#L177-L183)

```diff
-       const JI = [];
-       let iI = [];
-       for (const [rI, mI] of II.entries()) {
-         var pI;
-         "space" === mI.kind && (" " !== mI.text || "icon" !== (null === (pI = II[rI + 1]) || void 0 === pI ? void 0 : pI.kind)) ? (iI.length > 0 && JI.push(iI), JI.push([mI]), iI = []) : iI.push(mI)
-       }
-       return iI.length > 0 && JI.push(iI), JI
+       var DO, MO;
+       const TO = null === OO ? "" : null !== (DO = aO(OO)) && void 0 !== DO ? DO : "ok" === OO.availability ? (0, HO.v)(OO) : "";
+       return null !== (MO = gO(OO)) && void 0 !== MO ? MO : `Bloxd's own AI. ${TO}`.trim()
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L186` → after: `L94`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R94) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/131.js#L94) · [Before (L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/131.js#L186)

```diff
-   66761: (II, JI, iI) => {
+   55771: (OO, DO, MO) => {
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L188` → after: `L96-L105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R96) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L96-L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/131.js#L96-L105) · [Before (L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/131.js#L188)

```diff
-       c: () => MJ
+       b: () => PO,
+       c: () => XO,
+       e: () => sO,
+       i: () => ZO,
+       m: () => pO,
+       o: () => wO,
+       r: () => KO,
+       t: () => xO,
+       x: () => EO,
+       B: () => UO
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L190-L421` → after: `L107-L111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L107-L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/131.js#L107-L111) · [Before (L190-L421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/131.js#L190-L421)

```diff
-     var pI = iI(991),
-       rI = iI(114),
-       mI = iI(4034),
-       EI = iI(45935),
-       gI = iI(66752),
-       wI = iI(47002);
-     class MI {
-       constructor() {
-         this.bounds = new Int32Array(6 * wI.f), this.next = new Float64Array(4 * wI.f), this.sent = new Float64Array(4 * wI.f), this.nG = 0, this.midX = 0, this.midY = 0, this.midZ = 0
-       }
-       Ax(II, JI, iI, pI, rI) {
-         this.midX = II + pI / 2, this.midY = JI + rI / 2, this.midZ = iI + pI / 2;
-         const mI = this.bounds;
-         for (let EI = 0; EI < mI.length; EI += 6) mI[EI] = mI[EI + 1] = mI[EI + 2] = 2147483647, mI[EI + 3] = mI[EI + 4] = mI[EI + 5] = -2147483648
-       }
-       add(II, JI, iI, pI) {
- ... (216 more removed lines; see GitHub link above)
+     MO(1520);
+     var TO = MO(55738);
+     MO(55776);
+     const SO = 6e4;
+     new class {
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L423-L495` → after: `L113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/131.js#L113) · [Before (L423-L495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/131.js#L423-L495)

```diff
-         this.held = !1, this.inSinceMs = 1 / 0, this.outSinceMs = -1 / 0, this.redip = !1, this.dryFromMs = 1 / 0
-       }
-       get isIn() {
-         return this.held
-       }
-       get busy() {
-         return this.held || this.inSinceMs !== 1 / 0
-       }
-       update(II, JI, iI) {
-         return II ? (this.outSinceMs = -1 / 0, this.redip && iI - this.dryFromMs >= 1e3 && (this.redip = !1), this.dryFromMs = 1 / 0, !this.held && (this.inSinceMs === 1 / 0 && (this.inSinceMs = iI), iI - this.inSinceMs >= (this.redip ? 1e3 : 200) && (this.held = !0, this.redip = … [truncated]
-       }
-       lift(II) {
-         this.reset(), this.redip = !0, this.dryFromMs = II
-       }
-       reset() {
-         this.held = !1, this.inSinceMs = 1 / 0, this.outSinceMs = -1 / 0, this.redip = !1, this.dryFromMs = 1 / 0
- ... (57 more removed lines; see GitHub link above)
+         this.calls = new Map, this.fullUntil = new Map
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L497-L498` → after: `L115-L117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L115-L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/131.js#L115-L117) · [Before (L497-L498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/131.js#L497-L498)

```diff
-       beginSweep(II, JI, iI) {
-         tI(this.ear, II[0], II[1] + WI, II[2]), this.downStretch = Math.max(1, 9 / Math.max(this.ear[1] - JI, .001)), this.upStretch = Math.max(1, 9 / Math.max(iI + 2 - this.ear[1], .001)), this.nearestSq = 1 / 0, this.loopsOn = this.ambientLoops()
+       record(OO) {
+         let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
+         this.calls.set(OO, [...this.recent(OO, DO), DO])
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L500-L503` → after: `L119-L123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L119-L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/131.js#L119-L123) · [Before (L500-L503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/131.js#L500-L503)

```diff
-       offer(II, JI, iI, pI) {
-         if (!this.loopsOn) return;
-         const rI = this.earSq(II + .5, JI + 1, iI + .5);
-         rI < this.nearestSq && (this.nearestSq = rI, tI(this.nearest, II + .5, JI + 1, iI + .5), tI(this.nearestCell, II, JI, iI), this.nearestId = pI)
+       markFull(OO) {
+         var DO;
+         let MO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now(),
+           TO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
+         this.fullUntil.set(OO, Math.max(null !== (DO = this.fullUntil.get(OO)) && void 0 !== DO ? DO : 0, MO + Math.max(TO, SO)))
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L505-L507` → after: `L125-L127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L125-L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/131.js#L125-L127) · [Before (L505-L507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/131.js#L505-L507)

```diff
-       endSweep(II, JI, iI, pI) {
-         const rI = this.nearestSq < 81;
-         this.loopsOn && (rI || pI) ? (rI || (tI(this.nearest, this.ear[0], this.ear[1] - WI, this.ear[2]), this.nearestId = -1), this.loops[1] && fI(this.nearest[0], this.nearest[1], this.nearest[2], this.placed[1]) < fI(this.nearest[0], this.nearest[1], this.nearest[2], this.pla … [truncated]
+       callsInLastMinute(OO) {
+         let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
+         return this.recent(OO, DO).length
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L509` → after: `L129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/131.js#L129) · [Before (L509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/131.js#L509)

```diff
-       pop(II, JI) {
+       freeAt(OO) {
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L511-L513` → after: `L131-L134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L131-L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/131.js#L131-L134) · [Before (L511-L513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/131.js#L511-L513)

```diff
-         if (fI(JI[0], JI[1], JI[2], this.ear) > 36) return;
-         const pI = (0, NI.f)("lavaPop");
-         pI && (sI(this.popAt, JI), null === (iI = II.playSound(this.localPlayerId, pI, SI(VI), SI(bI), this.popSettings)) || void 0 === iI || iI.setPannerAttr(jI))
+         let MO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
+         const TO = this.recent(OO, MO),
+           HO = TO.length < 2 ? MO : TO[TO.length - 2] + SO;
+         return Math.max(HO, null !== (DO = this.fullUntil.get(OO)) && void 0 !== DO ? DO : 0, MO)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L515-L516` → after: `L136-L138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L136-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/131.js#L136-L138) · [Before (L515-L516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/131.js#L515-L516)

```diff
-       loopAt(II) {
-         return this.loops[II] ? this.placed[II] : null
+       firstFreeAt(OO) {
+         let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
+         return Math.min(...OO.map((OO => this.freeAt(OO, DO))))
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L518-L519` → after: `L140-L141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L140-L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/131.js#L140-L141) · [Before (L518-L519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/131.js#L518-L519)

```diff
-       stop() {
-         this.stopLoop(0), this.stopLoop(1), this.volumeWatch && (AI.p.unsubscribe(this.volumeWatch), this.volumeWatch = null), this.adWatch && (AI.p.unsubscribe(this.adWatch), this.adWatch = null)
+       clear() {
+         this.calls.clear(), this.fullUntil.clear()
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L521-L553` → after: `L143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/131.js#L143) · [Before (L521-L553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/131.js#L521-L553)

```diff
-       pickSecond(II, JI, iI) {
-         let {
-           xs: pI,
-           ys: rI,
-           zs: mI,
-           blockIds: EI
-         } = JI, gI = -1, wI = 81;
-         for (let DI = 0; DI < iI; DI++) {
-           const II = pI[DI] + .5,
-             JI = rI[DI] + 1,
-             iI = mI[DI] + .5;
-           if (fI(II, JI, iI, this.nearest) < 25) continue;
-           const EI = this.earSq(II, JI, iI);
-           EI < wI && (wI = EI, gI = DI)
-         }
-         const [MI, uI, xI] = this.secondCell, [kI, eI, PI] = this.second;
- ... (17 more removed lines; see GitHub link above)
+       recent(OO, DO) {
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L555` → after: `L145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/131.js#L145) · [Before (L555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/131.js#L555)

```diff
-         null === (JI = this.loops[II]) || void 0 === JI || JI.stop(), this.loops[II] = null
+         return (null !== (MO = this.calls.get(OO)) && void 0 !== MO ? MO : []).filter((OO => DO - OO < SO))
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L563-L564` → after: `L149-L150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L149-L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/131.js#L149-L150) · [Before (L563-L564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/131.js#L563-L564)

```diff
-     function oI() {
-       return !0
+     function HO(OO) {
+       return OO > 36e5
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L567-L568` → after: `L153-L162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L153-L162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/131.js#L153-L162) · [Before (L567-L568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/131.js#L567-L568)

```diff
-     function fI(II, JI, iI, pI) {
-       return (II - pI[0]) ** 2 + (JI - pI[1]) ** 2 + (iI - pI[2]) ** 2
+     function IO(OO, DO) {
+       var MO;
+       const TO = null === (MO = OO.headers.get(DO)) || void 0 === MO ? void 0 : MO.trim();
+       return void 0 !== TO && /^\d+$/.test(TO) ? Number(TO) : null
+     }
+ 
+     function uO(OO) {
+       var DO;
+       const MO = null !== (DO = IO(OO, "retry-after")) && void 0 !== DO ? DO : IO(OO, "ratelimit-reset");
+       return null === MO ? null : 1e3 * MO
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L572` → after: `L166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/131.js#L166) · [Before (L572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/131.js#L572)

```diff
-       II[0] = JI[0], II[1] = JI[1], II[2] = JI[2]
+       return `${function(OO){var DO;if("string"===typeof OO)return OO;if(429!==OO.status)return`http-${OO.status}`;if(HO(null!==(DO=uO(OO))&&void 0!==DO?DO:0))return"yearly-limit";const MO=IO(OO,"retry-after");return null===MO?"busy":`busy-ra${MO}`}(DO)}__${OO.replace(/[^A-Za-z0- … [truncated]
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L575-L576` → after: `L190-L200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L190-L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/131.js#L190-L200) · [Before (L575-L576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/131.js#L575-L576)

```diff
-     function tI(II, JI, iI, pI) {
-       II[0] = JI, II[1] = iI, II[2] = pI
+     function EO(OO) {
+       var DO;
+       return {
+         format: null !== (DO = OO.callFormat) && void 0 !== DO ? DO : "simple",
+         nativeTools: !0 === OO.nativeTools
+       }
+     }
+     class PO extends Error {
+       constructor(OO, DO) {
+         super(`World Code AI ${OO}`), this.reason = OO, this.why = DO
+       }
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L580-L581` → after: `L204-L218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L204-L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/131.js#L204-L218) · [Before (L580-L581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/131.js#L580-L581)

```diff
-       let [JI, iI] = II;
-       return JI + Math.random() * (iI - JI)
+       switch (OO) {
+         case "busy":
+           return "Bot.xd is busy right now.";
+         case "tooLarge":
+         case "failed":
+           return "The AI couldn't answer this time. Try again, or ask in fewer words.";
+         case "timeout":
+           return "Bot.xd was thinking for too long and timed out.";
+         case "turnedAway":
+           return "Bot.xd was unable to answer.";
+         case "unavailable":
+           return "Bot.xd (free) can't answer for now.";
+         case "checkUnavailable":
+           return "The safety check isn't available right now."
+       }
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L647` → after: `L222-L227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L222-L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/131.js#L222-L227) · [Before (L647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/131.js#L647)

```diff
-       return Math.ceil((JI * II.life[1] + 1) * II.count)
+       var MO, TO, SO, HO, IO;
+       const uO = OO[null !== (MO = DO.index) && void 0 !== MO ? MO : 0] ??= {
+         name: "",
+         args: ""
+       };
+       uO.name += null !== (TO = null === (SO = DO.function) || void 0 === SO ? void 0 : SO.name) && void 0 !== TO ? TO : "", uO.args += null !== (HO = null === (IO = DO.function) || void 0 === IO ? void 0 : IO.arguments) && void 0 !== HO ? HO : ""
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L654-L655` → after: `L230-L231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L230-L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/131.js#L230-L231) · [Before (L654-L655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/131.js#L654-L655)

```diff
-     function mJ(II, JI, iI, pI, rI, mI, EI) {
-       II.xs[JI] = iI, II.ys[JI] = pI, II.zs[JI] = rI, II.blockIds[JI] = mI, II.surfaceYs[JI] = EI
+     function pO(OO) {
+       return "mcp" === OO ? "simple" : OO
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L658-L665` → after: `L234-L236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L234-L236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/131.js#L234-L236) · [Before (L658-L665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/131.js#L658-L665)

```diff
-     function EJ() {
-       return {
-         xs: new Int32Array(aI),
-         ys: new Int32Array(aI),
-         zs: new Int32Array(aI),
-         blockIds: new Uint16Array(aI),
-         surfaceYs: new Float32Array(aI)
-       }
+     function wO(OO, DO, MO, TO) {
+       let SO = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
+       return CO(OO, DO, MO, pO(TO), SO).answer
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L667-L708` → after: `L238-L247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L238-L247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/131.js#L238-L247) · [Before (L667-L708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/131.js#L667-L708)

```diff
-     class gJ {
-       constructor(II) {
-         let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
-         this.localPlayerId = II, this.sounds = JI, this.lava = new Uint8Array(65536), this.fluidColumn = (0, EI.m)(), this.embers = new gI.e(YI, JJ, lI), this.pops = new gI.e(RI, iJ, vI), this.popSmoke = new gI.e(QI, pJ, zI), this.smoke = new gI.e(UI, rJ, BI), this.drips = new yI … [truncated]
-         for (const iI of (0, EI.e)("lava")) this.lava[iI] = 1;
-         this.eye = JI ? new CI(II, this.lava) : null
-       }
-       get sourceCount() {
-         return this.count
-       }
-       drawNoParticles() {
-         this.embers.hide(), this.pops.hide(), this.popSmoke.hide(), this.drawsParticles = !1, this.drips.reset(), this.smoke.hide()
-       }
-       onAfterRender(II, JI) {
-         this.frame++;
-         const iI = II.particlesEnabled();
- ... (26 more removed lines; see GitHub link above)
+ 
+     function CO(OO, DO, MO, SO, HO) {
+       const IO = MO.flatMap((OO => {
+         const DO = (0, gO.f)(OO.name, OO.args);
+         return null === DO ? [] : [(0, zO.m)((0, TO.d)(SO), DO.name, DO.args)]
+       }));
+       let uO = !1;
+       return 0 !== IO.length || 0 !== (0, gO.j)(OO, SO).length || OO.includes("```") || (IO.push(...HO ? [] : (0, gO.b)(DO, SO, aO.q)), uO = IO.length > 0), {
+         answer: [OO, ...IO].join("\n\n").trim(),
+         hasCallsFromReasoning: uO
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L710` → after: `L249-L254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L249-L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/131.js#L249-L254) · [Before (L710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/131.js#L710)

```diff
-       sweepBand(II) {
+     }
+     async function ZO(OO, DO) {
+       const MO = OO.getReader(),
+         TO = new TextDecoder;
+       let SO = "";
+       for (;;) {
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L712-L741` → after: `L256-L273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L256-L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/131.js#L256-L273) · [Before (L712-L741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/131.js#L712-L741)

```diff
-           ids: JI,
-           heights: iI,
-           next: pI,
-           nearNext: rI,
-           ear: mI,
-           x0: gI,
-           y0: wI
-         } = this, MI = this.z0 + this.band * dI, uI = Math.min(MI + dI, this.z0 + TI), xI = (uI - MI) * TI;
-         II.readColumnTops(gI, MI, gI + TI, uI, wI, wI + 9, this.lava, JI, iI);
-         const kI = II.drawsLoweredFluidTops();
-         for (let XI = 0; XI < xI; XI++) {
-           var eI;
-           const uI = JI[XI];
-           if (0 === uI) continue;
-           this.lavaSeen = !0;
-           const xI = gI + XI % TI,
- ... (14 more removed lines; see GitHub link above)
+           done: OO,
+           value: HO
+         } = await MO.read();
+         if (OO) break;
+         SO += TO.decode(HO, {
+           stream: !0
+         });
+         let IO = SO.indexOf("\n");
+         for (; - 1 !== IO;) {
+           const OO = SO.slice(0, IO).trim();
+           if (SO = SO.slice(IO + 1), IO = SO.indexOf("\n"), !OO.startsWith("data:")) continue;
+           const MO = OO.slice(5).trim();
+           if ("[DONE]" === MO) return;
+           let TO;
+           try {
+             TO = JSON.parse(MO)
+ ... (2 more added lines; see GitHub link above)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L764-L765` → after: `L280-L288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L280-L288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/131.js#L280-L288) · [Before (L764-L765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/131.js#L764-L765)

```diff
-     function wJ(II, JI, iI, pI, rI) {
-       return Math.min(II + Math.min(JI / iI, pI) * rI, 2)
+     function KO(OO) {
+       return OO.map((OO => ({
+         type: "function",
+         function: {
+           name: OO.name,
+           description: OO.description,
+           parameters: OO.inputSchema
+         }
+       })))
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L768-L784` → after: `L291-L311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R291) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L291-L311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/131.js#L291-L311) · [Before (L768-L784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/131.js#L768-L784)

```diff
-     function MJ(II, JI) {
-       let iI;
-       const mI = new gJ(II, new GI(II, JI));
-       return {
-         onCreate(II) {
-           iI = II,
-             function() {
-               return "undefined" !== typeof window && (II = (0, rI.isMobile)(), JI = (0, pI.e)(), II && null !== JI && uJ.has(JI));
-               var II, JI
-             }() && mI.drawNoParticles()
-         },
-         onAfterRender(II) {
-           mI.onAfterRender(iI, II)
-         },
-         onClose() {
-           mI.dispose(iI)
- ... (1 more removed lines; see GitHub link above)
+     function UO(OO, DO, MO, TO, SO) {
+       var HO;
+       let IO = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
+         uO = DO;
+       var kO;
+       OO.nativeTools && IO && (uO = null !== (kO = function(OO) {
+         const DO = OO.trimStart(),
+           MO = QO.exec(DO),
+           TO = LO.exec(DO);
+         if (null === MO || null !== TO && TO.index < MO.index) return null;
+         const SO = DO.slice(MO.index + MO[0].length);
+         return "" === SO.trim() ? null : SO
+       }(uO)) && void 0 !== kO ? kO : uO);
+       uO = uO.replace(/<think>[\s\S]*?<\/think>/g, "").trim();
+       const aO = CO(uO, MO, TO, null !== (HO = OO.callFormat) && void 0 !== HO ? HO : "simple", SO);
+       return "" === aO.answer ? null : {
+ ... (5 more added lines; see GitHub link above)
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L787` → after: `L314-L318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R314) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L314-L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/131.js#L314-L318) · [Before (L787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/131.js#L787)

```diff
-     const uJ = new Set(["mali_midgard", "powervr_rogue", "adreno_3_5"])
+ 
+     function sO(OO) {
+       const DO = OO.trim();
+       return DO.length <= 400 && !/<tool_call|<function=|<\|channel\|>|```/.test(DO) && !/^\s*(?:\d+[.)]|[-*\u2022])\s/m.test(DO) && /^(?:I['\u2019]ll|I will|I['\u2019]m going to|We(?:['\u2019]ll| will| need to| should)|Let me(?! know)|Will|Need to)\s(?!not\b|never\b)[^.!?\n]*\b( … [truncated]
+     }
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L789` → after: `L320`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/131.js#L320) · [Before (L789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/131.js#L789)

```diff
-   66752: (II, JI, iI) => {
+   55776: (OO, DO, MO) => {
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L791-L792` → after: `L322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/131.js#L322) · [Before (L791-L792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/131.js#L791-L792)

```diff
-       b: () => pI,
-       e: () => mI
+       b: () => QO
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L794-L797` → after: `L324-L376`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L324-L376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/131.js#L324-L376) · [Before (L794-L797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/131.js#L794-L797)

```diff
-     const pI = 1 / .6,
-       rI = {
-         kind: "smokePuff"
-       };
+     var TO = MO(55793),
+       SO = MO(55785);
+     const HO = 15e3,
+       IO = TO.c;
+     let uO = [],
+       kO = 0,
+       aO = null;
+ 
+     function QO() {
+       kO += 1, LO()
+     }
+ 
+     function LO() {
+       aO ??= setTimeout((() => {
+         gO()
+       }), HO)
+ ... (37 more added lines; see GitHub link above)
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L799-L855` → after: `L378-L385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L378-L385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/131.js#L378-L385) · [Before (L799-L855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/131.js#L799-L855)

```diff
-       constructor(II, JI, iI) {
-         this.style = II, this.capacity = JI, this.half = iI, this.particles = null, this.lastFrame = -1, this.hidden = !1, this.failedFrame = 0, this.retryFrames = 0
-       }
-       emit(II, JI, iI) {
-         var pI;
-         let rI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.style.count;
-         if (iI === this.lastFrame) return !1;
-         if (this.lastFrame = iI, this.hidden) return !0;
-         this.particles && !this.particles.isLive() && this.dispose();
-         const mI = null !== (pI = this.particles) && void 0 !== pI ? pI : this.make(II, JI, iI);
-         return mI && (mI.moveTo(JI, this.half), mI.emit(rI)), !0
-       }
-       make(II, JI, iI) {
-         if (iI - this.failedFrame < this.retryFrames && iI >= this.failedFrame) return null;
-         const mI = II.createParticles(function(II, JI) {
-           var iI;
- ... (41 more removed lines; see GitHub link above)
+       constructor(OO, DO, MO, SO) {
+         let HO;
+         this.path = OO, this.botName = DO, this.onStatus = MO, this.pending = null, TO.k.subscribe("userContextUpdated", (OO => {
+           let {
+             whamm: DO
+           } = OO;
+           void 0 !== HO && DO !== HO && SO(), HO = DO
+         }))
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L857-L859` → after: `L387-L395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R387) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L387-L395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/131.js#L387-L395) · [Before (L857-L859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/131.js#L857-L859)

```diff
-       dispose() {
-         var II;
-         null === (II = this.particles) || void 0 === II || II.stop(), this.particles = null, this.retryFrames = 0
+       run() {
+         let {
+           fresh: OO
+         } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
+           fresh: !1
+         };
+         return OO && null !== this.pending ? this.pending.then((() => this.run())) : (this.pending ??= SO(this.path, {}).then((OO => (this.onStatus(OO), OO))).catch((OO => (console.warn(`AI Helper: ${this.botName}'s usage couldn't be checked`, OO), null))).finally((() => {
+           this.pending = null
+         })), this.pending)
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L863` → after: `L399`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R399) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/131.js#L399) · [Before (L863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/131.js#L863)

```diff
-   7921: (II, JI, iI) => {
+   55798: (OO, DO, MO) => {
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L868-L869` → after: `L413-L419`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R413) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L413-L419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/131.js#L413-L419) · [Before (L868-L869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/131.js#L868-L869)

```diff
-       i: () => wI,
-       k: () => EI
+       j: () => lO,
+       k: () => qO,
+       l: () => RO,
+       o: () => eO,
+       s: () => yO,
+       v: () => YO,
+       z: () => QO
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L871-L872` → after: `L421-L426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R421) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L421-L426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/131.js#L421-L426) · [Before (L871-L872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/131.js#L871-L872)

```diff
-     const pI = ["sine", "triangle", "square", "sawtooth"],
-       rI = 55,
+     var TO = MO(63),
+       SO = MO(390),
+       HO = MO(55802),
+       IO = MO(5036),
+       uO = MO(55785);
+     const kO = "Super Bot.xd",
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L874-L957` → after: `L428-L432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R428) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L428-L432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/131.js#L428-L432) · [Before (L874-L957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/131.js#L874-L957)

```diff
-         soft: {
-           waveform: "sine",
-           pitchHz: 300,
-           glideSemitones: -.5,
-           durationMs: 80,
-           attackMs: 6,
-           releaseMs: 18,
-           lowpassHz: null,
-           volume: .6,
-           intonation: {
-             variationSemitones: 1.2,
-             declineSemitones: 1.5,
-             questionRiseSemitones: 3.5,
-             exclaimLiftSemitones: 1.5
-           },
-           syllableMs: 60
- ... (68 more removed lines; see GitHub link above)
+         ovh: {
+           name: kO,
+           temperature: .6,
+           nativeTools: !0,
+           callFormat: "qwenXml"
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L959-L991` → after: `L434-L438`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L434-L438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/131.js#L434-L438) · [Before (L959-L991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/131.js#L959-L991)

```diff
-         lively: {
-           waveform: "square",
-           pitchHz: 230,
-           glideSemitones: .6,
-           durationMs: 55,
-           attackMs: 2,
-           releaseMs: 10,
-           lowpassHz: 2400,
-           volume: .5,
-           intonation: {
-             variationSemitones: 2.6,
-             declineSemitones: 1.5,
-             questionRiseSemitones: 5,
-             exclaimLiftSemitones: 3.5
-           },
-           syllableMs: 44
- ... (17 more removed lines; see GitHub link above)
+         deepseek: {
+           name: kO,
+           temperature: 1,
+           nativeTools: !0,
+           callFormat: "deepseek"
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L993-L1008` → after: `L440-L444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L440-L444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/131.js#L440-L444) · [Before (L993-L1008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/131.js#L993-L1008)

```diff
-         mechanical: {
-           waveform: "square",
-           pitchHz: 140,
-           glideSemitones: 0,
-           durationMs: 60,
-           attackMs: 0,
-           releaseMs: 4,
-           lowpassHz: 1400,
-           volume: .55,
-           intonation: {
-             variationSemitones: 0,
-             declineSemitones: 0,
-             questionRiseSemitones: 0,
-             exclaimLiftSemitones: 0
-           },
-           syllableMs: 62
+         openai: {
+           name: kO,
+           temperature: 1,
+           nativeTools: !0,
+           callFormat: "deepseek"
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L1013` → after: `L449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R449) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/131.js#L449) · [Before (L1013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/131.js#L1013)

```diff
-       return "string" !== typeof II ? II : Object.hasOwn(mI, II) ? mI[II] : null
+       return aO[null !== OO && void 0 !== OO ? OO : "ovh"]
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L1016-L1017` → after: `L454-L460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L454-L460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/131.js#L454-L460) · [Before (L1016-L1017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/131.js#L1016-L1017)

```diff
-     function gI(II, JI, iI) {
-       return Math.min(iI, Math.max(JI, II))
+     function zO(OO) {
+       if ("deepseek" !== OO) return !0;
+       try {
+         return "undefined" !== typeof window && "1" === window.localStorage.getItem(gO)
+       } catch {
+         return !1
+       }
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L1020-L1041` → after: `L463-L473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R463) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L463-L473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/131.js#L463-L473) · [Before (L1020-L1041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/131.js#L1020-L1041)

```diff
-     function wI(II) {
-       const JI = gI(II.durationMs, 10, 500),
-         iI = gI(II.attackMs, 0, JI),
-         {
-           intonation: rI
-         } = II;
-       return {
-         waveform: pI.includes(II.waveform) ? II.waveform : "sine",
-         pitchHz: gI(II.pitchHz, 20, 4e3),
-         glideSemitones: gI(II.glideSemitones, -24, 24),
-         durationMs: JI,
-         attackMs: iI,
-         releaseMs: gI(II.releaseMs, 0, JI - iI),
-         lowpassHz: null === II.lowpassHz ? null : gI(II.lowpassHz, 20, 2e4),
-         volume: gI(II.volume, 0, 2),
-         intonation: {
- ... (6 more removed lines; see GitHub link above)
+     function EO() {
+       try {
+         window.localStorage.setItem(gO, "1")
+       } catch {}
+     }
+ 
+     function PO() {
+       try {
+         return "undefined" !== typeof window && "1" === window.sessionStorage.getItem(LO)
+       } catch {
+         return !1
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/132.js` (kqlyxh.90a31328 → kq0h7.48001e13)

- **File**: `bundles/preprod.bloxd.io/chunks/js/132.js` (18 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7)

#### 1. `bundles/preprod.bloxd.io/chunks/js/132.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/132.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/132.js#L2)

```diff
- export const ids = [132];
+ export const ids = [132, 302, 321];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/132.js` (Changed code · before: `L4-L13` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/132.js#L4-L7) · [Before (L4-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/132.js#L4-L13)

```diff
-   7927: (II, JI, iI) => {
-     iI.r(JI), iI.d(JI, {
-       Howl: () => rI.Howl,
-       Howler: () => rI.Howler,
-       howlerOutput: () => wI,
-       howlerResumed: () => yI,
-       musicOutput: () => hI,
-       readyAudioContext: () => nI,
-       resumeHowler: () => KI,
-       whenAudioOutput: () => LI
+   41360: (OO, DO, MO) => {
+     MO.d(DO, {
+       c: () => uO,
+       f: () => IO
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/132.js` (Changed code · before: `L15-L19` → after: `L9-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7) · [After (L9-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/132.js#L9-L11) · [Before (L15-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/132.js#L15-L19)

```diff
-     var pI, rI = iI(7931),
-       mI = iI(6468),
-       EI = iI(7280);
-     const gI = rI.Howler,
-       wI = gI;
+     var TO = MO(6207);
+     let SO = null,
+       HO = null;
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/132.js` (Changed code · before: `L23-L32` → after: `L36-L142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7R36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7) · [After (L36-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/132.js#L36-L142) · [Before (L23-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/132.js#L23-L32)

```diff
-       if (gI.ctx || !gI.usingWebAudio || "undefined" === typeof AudioContext || !(0, EI.k)()) return;
-       const iI = navigator.audioSession;
-       let pI;
-       "auto" === (null === iI || void 0 === iI ? void 0 : iI.type) && (iI.type = "ambient");
-       try {
-         pI = new AudioContext({
-           sampleRate: 44100
-         })
-       } catch {
-         return
+       return null !== (DO = null === (MO = SO) || void 0 === MO ? void 0 : MO.has(OO)) && void 0 !== DO && DO
+     }
+   },
+   41268: (OO, DO, MO) => {
+     MO.d(DO, {
+       d: () => KO,
+       h: () => jO,
+       l: () => eO,
+       m: () => yO
+     });
+     var TO = MO(41275),
+       SO = MO(10445),
+       HO = MO(10535),
+       IO = MO(41281),
+       uO = MO(41289),
+       kO = MO(41298),
+ ... (91 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/132.js` (Changed code · before: `L37-L50` → after: `L145-L161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7R145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7) · [After (L145-L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/132.js#L145-L161) · [Before (L37-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/132.js#L37-L50)

```diff
-     gI._mobileUnloaded = !0;
-     const uI = gI.volume.bind(rI.Howler);
-     gI.volume = function() {
-       return MI(), uI(...arguments)
-     };
-     const xI = gI.mute.bind(rI.Howler);
-     gI.mute = II => (MI(), xI(II));
-     const kI = rI.Howl.prototype,
-       eI = kI.init;
-     kI.init = function(II) {
-       return MI(), eI.call(this, II)
-     };
-     let PI = [];
-     const DI = gI._setup;
+     const kO = new Map([
+       ["trophy", uO(TO.f)]
+     ]);
+ 
+     function aO(OO) {
+       var DO;
+       return null !== (DO = kO.get(OO)) && void 0 !== DO ? DO : null
+     }
+     const QO = new Set(SO.b.filter((OO => OO !== HO.f)));
+ 
+     function LO(OO, DO) {
+       return QO.has(OO) && !DO(OO)
+     }
+ 
+     function gO() {
+       return void 0 !== (0, IO.i)("brands") && void 0 !== (0, IO.i)("solid")
+ ... (1 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/132.js` (Changed code · before: `L53` → after: `L164-L209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7R164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7) · [After (L164-L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/132.js#L164-L209) · [Before (L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/132.js#L53)

```diff
-       gI.ctx && gI.masterGain ? II() : PI.push(II)
+       const DO = (0, IO.g)(OO, (0, IO.m)(OO));
+       return DO ? uO(DO) : null
+     }
+   },
+   41321: (OO, DO, MO) => {
+     MO.d(DO, {
+       e: () => QO,
+       i: () => kO,
+       k: () => uO,
+       o: () => aO
+     });
+     var TO = MO(2612);
+     let SO = null,
+       HO = 0;
+     const IO = new Set;
+ 
+ ... (30 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/132.js` (Changed code · before: `L57-L66` → after: `L213-L364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7R213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7) · [After (L213-L364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/132.js#L213-L364) · [Before (L57-L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/132.js#L57-L66)

```diff
-       for (; gI._html5AudioPool.length < gI.html5PoolSize;) {
-         const II = new Audio;
-         II._unlocked = !0, gI._releaseHtml5Audio(II)
-       }
-       for (const JI of gI._howls)
-         if (!JI._webAudio)
-           for (const iI of JI._getSoundIds()) {
-             var II;
-             const pI = null === (II = JI._soundById(iI)) || void 0 === II ? void 0 : II._node;
-             pI && !pI._unlocked && (pI._unlocked = !0, pI.load())
+       return HO ??= Promise.all([IO(), (0, TO.f)()]).then((OO => {
+         let [DO] = OO;
+         return DO
+       }), (OO => {
+         throw HO = null, OO
+       })), HO
+     }
+   },
+   41266: (OO, DO, MO) => {
+     MO.d(DO, {
+       d: () => AO
+     });
+     var TO = MO(7769),
+       SO = MO(1552),
+       HO = MO(654),
+       IO = MO(2783),
+ ... (136 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/132.js` (Changed code · before: `L69-L76` → after: `L431-L495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7R431) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7) · [After (L431-L495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/132.js#L431-L495) · [Before (L69-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/132.js#L69-L76)

```diff
-     gI._setup = function() {
-       if (null === DI || void 0 === DI || DI.call(this), gI.ctx && gI.masterGain && PI.length > 0) {
-         const JI = PI;
-         PI = [];
-         for (const iI of JI) try {
-           iI()
-         } catch (II) {
-           console.error("Audio output waiter failed", II)
+   },
+   41241: (OO, DO, MO) => {
+     MO.d(DO, {
+       e: () => kO,
+       h: () => ZO,
+       k: () => xO,
+       l: () => sO,
+       n: () => UO,
+       q: () => KO,
+       s: () => gO,
+       u: () => EO
+     });
+     var TO = MO(654),
+       SO = MO(383),
+       HO = MO(2777),
+       IO = MO(2771),
+ ... (49 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/132.js` (Changed code · before: `L79-L87` → after: `L556-L622`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7R556) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7) · [After (L556-L622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/132.js#L556-L622) · [Before (L79-L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/132.js#L79-L87)

```diff
-     }, (0, EI.k)() && (gI._unlockAudio = () => {
-       const II = gI.ctx;
-       if (gI._audioUnlocked || !II) return;
-       gI.autoUnlock = !1;
-       const JI = II.createBuffer(1, 1, 22050);
-       gI._scratchBuffer = JI;
-       const iI = new AbortController;
-       let pI = "afterPaint";
-       const rI = () => {
+       return IO
+     }
+ 
+     function XO(OO) {
+       return void 0 !== OO && "rank" !== OO.kind
+     }
+ 
+     function pO(OO, DO) {
+       const MO = XO(OO),
+         TO = XO(DO);
+       return void 0 === OO && !TO || !MO && void 0 === DO ? 0 : MO !== TO ? .5 * kO.HORIZONTAL_PADDING : 0
+     }
+ 
+     function wO(OO) {
+       return "bar" === OO.kind ? OO.height : "rank" === OO.kind ? kO.DEFAULT_FONT_SIZE : OO.size
+     }
+ ... (51 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/132.js` (Changed code · before: `L89-L115` → after: `L624-L718`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7R624) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7) · [After (L624-L718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/132.js#L624-L718) · [Before (L89-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/132.js#L89-L115)

```diff
-           if (gI._audioUnlocked) return;
-           null === (pI = gI._autoResume) || void 0 === pI || pI.call(gI);
-           const rI = II.createBufferSource();
-           rI.buffer = JI, rI.connect(II.destination), rI.start(0), II.resume().catch((() => {})), rI.onended = () => {
-             rI.disconnect(0), gI._audioUnlocked = !0, iI.abort();
-             for (const II of gI._howls) II._emit("unlock")
-           }
-         },
-         wI = () => {
-           XI(), rI()
-         },
-         MI = JI => {
-           if (XI(), "inTap" === pI) {
-             if ("running" === II.state) return;
-             console.warn("A click's resume after its frame left Howler's context suspended, so this click resumes it"), rI()
-           } else "afterPaint" === pI && (pI = "queued", (0, mI.e)(JI.timeStamp, (() => {
- ... (11 more removed lines; see GitHub link above)
+           if (MO) AO(MO, DO, TO, OO.size, null !== (pO = OO.colour) && void 0 !== pO ? pO : "white", SO, LO);
+           return OO.size
+         }
+         const IO = gO.iconImage(OO.icon);
+         return IO && zO.push({
+           image: IO,
+           x: DO,
+           y: TO,
+           size: OO.size,
+           opacity: SO
+         }), OO.size
+       }
+       if ("bar" === OO.kind) return (0, HO.o)(LO, OO.bar, {
+         x: DO,
+         y: MO + (SO - OO.height) / 2,
+         width: OO.width,
+ ... (79 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/132.js` (Changed code · before: `L117-L118` → after: `L720-L735`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7R720) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7) · [After (L720-L735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/132.js#L720-L735) · [Before (L117-L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/132.js#L117-L118)

```diff
-     let HI = 0;
-     const qI = null === (pI = gI._autoSuspend) || void 0 === pI ? void 0 : pI.bind(rI.Howler);
+     var TO = MO(7769),
+       SO = MO(9569),
+       HO = MO(38979),
+       IO = MO(6199),
+       uO = MO(6191),
+       kO = MO(1853),
+       aO = MO(41232),
+       QO = MO(96),
+       LO = MO(1548),
+       gO = MO(41268),
+       zO = MO(41321),
+       EO = MO(390),
+       PO = MO(41329);
+     const xO = "Jetbrains Mono",
+       XO = "U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2190-2193,U+2212,U+2215,U+2248,U+26A1,U+2713,U+FEFF,U+FFFD",
+       pO = "U+0100-0130,U+0132-0151,U+0154-017F,U+018F-0190,U+0192,U+019B,U+01A0-01A1,U+01AF-01B0,U+01CD-01CE,U+01D0,U+01D2,U+01D4,U+01D6,U+01D8,U+01DA,U+01DC,U+01E6-01E7,U+01EA-01EB,U+01F4-01F5,U+01FC-01FF,U+0218-021B,U+0232-0233,U+0237,U+0259,U+02B9-02BA,U+02C7,U+02C9,U+02D8-02 … [truncated]
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/132.js` (Changed code · before: `L120-L147` → after: `L737-L741`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7R737) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7) · [After (L737-L741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/132.js#L737-L741) · [Before (L120-L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/132.js#L120-L147)

```diff
-     function hI() {
-       nI();
-       const {
-         ctx: II,
-         masterGain: JI
-       } = gI;
-       return II && JI ? {
-         ctx: II,
-         destination: JI,
-         holdAwake: II => {
-           var JI, iI;
-           (HI += II ? 1 : -1, II) ? null === (JI = gI._autoResume) || void 0 === JI || JI.call(gI): null === (iI = gI._autoSuspend) || void 0 === iI || iI.call(gI)
-         },
-         sleep: () => {
-           var JI;
-           if (HI > 0 || "suspending" === gI.state || "running" !== II.state) return;
- ... (12 more removed lines; see GitHub link above)
+     function wO(OO) {
+       return OO.split(",").map((OO => {
+         const [DO, MO = DO] = OO.slice(2).split("-");
+         return [parseInt(DO, 16), parseInt(MO, 16)]
+       }))
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/132.js` (Changed code · before: `L151` → after: `L797-L804`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7R797) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7) · [After (L797-L804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/132.js#L797-L804) · [Before (L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/132.js#L151)

```diff
-       gI._suspendTimer && (clearTimeout(gI._suspendTimer), gI._suspendTimer = null)
+       return FO
+     }
+     const vO = new Set;
+ 
+     function VO(OO) {
+       return vO.add(OO), () => {
+         vO.delete(OO)
+       }
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/132.js` (Changed code · before: `L155-L158` → after: `L808-L847`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7R808) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7) · [After (L808-L847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/132.js#L808-L847) · [Before (L155-L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/132.js#L155-L158)

```diff
-       const II = gI.ctx;
-       if (II && "running" !== II.state) {
-         if ("suspending" === gI.state) return gI._resumeAfterSuspend = !0, void II.resume().catch((() => {}));
-         ZI(), II.resume().then(cI, (() => {}))
+       FO++, !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0] ? (sO.clear(), AO.clear(), RO = !1, tO = "all") : "none" === tO && (tO = "notBoards");
+       for (const OO of vO) OO()
+     }(0, gO.m)((() => {
+       bO(!1)
+     })), (0, kO.u)((() => {
+       (function() {
+         const OO = hO;
+         return hO = !1, OO
+       })() && bO(!1)
+     }));
+     const GO = new class {
+       constructor(OO) {
+         this.loaded = OO, this.latin = null, this.landed = new Set, this.rest = null, this.restWanted = !1
+       }
+       load() {
+         if (null === this.latin) {
+ ... (24 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/132.js` (Changed code · before: `L163` → after: `L930`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7R930) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7) · [After (L930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/132.js#L930) · [Before (L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/132.js#L163)

```diff
-       "suspending" !== gI.state ? cI() : gI._resumeAfterSuspend = !0
+       (0, jO.f)().catch((() => {}))
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/132.js` (Changed code · before: `L167-L170` → after: `L1000`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7R1000) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7) · [After (L1000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/132.js#L1000) · [Before (L167-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/132.js#L167-L170)

```diff
-       var II;
-       gI.state = "running";
-       for (const JI of gI._howls) JI._emit("resume");
-       null === (II = gI._autoSuspend) || void 0 === II || II.call(gI)
+       return MO(41336)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/132.js` (Changed code · before: `L174-L175` → after: `L1004`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7R1004) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7) · [After (L1004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/132.js#L1004) · [Before (L174-L175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/132.js#L174-L175)

```diff
-       var II;
-       (gI.volume(), gI.ctx && gI.autoUnlock) && (null === (II = gI._unlockAudio) || void 0 === II || II.call(gI))
+       return MO(41342)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/132.js` (Changed code · before: `L177-L179` → after: `L1006-L1152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7R1006) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7) · [After (L1006-L1152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/132.js#L1006-L1152) · [Before (L177-L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/132.js#L177-L179)

```diff
-     qI && (gI._autoSuspend = () => HI > 0 ? rI.Howler : qI()), Promise.all([iI.e(253), iI.e(252)]).then((() => iI(12950))).catch((II => {
-       console.error("Button click sound failed to load", II)
-     }))
+ 
+     function HO(OO) {
+       return ["pl", "ru", "tr", "uk", "vi"].includes(OO)
+     }
+     MO.d(DO, {
+       b: () => HO,
+       c: () => TO,
+       d: () => SO
+     })
+   },
+   9569: (OO, DO, MO) => {
+     function TO(OO) {
+       let DO = HO[OO];
+       const MO = OO.split(" ");
+       if (MO.splice(MO.length - 2, 2), MO.length > 0) {
+         const OO = MO.join(" "),
+ ... (131 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/133.js` (kqlyxh.90a31328 → kq0h7.48001e13)

- **File**: `bundles/preprod.bloxd.io/chunks/js/133.js` (18 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61)

#### 1. `bundles/preprod.bloxd.io/chunks/js/133.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/133.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/133.js#L2)

```diff
- export const ids = [132, 133, 252];
+ export const ids = [133];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/133.js` (Changed code · before: `L4-L13` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/133.js#L4-L7) · [Before (L4-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/133.js#L4-L13)

```diff
-   7927: (II, JI, iI) => {
-     iI.r(JI), iI.d(JI, {
-       Howl: () => rI.Howl,
-       Howler: () => rI.Howler,
-       howlerOutput: () => wI,
-       howlerResumed: () => yI,
-       musicOutput: () => hI,
-       readyAudioContext: () => nI,
-       resumeHowler: () => KI,
-       whenAudioOutput: () => LI
+   7782: (OO, DO, MO) => {
+     MO.d(DO, {
+       b: () => fO,
+       f: () => WO
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/133.js` (Changed code · before: `L15-L19` → after: `L9-L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61) · [After (L9-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/133.js#L9-L28) · [Before (L15-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/133.js#L15-L19)

```diff
-     var pI, rI = iI(7931),
-       mI = iI(6468),
-       EI = iI(7280);
-     const gI = rI.Howler,
-       wI = gI;
+     var TO = MO(7786),
+       SO = MO(383);
+     const HO = 120,
+       IO = 260,
+       uO = 1.15,
+       kO = 1.2,
+       aO = 2,
+       QO = 1.08,
+       LO = .8,
+       gO = .95,
+       zO = 8,
+       EO = "[\"')\\]\u300d\u300f\uff09]*",
+       PO = new RegExp(`[.!?\u2026\u3002\uff01\uff1f]${EO}$`),
+       xO = new RegExp(`[?\uff1f]${EO}$`),
+       XO = new RegExp(`[!\uff01]${EO}$`),
+       pO = /[,;:\u3001\uff0c\uff1b\uff1a]$/,
+ ... (4 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/133.js` (Changed code · before: `L21-L50` → after: `L30-L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61) · [After (L30-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/133.js#L30-L34) · [Before (L21-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/133.js#L21-L50)

```diff
-     function MI() {
-       var II, JI;
-       if (gI.ctx || !gI.usingWebAudio || "undefined" === typeof AudioContext || !(0, EI.k)()) return;
-       const iI = navigator.audioSession;
-       let pI;
-       "auto" === (null === iI || void 0 === iI ? void 0 : iI.type) && (iI.type = "ambient");
-       try {
-         pI = new AudioContext({
-           sampleRate: 44100
-         })
-       } catch {
-         return
-       }
-       const rI = pI.createGain();
-       rI.gain.setValueAtTime(gI._muted ? 0 : null !== (II = gI._volume) && void 0 !== II ? II : 1, pI.currentTime), rI.connect(pI.destination), gI.ctx = pI, gI.masterGain = rI, null === (JI = gI._setup) || void 0 === JI || JI.call(gI)
-     }
- ... (14 more removed lines; see GitHub link above)
+     function UO(OO) {
+       let DO = 2166136261;
+       for (let MO = 0; MO < OO.length; MO++) DO ^= OO.charCodeAt(MO), DO = Math.imul(DO, 16777619);
+       return (DO >>> 0) / 4294967295 * 2 - 1
+     }
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/133.js` (Changed code · before: `L53` → after: `L37-L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61R37) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61) · [After (L37-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/133.js#L37-L50) · [Before (L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/133.js#L53)

```diff
-       gI.ctx && gI.masterGain ? II() : PI.push(II)
+       var DO;
+       if (CO.test(OO)) return 1;
+       const MO = OO.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase(),
+         TO = MO.replace(/[^0-9]/g, "");
+       if (TO.length > 0 && !/\p{L}/u.test(MO)) return Math.min(TO.length, 4);
+       const SO = null !== (DO = MO.match(KO)) && void 0 !== DO ? DO : [];
+       if (0 === SO.length) {
+         var HO, IO;
+         const OO = null !== (HO = null === (IO = MO.match(/\p{L}/gu)) || void 0 === IO ? void 0 : IO.length) && void 0 !== HO ? HO : 0;
+         return 0 === OO ? 0 : Math.min(Math.max(1, Math.round(OO / 2.5)), zO)
+       }
+       const uO = MO.replace(/[^\p{L}]/gu, ""),
+         kO = SO.length > 1 && "e" === SO.at(-1) && uO.endsWith("e") && !uO.endsWith("le") && !/[\u00e9\u00e8\u00ea]$/i.test(OO.replace(/[^\p{L}]/gu, ""));
+       return Math.min(SO.length - (kO ? 1 : 0), zO)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/133.js` (Changed code · before: `L56-L67` → after: `L53-L54`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61R53) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61) · [After (L53-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/133.js#L53-L54) · [Before (L56-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/133.js#L56-L67)

```diff
-     function XI() {
-       for (; gI._html5AudioPool.length < gI.html5PoolSize;) {
-         const II = new Audio;
-         II._unlocked = !0, gI._releaseHtml5Audio(II)
-       }
-       for (const JI of gI._howls)
-         if (!JI._webAudio)
-           for (const iI of JI._getSoundIds()) {
-             var II;
-             const pI = null === (II = JI._soundById(iI)) || void 0 === II ? void 0 : II._node;
-             pI && !pI._unlocked && (pI._unlocked = !0, pI.load())
-           }
+     function AO(OO) {
+       return OO.toLowerCase().replace(/[^\p{L}\p{N}]/gu, "")
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/133.js` (Changed code · before: `L69-L71` → after: `L56-L106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61R56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61) · [After (L56-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/133.js#L56-L106) · [Before (L69-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/133.js#L69-L71)

```diff
-     gI._setup = function() {
-       if (null === DI || void 0 === DI || DI.call(this), gI.ctx && gI.masterGain && PI.length > 0) {
-         const JI = PI;
+ 
+     function RO(OO) {
+       const DO = OO.replace(/[^\p{L}]/gu, "");
+       return DO.length >= 2 && DO === DO.toUpperCase() && DO !== DO.toLowerCase()
+     }
+ 
+     function jO(OO, DO) {
+       var MO;
+       const zO = DO && (0, TO.i)(DO),
+         EO = null !== (MO = null === zO || void 0 === zO ? void 0 : zO.syllableMs) && void 0 !== MO ? MO : TO.d,
+         wO = function(OO) {
+           const DO = [];
+           for (const TO of (0, SO.zc)(OO))
+             if ("string" === typeof TO)
+               for (const OO of TO.split(/(\s+)/)) {
+                 if ("" === OO) continue;
+ ... (35 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/133.js` (Changed code · before: `L73-L76` → after: `L108-L141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61R108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61) · [After (L108-L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/133.js#L108-L141) · [Before (L73-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/133.js#L73-L76)

```diff
-         for (const iI of JI) try {
-           iI()
-         } catch (II) {
-           console.error("Audio output waiter failed", II)
+       let jO = [];
+       for (const TO of wO) "space" !== TO.kind && (jO.push(TO), PO.test(TO.text) && (KO.push(jO), jO = []));
+       KO.push(jO);
+       const eO = [];
+       let yO = 0;
+       for (const TO of KO) {
+         var iO, YO;
+         const OO = null !== (iO = null === (YO = TO.at(-1)) || void 0 === YO ? void 0 : YO.text) && void 0 !== iO ? iO : "",
+           DO = xO.test(OO),
+           MO = XO.test(OO),
+           SO = TO.map((OO => "word" === OO.kind ? sO(OO.text) : 1)),
+           wO = SO.findLastIndex((OO => OO > 0));
+         for (const [xO, XO] of TO.entries()) {
+           const OO = "word" === XO.kind,
+             TO = SO[xO];
+           XO.delayMs = yO;
+ ... (18 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/133.js` (Changed code · before: `L79-L115` → after: `L144-L188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61R144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61) · [After (L144-L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/133.js#L144-L188) · [Before (L79-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/133.js#L79-L115)

```diff
-     }, (0, EI.k)() && (gI._unlockAudio = () => {
-       const II = gI.ctx;
-       if (gI._audioUnlocked || !II) return;
-       gI.autoUnlock = !1;
-       const JI = II.createBuffer(1, 1, 22050);
-       gI._scratchBuffer = JI;
-       const iI = new AbortController;
-       let pI = "afterPaint";
-       const rI = () => {
-           var pI;
-           if (gI._audioUnlocked) return;
-           null === (pI = gI._autoResume) || void 0 === pI || pI.call(gI);
-           const rI = II.createBufferSource();
-           rI.buffer = JI, rI.connect(II.destination), rI.start(0), II.resume().catch((() => {})), rI.onended = () => {
-             rI.disconnect(0), gI._audioUnlocked = !0, iI.abort();
-             for (const II of gI._howls) II._emit("unlock")
- ... (21 more removed lines; see GitHub link above)
+       return {
+         pieces: wO.map((OO => "space" === OO.kind ? OO : "icon" === OO.kind ? {
+           kind: "icon",
+           icon: OO.text,
+           delayMs: OO.delayMs
+         } : {
+           kind: "word",
+           text: OO.text,
+           delayMs: OO.delayMs
+         })),
+         blips: eO
+       }
+     }
+     var eO = MO(1489),
+       yO = MO(1540),
+       iO = MO(2605);
+ ... (29 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/133.js` (Changed code · before: `L117-L118` → after: `L190-L265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61R190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61) · [After (L190-L265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/133.js#L190-L265) · [Before (L117-L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/133.js#L117-L118)

```diff
-     let HI = 0;
-     const qI = null === (pI = gI._autoSuspend) || void 0 === pI ? void 0 : pI.bind(rI.Howler);
+     var TO = MO(901),
+       SO = MO(96),
+       HO = MO(3911),
+       IO = MO(45415),
+       uO = MO(66430),
+       kO = MO(46434);
+     class aO {
+       constructor() {
+         this.bounds = new Int32Array(6 * kO.j), this.next = new Float64Array(4 * kO.j), this.sent = new Float64Array(4 * kO.j), this.uB = 0, this.midX = 0, this.midY = 0, this.midZ = 0
+       }
+       AL(OO, DO, MO, TO, SO) {
+         this.midX = OO + TO / 2, this.midY = DO + SO / 2, this.midZ = MO + TO / 2;
+         const HO = this.bounds;
+         for (let IO = 0; IO < HO.length; IO += 6) HO[IO] = HO[IO + 1] = HO[IO + 2] = 2147483647, HO[IO + 3] = HO[IO + 4] = HO[IO + 5] = -2147483648
+       }
+       add(OO, DO, MO, TO) {
+ ... (60 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/133.js` (Changed code · before: `L120-L147` → after: `L267-L268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61R267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61) · [After (L267-L268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/133.js#L267-L268) · [Before (L120-L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/133.js#L120-L147)

```diff
-     function hI() {
-       nI();
-       const {
-         ctx: II,
-         masterGain: JI
-       } = gI;
-       return II && JI ? {
-         ctx: II,
-         destination: JI,
-         holdAwake: II => {
-           var JI, iI;
-           (HI += II ? 1 : -1, II) ? null === (JI = gI._autoResume) || void 0 === JI || JI.call(gI): null === (iI = gI._autoSuspend) || void 0 === iI || iI.call(gI)
-         },
-         sleep: () => {
-           var JI;
-           if (HI > 0 || "suspending" === gI.state || "running" !== II.state) return;
- ... (12 more removed lines; see GitHub link above)
+     function XO(OO) {
+       return Math.sqrt(2 * (OO / 4 - EO) / 24)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/133.js` (Changed code · before: `L150-L151` → after: `L271-L273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61R271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61) · [After (L271-L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/133.js#L271-L273) · [Before (L150-L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/133.js#L150-L151)

```diff
-     function ZI() {
-       gI._suspendTimer && (clearTimeout(gI._suspendTimer), gI._suspendTimer = null)
+     function pO(OO) {
+       const DO = QO.j[OO];
+       return 0 !== OO && !DO.model && !DO.bL && !DO.transTex
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/133.js` (Changed code · before: `L155-L158` → after: `L291-L295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61R291) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61) · [After (L291-L295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/133.js#L291-L295) · [Before (L155-L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/133.js#L155-L158)

```diff
-       const II = gI.ctx;
-       if (II && "running" !== II.state) {
-         if ("suspending" === gI.state) return gI._resumeAfterSuspend = !0, void II.resume().catch((() => {}));
-         ZI(), II.resume().then(cI, (() => {}))
+       return {
+         xs: new Int32Array(gO),
+         ys: new Int32Array(gO),
+         zs: new Int32Array(gO),
+         ceilings: new Uint16Array(gO)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/133.js` (Changed code · before: `L163` → after: `L564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61R564) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61) · [After (L564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/133.js#L564) · [Before (L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/133.js#L163)

```diff
-       "suspending" !== gI.state ? cI() : gI._resumeAfterSuspend = !0
+       return !0
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/133.js` (Changed code · before: `L166-L170` → after: `L567-L655`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61R567) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61) · [After (L567-L655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/133.js#L567-L655) · [Before (L166-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/133.js#L166-L170)

```diff
-     function cI() {
-       var II;
-       gI.state = "running";
-       for (const JI of gI._howls) JI._emit("resume");
-       null === (II = gI._autoSuspend) || void 0 === II || II.call(gI)
+     function dO(OO, DO, MO, TO) {
+       return (OO - TO[0]) ** 2 + (DO - TO[1]) ** 2 + (MO - TO[2]) ** 2
+     }
+ 
+     function qO(OO, DO) {
+       OO[0] = DO[0], OO[1] = DO[1], OO[2] = DO[2]
+     }
+ 
+     function hO(OO, DO, MO, TO) {
+       OO[0] = DO, OO[1] = MO, OO[2] = TO
+     }
+ 
+     function rO(OO) {
+       let [DO, MO] = OO;
+       return DO + Math.random() * (MO - DO)
+     }
+ ... (73 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/133.js` (Changed code · before: `L174-L175` → after: `L659-L785`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61R659) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61) · [After (L659-L785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/133.js#L659-L785) · [Before (L174-L175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/133.js#L174-L175)

```diff
-       var II;
-       (gI.volume(), gI.ctx && gI.autoUnlock) && (null === (II = gI._unlockAudio) || void 0 === II || II.call(gI))
+       return {
+         xs: new Int32Array(BO),
+         ys: new Int32Array(BO),
+         zs: new Int32Array(BO),
+         blockIds: new Uint16Array(BO),
+         surfaceYs: new Float32Array(BO)
+       }
+     }
+     class uD {
+       constructor(OO) {
+         let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
+         this.localPlayerId = OO, this.sounds = DO, this.lava = new Uint8Array(65536), this.fluidColumn = (0, IO.o)(), this.embers = new uO.d(FO, DD, VO), this.pops = new uO.d(tO, MD, bO), this.popSmoke = new uO.d(oO, TD, GO), this.smoke = new uO.d(vO, SD, nO), this.drips = new UO … [truncated]
+         for (const MO of (0, IO.h)("lava")) this.lava[MO] = 1;
+         this.eye = DO ? new RO(OO, this.lava) : null
+       }
+       get sourceCount() {
+ ... (111 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/133.js` (Changed code · before: `L177-L179` → after: `L787`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61R787) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61) · [After (L787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/133.js#L787) · [Before (L177-L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/133.js#L177-L179)

```diff
-     qI && (gI._autoSuspend = () => HI > 0 ? rI.Howler : qI()), Promise.all([iI.e(253), iI.e(252)]).then((() => iI(12950))).catch((II => {
-       console.error("Button click sound failed to load", II)
-     }))
+     const QD = new Set(["mali_midgard", "powervr_rogue", "adreno_3_5"])
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/133.js` (Changed code · before: `L181-L194` → after: `L789-L1043`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61R789) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61) · [After (L789-L1043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/133.js#L789-L1043) · [Before (L181-L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/133.js#L181-L194)

```diff
-   12950: (II, JI, iI) => {
-     iI.r(JI);
-     var pI = iI(7927),
-       rI = iI(12952),
-       mI = iI(12961),
-       EI = iI(2342);
-     let gI = null;
-     (0, EI.c)((II => {
-       gI ??= new pI.Howl({
-         src: [...(0, mI.w)("uiClick").src]
-       });
-       const JI = gI.play(rI.c);
-       (0, rI.g)(gI, .5 * II, JI)
-     }))
+   66430: (OO, DO, MO) => {
+     MO.d(DO, {
+       c: () => TO,
+       d: () => HO
+     });
+     const TO = 1 / .6,
+       SO = {
+         kind: "smokePuff"
+       };
+     class HO {
+       constructor(OO, DO, MO) {
+         this.style = OO, this.capacity = DO, this.half = MO, this.particles = null, this.lastFrame = -1, this.hidden = !1, this.failedFrame = 0, this.retryFrames = 0
+       }
+       emit(OO, DO, MO) {
+         var TO;
+         let SO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.style.count;
+ ... (239 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/134.js` (kqlyxh.90a31328 → kq0h7.48001e13)

- **File**: `bundles/preprod.bloxd.io/chunks/js/134.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85e)

#### 1. `bundles/preprod.bloxd.io/chunks/js/134.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85eR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85e) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/134.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/134.js#L2)

```diff
- export const ids = [132, 134];
+ export const ids = [134];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/134.js` (Changed code · before: `L4-L77` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85eR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85e) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/134.js#L4) · [Before (L4-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/134.js#L4-L77)

```diff
-   38402: (II, JI, iI) => {
-     iI.r(JI), iI.d(JI, {
-       countDecodesAs: () => xI,
-       decodedAudio: () => kI
-     });
-     var pI = iI(6074),
-       rI = iI(7927);
-     const mI = rI.Howler,
-       EI = new Map;
-     let gI = 0;
-     const wI = {
-         song: 0,
-         sound: 0
-       },
-       MI = new WeakMap,
-       uI = new WeakSet;
- ... (58 more removed lines; see GitHub link above)
+   7799: (OO, DO, MO) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/134.js` (Changed code · before: `L88-L90` → after: `L15-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85eR15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85e) · [After (L15-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/134.js#L15-L17) · [Before (L88-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/134.js#L88-L90)

```diff
-     var pI, rI = iI(7931),
-       mI = iI(6468),
-       EI = iI(7280);
+     var TO, SO = MO(7805),
+       HO = MO(2136),
+       IO = MO(7203);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/134.js` (Changed code · before: `L96` → after: `L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85eR23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85e) · [After (L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/134.js#L23) · [Before (L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/134.js#L96)

```diff
-       if (gI.ctx || !gI.usingWebAudio || "undefined" === typeof AudioContext || !(0, EI.k)()) return;
+       if (uO.ctx || !uO.usingWebAudio || "undefined" === typeof AudioContext || !(0, IO.m)()) return;
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/134.js` (Changed code · before: `L108` → after: `L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85eR35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85e) · [After (L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/134.js#L35) · [Before (L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/134.js#L108)

```diff
-       rI.gain.setValueAtTime(gI._muted ? 0 : null !== (II = gI._volume) && void 0 !== II ? II : 1, pI.currentTime), rI.connect(pI.destination), gI.ctx = pI, gI.masterGain = rI, null === (JI = gI._setup) || void 0 === JI || JI.call(gI)
+       SO.gain.setValueAtTime(uO._muted ? 0 : null !== (OO = uO._volume) && void 0 !== OO ? OO : 1, TO.currentTime), SO.connect(TO.destination), uO.ctx = TO, uO.masterGain = SO, null === (DO = uO._setup) || void 0 === DO || DO.call(uO)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/134.js` (Changed code · before: `L152` → after: `L79`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85eR79) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85e) · [After (L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/134.js#L79) · [Before (L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/134.js#L152)

```diff
-     }, (0, EI.k)() && (gI._unlockAudio = () => {
+     }, (0, IO.m)() && (uO._unlockAudio = () => {
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/134.js` (Changed code · before: `L177` → after: `L104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85eR104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85e) · [After (L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/134.js#L104) · [Before (L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/134.js#L177)

```diff
-           } else "afterPaint" === pI && (pI = "queued", (0, mI.e)(JI.timeStamp, (() => {
+           } else "afterPaint" === TO && (TO = "queued", (0, HO.c)(DO.timeStamp, (() => {
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/134.js` (Changed code · before: `L185` → after: `L112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85eR112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85e) · [After (L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/134.js#L112) · [Before (L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/134.js#L185)

```diff
-       for (const mI of EI.c) document.addEventListener(mI, MI, {
+       for (const HO of IO.e) document.addEventListener(HO, aO, {
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/134.js` (Changed code · before: `L250` → after: `L177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85eR177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85e) · [After (L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/134.js#L177) · [Before (L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/134.js#L250)

```diff
-     qI && (gI._autoSuspend = () => HI > 0 ? rI.Howler : qI()), Promise.all([iI.e(253), iI.e(252)]).then((() => iI(12950))).catch((II => {
+     wO && (uO._autoSuspend = () => pO > 0 ? SO.Howler : wO()), Promise.all([MO.e(262), MO.e(261)]).then((() => MO(13250))).catch((OO => {
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/135.js` (kqlyxh.90a31328 → kq0h7.48001e13)

- **File**: `bundles/preprod.bloxd.io/chunks/js/135.js` (11 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992e)

#### 1. `bundles/preprod.bloxd.io/chunks/js/135.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992eR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992e) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/135.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/135.js#L2)

```diff
- export const ids = [132, 134, 135];
+ export const ids = [134, 135, 261];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/135.js` (Changed code · before: `L4-L90` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992eR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992e) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/135.js#L4) · [Before (L4-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/135.js#L4-L90)

```diff
-   38402: (II, JI, iI) => {
-     iI.r(JI), iI.d(JI, {
-       countDecodesAs: () => xI,
-       decodedAudio: () => kI
-     });
-     var pI = iI(6074),
-       rI = iI(7927);
-     const mI = rI.Howler,
-       EI = new Map;
-     let gI = 0;
-     const wI = {
-         song: 0,
-         sound: 0
-       },
-       MI = new WeakMap,
-       uI = new WeakSet;
- ... (71 more removed lines; see GitHub link above)
+   7799: (OO, DO, MO) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/135.js` (Changed code · before: `L101-L103` → after: `L15-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992eR15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992e) · [After (L15-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/135.js#L15-L17) · [Before (L101-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/135.js#L101-L103)

```diff
-     var pI, rI = iI(7931),
-       mI = iI(6468),
-       EI = iI(7280);
+     var TO, SO = MO(7805),
+       HO = MO(2136),
+       IO = MO(7203);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/135.js` (Changed code · before: `L109` → after: `L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992eR23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992e) · [After (L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/135.js#L23) · [Before (L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/135.js#L109)

```diff
-       if (gI.ctx || !gI.usingWebAudio || "undefined" === typeof AudioContext || !(0, EI.k)()) return;
+       if (uO.ctx || !uO.usingWebAudio || "undefined" === typeof AudioContext || !(0, IO.m)()) return;
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/135.js` (Changed code · before: `L121` → after: `L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992eR35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992e) · [After (L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/135.js#L35) · [Before (L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/135.js#L121)

```diff
-       rI.gain.setValueAtTime(gI._muted ? 0 : null !== (II = gI._volume) && void 0 !== II ? II : 1, pI.currentTime), rI.connect(pI.destination), gI.ctx = pI, gI.masterGain = rI, null === (JI = gI._setup) || void 0 === JI || JI.call(gI)
+       SO.gain.setValueAtTime(uO._muted ? 0 : null !== (OO = uO._volume) && void 0 !== OO ? OO : 1, TO.currentTime), SO.connect(TO.destination), uO.ctx = TO, uO.masterGain = SO, null === (DO = uO._setup) || void 0 === DO || DO.call(uO)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/135.js` (Changed code · before: `L165` → after: `L79`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992eR79) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992e) · [After (L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/135.js#L79) · [Before (L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/135.js#L165)

```diff
-     }, (0, EI.k)() && (gI._unlockAudio = () => {
+     }, (0, IO.m)() && (uO._unlockAudio = () => {
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/135.js` (Changed code · before: `L190` → after: `L104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992eR104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992e) · [After (L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/135.js#L104) · [Before (L190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/135.js#L190)

```diff
-           } else "afterPaint" === pI && (pI = "queued", (0, mI.e)(JI.timeStamp, (() => {
+           } else "afterPaint" === TO && (TO = "queued", (0, HO.c)(DO.timeStamp, (() => {
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/135.js` (Changed code · before: `L198` → after: `L112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992eR112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992e) · [After (L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/135.js#L112) · [Before (L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/135.js#L198)

```diff
-       for (const mI of EI.c) document.addEventListener(mI, MI, {
+       for (const HO of IO.e) document.addEventListener(HO, aO, {
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/135.js` (Changed code · before: `L263` → after: `L177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992eR177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992e) · [After (L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/135.js#L177) · [Before (L263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/135.js#L263)

```diff
-     qI && (gI._autoSuspend = () => HI > 0 ? rI.Howler : qI()), Promise.all([iI.e(253), iI.e(252)]).then((() => iI(12950))).catch((II => {
+     wO && (uO._autoSuspend = () => pO > 0 ? SO.Howler : wO()), Promise.all([MO.e(262), MO.e(261)]).then((() => MO(13250))).catch((OO => {
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/135.js` (Changed code · before: `L267-L303` → after: `L181-L186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992eR181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992e) · [After (L181-L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/135.js#L181-L186) · [Before (L267-L303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/135.js#L267-L303)

```diff
-   38428: (II, JI, iI) => {
-     function pI(II, JI) {
-       let {
-         afterJoin: iI,
-         joining: pI,
-         idle: rI,
-         fetchFile: mI,
-         lJ: EI = () => !1
-       } = JI;
-       const gI = JI => {
-         JI >= II.length || EI() || iI((() => {
-           rI((() => {
-             EI() || (pI() ? gI(JI) : mI(II[JI]).catch((() => {})).finally((() => {
-               gI(JI + 1)
-             })))
-           }))
- ... (21 more removed lines; see GitHub link above)
+   13250: (OO, DO, MO) => {
+     MO.r(DO);
+     var TO = MO(7799),
+       SO = MO(13258),
+       HO = MO(13260),
+       IO = MO(2229);
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/135.js` (Changed code · before: `L305-L602` → after: `L188-L193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992eR188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992e) · [After (L188-L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/135.js#L188-L193) · [Before (L305-L602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/135.js#L305-L602)

```diff
- 
-     function mI(II) {
-       return rI = II, () => {
-         rI === II && (rI = null)
-       }
-     }
- 
-     function EI() {
-       return null !== rI
-     }
- 
-     function gI(II, JI, iI, mI) {
-       const EI = function(II, JI) {
-         return "randomCannon" === II || "randomFirecracker" === II ? "explosion" : II.startsWith("gun") ? /_shot_|^headshot/.test(JI) ? "combat" : null : II.startsWith("mob") ? "creature" : /^(hit\d*|bow|successfulBowHit)$/.test(JI) ? "combat" : /^(chestOpen|chestClose|doorOpen|d … [truncated]
-       }(II, JI);
-       if (null === EI || !rI) return;
- ... (282 more removed lines; see GitHub link above)
+     (0, IO.b)((OO => {
+       uO ??= new TO.Howl({
+         src: [...(0, HO.x)("uiClick").src]
+       });
+       const DO = uO.play(SO.e);
+       (0, SO.h)(uO, .5 * OO, DO)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/136.js` (kqlyxh.90a31328 → kq0h7.48001e13)

- **File**: `bundles/preprod.bloxd.io/chunks/js/136.js` (13 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00)

#### 1. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/136.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/136.js#L2)

```diff
- export const ids = [132, 136];
+ export const ids = [134, 136];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/136.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/136.js#L4)

```diff
-   42164: (II, JI, iI) => {
+   38528: (OO, DO, MO) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L6` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/136.js#L6-L7) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/136.js#L6)

```diff
-       recoverAudio: () => gI
+       countDecodesAs: () => LO,
+       decodedAudio: () => gO
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L8-L11` → after: `L9-L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L9-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/136.js#L9-L31) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/136.js#L8-L11)

```diff
-     var pI = iI(6468),
-       rI = iI(7927),
-       mI = iI(7280);
-     let EI = null;
+     var TO = MO(5914),
+       SO = MO(7799);
+     const HO = SO.Howler,
+       IO = new Map;
+     let uO = 0;
+     const kO = {
+         song: 0,
+         sound: 0
+       },
+       aO = new WeakMap,
+       QO = new WeakSet;
+ 
+     function LO(OO, DO) {
+       return aO.set(OO, DO), OO
+     }
+ 
+ ... (7 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L14-L31` → after: `L34-L74`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L34-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/136.js#L34-L74) · [Before (L14-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/136.js#L14-L31)

```diff
-       var JI;
-       const iI = rI.howlerOutput.ctx;
-       if (!iI) return;
-       if (null === (JI = EI) || void 0 === JI || JI.abort(), EI = null, "hidden" !== document.visibilityState && ("running" === iI.state ? (0, rI.howlerResumed)() : (0, rI.resumeHowler)(), II()), "running" === iI.state) return;
-       const gI = new AbortController;
-       EI = gI;
-       const wI = II => {
-         "running" !== iI.state ? (0, pI.e)(II.timeStamp, rI.resumeHowler) : gI.abort()
-       };
-       for (const pI of mI.f) document.addEventListener(pI, wI, {
-         capture: !0,
-         signal: gI.signal
-       });
-       iI.addEventListener("statechange", (() => {
-         "running" === iI.state && gI.abort()
-       }), {
- ... (2 more removed lines; see GitHub link above)
+       if (QO.has(OO)) return;
+       QO.add(OO);
+       const DO = 1 === OO.decodeAudioData.length,
+         MO = OO.decodeAudioData.bind(OO);
+       OO.decodeAudioData = (OO, TO, SO) => {
+         const QO = OO => {
+           const DO = HO._howls.filter((OO => "loaded" !== OO._state));
+           try {
+             null === TO || void 0 === TO || TO(OO)
+           } finally {
+             const MO = DO.find((OO => "loaded" === OO._state));
+             void 0 !== MO && "string" === typeof MO._src && function(OO, DO, MO) {
+               var TO;
+               uO += MO - (null !== (TO = IO.get(DO)) && void 0 !== TO ? TO : 0), IO.set(DO, MO);
+               const SO = aO.get(OO);
+               void 0 !== SO && kO[SO]++
+ ... (25 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L34` → after: `L77`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R77) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/136.js#L77) · [Before (L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/136.js#L34)

```diff
-   7927: (II, JI, iI) => {
+   7799: (OO, DO, MO) => {
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L45-L47` → after: `L88-L90`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R88) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L88-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/136.js#L88-L90) · [Before (L45-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/136.js#L45-L47)

```diff
-     var pI, rI = iI(7931),
-       mI = iI(6468),
-       EI = iI(7280);
+     var TO, SO = MO(7805),
+       HO = MO(2136),
+       IO = MO(7203);
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L53` → after: `L96`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R96) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/136.js#L96) · [Before (L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/136.js#L53)

```diff
-       if (gI.ctx || !gI.usingWebAudio || "undefined" === typeof AudioContext || !(0, EI.k)()) return;
+       if (uO.ctx || !uO.usingWebAudio || "undefined" === typeof AudioContext || !(0, IO.m)()) return;
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L65` → after: `L108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/136.js#L108) · [Before (L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/136.js#L65)

```diff
-       rI.gain.setValueAtTime(gI._muted ? 0 : null !== (II = gI._volume) && void 0 !== II ? II : 1, pI.currentTime), rI.connect(pI.destination), gI.ctx = pI, gI.masterGain = rI, null === (JI = gI._setup) || void 0 === JI || JI.call(gI)
+       SO.gain.setValueAtTime(uO._muted ? 0 : null !== (OO = uO._volume) && void 0 !== OO ? OO : 1, TO.currentTime), SO.connect(TO.destination), uO.ctx = TO, uO.masterGain = SO, null === (DO = uO._setup) || void 0 === DO || DO.call(uO)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L109` → after: `L152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/136.js#L152) · [Before (L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/136.js#L109)

```diff
-     }, (0, EI.k)() && (gI._unlockAudio = () => {
+     }, (0, IO.m)() && (uO._unlockAudio = () => {
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L134` → after: `L177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/136.js#L177) · [Before (L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/136.js#L134)

```diff
-           } else "afterPaint" === pI && (pI = "queued", (0, mI.e)(JI.timeStamp, (() => {
+           } else "afterPaint" === TO && (TO = "queued", (0, HO.c)(DO.timeStamp, (() => {
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L142` → after: `L185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/136.js#L185) · [Before (L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/136.js#L142)

```diff
-       for (const mI of EI.c) document.addEventListener(mI, MI, {
+       for (const HO of IO.e) document.addEventListener(HO, aO, {
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L207` → after: `L250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/136.js#L250) · [Before (L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/136.js#L207)

```diff
-     qI && (gI._autoSuspend = () => HI > 0 ? rI.Howler : qI()), Promise.all([iI.e(253), iI.e(252)]).then((() => iI(12950))).catch((II => {
+     wO && (uO._autoSuspend = () => pO > 0 ? SO.Howler : wO()), Promise.all([MO.e(262), MO.e(261)]).then((() => MO(13250))).catch((OO => {
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/137.js` (kqlyxh.90a31328 → kq0h7.48001e13)

- **File**: `bundles/preprod.bloxd.io/chunks/js/137.js` (17 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4)

#### 1. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L3` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/137.js#L2) · [Before (L3)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/137.js#L3)

```diff
- export const ids = [137];
+ export const ids = [134, 136, 137];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L5-L27` → after: `L4-L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L4-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/137.js#L4-L50) · [Before (L5-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/137.js#L5-L27)

```diff
-   7931: (II, JI, iI) => {
-     var pI;
-     ! function() {
-       var rI = function() {
-         this.init()
-       };
-       rI.prototype = {
-         init: function() {
-           var II = this || mI;
-           return II._counter = 1e3, II._html5AudioPool = [], II.html5PoolSize = 10, II._codecs = {}, II._howls = [], II._muted = !1, II._volume = 1, II._canPlayEvent = "canplaythrough", II._navigator = "undefined" !== typeof window && window.navigator ? window.navigator : null, I … [truncated]
-         },
-         volume: function(II) {
-           var JI = this || mI;
-           if (II = parseFloat(II), JI.ctx || eI(), "undefined" !== typeof II && II >= 0 && II <= 1) {
-             if (JI._volume = II, JI._muted) return JI;
-             JI.usingWebAudio && JI.masterGain.gain.setValueAtTime(II, mI.ctx.currentTime);
- ... (7 more removed lines; see GitHub link above)
+   38528: (OO, DO, MO) => {
+     MO.r(DO), MO.d(DO, {
+       countDecodesAs: () => LO,
+       decodedAudio: () => gO
+     });
+     var TO = MO(5914),
+       SO = MO(7799);
+     const HO = SO.Howler,
+       IO = new Map;
+     let uO = 0;
+     const kO = {
+         song: 0,
+         sound: 0
+       },
+       aO = new WeakMap,
+       QO = new WeakSet;
+ ... (31 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L41-L72` → after: `L53-L152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R53) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L53-L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/137.js#L53-L152) · [Before (L41-L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/137.js#L41-L72)

```diff
-         },
-         stop: function() {
-           for (var II = this || mI, JI = 0; JI < II._howls.length; JI++) II._howls[JI].stop();
-           return II
-         },
-         unload: function() {
-           for (var II = this || mI, JI = II._howls.length - 1; JI >= 0; JI--) II._howls[JI].unload();
-           return II.usingWebAudio && II.ctx && "undefined" !== typeof II.ctx.close && (II.ctx.close(), II.ctx = null, eI()), II
-         },
-         codecs: function(II) {
-           return (this || mI)._codecs[II.replace(/^x-/, "")]
-         },
-         _setup: function() {
-           var II = this || mI;
-           if (II.state = II.ctx && II.ctx.state || "suspended", II._autoSuspend(), !II.usingWebAudio)
-             if ("undefined" !== typeof Audio) try {
- ... (16 more removed lines; see GitHub link above)
+         };
+         if (!DO) return MO(OO, QO, SO);
+         const LO = MO(OO).then(QO);
+         return LO.catch((OO => {
+           null === SO || void 0 === SO || SO(OO)
+         })), LO
+       }
+     }(0, TO.d)(gO);
+     const EO = SO.Howl.prototype,
+       PO = EO.init;
+     EO.init = function(OO) {
+       return SO.Howler.volume(), HO.ctx && zO(HO.ctx), PO.call(this, OO)
+     };
+     const xO = EO.unload;
+     EO.unload = function() {
+       const OO = this._src,
+ ... (84 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L74-L125` → after: `L154-L180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L154-L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/137.js#L154-L180) · [Before (L74-L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/137.js#L74-L125)

```diff
-           if (!JI || "function" !== typeof JI.canPlayType) return II;
-           var iI = JI.canPlayType("audio/mpeg;").replace(/^no$/, ""),
-             pI = II._navigator ? II._navigator.userAgent : "",
-             rI = pI.match(/OPR\/([0-6].)/g),
-             EI = rI && parseInt(rI[0].split("/")[1], 10) < 33,
-             gI = -1 !== pI.indexOf("Safari") && -1 === pI.indexOf("Chrome"),
-             wI = pI.match(/Version\/(.*?) /),
-             MI = gI && wI && parseInt(wI[1], 10) < 15;
-           return II._codecs = {
-             mp3: !(EI || !iI && !JI.canPlayType("audio/mp3;").replace(/^no$/, "")),
-             mpeg: !!iI,
-             opus: !!JI.canPlayType('audio/ogg; codecs="opus"').replace(/^no$/, ""),
-             ogg: !!JI.canPlayType('audio/ogg; codecs="vorbis"').replace(/^no$/, ""),
-             oga: !!JI.canPlayType('audio/ogg; codecs="vorbis"').replace(/^no$/, ""),
-             wav: !!(JI.canPlayType('audio/wav; codecs="1"') || JI.canPlayType("audio/wav")).replace(/^no$/, ""),
-             aac: !!JI.canPlayType("audio/aac;").replace(/^no$/, ""),
- ... (36 more removed lines; see GitHub link above)
+     }
+     uO._setup = function() {
+       if (null === PO || void 0 === PO || PO.call(this), uO.ctx && uO.masterGain && EO.length > 0) {
+         const DO = EO;
+         EO = [];
+         for (const MO of DO) try {
+           MO()
+         } catch (OO) {
+           console.error("Audio output waiter failed", OO)
+         }
+       }
+     }, (0, IO.m)() && (uO._unlockAudio = () => {
+       const OO = uO.ctx;
+       if (uO._audioUnlocked || !OO) return;
+       uO.autoUnlock = !1;
+       const DO = OO.createBuffer(1, 1, 22050);
+ ... (11 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L128-L134` → after: `L183-L184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L183-L184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/137.js#L183-L184) · [Before (L128-L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/137.js#L128-L134)

```diff
-         _obtainHtml5Audio: function() {
-           var II = this || mI;
-           if (II._html5AudioPool.length) return II._html5AudioPool.pop();
-           var JI = (new Audio).play();
-           return JI && "undefined" !== typeof Promise && (JI instanceof Promise || "function" === typeof JI.then) && JI.catch((function() {
-             console.warn("HTML5 Audio pool exhausted, returning potentially locked audio object.")
-           })), new Audio
+         kO = () => {
+           XO(), SO()
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L136-L168` → after: `L186-L192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L186-L192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/137.js#L186-L192) · [Before (L136-L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/137.js#L136-L168)

```diff
-         _releaseHtml5Audio: function(II) {
-           var JI = this || mI;
-           return II._unlocked && JI._html5AudioPool.push(II), JI
-         },
-         _autoSuspend: function() {
-           var II = this;
-           if (II.autoSuspend && II.ctx && "undefined" !== typeof II.ctx.suspend && mI.usingWebAudio) {
-             for (var JI = 0; JI < II._howls.length; JI++)
-               if (II._howls[JI]._webAudio)
-                 for (var iI = 0; iI < II._howls[JI]._sounds.length; iI++)
-                   if (!II._howls[JI]._sounds[iI].Sx) return II;
-             return II._suspendTimer && clearTimeout(II._suspendTimer), II._suspendTimer = setTimeout((function() {
-               if (II.autoSuspend) {
-                 II._suspendTimer = null, II.state = "suspending";
-                 var JI = function() {
-                   II.state = "suspended", II._resumeAfterSuspend && (delete II._resumeAfterSuspend, II._autoResume())
- ... (17 more removed lines; see GitHub link above)
+         aO = DO => {
+           if (XO(), "inTap" === TO) {
+             if ("running" === OO.state) return;
+             console.warn("A click's resume after its frame left Howler's context suspended, so this click resumes it"), SO()
+           } else "afterPaint" === TO && (TO = "queued", (0, HO.c)(DO.timeStamp, (() => {
+             TO = "inTap", SO()
+           })))
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L170-L266` → after: `L194-L228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L194-L228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/137.js#L194-L228) · [Before (L170-L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/137.js#L170-L266)

```diff
-       EI.prototype = {
-         init: function(II) {
-           var JI = this;
-           return mI.ctx || eI(), JI._autoplay = II.autoplay || !1, JI._format = "string" !== typeof II.format ? II.format : [II.format], JI._html5 = II.html5 || !1, JI._muted = II.mute || !1, JI._loop = II.loop || !1, JI._pool = II.pool || 5, JI._preload = "boolean" !== typeof II … [truncated]
-             method: II.xhr && II.xhr.method ? II.xhr.method : "GET",
-             headers: II.xhr && II.xhr.headers ? II.xhr.headers : null,
-             withCredentials: !(!II.xhr || !II.xhr.withCredentials) && II.xhr.withCredentials
-           }, JI._duration = 0, JI._state = "unloaded", JI._sounds = [], JI._endTimers = {}, JI._queue = [], JI._playLock = !1, JI._onend = II.onend ? [{
-             Hx: II.onend
-           }] : [], JI._onfade = II.onfade ? [{
-             Hx: II.onfade
-           }] : [], JI._onload = II.onload ? [{
-             Hx: II.onload
-           }] : [], JI._onloaderror = II.onloaderror ? [{
-             Hx: II.onloaderror
-           }] : [], JI._onplayerror = II.onplayerror ? [{
- ... (81 more removed lines; see GitHub link above)
+       for (const HO of ["touchstart", "touchend"]) document.addEventListener(HO, kO, {
+         capture: !0,
+         signal: MO.signal
+       });
+       for (const HO of IO.e) document.addEventListener(HO, aO, {
+         capture: !0,
+         signal: MO.signal
+       })
+     });
+     let pO = 0;
+     const wO = null === (TO = uO._autoSuspend) || void 0 === TO ? void 0 : TO.bind(SO.Howler);
+ 
+     function CO() {
+       AO();
+       const {
+         ctx: OO,
+ ... (19 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L268-L617` → after: `L230-L366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L230-L366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/137.js#L230-L366) · [Before (L268-L617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/137.js#L268-L617)

```diff
-           if (!(MI >= eI)) {
-             var DI = gI._node;
-             if (iI._webAudio) {
-               var LI = function() {
-                 iI._playLock = !1, PI(), iI._refreshBuffer(gI);
-                 var II = gI._muted || iI._muted ? 0 : gI._volume;
-                 DI.gain.setValueAtTime(II, mI.ctx.currentTime), gI._playStart = mI.ctx.currentTime, "undefined" === typeof DI.bufferSource.start ? gI._loop ? DI.bufferSource.noteGrainOn(0, MI, 86400) : DI.bufferSource.noteGrainOn(0, MI, uI) : gI._loop ? DI.bufferSource.start(0, M … [truncated]
-                   iI._emit("play", gI._id), iI._loadQueue()
-                 }), 0)
-               };
-               "running" === mI.state && "interrupted" !== mI.ctx.state ? LI() : (iI._playLock = !0, iI.once("resume", LI), iI._clearTimer(gI._id))
-             } else {
-               var XI = function() {
-                 DI.currentTime = MI, DI.muted = gI._muted || iI._muted || mI._muted || DI.muted, DI.volume = gI._volume * mI.volume(), DI.playbackRate = gI._rate;
-                 try {
-                   var pI = DI.play();
- ... (334 more removed lines; see GitHub link above)
+           OO.suspend().then(TO, TO)
+         },
+         wake: KO
+       } : null
+     }
+ 
+     function ZO() {
+       uO._suspendTimer && (clearTimeout(uO._suspendTimer), uO._suspendTimer = null)
+     }
+ 
+     function KO() {
+       const OO = uO.ctx;
+       if (OO && "running" !== OO.state) {
+         if ("suspending" === uO.state) return uO._resumeAfterSuspend = !0, void OO.resume().catch((() => {}));
+         ZO(), OO.resume().then(sO, (() => {}))
+       }
+ ... (121 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L619-L632` → after: `L368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/137.js#L368) · [Before (L619-L632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/137.js#L619-L632)

```diff
-           return [II]
-         },
-         _refreshBuffer: function(II) {
-           return II._node.bufferSource = mI.ctx.createBufferSource(), II._node.bufferSource.buffer = wI[this._src], II._panner ? II._node.bufferSource.connect(II._panner) : II._node.bufferSource.connect(II._node), II._node.bufferSource.loop = II._loop, II._loop && (II._node.buffe … [truncated]
-         },
-         _cleanBuffer: function(II) {
-           var JI = mI._navigator && mI._navigator.vendor.indexOf("Apple") >= 0;
-           if (mI._scratchBuffer && II.bufferSource && (II.bufferSource.onended = null, II.bufferSource.disconnect(0), JI)) try {
-             II.bufferSource.buffer = mI._scratchBuffer
-           } catch (iI) {}
-           return II.bufferSource = null, this
-         },
-         _clearSound: function(II) {
-           /MSIE |Trident\//.test(mI._navigator && mI._navigator.userAgent) || (II.src = "data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA")
+           kO.length > 0 && (0, aO.e)(kO, OO)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L634-L669` → after: `L370-L392`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L370-L392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/137.js#L370-L392) · [Before (L634-L669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/137.js#L634-L669)

```diff
-       };
-       var gI = function(II) {
-         this._parent = II, this.init()
-       };
-       gI.prototype = {
-         init: function() {
-           var II = this,
-             JI = II._parent;
-           return II._muted = JI._muted, II._loop = JI._loop, II._volume = JI._volume, II._rate = JI._rate, II._seek = 0, II.Sx = !0, II._ended = !0, II._sprite = "__default", II._id = ++mI._counter, JI._sounds.push(II), II.create(), II
-         },
-         create: function() {
-           var II = this,
-             JI = II._parent,
-             iI = mI._muted || II._muted || II._parent._muted ? 0 : II._volume;
-           return JI._webAudio ? (II._node = "undefined" === typeof mI.ctx.createGain ? mI.ctx.createGainNode() : mI.ctx.createGain(), II._node.gain.setValueAtTime(iI, mI.ctx.currentTime), II._node.paused = !0, II._node.connect(mI.masterGain)) : mI.noAudio || (II._node = mI._obtai … [truncated]
-         },
- ... (20 more removed lines; see GitHub link above)
+       }({
+         ...QO,
+         fetchFile: IO.d,
+         canPlay: OO => !!uO.Howler.codecs(OO)
+       })
+   },
+   38579: (OO, DO, MO) => {
+     MO.d(DO, {
+       e: () => aO,
+       f: () => QO
+     });
+     var TO = MO(7799),
+       SO = MO(888);
+     const HO = {
+         underground: {
+           hz: 450,
+ ... (7 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L672-L688` → after: `L417-L467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L417-L467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/137.js#L417-L467) · [Before (L672-L688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/137.js#L672-L688)

```diff
-       var wI = {},
-         MI = function(II) {
-           var JI = II._src;
-           if (wI[JI]) return II._duration = wI[JI].duration, void kI(II);
-           if (/^data:[^;]+;base64,/.test(JI)) {
-             for (var iI = atob(JI.split(",")[1]), pI = new Uint8Array(iI.length), rI = 0; rI < iI.length; ++rI) pI[rI] = iI.charCodeAt(rI);
-             xI(pI.buffer, II)
-           } else {
-             var mI = new XMLHttpRequest;
-             mI.open(II._xhr.method, JI, !0), mI.withCredentials = II._xhr.withCredentials, mI.responseType = "arraybuffer", II._xhr.headers && Object.keys(II._xhr.headers).forEach((function(JI) {
-               mI.setRequestHeader(JI, II._xhr.headers[JI])
-             })), mI.onload = function() {
-               var JI = (mI.status + "")[0];
-               "0" === JI || "2" === JI || "3" === JI ? xI(mI.response, II) : II._emit("loaderror", null, "Failed loading audio file with status: " + mI.status + ".")
-             }, mI.onerror = function() {
-               II._webAudio && (II._html5 = !0, II._webAudio = !1, II._sounds = [], delete wI[JI], II.load())
- ... (1 more removed lines; see GitHub link above)
+       kO.set(IO, {
+         howl: HO,
+         id: DO,
+         muffle: MO,
+         restore: EO,
+         input: zO,
+         masterGain: aO
+       }), HO.once("stop", EO, DO), HO.loop(DO) || HO.once("end", EO, DO)
+     }
+ 
+     function QO(OO) {
+       (0, TO.whenAudioOutput)((() => {
+         (0, SO.d)((() => {
+           const {
+             ctx: DO,
+             masterGain: MO
+ ... (35 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L690-L733` → after: `L469-L505`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L469-L505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/137.js#L469-L505) · [Before (L690-L733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/137.js#L690-L733)

```diff
-         },
-         uI = function(II) {
-           try {
-             II.send()
-           } catch (JI) {
-             II.onerror()
-           }
-         },
-         xI = function(II, JI) {
-           var iI = function() {
-               JI._emit("loaderror", null, "Decoding audio data failed.")
-             },
-             pI = function(II) {
-               II && JI._sounds.length > 0 ? (wI[JI._src] = II, kI(JI, II)) : iI()
-             };
-           "undefined" !== typeof Promise && 1 === mI.ctx.decodeAudioData.length ? mI.ctx.decodeAudioData(II).then(pI).catch(iI) : mI.ctx.decodeAudioData(II, pI, iI)
- ... (28 more removed lines; see GitHub link above)
+           return MO
+         }(OO);
+         const TO = OO.createGain();
+         TO.gain.value = aO, QO.connect(MO).connect(TO).connect(DO)
+       }
+       return uO.set(MO, QO), QO
+     }
+   },
+   38538: (OO, DO, MO) => {
+     MO.d(DO, {
+       d: () => IO,
+       g: () => SO,
+       j: () => TO
+     });
+ 
+     function TO(OO) {
+ ... (21 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L735-L782` → after: `L507-L515`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R507) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L507-L515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/137.js#L507-L515) · [Before (L735-L782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/137.js#L735-L782)

```diff
-       }.apply(JI, [])) || (II.exports = pI), JI.Howler = mI, JI.Howl = EI, "undefined" !== typeof iI.g ? (iI.g.HowlerGlobal = rI, iI.g.Howler = mI, iI.g.Howl = EI, iI.g.Sound = gI) : "undefined" !== typeof window && (window.HowlerGlobal = rI, window.Howler = mI, window.Howl = EI, … [truncated]
-     }(),
-     function() {
-       var II;
-       HowlerGlobal.prototype._pos = [0, 0, 0], HowlerGlobal.prototype._orientation = [0, 0, -1, 0, 1, 0], HowlerGlobal.prototype.stereo = function(II) {
-         var JI = this;
-         if (!JI.ctx || !JI.ctx.listener) return JI;
-         for (var iI = JI._howls.length - 1; iI >= 0; iI--) JI._howls[iI].stereo(II);
-         return JI
-       }, HowlerGlobal.prototype.pos = function(II, JI, iI) {
-         var pI = this;
-         return pI.ctx && pI.ctx.listener ? (JI = "number" !== typeof JI ? pI._pos[1] : JI, iI = "number" !== typeof iI ? pI._pos[2] : iI, "number" !== typeof II ? pI._pos : (pI._pos = [II, JI, iI], "undefined" !== typeof pI.ctx.listener.positionX ? (pI.ctx.listener.positionX.setT … [truncated]
-       }, HowlerGlobal.prototype.orientation = function(II, JI, iI, pI, rI, mI) {
-         var EI = this;
-         if (!EI.ctx || !EI.ctx.listener) return EI;
-         var gI = EI._orientation;
- ... (32 more removed lines; see GitHub link above)
+         return !(this.voices.length >= this.maxVoices && !this.dropLeastWorth(this.voices, OO)) && (this.voices.push(OO), !0)
+       }
+       dropLeastWorth(OO, DO) {
+         let MO = null,
+           TO = 1 / 0;
+         for (const SO of OO) {
+           if (!SO.canStop()) continue;
+           const OO = HO(SO, DO.startMs);
+           OO < TO && (MO = SO, TO = OO)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L784-L789` → after: `L517-L536`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R517) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L517-L536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/137.js#L517-L536) · [Before (L784-L789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/137.js#L784-L789)

```diff
-         for (var mI = pI._getSoundIds(iI), EI = 0; EI < mI.length; EI++) {
-           var gI = pI._soundById(mI[EI]);
-           if (gI) {
-             if ("number" !== typeof II) return gI._stereo;
-             gI._stereo = II, gI._pos = [II, 0, 0], gI._node && (gI._pannerAttr.panningModel = "equalpower", gI._panner && gI._panner.pan || JI(gI, rI), "spatial" === rI ? "undefined" !== typeof gI._panner.positionX ? (gI._panner.positionX.setValueAtTime(II, Howler.ctx.currentTime … [truncated]
-           }
+         return !(!MO || DO.loudness < TO) && (this.voices.splice(this.voices.indexOf(MO), 1), MO.stop(), !0)
+       }
+     }
+   },
+   38565: (OO, DO, MO) => {
+     MO.d(DO, {
+       b: () => wO,
+       c: () => XO,
+       e: () => xO
+     });
+     var TO = MO(1687),
+       SO = MO(7799);
+     const HO = {
+         water: {
+           hz: 1600,
+           q: 1
+ ... (4 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L792-L811` → after: `L629-L641`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R629) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L629-L641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/137.js#L629-L641) · [Before (L792-L811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/137.js#L792-L811)

```diff
-       }, Howl.prototype.pos = function(II, iI, pI, rI) {
-         var mI = this;
-         if (!mI._webAudio) return mI;
-         if ("loaded" !== mI._state) return mI._queue.push({
-           event: "pos",
-           action: function() {
-             mI.pos(II, iI, pI, rI)
-           }
-         }), mI;
-         if (iI = "number" !== typeof iI ? 0 : iI, pI = "number" !== typeof pI ? -.5 : pI, "undefined" === typeof rI) {
-           if ("number" !== typeof II) return mI._pos;
-           mI._pos = [II, iI, pI]
-         }
-         for (var EI = mI._getSoundIds(rI), gI = 0; gI < EI.length; gI++) {
-           var wI = mI._soundById(EI[gI]);
-           if (wI) {
- ... (4 more removed lines; see GitHub link above)
+       }
+     }
+     class SO {
+       constructor() {
+         let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
+         this.booleans = {}, this._onUpdate = void 0, this._onUpdate = OO
+       }
+       setBooleanType(OO, DO) {
+         const MO = this._getTotalBooleanVal();
+         this.booleans[OO] = !!DO;
+         const TO = this.getTotalBooleanVal();
+         var SO;
+         TO !== MO && (null === (SO = this._onUpdate) || void 0 === SO || SO.call(this, TO, this.booleans));
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L813-L832` → after: `L643-L669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R643) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L643-L669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/137.js#L643-L669) · [Before (L813-L832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/137.js#L813-L832)

```diff
-       }, Howl.prototype.orientation = function(II, iI, pI, rI) {
-         var mI = this;
-         if (!mI._webAudio) return mI;
-         if ("loaded" !== mI._state) return mI._queue.push({
-           event: "orientation",
-           action: function() {
-             mI.orientation(II, iI, pI, rI)
-           }
-         }), mI;
-         if (iI = "number" !== typeof iI ? mI._orientation[1] : iI, pI = "number" !== typeof pI ? mI._orientation[2] : pI, "undefined" === typeof rI) {
-           if ("number" !== typeof II) return mI._orientation;
-           mI._orientation = [II, iI, pI]
-         }
-         for (var EI = mI._getSoundIds(rI), gI = 0; gI < EI.length; gI++) {
-           var wI = mI._soundById(EI[gI]);
-           if (wI) {
- ... (4 more removed lines; see GitHub link above)
+       }
+       removeBoolean(OO) {
+         const DO = this._getTotalBooleanVal();
+         delete this.booleans[OO];
+         const MO = this._getTotalBooleanVal();
+         var TO;
+         null !== MO && MO !== DO && (null === (TO = this._onUpdate) || void 0 === TO || TO.call(this, MO, this.booleans));
+         return null !== MO && void 0 !== MO && MO
+       }
+       getBooleanType(OO) {
+         return this.booleans[OO]
+       }
+       getTotalBooleanVal() {
+         throw new Error("This is an abstract class, use BooleanAndCombinator")
+       }
+       forceUpdate() {
+ ... (11 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L893` → after: `L672-L686`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R672) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L672-L686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/137.js#L672-L686) · [Before (L893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/137.js#L893)

```diff
-     }()
+       _getTotalBooleanVal() {
+         let OO = !1,
+           DO = !1;
+         for (const MO in this.booleans) OO = !0, DO ||= this.booleans[MO];
+         return OO ? DO : null
+       }
+     }
+   },
+   38582: (OO, DO, MO) => {
+     MO.d(DO, {
+       e: () => TO,
+       h: () => SO
+     });
+     const TO = 15,
+       SO = 3
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/138.js` (kqlyxh.90a31328 → kq0h7.48001e13)

- **File**: `bundles/preprod.bloxd.io/chunks/js/138.js` (16 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad)

#### 1. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/138.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/138.js#L2)

```diff
- export const ids = [138];
+ export const ids = [134, 138];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L4` → after: `L4-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L4-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/138.js#L4-L12) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/138.js#L4)

```diff
-   56236: II => {
+   41776: (OO, DO, MO) => {
+     MO.r(DO), MO.d(DO, {
+       recoverAudio: () => uO
+     });
+     var TO = MO(2136),
+       SO = MO(7799),
+       HO = MO(7203);
+     let IO = null;
+ 
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L6-L7` → after: `L14-L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L14-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/138.js#L14-L31) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/138.js#L6-L7)

```diff
-       var JI = new Error("Cannot find module '" + II + "'");
-       throw JI.code = "MODULE_NOT_FOUND", JI
+       var DO;
+       const MO = SO.howlerOutput.ctx;
+       if (!MO) return;
+       if (null === (DO = IO) || void 0 === DO || DO.abort(), IO = null, "hidden" !== document.visibilityState && ("running" === MO.state ? (0, SO.howlerResumed)() : (0, SO.resumeHowler)(), OO()), "running" === MO.state) return;
+       const uO = new AbortController;
+       IO = uO;
+       const kO = OO => {
+         "running" !== MO.state ? (0, TO.c)(OO.timeStamp, SO.resumeHowler) : uO.abort()
+       };
+       for (const TO of HO.i) document.addEventListener(TO, kO, {
+         capture: !0,
+         signal: uO.signal
+       });
+       MO.addEventListener("statechange", (() => {
+         "running" === MO.state && uO.abort()
+       }), {
+ ... (2 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L22-L24` → after: `L34-L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L34-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/138.js#L34-L43) · [Before (L22-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/138.js#L22-L24)

```diff
-   56206: (II, JI, iI) => {
-     iI.d(JI, {
-       b: () => pI
+   7799: (OO, DO, MO) => {
+     MO.r(DO), MO.d(DO, {
+       Howl: () => SO.Howl,
+       Howler: () => SO.Howler,
+       howlerOutput: () => kO,
+       howlerResumed: () => UO,
+       musicOutput: () => CO,
+       readyAudioContext: () => AO,
+       resumeHowler: () => KO,
+       whenAudioOutput: () => xO
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L26-L4356` → after: `L45-L62`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L45-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/138.js#L45-L62) · [Before (L26-L4356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/138.js#L26-L4356)

```diff
-     const pI = String.raw`
- 	/** The ID of the player running the code.
- 	 *
- 	 * Lobby code usually has nobody running it, so this is null.
- 	 */
- 	declare const myId: string | null
- 	/** The position of the code block or press to code board */
- 	declare const thisPos: [number, number, number]
- 	/** The owner of the current custom lobby */
- 	declare const lobbyOwnerId: string | null
- 
- 	interface Console {
- 		/** Log a message to chat. */
- 		log(message: any): void
- 	}
- 	declare const console: Console
- ... (4315 more removed lines; see GitHub link above)
+     var TO, SO = MO(7805),
+       HO = MO(2136),
+       IO = MO(7203);
+     const uO = SO.Howler,
+       kO = uO;
+ 
+     function aO() {
+       var OO, DO;
+       if (uO.ctx || !uO.usingWebAudio || "undefined" === typeof AudioContext || !(0, IO.m)()) return;
+       const MO = navigator.audioSession;
+       let TO;
+       "auto" === (null === MO || void 0 === MO ? void 0 : MO.type) && (MO.type = "ambient");
+       try {
+         TO = new AudioContext({
+           sampleRate: 44100
+         })
+ ... (2 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L4359-L4371` → after: `L67-L80`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR67) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L67-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/138.js#L67-L80) · [Before (L4359-L4371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/138.js#L4359-L4371)

```diff
-     iI.d(JI, {
-       c: () => wI,
-       f: () => MI,
-       g: () => gI,
-       i: () => pI,
-       j: () => rI,
-       l: () => mI,
-       n: () => EI,
-       p: () => uI,
-       r: () => xI
-     });
-     const rI = pI("\\w$."),
-       mI = pI("\\w.,");
+     uO._mobileUnloaded = !0;
+     const QO = uO.volume.bind(SO.Howler);
+     uO.volume = function() {
+       return aO(), QO(...arguments)
+     };
+     const LO = uO.mute.bind(SO.Howler);
+     uO.mute = OO => (aO(), LO(OO));
+     const gO = SO.Howl.prototype,
+       zO = gO.init;
+     gO.init = function(OO) {
+       return aO(), zO.call(this, OO)
+     };
+     let EO = [];
+     const PO = uO._setup;
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L4374` → after: `L83`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR83) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/138.js#L83) · [Before (L4374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/138.js#L4374)

```diff
-       return JI => wI(JI, II)
+       uO.ctx && uO.masterGain ? OO() : EO.push(OO)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L4377-L4378` → after: `L86-L97`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR86) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L86-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/138.js#L86-L97) · [Before (L4377-L4378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/138.js#L4377-L4378)

```diff
-     function gI(II) {
-       return JI => !II.test(JI.input.slice(0, JI.index))
+     function XO() {
+       for (; uO._html5AudioPool.length < uO.html5PoolSize;) {
+         const OO = new Audio;
+         OO._unlocked = !0, uO._releaseHtml5Audio(OO)
+       }
+       for (const DO of uO._howls)
+         if (!DO._webAudio)
+           for (const MO of DO._getSoundIds()) {
+             var OO;
+             const TO = null === (OO = DO._soundById(MO)) || void 0 === OO ? void 0 : OO._node;
+             TO && !TO._unlocked && (TO._unlocked = !0, TO.load())
+           }
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L4380-L4382` → after: `L99-L177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR99) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L99-L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/138.js#L99-L177) · [Before (L4380-L4382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/138.js#L4380-L4382)

```diff
- 
-     function wI(II, JI) {
-       return II.index > 0 && new RegExp(`[${JI}]`).test(II.input[II.index - 1])
+     uO._setup = function() {
+       if (null === PO || void 0 === PO || PO.call(this), uO.ctx && uO.masterGain && EO.length > 0) {
+         const DO = EO;
+         EO = [];
+         for (const MO of DO) try {
+           MO()
+         } catch (OO) {
+           console.error("Audio output waiter failed", OO)
+         }
+       }
+     }, (0, IO.m)() && (uO._unlockAudio = () => {
+       const OO = uO.ctx;
+       if (uO._audioUnlocked || !OO) return;
+       uO.autoUnlock = !1;
+       const DO = OO.createBuffer(1, 1, 22050);
+       uO._scratchBuffer = DO;
+ ... (63 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L4385-L4416` → after: `L180-L181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L180-L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/138.js#L180-L181) · [Before (L4385-L4416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/138.js#L4385-L4416)

```diff
-     function MI(II, JI, iI) {
-       return function(II) {
-         return void 0 !== II && "function" !== typeof II
-       }(iI) ? function(II, JI, iI) {
-         const pI = JI.flags.replace(/[gy]/g, ""),
-           rI = new RegExp(`[^${iI}](?:${JI.source})`, `${pI}g`),
-           mI = [],
-           EI = iI => {
-             const pI = iI.index + iI[0].length;
-             return ("" === iI[0] ? kI(II, JI, pI) : pI) - 1
-           },
-           gI = new RegExp(`(?:${JI.source})`, `${pI}y`).exec(II);
-         if (gI) {
-           if (mI.push(gI), !JI.global) return mI;
-           rI.lastIndex = EI(gI)
-         }
- ... (16 more removed lines; see GitHub link above)
+     function ZO() {
+       uO._suspendTimer && (clearTimeout(uO._suspendTimer), uO._suspendTimer = null)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L4419-L4423` → after: `L184-L189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L184-L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/138.js#L184-L189) · [Before (L4419-L4423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/138.js#L4419-L4423)

```diff
-     function uI(II, JI, iI, pI) {
-       let rI = "",
-         mI = 0;
-       for (const EI of MI(II, JI, iI)) rI += II.slice(mI, EI.index) + pI(EI), mI = EI.index + EI[0].length;
-       return rI + II.slice(mI)
+     function KO() {
+       const OO = uO.ctx;
+       if (OO && "running" !== OO.state) {
+         if ("suspending" === uO.state) return uO._resumeAfterSuspend = !0, void OO.resume().catch((() => {}));
+         ZO(), OO.resume().then(sO, (() => {}))
+       }
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L4426-L4430` → after: `L192-L193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L192-L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/138.js#L192-L193) · [Before (L4426-L4430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/138.js#L4426-L4430)

```diff
-     function xI(II, JI, iI) {
-       const pI = [];
-       let rI = 0;
-       for (const mI of MI(II, JI, iI)) pI.push(II.slice(rI, mI.index)), rI = mI.index + mI[0].length;
-       return [...pI, II.slice(rI)]
+     function UO() {
+       "suspending" !== uO.state ? sO() : uO._resumeAfterSuspend = !0
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L4433` → after: `L196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/138.js#L196) · [Before (L4433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/138.js#L4433)

```diff
-     function kI(II, JI, iI) {
+     function sO() {
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L4435` → after: `L198-L200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L198-L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/138.js#L198-L200) · [Before (L4435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/138.js#L4435)

```diff
-       return iI + (JI.unicode && (null !== (pI = II.codePointAt(iI)) && void 0 !== pI ? pI : 0) > 65535 ? 2 : 1)
+       uO.state = "running";
+       for (const DO of uO._howls) DO._emit("resume");
+       null === (OO = uO._autoSuspend) || void 0 === OO || OO.call(uO)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L4437-L4441` → after: `L202-L205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L202-L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/138.js#L202-L205) · [Before (L4437-L4441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/138.js#L4437-L4441)

```diff
-   },
-   56284: II => {
-     function JI(II) {
-       var JI = new Error("Cannot find module '" + II + "'");
-       throw JI.code = "MODULE_NOT_FOUND", JI
+ 
+     function AO() {
+       var OO;
+       (uO.volume(), uO.ctx && uO.autoUnlock) && (null === (OO = uO._unlockAudio) || void 0 === OO || OO.call(uO))
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L4443-L4452` → after: `L207-L210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L207-L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/138.js#L207-L210) · [Before (L4443-L4452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/138.js#L4443-L4452)

```diff
-     JI.keys = () => [], JI.resolve = JI, JI.id = 56284, II.exports = JI
-   },
-   56231: () => {},
-   56271: () => {},
-   56249: () => {},
-   56289: () => {},
-   56263: () => {},
-   56256: () => {},
-   56247: () => {},
-   56279: () => {}
+     wO && (uO._autoSuspend = () => pO > 0 ? SO.Howler : wO()), Promise.all([MO.e(262), MO.e(261)]).then((() => MO(13250))).catch((OO => {
+       console.error("Button click sound failed to load", OO)
+     }))
+   }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/139.js` (kqlyxh.90a31328 → kq0h7.48001e13)

- **File**: `bundles/preprod.bloxd.io/chunks/js/139.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226)

#### 1. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L4-L56` → after: `L5-L163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L5-L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/139.js#L5-L163) · [Before (L4-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/139.js#L4-L56)

```diff
-   9824: (II, JI, iI) => {
-     iI.d(JI, {
-       e: () => kI,
-       i: () => eI,
-       l: () => xI,
-       n: () => PI
-     });
-     var pI = iI(66),
-       rI = iI(7943),
-       mI = iI(2066),
-       EI = iI(7938),
-       gI = iI(9826),
-       wI = iI(1481);
-     const MI = "shaderPackListingView",
-       uI = "shaderPackListingFilterOpen";
- 
- ... (37 more removed lines; see GitHub link above)
+   7805: (OO, DO, MO) => {
+     var TO;
+     ! function() {
+       var SO = function() {
+         this.init()
+       };
+       SO.prototype = {
+         init: function() {
+           var OO = this || HO;
+           return OO._counter = 1e3, OO._html5AudioPool = [], OO.html5PoolSize = 10, OO._codecs = {}, OO._howls = [], OO._muted = !1, OO._volume = 1, OO._canPlayEvent = "canplaythrough", OO._navigator = "undefined" !== typeof window && window.navigator ? window.navigator : null, O … [truncated]
+         },
+         volume: function(OO) {
+           var DO = this || HO;
+           if (OO = parseFloat(OO), DO.ctx || zO(), "undefined" !== typeof OO && OO >= 0 && OO <= 1) {
+             if (DO._volume = OO, DO._muted) return DO;
+             DO.usingWebAudio && DO.masterGain.gain.setValueAtTime(OO, HO.ctx.currentTime);
+ ... (143 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L58-L68` → after: `L165-L632`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L165-L632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/139.js#L165-L632) · [Before (L58-L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/139.js#L58-L68)

```diff
-       }), [II, JI]), {
-         isFavourite: II => null === iI ? null : iI.has(II),
-         toggle: function(JI) {
-           if (null === iI || EI.current.has(JI)) return;
-           EI.current.add(JI);
-           const pI = !iI.has(JI);
-           gI(JI, pI), (pI ? mI.e.favouriteShaderPack(II, JI) : mI.e.unfavouriteShaderPack(II, JI)).catch((II => {
-             console.error("Failed to change a favourite shader pack", II), gI(JI, !pI)
-           })).finally((() => {
-             EI.current.delete(JI)
-           }))
+       };
+       var HO = new SO,
+         IO = function(OO) {
+           OO.src && 0 !== OO.src.length ? this.init(OO) : console.error("An array of source files must be passed with any new Howl.")
+         };
+       IO.prototype = {
+         init: function(OO) {
+           var DO = this;
+           return HO.ctx || zO(), DO._autoplay = OO.autoplay || !1, DO._format = "string" !== typeof OO.format ? OO.format : [OO.format], DO._html5 = OO.html5 || !1, DO._muted = OO.mute || !1, DO._loop = OO.loop || !1, DO._pool = OO.pool || 5, DO._preload = "boolean" !== typeof OO … [truncated]
+             method: OO.xhr && OO.xhr.method ? OO.xhr.method : "GET",
+             headers: OO.xhr && OO.xhr.headers ? OO.xhr.headers : null,
+             withCredentials: !(!OO.xhr || !OO.xhr.withCredentials) && OO.xhr.withCredentials
+           }, DO._duration = 0, DO._state = "unloaded", DO._sounds = [], DO._endTimers = {}, DO._queue = [], DO._playLock = !1, DO._onend = OO.onend ? [{
+             PL: OO.onend
+           }] : [], DO._onfade = OO.onfade ? [{
+             PL: OO.onfade
+ ... (452 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L138-L226` → after: `L635-L636`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R635) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L635-L636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/139.js#L635-L636) · [Before (L138-L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/139.js#L138-L226)

```diff
- 
-     function XI(II, JI) {
-       return II.withFeatures.includes(JI) ? "with" : II.withoutFeatures.includes(JI) ? "without" : null
-     }
- 
-     function HI(II) {
-       return null === II ? "with" : "with" === II ? "without" : null
-     }
- 
-     function qI(II) {
-       return "with" === II ? "only" : null === II ? "include" : void 0
-     }
- 
-     function hI(II, JI) {
-       const iI = XI(II, JI),
-         pI = II => II.filter((II => II !== JI));
- ... (73 more removed lines; see GitHub link above)
+       var uO = function(OO) {
+         this._parent = OO, this.init()
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L228-L286` → after: `L638-L737`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R638) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L638-L737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/139.js#L638-L737) · [Before (L228-L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/139.js#L228-L286)

```diff
- 
-     function fI(II) {
-       return Math.round(100 * Math.max(0, 1 - 1 / II))
-     }
- 
-     function sI(II, JI, iI, rI) {
-       const mI = [];
-       II.isBanned && mI.push({
-         tone: "warning",
-         text: rI("shaderPackListing:ownerBanned"),
-         detail: null
-       });
-       const {
-         pending: EI
-       } = II;
-       if (null === II.brokenError || EI && !EI.error || mI.push({
- ... (43 more removed lines; see GitHub link above)
+       uO.prototype = {
+         init: function() {
+           var OO = this,
+             DO = OO._parent;
+           return OO._muted = DO._muted, OO._loop = DO._loop, OO._volume = DO._volume, OO._rate = DO._rate, OO._seek = 0, OO.WL = !0, OO._ended = !0, OO._sprite = "__default", OO._id = ++HO._counter, DO._sounds.push(OO), OO.create(), OO
+         },
+         create: function() {
+           var OO = this,
+             DO = OO._parent,
+             MO = HO._muted || OO._muted || OO._parent._muted ? 0 : OO._volume;
+           return DO._webAudio ? (OO._node = "undefined" === typeof HO.ctx.createGain ? HO.ctx.createGainNode() : HO.ctx.createGain(), OO._node.gain.setValueAtTime(MO, HO.ctx.currentTime), OO._node.paused = !0, OO._node.connect(HO.masterGain)) : HO.noAudio || (OO._node = HO._obtai … [truncated]
+         },
+         reset: function() {
+           var OO = this,
+             DO = OO._parent;
+           return OO._muted = DO._muted, OO._loop = DO._loop, OO._volume = DO._volume, OO._rate = DO._rate, OO._seek = 0, OO._rateSeek = 0, OO.WL = !0, OO._ended = !0, OO._sprite = "__default", OO._id = ++HO._counter, OO
+ ... (84 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L288-L328` → after: `L739-L782`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R739) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L739-L782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/139.js#L739-L782) · [Before (L288-L328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/139.js#L288-L328)

```diff
-       const [mI, EI] = (0, pI.useState)(null !== (iI = rI.g.getItem(II)) && void 0 !== iI ? iI : JI);
-       return [mI, JI => {
-         rI.g.setItem(II, JI), EI(JI)
-       }]
-     }
-   },
-   7943: (II, JI, iI) => {
-     iI.d(JI, {
-       B: () => mI,
-       C: () => gI,
-       E: () => EI,
-       G: () => pI,
-       H: () => kI,
-       K: () => uI,
-       L: () => ZI,
-       P: () => xI,
- ... (25 more removed lines; see GitHub link above)
+       HowlerGlobal.prototype._pos = [0, 0, 0], HowlerGlobal.prototype._orientation = [0, 0, -1, 0, 1, 0], HowlerGlobal.prototype.stereo = function(OO) {
+         var DO = this;
+         if (!DO.ctx || !DO.ctx.listener) return DO;
+         for (var MO = DO._howls.length - 1; MO >= 0; MO--) DO._howls[MO].stereo(OO);
+         return DO
+       }, HowlerGlobal.prototype.pos = function(OO, DO, MO) {
+         var TO = this;
+         return TO.ctx && TO.ctx.listener ? (DO = "number" !== typeof DO ? TO._pos[1] : DO, MO = "number" !== typeof MO ? TO._pos[2] : MO, "number" !== typeof OO ? TO._pos : (TO._pos = [OO, DO, MO], "undefined" !== typeof TO.ctx.listener.positionX ? (TO.ctx.listener.positionX.setT … [truncated]
+       }, HowlerGlobal.prototype.orientation = function(OO, DO, MO, TO, SO, HO) {
+         var IO = this;
+         if (!IO.ctx || !IO.ctx.listener) return IO;
+         var uO = IO._orientation;
+         return DO = "number" !== typeof DO ? uO[1] : DO, MO = "number" !== typeof MO ? uO[2] : MO, TO = "number" !== typeof TO ? uO[3] : TO, SO = "number" !== typeof SO ? uO[4] : SO, HO = "number" !== typeof HO ? uO[5] : HO, "number" !== typeof OO ? uO : (IO._orientation = [OO, D … [truncated]
+       }, Howl.prototype.init = (OO = Howl.prototype.init, function(DO) {
+         var MO = this;
+         return MO._orientation = DO.orientation || [1, 0, 0], MO._stereo = DO.stereo || null, MO._pos = DO.pos || null, MO._pannerAttr = {
+ ... (28 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L330-L355` → after: `L784-L891`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R784) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L784-L891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/139.js#L784-L891) · [Before (L330-L355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/139.js#L330-L355)

```diff
-       },
-       mI = ["popular", "updated", "newest"],
-       EI = 3,
-       gI = 32,
-       wI = 300;
- 
-     function MI(II, JI) {
-       return II.slice(0, JI).replace(/[\uD800-\uDBFF]$/, "")
-     }
-     const uI = 64,
-       xI = 512,
-       kI = 18e5;
- 
-     function eI(II) {
-       const JI = II,
-         iI = null === JI || void 0 === JI ? void 0 : JI.files;
- ... (10 more removed lines; see GitHub link above)
+         for (var HO = TO._getSoundIds(MO), IO = 0; IO < HO.length; IO++) {
+           var uO = TO._soundById(HO[IO]);
+           if (uO) {
+             if ("number" !== typeof OO) return uO._stereo;
+             uO._stereo = OO, uO._pos = [OO, 0, 0], uO._node && (uO._pannerAttr.panningModel = "equalpower", uO._panner && uO._panner.pan || DO(uO, SO), "spatial" === SO ? "undefined" !== typeof uO._panner.positionX ? (uO._panner.positionX.setValueAtTime(OO, Howler.ctx.currentTime … [truncated]
+           }
+         }
+         return TO
+       }, Howl.prototype.pos = function(OO, MO, TO, SO) {
+         var HO = this;
+         if (!HO._webAudio) return HO;
+         if ("loaded" !== HO._state) return HO._queue.push({
+           event: "pos",
+           action: function() {
+             HO.pos(OO, MO, TO, SO)
+           }
+ ... (92 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L357-L382` → after: `L893`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R893) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/139.js#L893) · [Before (L357-L382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/139.js#L357-L382)

```diff
-     }
-     const DI = "Bloxdhub",
-       LI = "https://bloxdhub.com/shaders";
- 
-     function XI(II) {
-       return `https://bloxdhub.com/workshop/${encodeURIComponent(II)}`
-     }
-     const HI = "Screenshot generation failed.",
-       qI = "Its screenshots couldn't be generated:";
- 
-     function hI(II) {
-       var JI;
-       return II === HI || null !== (JI = null === II || void 0 === II ? void 0 : II.startsWith(qI)) && void 0 !== JI && JI
-     }
- 
-     function ZI(II, JI) {
- ... (10 more removed lines; see GitHub link above)
+     }()
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/140.js` (kqlyxh.90a31328 → kq0h7.48001e13)

- **File**: `bundles/preprod.bloxd.io/chunks/js/140.js` (45 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1)

#### 1. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L4-L295` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/140.js#L4) · [Before (L4-L295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/140.js#L4-L295)

```diff
-   45150: (II, JI, iI) => {
-     iI.d(JI, {
-       e: () => MI
-     });
-     var pI = iI(9891),
-       rI = iI(5158),
-       mI = iI(8077),
-       EI = iI(45154),
-       gI = iI(1453);
-     const wI = {
-       none: {
-         title: "shaderPack:choiceNone",
-         subtitle: "shaderPack:noneSubtitle"
-       },
-       low: {
-         title: "shaderPack:choiceLow",
- ... (276 more removed lines; see GitHub link above)
+   55574: OO => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L297-L329` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/140.js#L6-L7) · [Before (L297-L329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/140.js#L297-L329)

```diff
-       let {
-         to: JI,
-         className: iI,
-         children: pI
-       } = II;
-       const rI = PI(),
-         EI = DI(),
-         gI = LI(rI);
-       return "leaveGame" === rI ? (0, eI.jsx)("a", {
-         className: iI,
-         role: "link",
-         tabIndex: 0,
-         "data-pad-focusable": !0,
-         onClick: () => {
-           gI(JI)
-         },
- ... (17 more removed lines; see GitHub link above)
+       var DO = new Error("Cannot find module '" + OO + "'");
+       throw DO.code = "MODULE_NOT_FOUND", DO
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L332` → after: `L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/140.js#L11) · [Before (L332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/140.js#L332)

```diff
-   45172: (II, JI, iI) => {
+   55636: (OO, DO, MO) => {
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L334-L401` → after: `L13-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L13-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/140.js#L13-L14) · [Before (L334-L401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/140.js#L334-L401)

```diff
-       c: () => xI
-     });
-     var pI = iI(1427),
-       rI = iI.n(pI),
-       mI = iI(2008),
-       EI = iI(7938),
-       gI = iI(8077),
-       wI = iI(45160),
-       MI = iI(45163),
-       uI = iI(1453);
- 
-     function xI(II) {
-       let {
-         pack: JI,
-         keptAside: iI,
-         removeDisabled: pI,
- ... (52 more removed lines; see GitHub link above)
+       e: () => TO,
+       i: () => SO
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L403-L424` → after: `L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R16) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/140.js#L16) · [Before (L403-L424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/140.js#L403-L424)

```diff
-     iI(66);
-     var pI = iI(1427),
-       rI = iI.n(pI),
-       mI = iI(5837),
-       EI = iI(1908),
-       gI = iI(5807),
-       wI = iI(9885),
-       MI = iI(9848),
-       uI = iI(45154),
-       xI = iI(1453);
-     const kI = {
-         ready: "shaderPack:statusReady",
-         readyAfterReload: "shaderPack:statusReadyAfterReload",
-         noWebGpu: "shaderPack:statusNoWebGpu",
-         offNoWebGpu: "shaderPack:statusOffNoWebGpu",
-         failed: "shaderPack:statusFailed",
- ... (6 more removed lines; see GitHub link above)
+     const TO = "Sends one question to the AI",
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L426-L484` → after: `L18-L20`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L18-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/140.js#L18-L20) · [Before (L426-L484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/140.js#L426-L484)

```diff
-         failed: "shaderPack:statusFailedPreset",
-         failedRecheck: "shaderPack:statusFailedRecheckPreset",
-         unchecked: "shaderPack:statusUncheckedPreset",
-         noWebGpu: "shaderPack:statusOffNoWebGpu"
-       };
- 
-     function PI(II, JI, iI) {
-       const pI = void 0 !== JI.preset ? eI[II] : void 0;
-       return void 0 !== pI ? pI : "failed" === II && iI ? "shaderPack:notThisBrowser" : "failedRecheck" === II && JI.listing ? "shaderPack:statusFailedRecheckListed" : kI[II]
-     }
- 
-     function DI(II) {
-       var JI, iI;
-       let {
-         stored: pI,
-         checking: kI,
- ... (43 more removed lines; see GitHub link above)
+         title: TO,
+         "data-asks-ai": !0
+       }
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L486` → after: `L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R22) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/140.js#L22) · [Before (L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/140.js#L486)

```diff
-   45154: (II, JI, iI) => {
+   55542: (OO, DO, MO) => {
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L488-L491` → after: `L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/140.js#L24) · [Before (L488-L491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/140.js#L488-L491)

```diff
-       c: () => EI,
-       e: () => uI,
-       i: () => gI,
-       l: () => wI
+       b: () => TO
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L493-L496` → after: `L26-L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L26-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/140.js#L26-L35) · [Before (L493-L496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/140.js#L493-L496)

```diff
-     var pI = iI(5807),
-       rI = iI(9891),
-       mI = iI(9895);
-     const EI = ["none", ...rI.SHADER_PACK_PRESETS, "custom"];
+     const TO = String.raw`
+ 	/** The ID of the player running the code.
+ 	 *
+ 	 * Lobby code usually has nobody running it, so this is null.
+ 	 */
+ 	declare const myId: string | null
+ 	/** The position of the code block or press to code board */
+ 	declare const thisPos: [number, number, number]
+ 	/** The owner of the current custom lobby */
+ 	declare const lobbyOwnerId: string | null
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L498-L500` → after: `L37-L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R37) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L37-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/140.js#L37-L41) · [Before (L498-L500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/140.js#L498-L500)

```diff
-     function gI(II) {
-       return null === II ? "none" : (0, rI.isShaderPackPreset)(II.preset) ? II.preset : "custom"
-     }
+ 	interface Console {
+ 		/** Log a message to chat. */
+ 		log(message: any): void
+ 	}
+ 	declare const console: Console
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L502-L505` → after: `L43-L1864`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L43-L1864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/140.js#L43-L1864) · [Before (L502-L505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/140.js#L502-L505)

```diff
-     function wI(II, JI, iI, rI, EI) {
-       const gI = (0, mI.storedPackOutcome)(II, EI);
-       return "none" === gI.kind ? "noCompiler" === gI.reason ? JI ? "checking" : "noCompiler" : "presetOff" === gI.reason ? (0, mI.shaderPackNeedsCheck)(II, EI) ? MI(JI, iI) : "failedRecheck" : "otherApiVersion" === gI.reason ? "wrongApiVersion" : "failed" : (0, pI.p)() ? "harnes … [truncated]
-     }
+ 	interface GameApi {
+ 		/** The ID of the player running the code.
+ 		 *
+ 		 * Lobby code usually has nobody running it, so this is null.
+ 		 */
+ 		myId: string | null
+ 		/** The position of the code block or press to code board */
+ 		thisPos: [number, number, number]
+ 		/** The owner of the current custom lobby */
+ 		lobbyOwnerId: string | null
+ 		/**
+  * Get position of a player / entity.
+  * @param entityId
+  */
+ getPosition(entityId: EntityId): Pos
+ /**
+ ... (1806 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L507-L509` → after: `L1866-L2308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R1866) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L1866-L2308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/140.js#L1866-L2308) · [Before (L507-L509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/140.js#L507-L509)

```diff
-     function MI(II, JI) {
-       return II ? "checking" : !1 === JI ? "noWebGpu" : "unchecked"
-     }
+ calcExplosionForce(eId: EntityId, explosionType: ExplosionType, knockbackFactor: number, explosionRadius: number, explosionPos: number[], ignoreProjectiles: boolean): { force: Pos; forceFrac: number; }
+ /**
+  * Add a custom killfeed message to the killfeed
+  * @param killer - The entity ID or a custom name and colour for the killer
+  * @param victim - The entity ID or a custom name and colour for the victim
+  * @param withItem - The item used
+  */
+ addCustomKillfeedMessage(killer: { eId: EntityId } | { name: string; colour: string }, victim: { eId: EntityId } | { name: string; colour: string }, withItem: string): void
+ /**
+  * Get the position of a player's target block and the block adjacent to it (e.g. where a block would be placed)
+  *
+  *
+  * Note: This position is a tick ahead of the client's block target info (noa.targetedBlock),
+  * since the client updates the blocktarget before the entities tick (and since it uses the renderposition of the camera)
+  *
+  * This normally doesn't matter but if you are client predicting something based on noa.targetedBlock
+ ... (427 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L511-L563` → after: `L2310-L2352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R2310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L2310-L2352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/140.js#L2310-L2352) · [Before (L511-L563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/140.js#L511-L563)

```diff
-     function uI(II, JI, iI, pI) {
-       return iI || xI(II, pI) || xI(JI, pI)
-     }
- 
-     function xI(II, JI) {
-       const iI = (0, mI.storedPackOutcome)(II, JI);
-       return "none" !== iI.kind || "noCompiler" === iI.reason || "presetOff" === iI.reason && null !== II && null !== JI && (0, mI.shaderPackNeedsCheck)(II, JI)
-     }
-   },
-   7938: (II, JI, iI) => {
-     iI.d(JI, {
-       A: () => WI,
-       B: () => SI,
-       C: () => DI,
-       E: () => HI,
-       H: () => NI,
- ... (37 more removed lines; see GitHub link above)
+ 	}
+ 	/** Game API */
+ 	declare const api: GameApi;
+ type EntityId = string
+ type Pos = [number, number, number]
+ type LifeformId = EntityId
+ type PlayerId = LifeformId
+ type PlayerDbId = string
+ type LifeformBodyPart = (_TypeOf["lifeformBodyParts"])[number]
+ interface PlayerAttemptDamageOtherPlayerOpts {
+ 	eId: PlayerId
+ 	hitEId: PlayerId
+ 	attemptedDmgAmt: number
+ 	withItem: string
+ 	bodyPartHit?: LifeformBodyPart
+ 	attackDir?: number[]
+ ... (27 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L565-L567` → after: `L2354-L2357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R2354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L2354-L2357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/140.js#L2354-L2357) · [Before (L565-L567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/140.js#L565-L567)

```diff
-     function kI() {
-       return uI
-     }
+ 	// Armour
+ 	| "Protection"
+ 	| "Health"
+ 	| "Health Regen"
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L569-L571` → after: `L2359-L2361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R2359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L2359-L2361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/140.js#L2359-L2361) · [Before (L569-L571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/140.js#L569-L571)

```diff
-     function eI() {
-       uI = null
-     }
+ 	// Special Armour
+ 	| "Stomp Damage"
+ 	| "Knockback Resist"
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L573-L584` → after: `L2363-L2366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R2363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L2363-L2366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/140.js#L2363-L2366) · [Before (L573-L584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/140.js#L573-L584)

```diff
-     function PI(II) {
-       return II.playerHasRank("developer") || II.playerHasRank("admin")
-     }
-     const DI = ["terrain", "water", "models", "sky", "sunShadows", "strict"],
-       LI = {
-         terrain: "shaderPackListing:filterTerrain",
-         water: "shaderPackListing:filterWater",
-         models: "shaderPackListing:filterModels",
-         sky: "shaderPackListing:filterSky",
-         sunShadows: "shaderPackListing:filterShadows",
-         strict: "shaderPackListing:filterAllGames"
-       };
+ 	// Bows & Crossbows
+ 	| "Arrow Speed"
+ 	| "Arrow Damage"
+ 	| "Quick Charge"
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L586-L588` → after: `L2368-L2376`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R2368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L2368-L2376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/140.js#L2368-L2376) · [Before (L586-L588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/140.js#L586-L588)

```diff
-     function XI(II, JI) {
-       return II.withFeatures.includes(JI) ? "with" : II.withoutFeatures.includes(JI) ? "without" : null
-     }
+ 	// Tools
+ 	| "Break Speed"
+ 	| "Momentum"
+ 	| "Mining Yield"
+ 	| "Farming Yield"
+ 	| "Mining Aura"
+ 	| "Digging Aura"
+ 	| "Lumber Aura"
+ 	| "Farming Aura"
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L590-L592` → after: `L2378-L2380`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R2378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L2378-L2380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/140.js#L2378-L2380) · [Before (L590-L592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/140.js#L590-L592)

```diff
-     function HI(II) {
-       return null === II ? "with" : "with" === II ? "without" : null
-     }
+ 	// Sticks
+ 	| "Horizontal Knockback"
+ 	| "Vertical Knockback"
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L594-L596` → after: `L2382-L2676`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R2382) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L2382-L2676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/140.js#L2382-L2676) · [Before (L594-L596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/140.js#L594-L596)

```diff
-     function qI(II) {
-       return "with" === II ? "only" : null === II ? "include" : void 0
-     }
+ 	// Hang Gliders
+ 	| "Firecracker Cooldown"
+ 	| "Firecracker Boost"
+ 	| "Gliding Speed"
+ type EnchantmentTier = (_TypeOf["enchantmentTiers"])[number]
+ type CustomTextStyling = (string | EntityName | TranslatedText | StyledIcon | StyledText | ProgressBar | StyledKeyBinding)[]
+ type TranslatedText = {
+ 	translationKey: string
+ 	params?: Record<string, string | number | boolean | EntityName>
+ }
+ type EntityName = {
+ 	entityName: string
+ 	ranks?: Readonly<Rank[]>
+ 	style?: {
+ 		color?: string
+ 		colour?: string
+ ... (279 more added lines; see GitHub link above)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L598-L612` → after: `L2678-L3084`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R2678) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L2678-L3084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/140.js#L2678-L3084) · [Before (L598-L612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/140.js#L598-L612)

```diff
-     function hI(II, JI) {
-       const iI = XI(II, JI),
-         pI = II => II.filter((II => II !== JI));
-       return {
-         withFeatures: null === iI ? [...II.withFeatures, JI] : pI(II.withFeatures),
-         withoutFeatures: "with" === iI ? [...II.withoutFeatures, JI] : pI(II.withoutFeatures)
-       }
-     }
-     const ZI = "section",
-       KI = "sort",
-       yI = "filters",
-       cI = "q",
-       nI = "banned",
-       CI = "popular",
-       FI = "strict";
+ 	// Not defined on client, must be defined on server
+ 	boughtCallback?: (
+ 		playerId: PlayerId,
+ 		cost: number,
+ 		currency: string,
+ 		categoryKey: ShopCategoryKey,
+ 		itemKey: ShopItemKey,
+ 		userInput: string,
+ 		amount: number | undefined,
+ 	) => void
+ 	sell?: boolean // Optional, defaults to false. If true, the sign of "cost" is flipped. So a "cost" of -25 would give the player 25 currency AND be displayed as "25" (instead of -25)
+ 	sortPriority?: number // Descending, bigger number means closer to the top
+ 	hidden?: boolean
+ 	smp?: SmpShopItemMeta // Set by the SMP marketplace plugin only, for its own shop screens
+ 	loadout?: LoadoutShopItemMeta // Set by Cube Warfare only, for its loadout screen
+ 	bedwars?: BedwarsShopItemMeta // Set by classic and Lucky Bedwars only, for their shop skin
+ ... (391 more added lines; see GitHub link above)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L614-L628` → after: `L3086-L3087`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R3086) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L3086-L3087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/140.js#L3086-L3087) · [Before (L614-L628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/140.js#L614-L628)

```diff
-     function NI(II) {
-       var JI, iI, rI;
-       const EI = II.get(ZI),
-         gI = (null !== (JI = II.get(yI)) && void 0 !== JI ? JI : FI).split(","),
-         wI = II.get(nI);
-       return {
-         section: "favourites" === EI || "mine" === EI ? EI : "explore",
-         sort: null !== (iI = pI.B.find((JI => JI === II.get(KI)))) && void 0 !== iI ? iI : CI,
-         withFeatures: DI.filter((II => gI.includes(II) && !gI.includes(`-${II}`))),
-         withoutFeatures: DI.filter((II => gI.includes(`-${II}`))),
-         searchQuery: (null === (rI = II.get(cI)) || void 0 === rI ? void 0 : rI.slice(0, pI.K)) || null,
-         pageNumber: (0, mI.f)(II.get(mI.d)),
-         banned: "only" === wI ? "with" : "include" === wI ? null : "without"
-       }
-     }
+ 	msPerRound?: number // computed from fireRate
+ 	msPerRoundTouchScreen?: number // computed from fireRateWithHeldTouch
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L630-L634` → after: `L3089-L3090`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R3089) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L3089-L3090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/140.js#L3089-L3090) · [Before (L630-L634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/140.js#L630-L634)

```diff
-     function AI(II, JI) {
-       var iI;
-       const pI = GI(JI);
-       (0, mI.i)(II, ZI, "explore" === JI.section ? null : JI.section), (0, mI.i)(II, KI, JI.sort === CI ? null : JI.sort), (0, mI.i)(II, yI, pI === FI ? null : pI), (0, mI.i)(II, cI, JI.searchQuery), (0, mI.i)(II, nI, null !== (iI = qI(JI.banned)) && void 0 !== iI ? iI : null), ( … [truncated]
-     }
+ 	altYVelocityInaccuracy?: number
+ 	altInaccuracyFromJump?: number
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L636-L647` → after: `L3092`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R3092) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L3092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/140.js#L3092) · [Before (L636-L647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/140.js#L636-L647)

```diff
-     function VI(II) {
-       const JI = new URLSearchParams;
-       return AI(JI, {
-         section: "explore",
-         sort: CI,
-         withFeatures: "strict" === II ? [II] : [II, "strict"],
-         withoutFeatures: [],
-         searchQuery: null,
-         pageNumber: 1,
-         banned: "without"
-       }), `${EI}?${JI.toString()}`
-     }
+ 	hasVerticalInaccuracy?: boolean
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L649-L651` → after: `L3094`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R3094) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L3094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/140.js#L3094) · [Before (L649-L651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/140.js#L649-L651)

```diff
-     function bI(II) {
-       return GI(II) === FI
-     }
+ 	keepScopeOnShot?: boolean
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L653-L655` → after: `L3096`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R3096) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L3096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/140.js#L3096) · [Before (L653-L655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/140.js#L653-L655)

```diff
-     function WI(II) {
-       return null !== II.searchQuery || "with" === II.banned || GI(II) !== FI
-     }
+ 	aimZoomFactor?: number
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L657-L674` → after: `L3098-L3107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R3098) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L3098-L3107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/140.js#L3098-L3107) · [Before (L657-L674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/140.js#L657-L674)

```diff
-     function GI(II) {
-       return DI.flatMap((JI => {
-         const iI = XI(II, JI);
-         return "with" === iI ? [JI] : "without" === iI ? [`-${JI}`] : []
-       })).join(",")
-     }
-     const jI = {
-         popular: "shaderPackListing:sortPopular",
-         updated: "shaderPackListing:sortUpdated",
-         newest: "shaderPackListing:sortNewest"
-       },
-       oI = {
-         forest: "shaderPackListing:viewForest",
-         desert: "shaderPackListing:viewDesert",
-         water: "shaderPackListing:viewWater",
-         night: "shaderPackListing:viewNight",
- ... (2 more removed lines; see GitHub link above)
+ 	// Kickback
+ 	kickbackDecreaseRate: number
+ 	minKickback?: number
+ 	maxKickback?: number
+ 	kickbackRate?: number
+ }
+ type NonOverridableStats =
+ 	// Precomputed values
+ 	| "msPerRound"
+ 	| "msPerRoundTouchScreen"
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L676-L678` → after: `L3109-L3231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R3109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L3109-L3231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/140.js#L3109-L3231) · [Before (L676-L678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/140.js#L676-L678)

```diff
-     function fI(II) {
-       return Math.round(100 * Math.max(0, 1 - 1 / II))
-     }
+ 	// These two don't even work lol
+ 	// TODO: Fix them
+ 	| "tagSpeedMult"
+ 	| "subsequentTagSpeedReductionScalar"
+ type GunCategory = (_TypeOf["gunCategories"])[number]
+ type WeaponComboInfo = Readonly<{
+ 	comboWindowMs: number
+ 	comboMultipliers: readonly number[]
+ 	backstabAngle?: number // If present, hitting an enemy from behind within this angle (radians) skip to end of combo
+ }>
+ type AnyMetadataItem = Partial<BlockMetadataItem & NonBlockMetadataItem>
+ type CustomItemStat = (_TypeOf["customItemStats"])[number]
+ type InvenItem = { name: string; amount: number | null; attributes: ItemAttributes; typeObj: any }
+ type RecipesForItem = RecursiveReadonly<
+ 	{
+ 		requires: { items: ItemName[]; amt: number }[]
+ ... (107 more added lines; see GitHub link above)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L680-L716` → after: `L3233-L3235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R3233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L3233-L3235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/140.js#L3233-L3235) · [Before (L680-L716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/140.js#L680-L716)

```diff
-     function sI(II, JI, iI, rI) {
-       const mI = [];
-       II.isBanned && mI.push({
-         tone: "warning",
-         text: rI("shaderPackListing:ownerBanned"),
-         detail: null
-       });
-       const {
-         pending: EI
-       } = II;
-       if (null === II.brokenError || EI && !EI.error || mI.push({
-           tone: "warning",
-           text: rI("shaderPackListing:ownerBroken"),
-           detail: II.brokenError
-         }), null !== EI && void 0 !== EI && EI.error) mI.push({
-         tone: "warning",
- ... (21 more removed lines; see GitHub link above)
+ 	// If a mob drops an item, then we choose a random amount within these bounds.
+ 	dropMinAmount?: number
+ 	dropMaxAmount?: number
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L718-L720` → after: `L3237-L4178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R3237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L3237-L4178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/140.js#L3237-L4178) · [Before (L718-L720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/140.js#L718-L720)

```diff
-     function tI(II) {
-       return Math.max(1, Math.round(II / 1024))
-     }
+ 	// If true, the item will "burst" out of the mob rather than just dropping.
+ 	applyBurstImpulseToDrop?: boolean
+ }>
+ type MobBurstAttackInfo = Readonly<{
+ 	burstAttackIntervals: readonly number[]
+ }>
+ type MobArmour = Partial<Readonly<Record<ArmourPart, MobArmourPiece>>>
+ type MobWarpTargetSpecialAttackInfo = Readonly<{
+ 	cooldown: number
+ 	range: number
+ 	sound: string | null
+ 	delay: number
+ 	minDestinationRadius: number
+ 	maxDestinationRadius: number
+ 	swingArm: boolean
+ 	particleOpts: TempMobParticleOpts | null
+ ... (926 more added lines; see GitHub link above)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L722-L724` → after: `L4180-L4432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R4180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L4180-L4432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/140.js#L4180-L4432) · [Before (L722-L724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/140.js#L722-L724)

```diff
-     function SI(II, JI, iI) {
-       return II instanceof rI.b && II.errorMessageForUser ? II.errorMessageForUser : JI(iI)
-     }
+ type ClientOptions = {
+ 		canChange: boolean
+ 		/** How far, in blocks from the eye, the player can break, place and use blocks. 0 to 20. */
+ 		blockReach: number
+ 		ezBridging: boolean
+ 		/** How long an ez bridging block grows before it is solid. 0 places it instantly. Null uses 900ms, or instant in creative. */
+ 		ezBridgingGrowMs: number
+ 		ezTowering: boolean
+ 		/** How long an ez towering block grows before it is solid, for players who can't jump up (flying, no jump, or able to fly); everyone else jumps instead. 0 places it instantly. Null uses 900ms, or instant in creative. */
+ 		ezToweringGrowMs: number
+ 		speedMultiplier: number
+ 		crouchingSpeed: number
+ 		/** you should probably use speed multiplier - this doesn't make much sense on phone */
+ 		walkingSpeed: number
+ 		/** you should probably use speed multiplier - this doesn't make much sense on phone */
+ 		runningSpeed: number
+ ... (237 more added lines; see GitHub link above)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L726-L739` → after: `L4434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R4434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L4434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/140.js#L4434) · [Before (L726-L739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/140.js#L726-L739)

```diff
-   9885: (II, JI, iI) => {
-     iI.d(JI, {
-       e: () => uI,
-       f: () => eI,
-       i: () => xI
-     });
-     var pI = iI(5809),
-       rI = iI(9891),
-       mI = iI(9895),
-       EI = iI(5858),
-       gI = iI(828);
-     const wI = 100,
-       MI = ["Not implemented as constant expression", "invalid `switch` case selector value"];
- 
+   7812: (OO, DO, MO) => {
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L825-L830` → after: `L4437`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R4437) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L4437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/140.js#L4437) · [Before (L825-L830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/140.js#L825-L830)

```diff
-         headerVersion: (0, mI.pageShaderPackValidationVersion)(II),
-         ok: 0 === JI.length,
-         errors: JI.slice(0, wI),
-         moreErrors: Math.max(0, JI.length - wI),
-         offInStrict: iI.offInStrict,
-         warnings: iI.warnings
+         notAfter: OO
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L846-L847` → after: `L4442`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R4442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L4442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/140.js#L4442) · [Before (L846-L847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/140.js#L846-L847)

```diff
-       e: () => XI,
-       f: () => LI,
+       d: () => aO,
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L849` → after: `L4444-L4445`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R4444) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L4444-L4445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/140.js#L4444-L4445) · [Before (L849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/140.js#L849)

```diff
-       i: () => hI,
+       k: () => TO,
+       l: () => SO,
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L852-L854` → after: `L4448-L4449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R4448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L4448-L4449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/140.js#L4448-L4449) · [Before (L852-L854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/140.js#L852-L854)

```diff
-       q: () => wI,
-       u: () => rI,
-       y: () => KI
+       r: () => QO,
+       s: () => LO
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L856-L874` → after: `L4451-L4452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R4451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L4451-L4452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/140.js#L4451-L4452) · [Before (L856-L874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/140.js#L856-L874)

```diff
-     const pI = ["forest", "desert", "water", "night", "cave"];
-     const rI = {
-         full: {
-           width: 3840,
-           height: 2160
-         },
-         large: {
-           width: 1920,
-           height: 1080
-         },
-         thumb: {
-           width: 640,
-           height: 360
-         }
-       },
-       mI = ["popular", "updated", "newest"],
- ... (3 more removed lines; see GitHub link above)
+     const SO = TO("\\w$."),
+       HO = TO("\\w.,");
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L876-L877` → after: `L4454-L4455`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R4454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L4454-L4455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/140.js#L4454-L4455) · [Before (L876-L877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/140.js#L876-L877)

```diff
-     function MI(II, JI) {
-       return II.slice(0, JI).replace(/[\uD800-\uDBFF]$/, "")
+     function IO(OO) {
+       return DO => kO(DO, OO)
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L884-L886` → after: `L4459`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R4459) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L4459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/140.js#L4459) · [Before (L884-L886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/140.js#L884-L886)

```diff
-       const JI = II,
-         iI = null === JI || void 0 === JI ? void 0 : JI.files;
-       return "number" === typeof(null === JI || void 0 === JI ? void 0 : JI.apiVersion) && "string" === typeof JI.name && (null === JI.author || "string" === typeof JI.author) && (void 0 === JI.keepCircleShadows || "boolean" === typeof JI.keepCircleShadows) && "object" === typeof … [truncated]
+       return DO => !OO.test(DO.input.slice(0, DO.index))
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L890-L896` → after: `L4463`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R4463) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L4463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/140.js#L4463) · [Before (L890-L896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/140.js#L890-L896)

```diff
-       return {
-         apiVersion: JI.apiVersion,
-         name: II.name,
-         author: II.ownerName,
-         description: II.description || null,
-         keepCircleShadows: !0 === JI.keepCircleShadows
-       }
+       return OO.index > 0 && new RegExp(`[${DO}]`).test(OO.input[OO.index - 1])
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L901-L902` → after: `L4466-L4497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R4466) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L4466-L4497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/140.js#L4466-L4497) · [Before (L901-L902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/140.js#L901-L902)

```diff
-     function XI(II) {
-       return `https://bloxdhub.com/workshop/${encodeURIComponent(II)}`
+     function aO(OO, DO, MO) {
+       return function(OO) {
+         return void 0 !== OO && "function" !== typeof OO
+       }(MO) ? function(OO, DO, MO) {
+         const TO = DO.flags.replace(/[gy]/g, ""),
+           SO = new RegExp(`[^${MO}](?:${DO.source})`, `${TO}g`),
+           HO = [],
+           IO = MO => {
+             const TO = MO.index + MO[0].length;
+             return ("" === MO[0] ? gO(OO, DO, TO) : TO) - 1
+           },
+           uO = new RegExp(`(?:${DO.source})`, `${TO}y`).exec(OO);
+         if (uO) {
+           if (HO.push(uO), !DO.global) return HO;
+           SO.lastIndex = IO(uO)
+         }
+ ... (16 more added lines; see GitHub link above)
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L907-L909` → after: `L4500-L4504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R4500) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L4500-L4504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/140.js#L4500-L4504) · [Before (L907-L909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/140.js#L907-L909)

```diff
-     function hI(II) {
-       var JI;
-       return II === HI || null !== (JI = null === II || void 0 === II ? void 0 : II.startsWith(qI)) && void 0 !== JI && JI
+     function QO(OO, DO, MO, TO) {
+       let SO = "",
+         HO = 0;
+       for (const IO of aO(OO, DO, MO)) SO += OO.slice(HO, IO.index) + TO(IO), HO = IO.index + IO[0].length;
+       return SO + OO.slice(HO)
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L912-L913` → after: `L4507-L4511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R4507) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L4507-L4511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/140.js#L4507-L4511) · [Before (L912-L913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/140.js#L912-L913)

```diff
-     function ZI(II, JI) {
-       return `shaderPacks/${II}/${JI}.json`
+     function LO(OO, DO, MO) {
+       const TO = [];
+       let SO = 0;
+       for (const HO of aO(OO, DO, MO)) TO.push(OO.slice(SO, HO.index)), SO = HO.index + HO[0].length;
+       return [...TO, OO.slice(SO)]
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L916-L917` → after: `L4514-L4516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R4514) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L4514-L4516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/140.js#L4514-L4516) · [Before (L916-L917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/140.js#L916-L917)

```diff
-     function KI(II, JI, iI, pI) {
-       return null === JI.renderId ? yI(II, JI.baselineVersion, iI, pI) : `${II}/${function(II,JI,iI,pI){return`shaderPacks/${II}/${JI}/${iI}-${pI}.webp`}(JI.packId,JI.renderId,iI,pI)}`
+     function gO(OO, DO, MO) {
+       var TO;
+       return MO + (DO.unicode && (null !== (TO = OO.codePointAt(MO)) && void 0 !== TO ? TO : 0) > 65535 ? 2 : 1)
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L919-L921` → after: `L4518-L4522`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R4518) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L4518-L4522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/140.js#L4518-L4522) · [Before (L919-L921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/140.js#L919-L921)

```diff
- 
-     function yI(II, JI, iI, pI) {
-       return `${II}/${function(II,JI,iI){return`shaderPacks/baseline/${II}/${JI}-${iI}.webp`}(JI,iI,pI)}`
+   },
+   55618: OO => {
+     function DO(OO) {
+       var DO = new Error("Cannot find module '" + OO + "'");
+       throw DO.code = "MODULE_NOT_FOUND", DO
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L923` → after: `L4524-L4533`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R4524) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L4524-L4533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/140.js#L4524-L4533) · [Before (L923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/140.js#L923)

```diff
-   }
+     DO.keys = () => [], DO.resolve = DO, DO.id = 55618, OO.exports = DO
+   },
+   55565: () => {},
+   55609: () => {},
+   55597: () => {},
+   55620: () => {},
+   55603: () => {},
+   55600: () => {},
+   55590: () => {},
+   55615: () => {}
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/141.js` (kqlyxh.90a31328 → kq0h7.48001e13)

- **File**: `bundles/preprod.bloxd.io/chunks/js/141.js` (14 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417)

#### 1. `bundles/preprod.bloxd.io/chunks/js/141.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/141.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/141.js#L4)

```diff
-   38499: (II, JI, iI) => {
+   10015: (OO, DO, MO) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/141.js` (Changed code · before: `L6` → after: `L6-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417) · [After (L6-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/141.js#L6-L9) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/141.js#L6)

```diff
-       startHarnessShaderPack: () => xI
+       b: () => gO,
+       e: () => zO,
+       h: () => LO,
+       j: () => EO
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/141.js` (Changed code · before: `L8-L16` → after: `L11-L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417) · [After (L11-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/141.js#L11-L36) · [Before (L8-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/141.js#L8-L16)

```diff
-     var pI = iI(7943),
-       rI = iI(5841),
-       mI = iI(5819),
-       EI = iI(9864),
-       gI = iI(5837),
-       wI = iI(5802),
-       MI = iI(5858),
-       uI = iI(9885);
-     async function xI(II, JI) {
+     var TO = MO(63),
+       SO = MO(7822),
+       HO = MO(1989),
+       IO = MO(7815),
+       uO = MO(10020),
+       kO = MO(1410);
+     const aO = "shaderPackListingView",
+       QO = "shaderPackListingFilterOpen";
+ 
+     function LO() {
+       var OO;
+       const [DO, MO] = (0, uO.c)(aO, SO.G[0]);
+       return [null !== (OO = SO.G.find((OO => OO === DO))) && void 0 !== OO ? OO : SO.G[0], MO]
+     }
+ 
+     function gO() {
+ ... (10 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/141.js` (Changed code · before: `L18-L63` → after: `L38-L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417R38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417) · [After (L38-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/141.js#L38-L56) · [Before (L18-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/141.js#L18-L63)

```diff
-         stored: iI,
-         info: xI
-       } = await async function(II, JI) {
-         const iI = await async function(II) {
-           const JI = await fetch(II);
-           if (!JI.ok) throw new Error(`Couldn't fetch the shader pack at ${II}: HTTP ${JI.status}`);
-           const iI = await JI.json();
-           if (!(0, pI.h)(iI)) throw new Error(`The shader pack at ${II} isn't a shader pack listing source`);
-           return iI
-         }(II);
-         if (!(0, gI.h)(iI.apiVersion)) throw new Error(`The pack is for shader pack API version ${iI.apiVersion}; this build runs version ${gI.c}`);
-         const wI = {
-             manifest: {
-               apiVersion: iI.apiVersion,
-               name: iI.name,
-               author: iI.author,
- ... (30 more removed lines; see GitHub link above)
+         userContext: OO,
+         isUserContextUpdating: DO
+       } = (0, kO.d)(), [MO, SO] = (0, TO.useState)(null), IO = (0, TO.useRef)(new Set);
+ 
+       function uO(OO, DO) {
+         SO((MO => {
+           const TO = new Set(MO);
+           return DO ? TO.add(OO) : TO.delete(OO), TO
+         }))
+       }
+       return (0, TO.useEffect)((() => {
+         if (DO) return;
+         let MO = !1;
+         return HO.d.getFavouriteShaderPacks(OO).then((OO => {
+           MO || SO(new Set(OO))
+         })).catch((OO => {
+ ... (3 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/141.js` (Changed code · before: `L65-L70` → after: `L58-L68`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417R58) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417) · [After (L58-L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/141.js#L58-L68) · [Before (L65-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/141.js#L65-L70)

```diff
-         return {
-           stored: {
-             ...wI,
-             validation: PI
-           },
-           info: xI
+       }), [OO, DO]), {
+         isFavourite: OO => null === MO ? null : MO.has(OO),
+         toggle: function(DO) {
+           if (null === MO || IO.current.has(DO)) return;
+           IO.current.add(DO);
+           const TO = !MO.has(DO);
+           uO(DO, TO), (TO ? HO.d.favouriteShaderPack(OO, DO) : HO.d.unfavouriteShaderPack(OO, DO)).catch((OO => {
+             console.error("Failed to change a favourite shader pack", OO), uO(DO, !TO)
+           })).finally((() => {
+             IO.current.delete(DO)
+           }))
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/141.js` (Changed code · before: `L90` → after: `L73`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417R73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417) · [After (L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/141.js#L73) · [Before (L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/141.js#L90)

```diff
-   9885: (II, JI, iI) => {
+   7815: (OO, DO, MO) => {
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/141.js` (Changed code · before: `L92-L200` → after: `L75`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417R75) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417) · [After (L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/141.js#L75) · [Before (L92-L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/141.js#L92-L200)

```diff
-       e: () => uI,
-       f: () => eI,
-       i: () => xI
-     });
-     var pI = iI(5809),
-       rI = iI(9891),
-       mI = iI(9895),
-       EI = iI(5858),
-       gI = iI(828);
-     const wI = 100,
-       MI = ["Not implemented as constant expression", "invalid `switch` case selector value"];
- 
-     function uI(II) {
-       var JI;
-       const iI = null !== (JI = II.warnings) && void 0 !== JI ? JI : [],
-         pI = II.errors.length > 0 && 0 === II.moreErrors && II.errors.every((II => null !== II.file && MI.some((JI => II.message.includes(JI))) && iI.some((JI => JI.file === II.file && JI.line === II.line))));
- ... (93 more removed lines; see GitHub link above)
+       $: () => aO,
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/141.js` (Changed code · before: `L207-L209` → after: `L303-L305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417R303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417) · [After (L303-L305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/141.js#L303-L305) · [Before (L207-L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/141.js#L207-L209)

```diff
-       P: () => xI,
-       S: () => MI,
-       c: () => DI,
+       M: () => ZO,
+       N: () => LO,
+       O: () => aO,
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/141.js` (Changed code · before: `L214` → after: `L308-L309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417R308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417) · [After (L308-L309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/141.js#L308-L309) · [Before (L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/141.js#L214)

```diff
-       m: () => PI,
+       j: () => xO,
+       l: () => zO,
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/141.js` (Changed code · before: `L216-L217` → after: `L311-L313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417R311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417) · [After (L311-L313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/141.js#L311-L313) · [Before (L216-L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/141.js#L216-L217)

```diff
-       q: () => wI,
-       u: () => rI,
+       p: () => EO,
+       s: () => UO,
+       w: () => kO,
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/141.js` (Changed code · before: `L266` → after: `L362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417R362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417) · [After (L362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/141.js#L362) · [Before (L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/141.js#L266)

```diff
-       return `https://bloxdhub.com/workshop/${encodeURIComponent(II)}`
+       return `https://bloxdhub.com/workshop/${encodeURIComponent(OO)}`
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/141.js` (Changed code · before: `L277` → after: `L373`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417R373) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417) · [After (L373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/141.js#L373) · [Before (L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/141.js#L277)

```diff
-       return `shaderPacks/${II}/${JI}.json`
+       return `shaderPacks/${OO}/${DO}.json`
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/141.js` (Changed code · before: `L281` → after: `L377`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417R377) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417) · [After (L377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/141.js#L377) · [Before (L281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/141.js#L281)

```diff
-       return null === JI.renderId ? yI(II, JI.baselineVersion, iI, pI) : `${II}/${function(II,JI,iI,pI){return`shaderPacks/${II}/${JI}/${iI}-${pI}.webp`}(JI.packId,JI.renderId,iI,pI)}`
+       return null === DO.renderId ? UO(OO, DO.baselineVersion, MO, TO) : `${OO}/${function(OO,DO,MO,TO){return`shaderPacks/${OO}/${DO}/${MO}-${TO}.webp`}(DO.packId,DO.renderId,MO,TO)}`
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/141.js` (Changed code · before: `L285` → after: `L381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417R381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417) · [After (L381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/141.js#L381) · [Before (L285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/141.js#L285)

```diff
-       return `${II}/${function(II,JI,iI){return`shaderPacks/baseline/${II}/${JI}-${iI}.webp`}(JI,iI,pI)}`
+       return `${OO}/${function(OO,DO,MO){return`shaderPacks/baseline/${OO}/${DO}-${MO}.webp`}(DO,MO,TO)}`
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/142.js` (kqlyxh.90a31328 → kq0h7.48001e13)

- **File**: `bundles/preprod.bloxd.io/chunks/js/142.js` (33 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088)

#### 1. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/142.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/142.js#L2)

```diff
- export const ids = [142, 193];
+ export const ids = [142];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L4-L7` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/142.js#L4-L6) · [Before (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/142.js#L4-L7)

```diff
-   44116: (II, JI, iI) => {
-     iI.d(JI, {
-       d: () => kI,
-       installListedShaderPack: () => xI
+   44709: (OO, DO, MO) => {
+     MO.r(DO), MO.d(DO, {
+       ShaderPackCategory: () => kD
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L9-L27` → after: `L8-L33`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L8-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/142.js#L8-L33) · [Before (L9-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/142.js#L9-L27)

```diff
-     var pI = iI(7943),
-       rI = iI(5841),
-       mI = iI(1574),
-       EI = iI(9864),
-       gI = iI(5837),
-       wI = iI(5828),
-       MI = iI(9895),
-       uI = iI(9885);
-     async function xI(II) {
-       const JI = await (0, EI.loadPageShaderPackCompiler)();
-       if (null === JI) return {
-         kind: "failed",
-         reason: "compiler"
-       };
-       const iI = await kI(II, JI);
-       return "failed" === iI.kind ? iI : await (0, MI.saveShaderPack)(iI.stored, JI) ? ((0, wI.c)(), iI) : {
- ... (3 more removed lines; see GitHub link above)
+     var TO = MO(63),
+       SO = MO(1940),
+       HO = MO(1489),
+       IO = MO(96),
+       uO = MO(10060),
+       kO = MO(964),
+       aO = MO(5667),
+       QO = MO(10096),
+       LO = MO(10081),
+       gO = MO(5689),
+       zO = MO(10088),
+       EO = MO(5691),
+       PO = MO(5711),
+       xO = MO(7815),
+       XO = MO(10098),
+       pO = MO(10125),
+ ... (10 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L29-L45` → after: `L35-L98`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L35-L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/142.js#L35-L98) · [Before (L29-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/142.js#L29-L45)

```diff
-     async function kI(II, JI) {
-       const iI = await async function(II) {
-         let {
-           packId: JI,
-           sourceHash: iI
-         } = II;
-         try {
-           const II = await fetch(`${mI.clientSideServerUrls.s3Url}/${(0,pI.L)(JI,iI)}`, {
-             headers: {
-               Accept: "application/json"
-             }
-           });
-           if (!II.ok) return console.error(`Failed to download shader pack ${JI} (${II.status})`), null;
-           const rI = await II.json();
-           return "object" !== typeof rI || null === rI ? (console.error(`Shader pack ${JI}'s source isn't an object`), null) : rI
-         } catch (rI) {
- ... (1 more removed lines; see GitHub link above)
+ 
+     function AO(OO, DO, MO) {
+       return "low" === OO && KO.d && (MO || null !== DO && (0, KO.g)(DO))
+     }
+ 
+     function RO(OO, DO) {
+       return OO ? "checking" : !1 === DO ? "noWebGpu" : "unchecked"
+     }
+ 
+     function jO(OO, DO) {
+       const MO = (0, QO.storedPackOutcome)(OO, DO);
+       return "none" !== MO.kind || "noCompiler" === MO.reason || "presetOff" === MO.reason && null !== OO && null !== DO && (0, QO.shaderPackNeedsCheck)(OO, DO)
+     }
+     var eO = MO(1386);
+     const yO = {
+       none: {
+ ... (48 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L47-L51` → after: `L100-L125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L100-L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/142.js#L100-L125) · [Before (L47-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/142.js#L47-L51)

```diff
-       }(II);
-       if (null === iI) return {
-         kind: "failed",
-         reason: "download"
-       };
+       }));
+       return (0, eO.jsx)(wO.c, {
+         className: "ShaderPackChoices",
+         options: aO,
+         value: DO,
+         onChange: MO,
+         ariaLabel: kO("settingsMenu:shaderPack")
+       })
+     }
+     var YO = MO(10051),
+       WO = MO(2014),
+       fO = MO(2005),
+       NO = MO(13),
+       lO = MO(2601),
+       dO = MO(2146),
+       qO = MO(102),
+ ... (10 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L53-L54` → after: `L127-L157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L127-L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/142.js#L127-L157) · [Before (L53-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/142.js#L53-L54)

```diff
-         apiVersion: EI,
-         keepCircleShadows: wI
+         pathname: OO,
+         search: DO
+       } = (0, WO.s)();
+       return function() {
+         let MO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : `${OO}${DO}`;
+         (0, xO.L)(MO), (0, dO.i)()
+       }
+     }
+ 
+     function JO(OO) {
+       const DO = cO(),
+         MO = (0, fO.useNavigatePreserveSearch)(),
+         SO = (0, TO.useRef)(!1);
+       return TO => {
+         if ("newTab" !== OO) return "inPlace" === OO ? (DO(), void MO(TO)) : void(SO.current || (SO.current = !0, async function() {
+           const OO = "shaderPackListing:leaveGameToBrowse";
+ ... (15 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L56-L68` → after: `L159-L205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L159-L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/142.js#L159-L205) · [Before (L56-L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/142.js#L56-L68)

```diff
-       if (!(0, gI.h)(EI)) return {
-         kind: "failed",
-         reason: "apiVersion"
-       };
-       const xI = (0, rI.p)(iI.files);
-       if ("string" === typeof xI) return console.error(`A listed shader pack breaks the pack rules: ${xI}`), {
-         kind: "failed",
-         reason: "invalid"
-       };
-       const kI = await (0, uI.i)(JI, xI);
-       if (!1 === (null === kI || void 0 === kI ? void 0 : kI.ok)) return {
-         kind: "failed",
-         reason: "errors"
+       const SO = rO(),
+         HO = cO(),
+         IO = JO(SO);
+       return "leaveGame" === SO ? (0, eO.jsx)("a", {
+         className: MO,
+         role: "link",
+         tabIndex: 0,
+         "data-pad-focusable": !0,
+         onClick: () => {
+           IO(DO)
+         },
+         onKeyDown: OO => {
+           "Enter" === OO.key && OO.target === OO.currentTarget && (OO.preventDefault(), IO(DO))
+         },
+         children: TO
+       }) : (0, eO.jsx)(fO.LinkPreserveSearch, {
+ ... (31 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L70-L73` → after: `L207-L277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L207-L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/142.js#L207-L277) · [Before (L70-L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/142.js#L70-L73)

```diff
-       const eI = {
-         manifest: (0, pI.m)(II, {
-           apiVersion: EI,
-           keepCircleShadows: wI
+ 
+     function GO(OO, DO, MO) {
+       const TO = void 0 !== DO.preset ? bO[OO] : void 0;
+       return void 0 !== TO ? TO : "failed" === OO && MO ? "shaderPack:notThisBrowser" : "failedRecheck" === OO && DO.listing ? "shaderPack:statusFailedRecheckListed" : VO[OO]
+     }
+ 
+     function nO(OO) {
+       var DO, MO;
+       let {
+         stored: TO,
+         checking: SO,
+         webGpuUsable: HO,
+         changePending: IO,
+         compiler: uO,
+         t: kO
+       } = OO;
+ ... (55 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L75-L82` → after: `L279-L391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L279-L391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/142.js#L279-L391) · [Before (L75-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/142.js#L75-L82)

```diff
-         files: xI
-       };
-       return {
-         kind: "loaded",
-         stored: (0, MI.toStoredShaderPack)(eI, kI, {
-           packId: II.packId,
-           sourceHash: II.sourceHash
-         })
+         children: ["ready" === SO && (0, eO.jsx)(oO.b, {
+           name: "circle-check"
+         }), TO(VO[SO])]
+       })
+     }
+     var DD = MO(1960),
+       MD = MO(1035);
+ 
+     function TD(OO) {
+       let {
+         pack: DO,
+         keptAside: MO,
+         removeDisabled: TO,
+         pY: HO,
+         paused: IO,
+         t: uO,
+ ... (97 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L86` → after: `L547`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/142.js#L547) · [Before (L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/142.js#L86)

```diff
-   56104: (II, JI, iI) => {
+   10042: (OO, DO, MO) => {
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L88` → after: `L549-L550`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R549) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L549-L550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/142.js#L549-L550) · [Before (L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/142.js#L88)

```diff
-       followListingUpdates: () => PI
+       d: () => uO,
+       g: () => kO
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L90-L177` → after: `L552-L712`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R552) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L552-L712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/142.js#L552-L712) · [Before (L90-L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/142.js#L90-L177)

```diff
-     var pI = iI(139),
-       rI = iI(12),
-       mI = iI(2066),
-       EI = iI(1488),
-       gI = iI(9864),
-       wI = iI(5837),
-       MI = iI(5828),
-       uI = iI(44116),
-       xI = iI(9895),
-       kI = iI(5850);
-     const eI = ["apiVersion", "invalid", "errors"];
-     async function PI(II, JI) {
-       const iI = await EI.userContextManager.getCurrentUserContext(),
-         PI = await mI.e.getShaderPackVersions(iI, [JI.packId]),
-         DI = function(II, JI, iI) {
-           var pI;
- ... (72 more removed lines; see GitHub link above)
+     var TO = MO(1844),
+       SO = MO(7937),
+       HO = MO(1386);
+     const IO = {
+       strict: "shaderPack:variantStrict",
+       nonStrict: "shaderPack:variantNonStrict",
+       terrain: "shaderPack:variantTerrain",
+       liquid: "shaderPack:variantLiquid",
+       model: "shaderPack:variantModel",
+       sky: "shaderPack:variantSky"
+     };
+ 
+     function uO(OO) {
+       let {
+         diagnostics: DO,
+         more: MO = 0,
+ ... (145 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L180-L181` → after: `L715`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R715) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/142.js#L715) · [Before (L180-L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/142.js#L180-L181)

```diff
-       }(II, JI, DI, XI);
-       return void 0 === HI || (await (0, xI.replaceShaderPack)(II, HI, XI) ? (null !== HI && HI.files === II.files || (0, MI.c)(), !0) : (console.warn("Didn't apply the shader pack listing's update: the stored pack changed or couldn't be written"), JSON.stringify(await (0, kI.i)( … [truncated]
+       }
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L184` → after: `L718`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R718) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/142.js#L718) · [Before (L184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/142.js#L184)

```diff
-   9885: (II, JI, iI) => {
+   10098: (OO, DO, MO) => {
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L186-L187` → after: `L720-L978`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R720) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L720-L978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/142.js#L720-L978) · [Before (L186-L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/142.js#L186-L187)

```diff
-       e: () => uI,
-       f: () => eI,
+       d: () => gO
+     });
+     var TO = MO(63),
+       SO = MO(7822),
+       HO = MO(1489),
+       IO = MO(7815),
+       uO = MO(1386);
+     const kO = "\ue000",
+       aO = "\ue001",
+       QO = new RegExp(`([${kO}${aO}])`);
+ 
+     function LO(OO) {
+       let {
+         href: DO,
+         text: MO
+       } = OO;
+ ... (243 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L190-L194` → after: `L981-L985`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R981) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L981-L985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/142.js#L981-L985) · [Before (L190-L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/142.js#L190-L194)

```diff
-     var pI = iI(5809),
-       rI = iI(9891),
-       mI = iI(9895),
-       EI = iI(5858),
-       gI = iI(828);
+     var TO = MO(5641),
+       SO = MO(10088),
+       HO = MO(10096),
+       IO = MO(5714),
+       uO = MO(720);
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L200` → after: `L991`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R991) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/142.js#L991) · [Before (L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/142.js#L200)

```diff
-       const iI = null !== (JI = II.warnings) && void 0 !== JI ? JI : [],
+       const MO = null !== (DO = OO.warnings) && void 0 !== DO ? DO : [],
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L214-L215` → after: `L1005-L1006`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R1005) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L1005-L1006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/142.js#L1005-L1006) · [Before (L214-L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/142.js#L214-L215)

```diff
-       let pI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, gI.y)();
-       return kI(II, II.mG(JI, (0, EI.shaderPackTextures)()), iI, pI)
+       let TO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, uO.z)();
+       return gO(OO, OO.UW(DO, (0, IO.shaderPackTextures)()), MO, TO)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L221` → after: `L1012`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R1012) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L1012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/142.js#L1012) · [Before (L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/142.js#L221)

```diff
-         return (0, gI.b)(II, "validate the shader pack")
+         return (0, uO.e)(OO, "validate the shader pack")
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L224` → after: `L1015`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R1015) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L1015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/142.js#L1015) · [Before (L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/142.js#L224)

```diff
-       if (void 0 !== iI && (0, pI.n)(iI)) return PI(II, [], JI);
+       if (void 0 !== MO && (0, TO.s)(MO)) return EO(OO, [], DO);
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L257` → after: `L1048`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R1048) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L1048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/142.js#L1048) · [Before (L257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/142.js#L257)

```diff
-         return wI ? null : PI(II, II.wG(iI.flat()), JI)
+         return kO ? null : EO(OO, OO.jW(MO.flat()), DO)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L266` → after: `L1057`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R1057) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L1057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/142.js#L1057) · [Before (L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/142.js#L266)

```diff
-       let wI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => JI.mG((0, mI.storedShaderPackFiles)(II), (0, EI.shaderPackTextures)());
+       let kO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => DO.UW((0, HO.storedShaderPackFiles)(OO), (0, IO.shaderPackTextures)());
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L268` → after: `L1059`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R1059) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L1059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/142.js#L1059) · [Before (L268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/142.js#L268)

```diff
-       const MI = await kI(JI, wI(), (0, rI.shippedPresetOf)(II), (0, gI.y)());
+       const aO = await gO(DO, kO(), (0, SO.shippedPresetOf)(OO), (0, uO.z)());
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L273` → after: `L1064`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R1064) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L1064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/142.js#L1064) · [Before (L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/142.js#L273)

```diff
-           validation: uI ? MI : {
+           validation: QO ? aO : {
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L292` → after: `L1083`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R1083) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L1083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/142.js#L1083) · [Before (L292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/142.js#L292)

```diff
-   7943: (II, JI, iI) => {
+   7822: (OO, DO, MO) => {
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L295-L296` → after: `L1087-L1088`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R1087) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L1087-L1088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/142.js#L1087-L1088) · [Before (L295-L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/142.js#L295-L296)

```diff
-       C: () => gI,
-       E: () => EI,
+       D: () => uO,
+       F: () => IO,
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L301-L303` → after: `L1092-L1094`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R1092) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L1092-L1094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/142.js#L1092-L1094) · [Before (L301-L303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/142.js#L301-L303)

```diff
-       P: () => xI,
-       S: () => MI,
-       c: () => DI,
+       M: () => ZO,
+       N: () => LO,
+       O: () => aO,
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L308` → after: `L1097-L1098`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R1097) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L1097-L1098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/142.js#L1097-L1098) · [Before (L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/142.js#L308)

```diff
-       m: () => PI,
+       j: () => xO,
+       l: () => zO,
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L310-L311` → after: `L1100-L1102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R1100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L1100-L1102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/142.js#L1100-L1102) · [Before (L310-L311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/142.js#L310-L311)

```diff
-       q: () => wI,
-       u: () => rI,
+       p: () => EO,
+       s: () => UO,
+       w: () => kO,
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L360` → after: `L1151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R1151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L1151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/142.js#L1151) · [Before (L360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/142.js#L360)

```diff
-       return `https://bloxdhub.com/workshop/${encodeURIComponent(II)}`
+       return `https://bloxdhub.com/workshop/${encodeURIComponent(OO)}`
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L371` → after: `L1162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R1162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L1162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/142.js#L1162) · [Before (L371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/142.js#L371)

```diff
-       return `shaderPacks/${II}/${JI}.json`
+       return `shaderPacks/${OO}/${DO}.json`
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L375` → after: `L1166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R1166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L1166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/142.js#L1166) · [Before (L375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/142.js#L375)

```diff
-       return null === JI.renderId ? yI(II, JI.baselineVersion, iI, pI) : `${II}/${function(II,JI,iI,pI){return`shaderPacks/${II}/${JI}/${iI}-${pI}.webp`}(JI.packId,JI.renderId,iI,pI)}`
+       return null === DO.renderId ? UO(OO, DO.baselineVersion, MO, TO) : `${OO}/${function(OO,DO,MO,TO){return`shaderPacks/${OO}/${DO}/${MO}-${TO}.webp`}(DO.packId,DO.renderId,MO,TO)}`
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L379` → after: `L1170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R1170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L1170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/142.js#L1170) · [Before (L379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/142.js#L379)

```diff
-       return `${II}/${function(II,JI,iI){return`shaderPacks/baseline/${II}/${JI}-${iI}.webp`}(JI,iI,pI)}`
+       return `${OO}/${function(OO,DO,MO){return`shaderPacks/baseline/${OO}/${DO}-${MO}.webp`}(DO,MO,TO)}`
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/143.js` (kqlyxh.90a31328 → kq0h7.48001e13)

- **File**: `bundles/preprod.bloxd.io/chunks/js/143.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2)

#### 1. `bundles/preprod.bloxd.io/chunks/js/143.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/143.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/143.js#L4-L6)

```diff
-   7947: (II, JI, iI) => {
-     iI.r(JI), iI.d(JI, {
-       default: () => KI
+   38613: (OO, DO, MO) => {
+     MO.d(DO, {
+       startHarnessShaderPack: () => LO
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/143.js` (Changed code · before: `L8-L44` → after: `L8-L104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2) · [After (L8-L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/143.js#L8-L104) · [Before (L8-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/143.js#L8-L44)

```diff
-     var pI = iI(2089),
-       rI = iI(66),
-       mI = iI(1566),
-       EI = iI(1481),
-       gI = iI(1477),
-       wI = iI(2909),
-       MI = iI(2083),
-       uI = iI(2021),
-       xI = iI(1469),
-       kI = iI(1429),
-       eI = iI(2008),
-       PI = iI(6638),
-       DI = iI(4646),
-       LI = iI(1908),
-       XI = iI(5432),
-       HI = iI(2107),
- ... (21 more removed lines; see GitHub link above)
+     var TO = MO(7822),
+       SO = MO(5677),
+       HO = MO(5660),
+       IO = MO(10060),
+       uO = MO(5672),
+       kO = MO(5637),
+       aO = MO(5714),
+       QO = MO(10081);
+     async function LO(OO, DO) {
+       const {
+         stored: MO,
+         info: LO
+       } = await async function(OO, DO) {
+         const MO = await async function(OO) {
+           const DO = await fetch(OO);
+           if (!DO.ok) throw new Error(`Couldn't fetch the shader pack at ${OO}: HTTP ${DO.status}`);
+ ... (81 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/143.js` (Changed code · before: `L46-L50` → after: `L106-L271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2R106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2) · [After (L106-L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/143.js#L106-L271) · [Before (L46-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/143.js#L46-L50)

```diff
-       const {
-         t: JI
-       } = (0, mI.D)(), iI = (0, MI.useNavigatePreserveSearch)(), KI = (0, pI.r)(), {
-         isUserContextUpdating: yI
-       } = (0, EI.b)(), cI = (0, wI.i)("studio"), nI = (0, gI.w)(), CI = (FI = KI.pathname).startsWith(HI.w) ? null : FI.startsWith(ZI.docs) ? "docs" : FI.startsWith(ZI.leaderboard) ? "leaderboard" : "myGames";
+       const MO = null !== (DO = OO.warnings) && void 0 !== DO ? DO : [],
+         TO = OO.errors.length > 0 && 0 === OO.moreErrors && OO.errors.every((OO => null !== OO.file && aO.some((DO => OO.message.includes(DO))) && MO.some((DO => DO.file === OO.file && DO.line === OO.line))));
+       return TO ? {
+         forWarnings: TO,
+         errors: MO,
+         warnings: []
+       } : {
+         forWarnings: TO,
+         errors: OO.errors,
+         warnings: MO
+       }
+     }
+ 
+     function LO(OO, DO, MO) {
+       let TO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, uO.z)();
+       return gO(OO, OO.UW(DO, (0, IO.shaderPackTextures)()), MO, TO)
+ ... (150 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/143.js` (Changed code · before: `L52-L120` → after: `L273-L285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2R273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2) · [After (L273-L285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/143.js#L273-L285) · [Before (L52-L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/143.js#L52-L120)

```diff
-       const NI = null === (II = (0, DI.r)()) || void 0 === II ? void 0 : II.pageNav,
-         AI = function(II) {
-           return II.startsWith(HI.w) ? {
-             title: "studio:backToStudio",
-             icon: "arrow-left",
-             to: ZI.myGames
-           } : {
-             title: "studio:leaveStudio",
-             icon: "left-from-bracket",
-             to: "/"
-           }
-         }(KI.pathname),
-         VI = (0, DI.d)();
-       return (0, rI.useEffect)((() => {
-         kI.b.close({
-           gameState: "studio"
- ... (53 more removed lines; see GitHub link above)
+       return OO === pO || null !== (DO = null === OO || void 0 === OO ? void 0 : OO.startsWith(wO)) && void 0 !== DO && DO
+     }
+ 
+     function ZO(OO, DO) {
+       return `shaderPacks/${OO}/${DO}.json`
+     }
+ 
+     function KO(OO, DO, MO, TO) {
+       return null === DO.renderId ? UO(OO, DO.baselineVersion, MO, TO) : `${OO}/${function(OO,DO,MO,TO){return`shaderPacks/${OO}/${DO}/${MO}-${TO}.webp`}(DO.packId,DO.renderId,MO,TO)}`
+     }
+ 
+     function UO(OO, DO, MO, TO) {
+       return `${OO}/${function(OO,DO,MO){return`shaderPacks/baseline/${OO}/${DO}-${MO}.webp`}(DO,MO,TO)}`
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/144.js` (kqlyxh.90a31328 → kq0h7.48001e13)

- **File**: `bundles/preprod.bloxd.io/chunks/js/144.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c)

#### 1. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/144.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/144.js#L2)

```diff
- export const ids = [144];
+ export const ids = [144, 203];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L4-L235` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/144.js#L4) · [Before (L4-L235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/144.js#L4-L235)

```diff
-   7969: (II, JI, iI) => {
-     iI.d(JI, {
-       d: () => kI
-     });
-     var pI = iI(1427),
-       rI = iI.n(pI),
-       mI = iI(1908),
-       EI = iI(2021),
-       gI = iI(5288),
-       wI = iI(870),
-       MI = iI(5222),
-       uI = iI(6590),
-       xI = iI(1453);
- 
-     function kI(II) {
-       let {
- ... (216 more removed lines; see GitHub link above)
+   43720: (OO, DO, MO) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L238` → after: `L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/144.js#L7) · [Before (L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/144.js#L238)

```diff
-       e: () => mI
+       installListedShaderPack: () => gO
```
