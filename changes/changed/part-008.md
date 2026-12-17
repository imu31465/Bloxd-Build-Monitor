# Changed — Bundle Modifications Report (Part 008 / 106)

- **Updated at**: `2026-12-18T01:11 JST`
- **Part**: `8 / 106` (**383** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 007](part-007.md) · [Part 009 →](part-009.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/103.js` (kqlyxh.90a31328 → kq0h7.48001e13 · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/103.js` (1618 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78)

#### 1552. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L12876-L13496` → after: `L8208-L8224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R8208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L8208-L8224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/103.js#L8208-L8224) · [Before (L12876-L13496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/103.js#L12876-L13496)

```diff
-         ... function() {
-           const II = {};
-           for (const {
-               wood: JI,
-               block: iI
-             }
-             of cI.c) II[iI] = {
-             displayName: {
-               translationKey: `item:${(0,DI.Od)(iI)}`
-             },
-             ttb: 960,
-             harvestType: "wood",
-             ..."Maple" === JI ? {
-               showInCreativeInven: !1
-             } : {},
-             ...NI(iI, (0, DI.Rd)(iI), {
- ... (605 more removed lines; see GitHub link above)
+         "Moonstone Mace": {
+           displayName: {
+             translationKey: "item:moonstoneMace"
+           },
+           type: "Tool",
+           textureInfo: "moonstone_mace",
+           weight: 1,
+           heldItemScale: 1.1,
+           damage: 20,
+           velocityMultiplier: 3,
+           description: {
+             translationKey: "item:maceDescription"
+           },
+           stackable: !1,
+           harvests: null,
+           multiplier: 2,
+ ... (1 more added lines; see GitHub link above)
```

#### 1553. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L13498-L13519` → after: `L8226-L8243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R8226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L8226-L8243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/103.js#L8226-L8243) · [Before (L13498-L13519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/103.js#L13498-L13519)

```diff
-         mI = {};
-       for (let gI = 0; gI < iI.length; gI++) {
-         var EI;
-         Object.assign(mI, {
-           [`${II}_stage${gI+1}`]: Object.assign({
-             ...rI
-           }, {
-             textureInfo: iI[gI]
-           }, null !== (EI = null === pI || void 0 === pI ? void 0 : pI[gI + 1]) && void 0 !== EI ? EI : {})
-         })
-       }
-       return mI
-     }
- 
-     function PI(II, JI) {
-       console.assert("meta|rot1|empty" === JI.rootMetaDesc.split("|").slice(1).join("|"), "mailbox root block .rootMetaDesc must be |meta|rot1|empty");
- ... (6 more removed lines; see GitHub link above)
+         "Wood Whip": {
+           displayName: {
+             translationKey: "item:woodWhip"
+           },
+           type: "Tool",
+           textureInfo: "wood_whip",
+           weight: 1,
+           heldItemScale: 1.1,
+           damage: 8,
+           attackRange: 8,
+           knockbackHorizontalScalar: -1,
+           description: {
+             translationKey: "item:whipDescription"
+           },
+           stackable: !1,
+           harvests: null,
+ ... (2 more added lines; see GitHub link above)
```

#### 1554. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L13521-L13522` → after: `L8245-L8262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R8245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L8245-L8262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/103.js#L8245-L8262) · [Before (L13521-L13522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/103.js#L13521-L13522)

```diff
-         rI = {
-           ...iI
+         "Stone Whip": {
+           displayName: {
+             translationKey: "item:stoneWhip"
+           },
+           type: "Tool",
+           textureInfo: "stone_whip",
+           weight: 1,
+           heldItemScale: 1.1,
+           damage: 11,
+           attackRange: 8,
+           knockbackHorizontalScalar: -1.2,
+           description: {
+             translationKey: "item:whipDescription"
+           },
+           stackable: !1,
+           harvests: null,
+ ... (2 more added lines; see GitHub link above)
```

#### 1555. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L13524-L13538` → after: `L8264-L8281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R8264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L8264-L8281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/103.js#L8264-L8281) · [Before (L13524-L13538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/103.js#L13524-L13538)

```diff
-         mI = {
-           ...iI
-         };
-       Object.assign(pI, {
-         texturePerSide: [0, 1, 1, 1, 1, 1]
-       }), Object.assign(rI, {
-         texturePerSide: [1, 1, 1, 1, 1, 0]
-       }), Object.assign(mI, {
-         texturePerSide: [1, 0, 1, 1, 1, 1]
-       });
-       const EI = ["mailbox_front_full", "mailbox_side"];
-       return {
-         [II]: JI,
-         [`${II}|meta|rot2|empty`]: {
-           ...pI
+         "Iron Whip": {
+           displayName: {
+             translationKey: "item:ironWhip"
+           },
+           type: "Tool",
+           textureInfo: "iron_whip",
+           weight: 1,
+           heldItemScale: 1.1,
+           damage: 14,
+           attackRange: 8,
+           knockbackHorizontalScalar: -1.4,
+           description: {
+             translationKey: "item:whipDescription"
+           },
+           stackable: !1,
+           harvests: null,
+ ... (2 more added lines; see GitHub link above)
```

#### 1556. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L13540-L13541` → after: `L8283-L8300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R8283) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L8283-L8300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/103.js#L8283-L8300) · [Before (L13540-L13541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/103.js#L13540-L13541)

```diff
-         [`${II}|meta|rot3|empty`]: {
-           ...rI
+         "Gold Whip": {
+           displayName: {
+             translationKey: "item:goldWhip"
+           },
+           type: "Tool",
+           textureInfo: "gold_whip",
+           weight: 1,
+           heldItemScale: 1.1,
+           damage: 16,
+           attackRange: 8,
+           knockbackHorizontalScalar: -1.6,
+           description: {
+             translationKey: "item:whipDescription"
+           },
+           stackable: !1,
+           harvests: null,
+ ... (2 more added lines; see GitHub link above)
```

#### 1557. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L13543-L13544` → after: `L8302-L8319`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R8302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L8302-L8319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/103.js#L8302-L8319) · [Before (L13543-L13544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/103.js#L13543-L13544)

```diff
-         [`${II}|meta|rot4|empty`]: {
-           ...mI
+         "Diamond Whip": {
+           displayName: {
+             translationKey: "item:diamondWhip"
+           },
+           type: "Tool",
+           textureInfo: "diamond_whip",
+           weight: 1,
+           heldItemScale: 1.1,
+           damage: 17,
+           attackRange: 8,
+           knockbackHorizontalScalar: -1.8,
+           description: {
+             translationKey: "item:whipDescription"
+           },
+           stackable: !1,
+           harvests: null,
+ ... (2 more added lines; see GitHub link above)
```

#### 1558. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L13546-L13576` → after: `L8321-L8338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R8321) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L8321-L8338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/103.js#L8321-L8338) · [Before (L13546-L13576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/103.js#L13546-L13576)

```diff
-         [`${II}|meta|rot1|full`]: Object.assign({
-           ...iI
-         }, {
-           textureInfo: EI
-         }),
-         [`${II}|meta|rot2|full`]: Object.assign({
-           ...pI
-         }, {
-           textureInfo: EI
-         }),
-         [`${II}|meta|rot3|full`]: Object.assign({
-           ...rI
-         }, {
-           textureInfo: EI
-         }),
-         [`${II}|meta|rot4|full`]: Object.assign({
- ... (15 more removed lines; see GitHub link above)
+         "Moonstone Whip": {
+           displayName: {
+             translationKey: "item:moonstoneWhip"
+           },
+           type: "Tool",
+           textureInfo: "moonstone_whip",
+           weight: 1,
+           heldItemScale: 1.1,
+           damage: 17,
+           attackRange: 8,
+           knockbackHorizontalScalar: -1.8,
+           description: {
+             translationKey: "item:whipDescription"
+           },
+           stackable: !1,
+           harvests: null,
+ ... (2 more added lines; see GitHub link above)
```

#### 1559. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L13578-L13579` → after: `L8340-L8351`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R8340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L8340-L8351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/103.js#L8340-L8351) · [Before (L13578-L13579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/103.js#L13578-L13579)

```diff
-         rI = {
-           ...iI
+         "Beef Stew": {
+           displayName: {
+             translationKey: "item:beefStew"
+           },
+           type: "Item",
+           textureInfo: "beef_stew",
+           weight: 1,
+           heldItemScale: 1,
+           stackable: !1,
+           description: {
+             translationKey: "item:beefStewDescription"
+           }
```

#### 1560. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L13581-L13582` → after: `L8353-L8365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R8353) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L8353-L8365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/103.js#L8353-L8365) · [Before (L13581-L13582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/103.js#L13581-L13582)

```diff
-         mI = {
-           ...iI
+         Chicken: {
+           displayName: {
+             translationKey: "item:chicken"
+           },
+           type: "Item",
+           textureInfo: "chicken",
+           heldItemGlb: "chicken",
+           weight: 1,
+           heldItemScale: 1,
+           stackable: !1,
+           description: {
+             translationKey: "item:chickenDescription"
+           }
```

#### 1561. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L13584-L13602` → after: `L8367-L8379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R8367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L8367-L8379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/103.js#L8367-L8379) · [Before (L13584-L13602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/103.js#L13584-L13602)

```diff
-         EI = {
-           0: ["bookshelf_empty", "planks_maple"],
-           1: ["bookshelf_1", "planks_maple"],
-           2: ["bookshelf_2", "planks_maple"],
-           3: ["bookshelf_3", "planks_maple"],
-           4: ["bookshelf_4", "planks_maple"],
-           5: ["bookshelf_5", "planks_maple"]
-         };
-       Object.assign(pI, {
-         texturePerSide: [0, 0, 1, 1, 1, 1]
-       }), Object.assign(rI, {
-         texturePerSide: [1, 1, 1, 1, 0, 0]
-       }), Object.assign(mI, {
-         texturePerSide: [0, 0, 1, 1, 1, 1]
-       });
-       const gI = {
- ... (3 more removed lines; see GitHub link above)
+         Coleslaw: {
+           displayName: {
+             translationKey: "item:coleslaw"
+           },
+           type: "Item",
+           textureInfo: "coleslaw",
+           heldItemGlb: "coleslaw",
+           weight: 1,
+           heldItemScale: 1,
+           stackable: !1,
+           description: {
+             translationKey: "item:coleslawDescription"
+           }
```

#### 1562. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L13604-L13605` → after: `L8381-L8393`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R8381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L8381-L8393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/103.js#L8381-L8393) · [Before (L13604-L13605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/103.js#L13604-L13605)

```diff
-         [`${II}|meta|rot3|books6`]: {
-           ...rI
+         Egg: {
+           displayName: {
+             translationKey: "item:egg"
+           },
+           type: "Item",
+           textureInfo: "egg",
+           heldItemGlb: "egg",
+           weight: 1,
+           heldItemScale: 1,
+           stackable: !1,
+           description: {
+             translationKey: "item:eggDescription"
+           }
```

#### 1563. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L13607-L13608` → after: `L8395-L8406`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R8395) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L8395-L8406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/103.js#L8395-L8406) · [Before (L13607-L13608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/103.js#L13607-L13608)

```diff
-         [`${II}|meta|rot4|books6`]: {
-           ...mI
+         "Fish N Chips": {
+           displayName: {
+             translationKey: "item:fishNChips"
+           },
+           type: "Item",
+           textureInfo: "fish_n_chips",
+           weight: 1,
+           heldItemScale: 1,
+           stackable: !1,
+           description: {
+             translationKey: "item:fishNChipsDescription"
+           }
```

#### 1564. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L13610-L13613` → after: `L8408-L8416`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R8408) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L8408-L8416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/103.js#L8408-L8416) · [Before (L13610-L13613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/103.js#L13610-L13613)

```diff
-         [`Empty ${II}`]: Object.assign({
-           ...iI
-         }, {
-           textureInfo: EI[0],
+         "Fried Rice": {
+           displayName: {
+             translationKey: "item:friedRice"
+           },
+           type: "Item",
+           textureInfo: "fried_rice",
+           weight: 1,
+           heldItemScale: 1,
+           stackable: !1,
```

#### 1565. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L13615` → after: `L8418-L8423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R8418) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L8418-L8423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/103.js#L8418-L8423) · [Before (L13615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/103.js#L13615)

```diff
-             translationKey: "item:emptyBookshelfDescription"
+             translationKey: "item:friedRiceDescription"
+           }
+         },
+         Lettuce: {
+           displayName: {
+             translationKey: "item:lettuce"
```

#### 1566. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L13617-L13697` → after: `L8425-L8437`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R8425) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L8425-L8437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/103.js#L8425-L8437) · [Before (L13617-L13697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/103.js#L13617-L13697)

```diff
-           rootMetaDesc: `Empty ${II}|meta|rot1|books0`
-         }),
-         [`Empty ${II}|meta|rot2|books0`]: Object.assign({
-           ...pI
-         }, {
-           textureInfo: EI[0]
-         }),
-         [`Empty ${II}|meta|rot3|books0`]: Object.assign({
-           ...rI
-         }, {
-           textureInfo: EI[0]
-         }),
-         [`Empty ${II}|meta|rot4|books0`]: Object.assign({
-           ...mI
-         }, {
-           textureInfo: EI[0]
- ... (65 more removed lines; see GitHub link above)
+           type: "Item",
+           textureInfo: "lettuce",
+           heldItemGlb: "lettuce",
+           weight: 1,
+           heldItemScale: 1,
+           stackable: !1,
+           description: {
+             translationKey: "item:lettuceDescription"
+           }
+         },
+         Omelette: {
+           displayName: {
+             translationKey: "item:omelette"
```

#### 1567. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L13700-L13703` → after: `L8446-L8451`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R8446) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L8446-L8451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/103.js#L8446-L8451) · [Before (L13700-L13703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/103.js#L13700-L13703)

```diff
-             translationKey: rI,
-             params: {
-               colour: `$t(colour:${(0,uI.Rd)(gI)})`
-             }
+             translationKey: "item:omeletteDescription"
+           }
+         },
+         Onion: {
+           displayName: {
+             translationKey: "item:onion"
```

#### 1568. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L13705-L13797` → after: `L8453-L8461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R8453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L8453-L8461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/103.js#L8453-L8461) · [Before (L13705-L13797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/103.js#L13705-L13797)

```diff
-           model: "Slab",
-           slabFullBlock: JI.replace("$colour$", gI),
-           ...MI,
-           rootMetaDesc: `${wI}|meta|rot1|bot`,
-           ...mI
-         }))
-       }
-       return EI
-     }
-     const HI = {
-         bot: (0, pI.b)([
-           [
-             [0, 0, 0],
-             [8, 4, 8]
-           ]
-         ]),
- ... (77 more removed lines; see GitHub link above)
+           type: "Item",
+           textureInfo: "onion",
+           heldItemGlb: "onion",
+           weight: 1,
+           heldItemScale: 1,
+           stackable: !1,
+           description: {
+             translationKey: "item:onionDescription"
+           }
```

#### 1569. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L13799-L13801` → after: `L8463-L8474`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R8463) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L8463-L8474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/103.js#L8463-L8474) · [Before (L13799-L13801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/103.js#L13799-L13801)

```diff
-         [`${II}|meta|rot1|top`]: {
-           ...iI,
-           gL: HI.top
+         "Red Cabbage": {
+           displayName: {
+             translationKey: "item:redCabbage"
+           },
+           type: "Item",
+           textureInfo: "red_cabbage",
+           weight: 1,
+           heldItemScale: 1,
+           stackable: !1,
+           description: {
+             translationKey: "item:redCabbageDescription"
+           }
```

#### 1570. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L13803-L13805` → after: `L8476-L8487`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R8476) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L8476-L8487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/103.js#L8476-L8487) · [Before (L13803-L13805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/103.js#L13803-L13805)

```diff
-         [`${II}|meta|rot1|side`]: {
-           ...iI,
-           gL: HI.side1
+         "Roast Dinner": {
+           displayName: {
+             translationKey: "item:roastDinner"
+           },
+           type: "Item",
+           textureInfo: "roast_dinner",
+           weight: 1,
+           heldItemScale: 1,
+           stackable: !1,
+           description: {
+             translationKey: "item:roastDinnerDescription"
+           }
```

#### 1571. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L13807-L13809` → after: `L8489-L8501`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R8489) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L8489-L8501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/103.js#L8489-L8501) · [Before (L13807-L13809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/103.js#L13807-L13809)

```diff
-         [`${II}|meta|rot2|side`]: {
-           ...iI,
-           gL: HI.side2
+         Salad: {
+           displayName: {
+             translationKey: "item:salad"
+           },
+           type: "Item",
+           textureInfo: "salad",
+           heldItemGlb: "salad",
+           weight: 1,
+           heldItemScale: 1,
+           stackable: !1,
+           description: {
+             translationKey: "item:saladDescription"
+           }
```

#### 1572. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L13811-L13813` → after: `L8503-L8514`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R8503) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L8503-L8514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/103.js#L8503-L8514) · [Before (L13811-L13813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/103.js#L13811-L13813)

```diff
-         [`${II}|meta|rot3|side`]: {
-           ...iI,
-           gL: HI.side3
+         "Stuffed Pepper": {
+           displayName: {
+             translationKey: "item:stuffedPepper"
+           },
+           type: "Item",
+           textureInfo: "stuffed_pepper",
+           weight: 1,
+           heldItemScale: 1,
+           stackable: !1,
+           description: {
+             translationKey: "item:stuffedPepperDescription"
+           }
```

#### 1573. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L13815-L13837` → after: `L8516-L8527`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R8516) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L8516-L8527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/103.js#L8516-L8527) · [Before (L13815-L13837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/103.js#L13815-L13837)

```diff
-         [`${II}|meta|rot4|side`]: {
-           ...iI,
-           gL: HI.side4
-         }
-       }
-     }
- 
-     function cI(II, JI) {
-       const iI = {
-           ...JI,
-           model: "Stairs"
-         },
-         pI = {};
-       for (const mI of ["bot", "top"])
-         for (let JI = 1; JI <= 4; JI++) {
-           const EI = rI.g[mI][JI - 1];
- ... (7 more removed lines; see GitHub link above)
+         Sushi: {
+           displayName: {
+             translationKey: "item:sushi"
+           },
+           type: "Item",
+           textureInfo: "sushi",
+           heldItemGlb: "sushi",
+           weight: 1,
+           heldItemScale: 1,
+           stackable: !1,
+           description: {
+             translationKey: "item:sushiDescription"
```

#### 1574. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L13839-L13909` → after: `L8529-L8530`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R8529) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L8529-L8530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/103.js#L8529-L8530) · [Before (L13839-L13909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/103.js#L13839-L13909)

```diff
-         }
-       return pI
-     }
- 
-     function nI(II, JI) {
-       return {
-         name: II,
-         data: JI
-       }
-     }
- 
-     function CI(II, JI) {
-       return uI.Qc.map((iI => nI(`${iI} ${II} Stairs`, JI(iI))))
-     }
- 
-     function FI(II) {
- ... (55 more removed lines; see GitHub link above)
+         },
+         Tomato: {
```

#### 1575. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L13911` → after: `L8532`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R8532) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L8532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/103.js#L8532) · [Before (L13911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/103.js#L13911)

```diff
-             translationKey: `item:${(0,uI.Od)(II)}`
+             translationKey: "item:tomato"
```

#### 1576. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L13913-L13939` → after: `L8534-L8541`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R8534) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L8534-L8541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/103.js#L8534-L8541) · [Before (L13913-L13939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/103.js#L13913-L13939)

```diff
-           ttb: 1800,
-           textureInfo: `planks_${iI.toLowerCase()}`,
-           itemTexture: `${iI.toLowerCase()}_fence`,
-           harvestType: "wood"
-         }))
-       }
-       return JI
-     }
- 
-     function bI(II) {
-       const JI = {};
-       for (const iI of II) {
-         const II = `${iI} Fence Gate`,
-           pI = `_${II} Top`,
-           rI = {
-             displayName: {
- ... (11 more removed lines; see GitHub link above)
+           type: "Item",
+           textureInfo: "tomato",
+           heldItemGlb: "tomato",
+           weight: 1,
+           heldItemScale: 1,
+           stackable: !1,
+           description: {
+             translationKey: "item:tomatoDescription"
```

#### 1577. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L13941-L13944` → after: `L8543-L8546`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R8543) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L8543-L8546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/103.js#L8543-L8546) · [Before (L13941-L13944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/103.js#L13941-L13944)

```diff
-           of gI.g) JI[(0, gI.i)(II, iI, mI)] = {
-           ...rI,
-           ...1 !== iI || mI ? {} : {
-             rootMetaDesc: `${II}|meta|rot1|closed`
+         },
+         "Vegetable Soup": {
+           displayName: {
+             translationKey: "item:vegetableSoup"
```

#### 1578. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L13946-L13951` → after: `L8548-L8554`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R8548) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L8548-L8554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/103.js#L8548-L8554) · [Before (L13946-L13951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/103.js#L13946-L13951)

```diff
-           gL: (0, gI.p)(!1, iI, mI),
-           attachedTop: (0, gI.i)(pI, iI, mI)
-         };
-         for (const {
-             rot: iI,
-             open: mI
+           type: "Item",
+           textureInfo: "veg_soup",
+           weight: 1,
+           heldItemScale: 1,
+           stackable: !1,
+           description: {
+             translationKey: "item:vegetableSoupDescription"
```

#### 1579. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L14002-L14049` → after: `L8557-L8570`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R8557) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L8557-L8570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/103.js#L8557-L8570) · [Before (L14002-L14049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/103.js#L14002-L14049)

```diff
-         [rI]: mI,
-         [`${rI}|meta|rot2|top`]: {
-           ...EI
-         },
-         [`${rI}|meta|rot3|top`]: {
-           ...EI
-         },
-         [`${rI}|meta|rot4|top`]: {
-           ...EI
-         },
-         [`${rI}|meta|rot1|side`]: {
-           ...EI
-         },
-         [`${rI}|meta|rot2|side`]: {
-           ...EI
-         },
- ... (32 more removed lines; see GitHub link above)
+         "Common Lottery Ticket": {
+           displayName: [{
+             str: "Common Lottery Ticket",
+             style: {
+               color: "#4d4d4d"
+             }
+           }],
+           description: "Take it to the Lottery stall in the spawn hub to redeem it for a reward.",
+           type: "Item",
+           textureInfo: "book",
+           heldItemGlb: "Book",
+           weight: 0,
+           heldItemScale: 1,
+           stackable: !0
```

#### 1580. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L14051-L14052` → after: `L8572-L8585`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R8572) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L8572-L8585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/103.js#L8572-L8585) · [Before (L14051-L14052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/103.js#L14051-L14052)

```diff
-         [`${II}|meta|rot2|side`]: {
-           ...pI
+         "Uncommon Lottery Ticket": {
+           displayName: [{
+             str: "Uncommon Lottery Ticket",
+             style: {
+               color: "#A9FF21"
+             }
+           }],
+           description: "Take it to the Lottery stall in the spawn hub to redeem it for a reward.",
+           type: "Item",
+           textureInfo: "book",
+           heldItemGlb: "Book",
+           weight: 0,
+           heldItemScale: 1,
+           stackable: !0
```

#### 1581. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L14054-L14055` → after: `L8587-L8600`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R8587) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L8587-L8600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/103.js#L8587-L8600) · [Before (L14054-L14055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/103.js#L14054-L14055)

```diff
-         [`${II}|meta|rot3|side`]: {
-           ...pI
+         "Rare Lottery Ticket": {
+           displayName: [{
+             str: "Rare Lottery Ticket",
+             style: {
+               color: "#84E0FF"
+             }
+           }],
+           description: "Take it to the Lottery stall in the spawn hub to redeem it for a reward.",
+           type: "Item",
+           textureInfo: "book",
+           heldItemGlb: "Book",
+           weight: 0,
+           heldItemScale: 1,
+           stackable: !0
```

#### 1582. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L14057-L14138` → after: `L8602-L8615`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R8602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L8602-L8615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/103.js#L8602-L8615) · [Before (L14057-L14138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/103.js#L14057-L14138)

```diff
-         [`${II}|meta|rot4|side`]: {
-           ...pI
-         }
-       }
-     }
-     const GI = ["nx", "ny", "nz", "px", "py", "pz"];
- 
-     function jI(II, JI) {
-       const [iI, pI] = II < JI ? [II, JI] : [JI, II];
-       return `${iI}_${pI}`
-     }
- 
-     function oI(II) {
-       return II[1]
-     }
- 
- ... (66 more removed lines; see GitHub link above)
+         "Epic Lottery Ticket": {
+           displayName: [{
+             str: "Epic Lottery Ticket",
+             style: {
+               color: "#800080"
+             }
+           }],
+           description: "Take it to the Lottery stall in the spawn hub to redeem it for a reward.",
+           type: "Item",
+           textureInfo: "book",
+           heldItemGlb: "Book",
+           weight: 0,
+           heldItemScale: 1,
+           stackable: !0
```

#### 1583. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L14140-L14141` → after: `L8617-L8630`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R8617) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L8617-L8630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/103.js#L8617-L8630) · [Before (L14140-L14141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/103.js#L14140-L14141)

```diff
-         [`${II}|meta|rot3`]: {
-           ...iI
+         "Legendary Lottery Ticket": {
+           displayName: [{
+             str: "Legendary Lottery Ticket",
+             style: {
+               color: "#ffa500"
+             }
+           }],
+           description: "Take it to the Lottery stall in the spawn hub to redeem it for a reward.",
+           type: "Item",
+           textureInfo: "book",
+           heldItemGlb: "Book",
+           weight: 0,
+           heldItemScale: 1,
+           stackable: !0
```

#### 1584. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L14143-L14188` → after: `L8632`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R8632) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L8632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/103.js#L8632) · [Before (L14143-L14188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/103.js#L14143-L14188)

```diff
-         [`${II}|meta|rot4`]: {
-           ...iI
-         }
-       }
-     }
-     const aI = {
-       ttb: 1800,
-       harvestType: "wood",
-       solid: !0,
-       model: "rotatable",
-       blockModelItem: !0,
-       modelScale: 8,
-       heldItemScale: 4,
-       customModelInfo: {
-         yOffset: -.5
-       }
- ... (30 more removed lines; see GitHub link above)
+         ...(0, kO.k)("Wood Clock", "clock_wood", {
```

#### 1585. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L14190` → after: `L8634`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R8634) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L8634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/103.js#L8634) · [Before (L14190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/103.js#L14190)

```diff
-             translationKey: `item:${(0,uI.Od)(mI.o)}`
+             translationKey: "item:woodClock"
```

#### 1586. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L14192-L14210` → after: `L8636-L8641`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R8636) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L8636-L8641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/103.js#L8636-L8641) · [Before (L14192-L14210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/103.js#L14192-L14210)

```diff
-           drops: mI.o,
-           itemTexture: "noticeboard",
-           customModelInfo: {
-             yOffset: -.5,
-             yRotOffset: Math.PI
-           }
-         };
-         for (let rI = 1; rI <= 4; rI++)
-           for (const EI of mI.b) {
-             const gI = (0, mI.e)(JI, rI, EI),
-               wI = `${iI}${mI.t[EI]}`;
-             II[gI] = gI === JI ? {
-               ...pI,
-               rootMetaDesc: `${JI}|meta|rot1`,
-               blockModel: wI
-             } : {
- ... (3 more removed lines; see GitHub link above)
+           type: "Item",
+           weight: 1,
+           heldItemScale: 1,
+           stackable: !1,
+           description: {
+             translationKey: "item:clockDescription"
```

#### 1587. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L14212-L14277` → after: `L8643-L8644`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R8643) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L8643-L8644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/103.js#L8643-L8644) · [Before (L14212-L14277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/103.js#L14212-L14277)

```diff
-       }
-       return II
-     }
- 
-     function RI(II, JI) {
-       let iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [
-         [1, 1, 2, 2, 0, 1],
-         [0, 1, 2, 2, 1, 1],
-         [1, 1, 2, 2, 1, 0],
-         [1, 0, 2, 2, 1, 1]
-       ];
-       console.assert("meta|rot1" === JI.rootMetaDesc.split("|").slice(1).join("|"), "threeTexRotBlock root block .rootMetaDesc must be |meta|rot1");
-       const pI = {
-         ...JI
-       };
-       return delete pI.rootMetaDesc, {
- ... (50 more removed lines; see GitHub link above)
+         }),
+         ...(0, kO.k)("Gold Clock", "clock_gold", {
```

#### 1588. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L14279` → after: `L8646`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R8646) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L8646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/103.js#L8646) · [Before (L14279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/103.js#L14279)

```diff
-             translationKey: `item:${(0,uI.Od)(II)}MobSpawnerBlock`
+             translationKey: "item:goldClock"
```

#### 1589. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L14282` → after: `L8653-L8792`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R8653) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L8653-L8792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/103.js#L8653-L8792) · [Before (L14282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/103.js#L14282)

```diff
-             translationKey: `item:${(0,uI.Od)(II)}MobSpawnerBlockDescription`
+             translationKey: "item:clockDescription"
+           }
+         }),
+         "Lucky Sword Upgrade": {
+           displayName: "Sword Upgrade",
+           description: "Use to permanently advance your Sword tier for this match. Share spare upgrades with your team.",
+           type: "Item",
+           textureInfo: "lucky_sword_upgrade",
+           weight: 0,
+           heldItemScale: 1,
+           stackable: !0
+         },
+         "Lucky Armour Upgrade": {
+           displayName: "Armour Upgrade",
+           description: "Use to permanently advance your Armour tier for this match. Share spare upgrades with your team.",
+           type: "Item",
+ ... (124 more added lines; see GitHub link above)
```

#### 1590. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L14284-L14293` → after: `L8794-L8795`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R8794) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L8794-L8795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/103.js#L8794-L8795) · [Before (L14284-L14293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/103.js#L14284-L14293)

```diff
-           itemTexture: `${(0,uI.Rd)(II)}_spawner_block_icon`,
-           ttb: 5e3,
-           textureInfo: [`mob_spawner_${iI}_block_side`, "mob_spawner_block_top"],
-           texturePerSide: [0, 0, 1, 1, 0, 0],
-           transTex: !0,
-           harvestType: "rock",
-           drops: null,
-           specialToolDrop: {
-             tool: "Moonstone Pickaxe",
-             drops: JI
+           description: {
+             translationKey: "item:stillWaterBucketDescription"
```

#### 1591. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L14295-L14419` → after: `L8797-L8803`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R8797) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L8797-L8803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/103.js#L8797-L8803) · [Before (L14295-L14419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/103.js#L14295-L14419)

```diff
-           particlesIgnoreBlack: !0,
-           onMinedAura: 75,
-           twoDBlockItem: !0
-         }
-       }
-     }
- 
-     function lI(II) {
-       let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 10;
-       const iI = (0, uI.gc)(II),
-         pI = `${(0,uI.Rd)(II)}_painting`,
-         rI = II.replaceAll(" ", "_") + " Painting";
-       return {
-         ...dI(`_${iI} Top Left`, {
-           ttb: 240,
-           itemTexture: pI,
- ... (109 more removed lines; see GitHub link above)
+           showInCreativeInven: !1,
+           type: "Item",
+           textureInfo: "still_water_bucket",
+           heldItemGlb: "Water Bucket",
+           weight: 1,
+           heldItemScale: 1,
+           stackable: !1
```

#### 1592. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L14421-L14423` → after: `L8805`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R8805) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L8805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/103.js#L8805) · [Before (L14421-L14423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/103.js#L14421-L14423)

```diff
-         pI = {};
-       for (const rI of JI) {
-         const JI = rI === II ? {
+         "Still Lava Bucket": {
```

#### 1593. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L14425` → after: `L8807`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R8807) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L8807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/103.js#L8807) · [Before (L14425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/103.js#L14425)

```diff
-             translationKey: "item:solarPanel"
+             translationKey: "item:stillLavaBucket"
```

#### 1594. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L14428` → after: `L8810`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R8810) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L8810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/103.js#L8810) · [Before (L14428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/103.js#L14428)

```diff
-             translationKey: "item:solarPanelDescription"
+             translationKey: "item:stillLavaBucketDescription"
```

#### 1595. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L14430-L14736` → after: `L8812-L8819`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R8812) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L8812-L8819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/103.js#L8812-L8819) · [Before (L14430-L14736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/103.js#L14430-L14736)

```diff
-           itemTexture: "solar_panel"
-         } : {
-           drops: II
-         };
-         Object.assign(pI, dI(rI, {
-           ...iI,
-           rootMetaDesc: `${rI}|meta|rot1`,
-           ...JI
-         }))
-       }
-       return pI
-     }
- 
-     function BI(II) {
-       const {
-         root: JI,
- ... (291 more removed lines; see GitHub link above)
+           showInCreativeInven: !1,
+           type: "Item",
+           textureInfo: "still_lava_bucket",
+           heldItemGlb: "Lava Bucket",
+           weight: 1,
+           heldItemScale: 1,
+           stackable: !1,
+           Ox: [12, 7, 2]
```

#### 1596. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L14739-L14743` → after: `L8822-L8856`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R8822) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L8822-L8856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/103.js#L8822-L8856) · [Before (L14739-L14743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/103.js#L14739-L14743)

```diff
-       return {
-         [II]: JI,
-         ...gI ? {} : {
-           [`${II}|meta|rot1|top`]: {
-             ...pI
+     for (const yO of aO.m)
+       for (const OO of yO.materials)
+         for (const DO of yO.kinds) {
+           var xO, XO, pO, wO;
+           const MO = null === (xO = yO.inheritsFrom) || void 0 === xO ? void 0 : xO.call(yO, DO),
+             SO = (0, aO.l)(OO, DO);
+           if (PO[SO]) throw new Error(`Item family "${yO.name}" would overwrite the existing item "${SO}"`);
+           const HO = {
+               displayName: null !== (XO = null === (pO = yO.displayName) || void 0 === pO ? void 0 : pO.call(yO, SO)) && void 0 !== XO ? XO : SO
+             },
+             IO = null === (wO = yO.description) || void 0 === wO ? void 0 : wO.call(yO, OO, DO);
+           if (void 0 !== IO && (HO.description = IO), !MO) {
+             if (!yO.metadata) throw new Error(`Item family "${yO.name}" declares neither inheritsFrom nor metadata`);
+             const OO = (0, TO.Ud)(SO);
+             PO[SO] = {
+               ...yO.metadata(DO),
+ ... (19 more added lines; see GitHub link above)
```

#### 1597. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L14917-L14924` → after: `L8859-L9145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R8859) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L8859-L9145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/103.js#L8859-L9145) · [Before (L14917-L14924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/103.js#L14917-L14924)

```diff
-       }
-       return mI
-     }
-     const DI = mI.p,
-       LI = DI.map((II => II.map((II => 0 === II ? 7 : 7 === II ? 0 : II))));
- 
-     function XI(II, JI) {
-       const iI = II => ({
+     PO["Cracked Rubellite Pickaxe"] = {
+       ...PO["Rubellite Pickaxe"],
+       displayName: "Cracked Rubellite Pickaxe",
+       description: "Ruby calls it cracked, not beaten. A sturdy pickaxe ready for the stubborn stone in her mine.",
+       multiplier: 4.75,
+       level: 3,
+       damage: 24
+     };
+     for (const [yO, iO] of [
+         ["Goldheart Engine", "goldheartEngine"],
+         ["Deepbite Drill Tip", "deepbiteDrillTip"],
+         ["Empty Fuel Cell", "emptyFuelCell"],
+         ["Blackfire Fuel Cell", "blackfireFuelCell"]
+       ]) PO[yO] = {
+       displayName: {
+         translationKey: `item:${iO}`
+ ... (271 more added lines; see GitHub link above)
```

#### 1598. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L14926` → after: `L9147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R9147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L9147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/103.js#L9147) · [Before (L14926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/103.js#L14926)

```diff
-             translationKey: `item:${JI}`
+             translationKey: `item:${(0,TO.Qd)(DO)}`
```

#### 1599. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L14929` → after: `L9150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R9150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L9150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/103.js#L9150) · [Before (L14929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/103.js#L14929)

```diff
-             translationKey: `item:${JI}Description`
+             translationKey: `item:sword${OO}Description`
```

#### 1600. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L14931-L14934` → after: `L9152-L9156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R9152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L9152-L9156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/103.js#L9152-L9156) · [Before (L14931-L14934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/103.js#L14931-L14934)

```diff
-           ttb: 600,
-           textureInfo: ["belt_tunnel_mouth", "belt_tunnel_side", ...[1, 2, 3, 4].map((JI => `${II}[rot[${JI}`)), "conveyor_belt_bottom", "belt_tunnel_back"],
-           harvestType: "rock",
-           harvestLevel: 0,
+           type: "Item",
+           textureInfo: (0, TO.Ud)(DO),
+           weight: 1,
+           heldItemScale: 1,
+           stackable: !0,
```

#### 1601. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L14946-L16266` → after: `L9159-L9418`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R9159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L9159-L9418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/103.js#L9159-L9418) · [Before (L14946-L16266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/103.js#L14946-L16266)

```diff
-       })), pI
-     }
-   },
-   13e3: (II, JI, iI) => {
-     iI.d(JI, {
-       e: () => kI,
-       h: () => xI,
-       k: () => gI,
-       o: () => uI
-     });
-     var pI = iI(13073),
-       rI = iI(13005),
-       mI = iI(13047),
-       EI = iI(13056);
- 
-     function gI() {
- ... (1305 more removed lines; see GitHub link above)
+       }
+     PO["Moonstone Sword"] = {
+       ...PO["Diamond Sword"],
+       displayName: {
+         translationKey: "item:moonstoneSword"
+       },
+       textureInfo: "moonstone_sword",
+       showInCreativeInven: !1
+     }, PO["Magmaward Fuel"] = {
+       displayName: {
+         translationKey: "item:magmawardFuel"
+       },
+       description: {
+         translationKey: "item:magmawardFuelDescription"
+       },
+       type: "Item",
+ ... (244 more added lines; see GitHub link above)
```

#### 1602. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L16270-L16294` → after: `L9422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R9422) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L9422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/103.js#L9422) · [Before (L16270-L16294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/103.js#L16270-L16294)

```diff
-       const [iI, rI] = pI.c[II];
-       return "left" === JI ? [-iI, -rI] : [iI, rI]
-     }
-   },
-   13043: (II, JI, iI) => {
-     iI.d(JI, {
-       d: () => kI,
-       f: () => rI,
-       g: () => uI,
-       i: () => xI,
-       l: () => eI,
-       o: () => gI,
-       p: () => MI,
-       q: () => EI,
-       r: () => mI
-     });
- ... (9 more removed lines; see GitHub link above)
+       return [...OO, ...(0, aO.i)(aO.m, DO)].map((OO => RO[OO].id))
```

#### 1603. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L16298-L16321` → after: `L9426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R9426) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L9426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/103.js#L9426) · [Before (L16298-L16321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/103.js#L16298-L16321)

```diff
-       return II % 2 === 1
-     }
-     const wI = new Map;
- 
-     function MI(II, JI, iI) {
-       const rI = `${II}|${JI}|${iI}`;
-       return wI.has(rI) || wI.set(rI, (0, pI.b)(function(II, JI, iI) {
-         return (0, pI.l)(function(II, JI) {
-           return JI ? [
-             [0, 0, 0, 1, II, 5],
-             [7, 0, 0, 8, II, 5]
-           ] : [
-             [0, 0, 3, 8, II, 5]
-           ]
-         }(II ? 4 : 8, iI), JI - 1)
-       }(II, JI, iI))), wI.get(rI)
- ... (8 more removed lines; see GitHub link above)
+       return OO.split(" ")[0]
```

#### 1604. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L16323-L16326` → after: `L9428-L9452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R9428) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L9428-L9452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/103.js#L9428-L9452) · [Before (L16323-L16326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/103.js#L16323-L16326)

```diff
-     const kI = "FenceGate",
-       eI = {
-         bottom: ["BottomLeft", "BottomRight"],
-         top: ["TopLeft", "TopRight"]
+     const KO = .0018;
+     let UO = Object.values(IO.j).reduce(((OO, DO) => Math.max(OO, DO.id)), 0) + 1;
+     for (const yO in PO) PO[yO].id = UO, PO[yO].name = yO, PO[UO] = PO[yO], (0, SO.i)(PO, PO[yO]), ++UO;
+     const sO = {};
+     for (const yO in PO) {
+       var AO;
+       const OO = PO[yO];
+       sO[yO] = null !== (AO = sO[OO.id]) && void 0 !== AO ? AO : new HO.f(OO)
+     }
+     const RO = {},
+       jO = [IO.j, sO].flatMap(Object.entries);
+     for (const [yO, iO] of jO) RO[yO] = iO, RO[iO.id] = iO;
+     for (const yO of QO.c) {
+       const OO = yO;
+       if (!RO[OO]) throw new Error(`Missing "${OO}" item for vehicle type "${yO}"`)
+     }
+ ... (9 more added lines; see GitHub link above)
```

#### 1605. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L16329` → after: `L9455`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R9455) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L9455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/103.js#L9455) · [Before (L16329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/103.js#L16329)

```diff
-   13081: (II, JI, iI) => {
+   9731: (OO, DO, MO) => {
```

#### 1606. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L16335` → after: `L9462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R9462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L9462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/103.js#L9462) · [Before (L16335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/103.js#L16335)

```diff
-       q: () => EI,
+       n: () => kO,
```

#### 1607. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L16337-L16339` → after: `L9464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R9464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L9464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/103.js#L9464) · [Before (L16337-L16339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/103.js#L16337-L16339)

```diff
-       u: () => LI,
-       v: () => DI,
-       w: () => eI
+       s: () => EO
```

#### 1608. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L16341-L16365` → after: `L9466-L9469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R9466) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L9466-L9469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/103.js#L9466-L9469) · [Before (L16341-L16365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/103.js#L16341-L16365)

```diff
-     const pI = !1,
-       rI = !1,
-       mI = [{
-         kind: "placedWater",
-         source: "Placed Water",
-         family: "water",
-         reach: 8,
-         still: "Water"
-       }, {
-         kind: "placedLava",
-         source: "Placed Lava",
-         family: "lava",
-         reach: 4,
-         still: "Lava"
-       }, {
-         kind: "Fm",
- ... (9 more removed lines; see GitHub link above)
+     var TO = MO(390),
+       SO = MO(672),
+       HO = MO(9601),
+       IO = MO(9734);
```

#### 1609. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L16368-L16392` → after: `L9472-L9491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R9472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L9472-L9491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/103.js#L9472-L9491) · [Before (L16368-L16392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/103.js#L16368-L16392)

```diff
-       const iI = [];
-       for (let pI = 1; pI <= JI; pI++) iI.push(EI(II, pI));
-       return iI
-     }
- 
-     function wI(II) {
-       return `${II}|Falling`
-     }
-     const MI = [.42, .56, .86, .9],
-       uI = [.5, .5, .8, .9],
-       xI = ["Fm"],
-       kI = [.26, .45, .86, .8];
- 
-     function eI() {
-       return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : pI) ? function() {
-         return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : rI) ? {
- ... (9 more removed lines; see GitHub link above)
+       console.assert("meta|charging1" === DO.rootMetaDesc.split("|").slice(1).join("|"), "charging root item .rootMetaDesc must be |meta|charging1");
+       const MO = {
+         ...DO
+       };
+       return delete MO.rootMetaDesc, {
+         [OO]: {
+           ...DO,
+           textureInfo: DO.textureName
+         },
+         [`${OO}|meta|charging2`]: {
+           ...MO,
+           textureInfo: `${DO.textureName}_charging_2`
+         },
+         [`${OO}|meta|charging3`]: {
+           ...MO,
+           textureInfo: `${DO.textureName}_charging_3`
+ ... (4 more added lines; see GitHub link above)
```

#### 1610. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L16433-L16442` → after: `L9497-L9561`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R9497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L9497-L9561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/103.js#L9497-L9561) · [Before (L16433-L16442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/103.js#L16433-L16442)

```diff
-       let {
-         source: iI,
-         kind: pI,
-         family: rI
-       } = JI;
-       II[iI] = {
-         displayName: {
-           translationKey: `item:${pI}`
-         },
-         ...PI(rI)
+       console.assert("meta|dir1" === DO.rootMetaDesc.split("|").slice(1).join("|"), "charging root item .rootMetaDesc must be |meta|dir1");
+       const MO = {
+         ...DO
+       };
+       return delete MO.rootMetaDesc, {
+         [OO]: {
+           ...DO,
+           heldItemGlb: OO,
+           textureInfo: DO.textureName
+         },
+         [`${OO}|meta|dir2`]: {
+           ...MO,
+           displayName: OO,
+           textureInfo: `${DO.textureName}_dir_2`
+         },
+         [`${OO}|meta|dir3`]: {
+ ... (49 more added lines; see GitHub link above)
```

#### 1611. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L16446-L16454` → after: `L9567-L9573`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R9567) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L9567-L9573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/103.js#L9567-L9573) · [Before (L16446-L16454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/103.js#L16446-L16454)

```diff
-     function HI(II, JI) {
-       let {
-         source: iI,
-         family: pI,
-         reach: rI
-       } = JI;
-       for (const mI of gI(iI, rI)) II[mI] = {
-         ...PI(pI),
-         canBePlacedOver: !0
+     function LO(OO, DO, MO) {
+       const TO = {
+         [OO]: {
+           ...MO,
+           heldItemGlb: `${DO}_${aO}`,
+           textureInfo: `${DO}_${aO}`
+         }
```

#### 1612. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L16456-L16477` → after: `L9575-L9578`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R9575) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L9575-L9578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/103.js#L9575-L9578) · [Before (L16456-L16477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/103.js#L16456-L16477)

```diff
-       II[wI(iI)] = {
-         ...PI(pI),
-         canBePlacedOver: !0
-       }
-     }
-   },
-   13079: (II, JI, iI) => {
-     function pI() {
-       const II = {};
-       for (const JI of ["White", "Light Grey", "Light Blue", "Cyan", "Green", "Lime", "Yellow", "Orange", "Magenta", "Red"]) II[`INTERNAL_MESH_${JI} Directional Arrow`] = {
-         ttb: 400,
-         harvestType: "cuttable",
-         model: "rotatable",
-         solid: !1,
-         blockModel: `${JI} Directional Arrow`,
-         blockModelItem: !0,
- ... (6 more removed lines; see GitHub link above)
+       for (const SO of QO) TO[`${OO}|meta|${SO}`] = {
+         ...MO,
+         heldItemGlb: `${DO}_${SO}`,
+         textureInfo: `${DO}_${SO}`
```

#### 1613. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L16563-L16567` → after: `L9584-L9586`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R9584) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L9584-L9586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/103.js#L9584-L9586) · [Before (L16563-L16567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/103.js#L16563-L16567)

```diff
-       let iI = [...II];
-       for (let pI = 0; pI < JI; pI++) iI = iI.map((II => {
-         let [JI, iI, pI, rI, mI, EI] = II;
-         return [pI, iI, 8 - rI, EI, mI, 8 - JI]
-       }));
+       const MO = {},
+         TO = (0, HO.D)(OO, DO);
+       for (const SO in TO) Object.assign(MO, uO(SO, TO[SO]));
```

#### 1614. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L16571-L16578` → after: `L9590-L9625`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R9590) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L9590-L9625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/103.js#L9590-L9625) · [Before (L16571-L16578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/103.js#L16571-L16578)

```diff
-     function gI(II) {
-       return (0, pI.b)(II.map((II => {
-         let [JI, iI, pI, rI, mI, EI] = II;
-         return [
-           [JI, iI, pI],
-           [rI, mI, EI]
-         ]
-       })))
+     function zO(OO, DO, MO) {
+       console.assert(4 === MO.length, "Must have 4 textures for bowl fill metadatas");
+       const TO = {
+         ...DO
+       };
+       delete TO.rootMetaDesc, delete TO.textureInfo, delete TO.afterEatenItem;
+       const SO = `Partially Full ${OO}`,
+         HO = `Half Full ${OO}`,
+         IO = `Nearly Full ${OO}`,
+         uO = OO;
+       return {
+         [SO]: {
+           ...DO,
+           textureInfo: MO[0],
+           afterEatenItem: "Bowl",
+           rootMetaDesc: `${SO}|meta|charging1`
+ ... (20 more added lines; see GitHub link above)
```

#### 1615. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L16582-L16602` → after: `L9629-L9648`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R9629) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L9629-L9648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/103.js#L9629-L9648) · [Before (L16582-L16602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/103.js#L16582-L16602)

```diff
-       for (var II = arguments.length, JI = new Array(II), iI = 0; iI < II; iI++) JI[iI] = arguments[iI];
-       return [0, 1, 2, 3].map((II => gI(EI(JI, II))))
-     }
- 
-     function MI(II) {
-       return II.map((II => {
-         let [JI, iI, pI, rI, mI, EI] = II;
-         return [JI, 8 - mI, pI, rI, 8 - iI, EI]
-       }))
-     }
-     const uI = [0, 0, 0, 8, 4, 8],
-       xI = [0, 4, 0, 8, 8, 4],
-       kI = [uI, xI],
-       eI = MI(kI),
-       PI = {
-         bot: wI(...kI),
- ... (5 more removed lines; see GitHub link above)
+       return Object.fromEntries(SO.t.map((OO => {
+         const DO = (0, TO.Qd)(OO),
+           MO = (0, TO.Ud)(OO);
+         return [(0, TO.hc)(OO), {
+           displayName: {
+             translationKey: `item:${DO}SpawnOrb`
+           },
+           type: "Item",
+           textureInfo: `${MO}_spawn_orb`,
+           weight: 1,
+           heldItemScale: 1,
+           stackable: !0,
+           description: {
+             translationKey: `item:${DO}SpawnOrbDescription`,
+             params: {
+               mob: OO
+ ... (4 more added lines; see GitHub link above)
```

#### 1616. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L16605-L16652` → after: `L9651-L9656`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R9651) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L9651-L9656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/103.js#L9651-L9656) · [Before (L16605-L16652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/103.js#L16605-L16652)

```diff
-         innerLeft: [uI, xI, [4, 4, 4, 8, 8, 8]],
-         innerRight: [uI, xI, [0, 4, 4, 4, 8, 8]],
-         outerLeft: [uI, [4, 4, 0, 8, 8, 4]],
-         outerRight: [uI, [0, 4, 0, 4, 8, 4]]
-       },
-       XI = DI((II => MI(LI[II]))),
-       HI = {
-         bot: DI((II => wI(...LI[II]))),
-         top: DI((II => wI(...XI[II])))
-       },
-       qI = wI([0, 0, 0, 8, 8, 1]),
-       hI = wI([0, 0, 0, 8, 1, 8]),
-       ZI = wI([0, 0, 0, 8, 6, 8]),
-       KI = wI([0, 0, 0, 8, 3, 8]),
-       yI = wI([0, 0, 3, 8, 8, 6]),
-       cI = wI([0, 0, 0, 8, 8, 2]),
- ... (32 more removed lines; see GitHub link above)
+       Sheep: SO.r.Sheep,
+       "Cave Golem": ["corrupted"],
+       "Draugr Zombie": ["flower", "flower2", "mushroom", "vine", "vine2", "corrupted", "corrupted2"],
+       "Draugr Huntress": ["chainmail"],
+       "Frost Wraith": ["tattered", "frostKing", "accursed"]
+     };
```

#### 1617. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L16654-L16684` → after: `L9658-L9676`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R9658) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L9658-L9676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/103.js#L9658-L9676) · [Before (L16654-L16684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/103.js#L16654-L16684)

```diff
-     function fI(II, JI) {
-       var iI, pI, rI, EI;
-       let gI = oI[II.meta.rootName];
-       const wI = null !== (iI = null !== (pI = II.blockModel) && void 0 !== pI ? pI : JI.blockModel) && void 0 !== iI ? iI : "";
-       "noticeboard_standing_leg" === wI ? gI = VI : wI.startsWith("noticeboard_standing") ? gI = NI : wI.startsWith("noticeboard_wall") ? gI = AI : II.meta.rootName.endsWith(" Directional Arrow") ? gI = hI : II.meta.rootName.endsWith(" Ladder") ? gI = FI : II.meta.rootName.endsWi … [truncated]
-       const MI = mI.i.includes(II.meta.rootName) ? 2 : 0;
-       return null === (rI = gI) || void 0 === rI ? void 0 : rI[((null !== (EI = II.meta.rot) && void 0 !== EI ? EI : 1) - 1 + MI) % 4]
-     }
-   },
-   13132: (II, JI, iI) => {
-     iI.d(JI, {
-       e: () => pI
-     });
-     const pI = ["Maple", "Pine", "Plum", "Cedar", "Aspen", "Jungle", "Palm", "Pear", "Cherry", "Spectral", "Mango"]
-   },
-   13038: (II, JI, iI) => {
- ... (15 more removed lines; see GitHub link above)
+     function xO() {
+       return Object.fromEntries(SO.n.flatMap((OO => {
+         const DO = (0, TO.Ud)(OO);
+         return SO.r[OO].map((MO => {
+           var SO;
+           const HO = "default" !== MO && (null === (SO = PO[OO]) || void 0 === SO ? void 0 : SO.includes(MO)),
+             IO = HO ? {
+               heldItemGlb: (0, TO.Lb)(OO, "default")
+             } : {};
+           return [(0, TO.Lb)(OO, MO), {
+             type: "Item",
+             textureInfo: `caught_${DO}_${HO?"default":MO}`,
+             weight: 1,
+             heldItemScale: 1,
+             stackable: !1,
+             ...IO
+ ... (3 more added lines; see GitHub link above)
```

#### 1618. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L16689-L16745` → after: `L9680-L9696`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R9680) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L9680-L9696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/103.js#L9680-L9696) · [Before (L16689-L16745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/103.js#L16689-L16745)

```diff
-       JI.meta = gI(JI.name, JI.id, (JI => II[JI].id), JI.rootMetaDesc)
-     }
- 
-     function gI(II, JI, iI, EI) {
-       const gI = null !== EI && void 0 !== EI ? EI : II;
-       if (gI.split("|").length > 1 || gI.startsWith("Caught Mob")) {
-         var wI;
-         const II = gI.split("|")[0],
-           JI = gI.split("|").slice(1).join("|"),
-           EI = JI.includes("rot") ? parseInt(JI.split("rot")[1][0]) : null;
-         let MI = !!JI.includes("open") || null;
-         JI.includes("closed") && (MI = !1);
-         let uI = JI.includes("bot") ? pI.bot : null;
-         JI.includes("top") ? uI = pI.top : JI.includes("side") && (uI = pI.side);
-         const xI = !!JI.includes("Growing") || null,
-           kI = !!JI.includes("TreeBase") || null,
- ... (41 more removed lines; see GitHub link above)
+       var MO;
+       const TO = {
+         type: "Gun",
+         textureInfo: OO,
+         weight: 1,
+         stackable: !1,
+         keepMetaInChest: !0,
+         ...DO,
+         ...IO.b[OO]
+       };
+       return {
+         [OO]: TO,
+         [`${OO}|RequiresAmmo`]: {
+           ...TO,
+           displayName: OO,
+           heldItemGlb: null !== (MO = TO.heldItemGlb) && void 0 !== MO ? MO : OO
+ ... (1 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/104.js` (kqlyxh.90a31328 → kq0h7.48001e13)

- **File**: `bundles/preprod.bloxd.io/chunks/js/104.js` (21 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-7817886898e798e27755d694ca4c316815ac3597c9606810abe2672c1adb1864)

#### 1. `bundles/preprod.bloxd.io/chunks/js/104.js` (Changed code · before: `L4` → after: `L4-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-7817886898e798e27755d694ca4c316815ac3597c9606810abe2672c1adb1864R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-7817886898e798e27755d694ca4c316815ac3597c9606810abe2672c1adb1864) · [After (L4-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/104.js#L4-L19) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/104.js#L4)

```diff
-   39088: (II, JI, iI) => {
+   9588: (OO, DO) => {
+     DO.c = function(OO) {
+       for (var DO = [], MO = 0; MO < OO.length; MO++) {
+         var TO = OO[MO];
+         if (2 !== TO.length || 3 !== TO[0].length || 3 !== TO[1].length) throw new Error("Subvoxel boxes must contain two three-dimensional bounds");
+         for (var SO = 0; SO < 3; SO++) {
+           var HO = TO[0][SO],
+             IO = TO[1][SO];
+           if (!Number.isInteger(HO) || !Number.isInteger(IO) || HO < 0 || IO > 8 || HO >= IO) throw new Error("Subvoxel bounds must be integers satisfying 0 <= start < end <= 8");
+           DO[6 * MO + SO] = HO / 8, DO[6 * MO + SO + 3] = IO / 8
+         }
+       }
+       return DO
+     }
+   },
+   9656: (OO, DO, MO) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/104.js` (Changed code · before: `L6` → after: `L21-L150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-7817886898e798e27755d694ca4c316815ac3597c9606810abe2672c1adb1864R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-7817886898e798e27755d694ca4c316815ac3597c9606810abe2672c1adb1864) · [After (L21-L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/104.js#L21-L150) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/104.js#L6)

```diff
-       d: () => pI
+       A: () => zO,
+       D: () => PO,
+       H: () => EO,
+       K: () => aO,
+       L: () => gO,
+       b: () => TO,
+       e: () => SO,
+       h: () => xO,
+       l: () => kO,
+       o: () => XO,
+       s: () => uO,
+       t: () => IO,
+       x: () => HO
+     });
+     const TO = 57 == MO.j ? ["Conveyor Belt", "Splitter", "Sorting Gate", "Belt Loader", "Fast Belt", "Belt Lift", "Belt Drop", "Belt Tunnel", "Express Belt", "Fast Loader"] : null,
+       SO = .002,
+ ... (114 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/104.js` (Changed code · before: `L9-L35` → after: `L154-L155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-7817886898e798e27755d694ca4c316815ac3597c9606810abe2672c1adb1864R154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-7817886898e798e27755d694ca4c316815ac3597c9606810abe2672c1adb1864) · [After (L154-L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/104.js#L154-L155) · [Before (L9-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/104.js#L9-L35)

```diff
-       "AK-47": {
-         gunType: "semi_automatic",
-         scopeType: "none",
-         muzzleFlashOffsetFromGun: [-5.5, -.25, 0],
-         muzzleFlashScale: 1.5,
-         autoFireWithMouse: !0,
-         fireRate: 600,
-         cadenceMs: 75,
-         equipDelay: 24,
-         damage: 20,
-         reloadTime: 2300,
-         clipSize: 30,
-         tagSpeedMult: .8,
-         subsequentTagSpeedReductionScalar: .55,
-         inaccuracyStanding: 10,
-         inaccuracyFromShot: 22,
- ... (11 more removed lines; see GitHub link above)
+         "Belt Lift": 1,
+         "Belt Drop": -1
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/104.js` (Changed code · before: `L37-L63` → after: `L157-L179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-7817886898e798e27755d694ca4c316815ac3597c9606810abe2672c1adb1864R157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-7817886898e798e27755d694ca4c316815ac3597c9606810abe2672c1adb1864) · [After (L157-L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/104.js#L157-L179) · [Before (L37-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/104.js#L37-L63)

```diff
-       M16: {
-         gunType: "semi_automatic",
-         scopeType: "none",
-         muzzleFlashOffsetFromGun: [-5.5, -.5, 0],
-         muzzleFlashScale: 1.5,
-         autoFireWithMouse: !0,
-         fireRate: 708,
-         cadenceMs: 60 / 900 * 1e3,
-         equipDelay: 23,
-         damage: 17,
-         reloadTime: 2300,
-         clipSize: 30,
-         tagSpeedMult: .8,
-         subsequentTagSpeedReductionScalar: .55,
-         inaccuracyStanding: 8,
-         inaccuracyFromShot: 12,
- ... (11 more removed lines; see GitHub link above)
+       HO = "Belt Tunnel",
+       IO = 5,
+       uO = "|exit";
+ 
+     function kO(OO, DO) {
+       return DO ? `${HO}|meta|rot${OO}${uO}` : 1 === OO ? HO : `${HO}|meta|rot${OO}`
+     }
+ 
+     function aO(OO) {
+       return OO.endsWith(uO) && OO.startsWith(`${HO}|`)
+     }
+     const QO = [
+         [0, -1],
+         [-1, 0],
+         [0, 1],
+         [1, 0]
+ ... (7 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/104.js` (Changed code · before: `L65-L91` → after: `L181-L184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-7817886898e798e27755d694ca4c316815ac3597c9606810abe2672c1adb1864R181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-7817886898e798e27755d694ca4c316815ac3597c9606810abe2672c1adb1864) · [After (L181-L184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/104.js#L181-L184) · [Before (L65-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/104.js#L65-L91)

```diff
-       MP40: {
-         gunType: "submachine",
-         scopeType: "none",
-         muzzleFlashOffsetFromGun: [-5.5, -.25, 0],
-         muzzleFlashScale: 1.5,
-         autoFireWithMouse: !0,
-         fireRate: 900,
-         cadenceMs: 40,
-         equipDelay: 22,
-         damage: 14,
-         reloadTime: 1700,
-         clipSize: 30,
-         tagSpeedMult: .85,
-         subsequentTagSpeedReductionScalar: .4,
-         inaccuracyStanding: 13,
-         inaccuracyFromShot: 15,
- ... (11 more removed lines; see GitHub link above)
+       EO = {
+         leftRight: ["right", "left"],
+         leftFront: ["left", "front"],
+         frontRight: ["front", "right"]
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/104.js` (Changed code · before: `L93-L119` → after: `L186-L268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-7817886898e798e27755d694ca4c316815ac3597c9606810abe2672c1adb1864R186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-7817886898e798e27755d694ca4c316815ac3597c9606810abe2672c1adb1864) · [After (L186-L268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/104.js#L186-L268) · [Before (L93-L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/104.js#L93-L119)

```diff
-       "TAR-21": {
-         gunType: "rifle",
-         scopeType: "none",
-         muzzleFlashOffsetFromGun: [-7.5, -.5, 0],
-         muzzleFlashScale: 3,
-         autoFireWithMouse: !1,
-         fireRate: 128,
-         cadenceMs: 400,
-         equipDelay: 119,
-         damage: 50,
-         reloadTime: 2300,
-         clipSize: 20,
-         tagSpeedMult: .75,
-         subsequentTagSpeedReductionScalar: .6,
-         inaccuracyStanding: 10,
-         inaccuracyFromShot: 60,
- ... (11 more removed lines; see GitHub link above)
+       PO = "|right";
+ 
+     function xO(OO) {
+       return OO.split("|")[0] !== LO ? null : OO.endsWith(zO.leftFront) ? "leftFront" : OO.endsWith(zO.frontRight) ? "frontRight" : "leftRight"
+     }
+ 
+     function XO(OO, DO, MO) {
+       return function(OO) {
+         const DO = xO(OO);
+         return null === DO ? [] : EO[DO]
+       }(OO).map((OO => "right" === OO ? [MO, -DO] : "left" === OO ? [-MO, DO] : [DO, MO]))
+     }
+ 
+     function pO(OO) {
+       return OO.split("|")[0] === gO && OO.endsWith(PO)
+     }
+ ... (67 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/104.js` (Changed code · before: `L121-L146` → after: `L270-L277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-7817886898e798e27755d694ca4c316815ac3597c9606810abe2672c1adb1864R270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-7817886898e798e27755d694ca4c316815ac3597c9606810abe2672c1adb1864) · [After (L270-L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/104.js#L270-L277) · [Before (L121-L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/104.js#L121-L146)

```diff
-       M1911: {
-         gunType: "pistol",
-         scopeType: "none",
-         muzzleFlashOffsetFromGun: [-3.5, -1, 0],
-         autoFireWithMouse: !1,
-         fireRate: 600,
-         cadenceMs: 75,
-         equipDelay: 24,
-         damage: 22,
-         reloadTime: 1500,
-         clipSize: 16,
-         tagSpeedMult: .8,
-         subsequentTagSpeedReductionScalar: .55,
-         inaccuracyStanding: 15,
-         inaccuracyFromShot: 20,
-         inaccuracyMovement: 15,
- ... (10 more removed lines; see GitHub link above)
+       itemTexture: "slime_trail",
+       solid: !1,
+       model: "rotatable",
+       modelScale: 8,
+       customModelInfo: {
+         yOffset: -.5,
+         unlit: !0,
+         yRotOffset: -Math.PI / 2
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/104.js` (Changed code · before: `L148-L173` → after: `L279-L658`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-7817886898e798e27755d694ca4c316815ac3597c9606810abe2672c1adb1864R279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-7817886898e798e27755d694ca4c316815ac3597c9606810abe2672c1adb1864) · [After (L279-L658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/104.js#L279-L658) · [Before (L148-L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/104.js#L148-L173)

```diff
-       "One Shot Pistol": {
-         gunType: "semi_automatic",
-         scopeType: "none",
-         muzzleFlashOffsetFromGun: [-3.5, -1, 0],
-         autoFireWithMouse: !1,
-         fireRate: 600,
-         cadenceMs: 75,
-         equipDelay: 24,
-         damage: 1,
-         reloadTime: 5e3,
-         clipSize: 1,
-         tagSpeedMult: .8,
-         subsequentTagSpeedReductionScalar: .55,
-         inaccuracyStanding: 0,
-         inaccuracyFromShot: 25,
-         inaccuracyMovement: 15,
- ... (10 more removed lines; see GitHub link above)
+       blockModel: "slime_trail",
+       heldItemGlb: "Slime Trail",
+       unlitStandaloneMesh: !0,
+       Ox: [14, 8, 11],
+       drops: null,
+       specialToolDrop: {
+         tool: [...PO.Id],
+         drops: "Slime Trail"
+       }
+     };
+ 
+     function eO(OO, DO) {
+       let {
+         textureAnimation: MO,
+         rotatable: TO = !0
+       } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
+ ... (364 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/104.js` (Changed code · before: `L175-L205` → after: `L660-L898`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-7817886898e798e27755d694ca4c316815ac3597c9606810abe2672c1adb1864R660) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-7817886898e798e27755d694ca4c316815ac3597c9606810abe2672c1adb1864) · [After (L660-L898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/104.js#L660-L898) · [Before (L175-L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/104.js#L175-L205)

```diff
-       "Double Barrel": {
-         gunType: "shotgun",
-         scopeType: "none",
-         muzzleFlashOffsetFromGun: [-6.5, -1, 0],
-         muzzleFlashScale: 5,
-         autoFireWithMouse: !1,
-         fireRate: 150,
-         cadenceMs: 120,
-         equipDelay: 284,
-         damage: 12,
-         shotPelletCount: 10,
-         clipSize: 2,
-         reloadBulletsIndividually: !0,
-         bulletReloadTime: 650,
-         cockTime: 400,
-         tagSpeedMult: .65,
- ... (15 more removed lines; see GitHub link above)
+       WO = {
+         Glass: {
+           displayName: {
+             translationKey: "item:glass"
+           },
+           ttb: 450,
+           textureInfo: "glass",
+           transTex: !0,
+           connectedTexture: !0,
+           harvestType: "wood",
+           soundType: {
+             break: "glass",
+             place: "stone"
+           }
+         },
+         "Black Glass": {
+ ... (223 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/104.js` (Changed code · before: `L207-L234` → after: `L900-L13069`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-7817886898e798e27755d694ca4c316815ac3597c9606810abe2672c1adb1864R900) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-7817886898e798e27755d694ca4c316815ac3597c9606810abe2672c1adb1864) · [After (L900-L13069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/104.js#L900-L13069) · [Before (L207-L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/104.js#L207-L234)

```diff
-       AWP: {
-         gunType: "rifle",
-         scopeType: "sniper",
-         muzzleFlashOffsetFromGun: [-8, -2, 0],
-         muzzleFlashScale: 2,
-         autoFireWithMouse: !1,
-         fireRate: 42.8,
-         cadenceMs: 60 / 43 * 1e3,
-         equipDelay: 156,
-         damage: 70,
-         reloadTime: 2500,
-         clipSize: 5,
-         tagSpeedMult: .75,
-         subsequentTagSpeedReductionScalar: .6,
-         inaccuracyStanding: 150,
-         inaccuracyFromShot: 200,
- ... (12 more removed lines; see GitHub link above)
+       fO = {
+         Unloaded: {
+           ttb: 100,
+           textureInfo: "unloaded",
+           harvestType: "granule"
+         },
+         Dirt: {
+           displayName: {
+             translationKey: "item:dirt"
+           },
+           ttb: 600,
+           textureInfo: "dirt",
+           harvestType: "granule"
+         },
+         "Messy Dirt": {
+           displayName: {
+ ... (12154 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/104.js` (Changed code · before: `L236-L262` → after: `L13071-L13750`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-7817886898e798e27755d694ca4c316815ac3597c9606810abe2672c1adb1864R13071) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-7817886898e798e27755d694ca4c316815ac3597c9606810abe2672c1adb1864) · [After (L13071-L13750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/104.js#L13071-L13750) · [Before (L236-L262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/104.js#L236-L262)

```diff
-       Deagle: {
-         gunType: "rifle",
-         scopeType: "none",
-         muzzleFlashOffsetFromGun: [-3.5, -1, 0],
-         muzzleFlashScale: 1.3,
-         autoFireWithMouse: !1,
-         fireRate: 200,
-         cadenceMs: 60 / 220 * 1e3,
-         equipDelay: 44,
-         damage: 36,
-         reloadTime: 2e3,
-         clipSize: 7,
-         tagSpeedMult: .78,
-         subsequentTagSpeedReductionScalar: .55,
-         inaccuracyStanding: 9,
-         inaccuracyFromShot: 22,
- ... (11 more removed lines; see GitHub link above)
+       nO = OO => 0 === OO ? UO.d : VO[OO].name;
+ 
+     function OD(OO) {
+       return null !== VO[OO].meta.open
+     }
+     const DD = 1,
+       MD = {
+         "Patterned Yellow Glass": 1007,
+         "Black Concrete Slab|meta|rot4|side": 1220,
+         Grenade: 1221,
+         "Cherry Block": 1270,
+         "Bouncy Bomb Block": 1271,
+         "Obby Rocket": 1272,
+         "Kill Spikes": 1278,
+         "Corn Plant|FreshlyGrown": 1290,
+         "Loot Chest|meta|rot4": 1294,
+ ... (664 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/104.js` (Changed code · before: `L264-L292` → after: `L13752-L15317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-7817886898e798e27755d694ca4c316815ac3597c9606810abe2672c1adb1864R13752) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-7817886898e798e27755d694ca4c316815ac3597c9606810abe2672c1adb1864) · [After (L13752-L15317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/104.js#L13752-L15317) · [Before (L264-L292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/104.js#L264-L292)

```diff
-       "Striker-12": {
-         gunType: "shotgun",
-         scopeType: "none",
-         muzzleFlashOffsetFromGun: [-6.5, -1, 0],
-         muzzleFlashScale: 3.5,
-         autoFireWithMouse: !0,
-         fireRate: 185,
-         cadenceMs: 250,
-         equipDelay: 92,
-         damage: 5,
-         shotPelletCount: 12,
-         clipSize: 12,
-         reloadTime: 2600,
-         tagSpeedMult: .68,
-         subsequentTagSpeedReductionScalar: .58,
-         inaccuracyStanding: 144,
- ... (13 more removed lines; see GitHub link above)
+       wO = [(0, TO.c)([
+         [
+           [0, 0, 7],
+           [8, 8, 8]
+         ]
+       ]), (0, TO.c)([
+         [
+           [7, 0, 0],
+           [8, 8, 8]
+         ]
+       ]), (0, TO.c)([
+         [
+           [0, 0, 0],
+           [8, 8, 1]
+         ]
+       ]), (0, TO.c)([
+ ... (1550 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/104.js` (Changed code · before: `L294-L322` → after: `L15319-L15320`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-7817886898e798e27755d694ca4c316815ac3597c9606810abe2672c1adb1864R15319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-7817886898e798e27755d694ca4c316815ac3597c9606810abe2672c1adb1864) · [After (L15319-L15320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/104.js#L15319-L15320) · [Before (L294-L322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/104.js#L294-L322)

```diff
-       VSR: {
-         gunType: "submachine",
-         scopeType: "sniper",
-         keepScopeOnShot: !0,
-         muzzleFlashOffsetFromGun: [-6.5, -.5, 0],
-         muzzleFlashScale: 2,
-         autoFireWithMouse: !0,
-         fireRate: 450,
-         cadenceMs: 60 / 620 * 1e3,
-         equipDelay: 45,
-         damage: 15,
-         reloadTime: 1700,
-         clipSize: 20,
-         tagSpeedMult: .78,
-         subsequentTagSpeedReductionScalar: .58,
-         inaccuracyStanding: 44,
- ... (13 more removed lines; see GitHub link above)
+       QO = {
+         underside: "electric_drill_bottom"
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/104.js` (Changed code · before: `L324-L351` → after: `L15322-L15323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-7817886898e798e27755d694ca4c316815ac3597c9606810abe2672c1adb1864R15322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-7817886898e798e27755d694ca4c316815ac3597c9606810abe2672c1adb1864) · [After (L15322-L15323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/104.js#L15322-L15323) · [Before (L324-L351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/104.js#L324-L351)

```diff
-       Minigun: {
-         gunType: "submachine",
-         scopeType: "none",
-         muzzleFlashOffsetFromGun: [-8, -2, 0],
-         muzzleFlashScale: 5,
-         autoFireWithMouse: !0,
-         fireRate: 1800,
-         cadenceMs: 15,
-         equipDelay: 19,
-         damage: 20,
-         reloadTime: 2400,
-         clipSize: 100,
-         tagSpeedMult: .75,
-         subsequentTagSpeedReductionScalar: .6,
-         inaccuracyStanding: 25,
-         inaccuracyFromShot: 15,
- ... (12 more removed lines; see GitHub link above)
+       LO = {
+         underside: "deep_drill_bottom"
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/104.js` (Changed code · before: `L353-L379` → after: `L15325-L15326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-7817886898e798e27755d694ca4c316815ac3597c9606810abe2672c1adb1864R15325) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-7817886898e798e27755d694ca4c316815ac3597c9606810abe2672c1adb1864) · [After (L15325-L15326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/104.js#L15325-L15326) · [Before (L353-L379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/104.js#L353-L379)

```diff
-       SKAR: {
-         gunType: "semi_automatic",
-         scopeType: "none",
-         muzzleFlashOffsetFromGun: [-5.5, -.5, 0],
-         muzzleFlashScale: 1.5,
-         autoFireWithMouse: !0,
-         fireRate: 450,
-         cadenceMs: 60 / 550 * 1e3,
-         equipDelay: 27,
-         damage: 33,
-         reloadTime: 2800,
-         clipSize: 20,
-         tagSpeedMult: .8,
-         subsequentTagSpeedReductionScalar: .55,
-         inaccuracyStanding: 8,
-         inaccuracyFromShot: 22,
- ... (11 more removed lines; see GitHub link above)
+       gO = {
+         backRuns: !0
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/104.js` (Changed code · before: `L381-L409` → after: `L15328-L15329`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-7817886898e798e27755d694ca4c316815ac3597c9606810abe2672c1adb1864R15328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-7817886898e798e27755d694ca4c316815ac3597c9606810abe2672c1adb1864) · [After (L15328-L15329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/104.js#L15328-L15329) · [Before (L381-L409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/104.js#L381-L409)

```diff
-       FMR: {
-         gunType: "semi_automatic",
-         scopeType: "none",
-         muzzleFlashOffsetFromGun: [-5.5, -.5, 0],
-         muzzleFlashScale: 1.5,
-         autoFireWithMouse: !1,
-         fireRate: 450,
-         cadenceMs: 150,
-         equipDelay: 16,
-         burstCount: 3,
-         burstDelay: 200 / 3,
-         damage: 17,
-         reloadTime: 2200,
-         clipSize: 21,
-         tagSpeedMult: .8,
-         subsequentTagSpeedReductionScalar: .55,
- ... (13 more removed lines; see GitHub link above)
+       zO = {
+         backRuns: !0
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/104.js` (Changed code · before: `L411-L438` → after: `L15331-L15332`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-7817886898e798e27755d694ca4c316815ac3597c9606810abe2672c1adb1864R15331) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-7817886898e798e27755d694ca4c316815ac3597c9606810abe2672c1adb1864) · [After (L15331-L15332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/104.js#L15331-L15332) · [Before (L411-L438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/104.js#L411-L438)

```diff
-       "Block-19": {
-         gunType: "pistol",
-         scopeType: "none",
-         muzzleFlashOffsetFromGun: [-3.5, -1, 0],
-         autoFireWithMouse: !1,
-         fireRate: 200,
-         cadenceMs: 60 / 210 * 1e3,
-         equipDelay: 45,
-         burstCount: 4,
-         burstDelay: 38,
-         damage: 20,
-         reloadTime: 1350,
-         clipSize: 24,
-         tagSpeedMult: .8,
-         subsequentTagSpeedReductionScalar: .55,
-         inaccuracyStanding: 12,
- ... (12 more removed lines; see GitHub link above)
+       EO = {
+         underside: "sky_tap_bottom"
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/104.js` (Changed code · before: `L440-L465` → after: `L15334-L15335`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-7817886898e798e27755d694ca4c316815ac3597c9606810abe2672c1adb1864R15334) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-7817886898e798e27755d694ca4c316815ac3597c9606810abe2672c1adb1864) · [After (L15334-L15335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/104.js#L15334-L15335) · [Before (L440-L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/104.js#L440-L465)

```diff
-       "Mini Izu": {
-         gunType: "pistol",
-         scopeType: "none",
-         muzzleFlashOffsetFromGun: [-5.5, -1, 0],
-         autoFireWithMouse: !0,
-         fireRate: 923,
-         cadenceMs: 60 / 1615 * 1e3,
-         equipDelay: 21,
-         damage: 13,
-         reloadTime: 1400,
-         clipSize: 22,
-         tagSpeedMult: .85,
-         subsequentTagSpeedReductionScalar: .4,
-         inaccuracyStanding: 15,
-         inaccuracyFromShot: 20,
-         inaccuracyMovement: 8,
- ... (10 more removed lines; see GitHub link above)
+       PO = {
+         uniform: !0
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/104.js` (Changed code · before: `L467-L494` → after: `L15337-L15608`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-7817886898e798e27755d694ca4c316815ac3597c9606810abe2672c1adb1864R15337) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-7817886898e798e27755d694ca4c316815ac3597c9606810abe2672c1adb1864) · [After (L15337-L15608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/104.js#L15337-L15608) · [Before (L467-L494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/104.js#L467-L494)

```diff
-       GPMG: {
-         gunType: "rifle",
-         scopeType: "none",
-         muzzleFlashOffsetFromGun: [-12.5, -.5, 0],
-         muzzleFlashScale: 2,
-         autoFireWithMouse: !0,
-         fireRate: 600,
-         cadenceMs: 60 / 700 * 1e3,
-         equipDelay: 25,
-         damage: 24,
-         reloadTime: 4500,
-         clipSize: 75,
-         tagSpeedMult: .78,
-         subsequentTagSpeedReductionScalar: .55,
-         inaccuracyStanding: 10,
-         inaccuracyFromShot: 24,
- ... (12 more removed lines; see GitHub link above)
+       xO = {
+         burner_drill_side: {
+           animationInterval: 200
+         },
+         crusher_side: {
+           animationInterval: 400,
+           interpolateFrames: !1
+         },
+         smelter_side: {
+           animationInterval: 650
+         },
+         press_side: {
+           animationInterval: 400,
+           interpolateFrames: !1
+         },
+         wire_mill_side: {
+ ... (256 more added lines; see GitHub link above)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/104.js` (Changed code · before: `L496-L524` → after: `L15610-L15623`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-7817886898e798e27755d694ca4c316815ac3597c9606810abe2672c1adb1864R15610) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-7817886898e798e27755d694ca4c316815ac3597c9606810abe2672c1adb1864) · [After (L15610-L15623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/104.js#L15610-L15623) · [Before (L496-L524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/104.js#L496-L524)

```diff
-       DMR: {
-         gunType: "semi_automatic",
-         scopeType: "sniper",
-         keepScopeOnShot: !0,
-         muzzleFlashOffsetFromGun: [-6, -.5, 0],
-         muzzleFlashScale: 1.6,
-         autoFireWithMouse: !1,
-         fireRate: 270,
-         cadenceMs: 200,
-         equipDelay: 37,
-         damage: 34,
-         reloadTime: 2200,
-         clipSize: 8,
-         tagSpeedMult: .78,
-         subsequentTagSpeedReductionScalar: .55,
-         inaccuracyStanding: 8,
- ... (13 more removed lines; see GitHub link above)
+       iO = "reactor_frame",
+       YO = 4,
+       WO = 4,
+       fO = 400;
+ 
+     function NO(OO) {
+       let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 4,
+         MO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "_running",
+         TO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 250;
+       return {
+         animTextures: Array.from({
+           length: DO
+         }, ((DO, TO) => `${OO}${MO}${TO}`)),
+         animationInterval: TO
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/104.js` (Changed code · before: `L527` → after: `L16268-L16764`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-7817886898e798e27755d694ca4c316815ac3597c9606810abe2672c1adb1864R16268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-7817886898e798e27755d694ca4c316815ac3597c9606810abe2672c1adb1864) · [After (L16268-L16764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/104.js#L16268-L16764) · [Before (L527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/104.js#L527)

```diff
-     for (const rI of Object.values(pI)) rI.msPerRound = 60 / rI.fireRate * 1e3, rI.msPerRoundTouchScreen = void 0 !== rI.fireRateWithHeldTouch ? 60 / rI.fireRateWithHeldTouch * 1e3 : rI.msPerRound, rI.cadenceMs ??= rI.msPerRound, rI.altYVelocityInaccuracy ??= rI.yVelocityInaccura … [truncated]
+ 
+     function aO(OO, DO) {
+       const [MO, SO] = TO.e[OO];
+       return "left" === DO ? [-MO, -SO] : [MO, SO]
+     }
+   },
+   9632: (OO, DO, MO) => {
+     MO.d(DO, {
+       b: () => gO,
+       d: () => SO,
+       g: () => QO,
+       j: () => LO,
+       m: () => zO,
+       p: () => uO,
+       q: () => aO,
+       s: () => IO,
+ ... (481 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/105.js` (kqlyxh.90a31328 → kq0h7.48001e13)

- **File**: `bundles/preprod.bloxd.io/chunks/js/105.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff)

#### 1. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/105.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/105.js#L4)

```diff
-   43133: (II, JI, iI) => {
+   9734: (OO, DO, MO) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L64-L82` → after: `L9-L524`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L9-L524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/105.js#L9-L524) · [Before (L64-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/105.js#L64-L82)

```diff
-       name: "diamondVariants",
-       materials: mI.o,
-       kinds: mI.n.map((II => II.trimStart())),
-       inheritsFrom: II => ({
-         material: "Diamond",
-         kind: II
-       }),
-       hiddenKinds: ["Crossbow Charged"],
-       creativeKinds: ["", "Fragment", "Pickaxe", "Axe", "Spade", "Hoe", "Sword", "Bow", "Crossbow", "Spear", "Dagger", "Club", "Mace", "Whip", "Boomerang", "Helmet", "Chestplate", "Gauntlets", "Leggings", "Boots"],
-       description: (II, JI) => {
-         if ("Fragment" === JI) return {
-           translationKey: "Magmasteel" === II ? "item:forgeFragmentDescription" : "item:elementalShardDescription"
-         }
-       }
-     };
- 
- ... (3 more removed lines; see GitHub link above)
+       "AK-47": {
+         gunType: "semi_automatic",
+         scopeType: "none",
+         muzzleFlashOffsetFromGun: [-5.5, -.25, 0],
+         muzzleFlashScale: 1.5,
+         autoFireWithMouse: !0,
+         fireRate: 600,
+         cadenceMs: 75,
+         equipDelay: 24,
+         damage: 20,
+         reloadTime: 2300,
+         clipSize: 30,
+         tagSpeedMult: .8,
+         subsequentTagSpeedReductionScalar: .55,
+         inaccuracyStanding: 10,
+         inaccuracyFromShot: 22,
+ ... (500 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L8885-L9698` → after: `L527`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR527) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/105.js#L527) · [Before (L8885-L9698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/105.js#L8885-L9698)

```diff
-     for (const [AI, VI] of [
-         ["Doom Rivet", "doomRivet"],
-         ["Doom Crest", "doomCrest"]
-       ]) DI[AI] = {
-       displayName: {
-         translationKey: `item:${VI}`
-       },
-       description: {
-         translationKey: `item:${VI}Description`
-       },
-       type: "Item",
-       textureInfo: (0, pI.Rd)(AI),
-       weight: 1,
-       heldItemScale: 1,
-       stackable: !0,
-       showInCreativeInven: !1
- ... (798 more removed lines; see GitHub link above)
+     for (const SO of Object.values(TO)) SO.msPerRound = 60 / SO.fireRate * 1e3, SO.msPerRoundTouchScreen = void 0 !== SO.fireRateWithHeldTouch ? 60 / SO.fireRateWithHeldTouch * 1e3 : SO.msPerRound, SO.cadenceMs ??= SO.msPerRound, SO.altYVelocityInaccuracy ??= SO.yVelocityInaccura … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/106.js` (kqlyxh.90a31328 → kq0h7.48001e13)

- **File**: `bundles/preprod.bloxd.io/chunks/js/106.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-eb57953f7bb07b819f5cd0d3f9dc42a287d59c51271713b29b59eb88582f5e66)

#### 1. `bundles/preprod.bloxd.io/chunks/js/106.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-eb57953f7bb07b819f5cd0d3f9dc42a287d59c51271713b29b59eb88582f5e66R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-eb57953f7bb07b819f5cd0d3f9dc42a287d59c51271713b29b59eb88582f5e66) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/106.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/106.js#L4)

```diff
-   43115: (II, JI, iI) => {
+   9746: (OO, DO, MO) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/106.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-eb57953f7bb07b819f5cd0d3f9dc42a287d59c51271713b29b59eb88582f5e66R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-eb57953f7bb07b819f5cd0d3f9dc42a287d59c51271713b29b59eb88582f5e66) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/106.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/106.js#L6)

```diff
-       b: () => pI
+       c: () => TO
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/107.js` (kqlyxh.90a31328 → kq0h7.48001e13)

- **File**: `bundles/preprod.bloxd.io/chunks/js/107.js` (21 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0)

#### 1. `bundles/preprod.bloxd.io/chunks/js/107.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/107.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/107.js#L4)

```diff
-   43119: (II, JI, iI) => {
+   9755: (OO, DO, MO) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/107.js` (Changed code · before: `L8-L9` → after: `L7-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0R7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0) · [After (L7-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/107.js#L7-L8) · [Before (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/107.js#L8-L9)

```diff
-         g: () => EI,
-         j: () => mI,
+         i: () => SO,
+         m: () => IO,
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/107.js` (Changed code · before: `L11-L12` → after: `L10-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0) · [After (L10-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/107.js#L10-L12) · [Before (L11-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/107.js#L11-L12)

```diff
-         o: () => XI
-       }), 57 == iI.j) var pI = iI(43125);
+         r: () => ZO,
+         u: () => XO
+       }), 57 == MO.j) var TO = MO(9758);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/107.js` (Changed code · before: `L148` → after: `L148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0R148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0) · [After (L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/107.js#L148) · [Before (L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/107.js#L148)

```diff
-           describe: II => `${cI(.06*II)} less damage taken`
+           describe: OO => `${sO(.06*OO)} less damage taken`
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/107.js` (Changed code · before: `L153` → after: `L153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0R153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0) · [After (L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/107.js#L153) · [Before (L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/107.js#L153)

```diff
-           describe: II => `Mobs you slay drop ${Math.round(4*II)}+ extra coins`
+           describe: OO => `Mobs you slay drop ${Math.round(4*OO)}+ extra coins`
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/107.js` (Changed code · before: `L159` → after: `L159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0R159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0) · [After (L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/107.js#L159) · [Before (L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/107.js#L159)

```diff
-           describe: II => `${cI(.12*II)} chance to strike for +60% damage`
+           describe: OO => `${sO(.12*OO)} chance to strike for +60% damage`
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/107.js` (Changed code · before: `L164` → after: `L164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0R164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0) · [After (L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/107.js#L164) · [Before (L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/107.js#L164)

```diff
-           describe: II => `+${cI(.2*II)} damage to bosses`
+           describe: OO => `+${sO(.2*OO)} damage to bosses`
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/107.js` (Changed code · before: `L171` → after: `L171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0R171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0) · [After (L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/107.js#L171) · [Before (L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/107.js#L171)

```diff
-           describe: II => `${cI(.15*II)} chance to leave a fire pool under the mob that burns for 3s`
+           describe: OO => `${sO(.15*OO)} chance to leave a fire pool under the mob that burns for 3s`
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/107.js` (Changed code · before: `L176` → after: `L176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0R176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0) · [After (L176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/107.js#L176) · [Before (L176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/107.js#L176)

```diff
-           describe: II => `Heal ${cI(.06*II)} of the damage you deal`
+           describe: OO => `Heal ${sO(.06*OO)} of the damage you deal`
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/107.js` (Changed code · before: `L183` → after: `L183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0R183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0) · [After (L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/107.js#L183) · [Before (L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/107.js#L183)

```diff
-           describe: II => `${cI(.1*II)} chance to call a falling star that hits nearby mobs and slows them`
+           describe: OO => `${sO(.1*OO)} chance to call a falling star that hits nearby mobs and slows them`
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/107.js` (Changed code · before: `L228` → after: `L228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0R228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0) · [After (L228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/107.js#L228) · [Before (L228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/107.js#L228)

```diff
-       DI = 57 == iI.j ? pI.c : null,
+       PO = 57 == MO.j ? TO.e : null,
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/107.js` (Changed code · before: `L232` → after: `L232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0R232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0) · [After (L232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/107.js#L232) · [Before (L232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/107.js#L232)

```diff
-       return `${II} ${JI}`
+       return `${OO} ${DO}`
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/107.js` (Changed code · before: `L242` → after: `L242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0R242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0) · [After (L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/107.js#L242) · [Before (L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/107.js#L242)

```diff
-       return `${LI}${JI.toLowerCase()}-${iI.toLowerCase()}-${pI.toLowerCase()}`
+       return `${xO}${DO.toLowerCase()}-${MO.toLowerCase()}-${TO.toLowerCase()}`
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/107.js` (Changed code · before: `L272` → after: `L272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0R272) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0) · [After (L272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/107.js#L272) · [Before (L272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/107.js#L272)

```diff
-         } = II, NI = EI, AI = ZI === CI && CI === FI, VI = yI((1 + NI[ZI].bladeDamage) * (AI ? 1 + kI : 1)), bI = null !== (iI = JI.damageMultiplier) && void 0 !== iI ? iI : VI, WI = null !== (pI = JI.cooldownMultiplier) && void 0 !== pI ? pI : NI[FI].handleCooldown, GI = null != … [truncated]
+         } = OO, eO = IO, yO = ZO === RO && RO === jO, iO = UO((1 + eO[ZO].bladeDamage) * (yO ? 1 + gO : 1)), YO = null !== (MO = DO.damageMultiplier) && void 0 !== MO ? MO : iO, WO = null !== (TO = DO.cooldownMultiplier) && void 0 !== TO ? TO : eO[jO].handleCooldown, fO = null != … [truncated]
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/107.js` (Changed code · before: `L278` → after: `L278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0R278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0) · [After (L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/107.js#L278) · [Before (L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/107.js#L278)

```diff
-             null !== mI && (JI[mI] = (null !== (pI = JI[mI]) && void 0 !== pI ? pI : 0) + MI[gI], iI[mI] = (null !== (rI = iI[mI]) && void 0 !== rI ? rI : 0) + 1)
+             null !== HO && (DO[HO] = (null !== (TO = DO[HO]) && void 0 !== TO ? TO : 0) + aO[uO], MO[HO] = (null !== (SO = MO[HO]) && void 0 !== SO ? SO : 0) + 1)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/107.js` (Changed code · before: `L281` → after: `L281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0R281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0) · [After (L281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/107.js#L281) · [Before (L281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/107.js#L281)

```diff
-             const II = 3 === iI[mI] ? xI : 2 === iI[mI] ? uI : 1;
+             const OO = 3 === MO[HO] ? LO : 2 === MO[HO] ? QO : 1;
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/107.js` (Changed code · before: `L285` → after: `L285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0R285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0) · [After (L285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/107.js#L285) · [Before (L285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/107.js#L285)

```diff
-         }(II), sI = null !== (XI = JI.ability) && void 0 !== XI ? XI : null, tI = void 0 !== JI.name, SI = null !== (qI = JI.name) && void 0 !== qI ? qI : AI ? `Pure ${ZI} Sword` : `${NI[CI].epithet} ${ZI} Sword`, TI = null !== (hI = JI.lore) && void 0 !== hI ? hI : `Forged by th … [truncated]
+         }(OO), qO = null !== (XO = DO.ability) && void 0 !== XO ? XO : null, hO = void 0 !== DO.name, rO = null !== (wO = DO.name) && void 0 !== wO ? wO : yO ? `Pure ${ZO} Sword` : `${eO[RO].epithet} ${ZO} Sword`, cO = null !== (CO = DO.lore) && void 0 !== CO ? CO : `Forged by th … [truncated]
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/107.js` (Changed code · before: `L294-L298` → after: `L294-L298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0R294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0) · [After (L294-L298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/107.js#L294-L298) · [Before (L294-L298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/107.js#L294-L298)

```diff
-         1 !== bI && YI.push(`${nI(bI-1)} damage`);
-         1 !== WI && YI.push(`${cI(1/WI-1)} faster strikes`);
-         1 !== GI && YI.push(`${nI(GI-1)} knockback`);
-         jI > 0 && YI.push(`+${jI} reach`);
-         oI > 0 && YI.push(`${cI(oI)} less damage taken while held`);
+         1 !== YO && FO.push(`${AO(YO-1)} damage`);
+         1 !== WO && FO.push(`${sO(1/WO-1)} faster strikes`);
+         1 !== fO && FO.push(`${AO(fO-1)} knockback`);
+         NO > 0 && FO.push(`+${NO} reach`);
+         lO > 0 && FO.push(`${sO(lO)} less damage taken while held`);
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/107.js` (Changed code · before: `L300-L301` → after: `L300-L301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0R300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0) · [After (L300-L301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/107.js#L300-L301) · [Before (L300-L301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/107.js#L300-L301)

```diff
-         for (const mI of Object.keys(fI)) RI.push(`${eI[mI].name}: ${eI[mI].describe(fI[mI])}`);
-         null !== sI && RI.push(`${PI[sI].name}: ${PI[sI].description}`);
+         for (const HO of Object.keys(dO)) tO.push(`${zO[HO].name}: ${zO[HO].describe(dO[HO])}`);
+         null !== qO && tO.push(`${EO[qO].name}: ${EO[qO].description}`);
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/107.js` (Changed code · before: `L322` → after: `L322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0R322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0) · [After (L322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/107.js#L322) · [Before (L322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/107.js#L322)

```diff
-       }(pI, null !== (JI = iI[rI]) && void 0 !== JI ? JI : {});
+       }(TO, null !== (DO = MO[SO]) && void 0 !== DO ? DO : {});
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/107.js` (Changed code · before: `L335-L339` → after: `L335-L339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0R335) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0) · [After (L335-L339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/107.js#L335-L339) · [Before (L335-L339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/107.js#L335-L339)

```diff
-       return `${Math.round(100*II)}%`
-     }
- 
-     function nI(II) {
-       return `${II>=0?"+":""}${cI(II)}`
+       return `${Math.round(100*OO)}%`
+     }
+ 
+     function AO(OO) {
+       return `${OO>=0?"+":""}${sO(OO)}`
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/108.js` (kqlyxh.90a31328 → kq0h7.48001e13)

- **File**: `bundles/preprod.bloxd.io/chunks/js/108.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d)

#### 1. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/108.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/108.js#L4)

```diff
-   43136: (II, JI, iI) => {
+   9768: (OO, DO, MO) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L6-L12` → after: `L6-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L6-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/108.js#L6-L12) · [Before (L6-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/108.js#L6-L12)

```diff
-       d: () => wI,
-       h: () => rI,
-       j: () => pI,
-       n: () => MI,
-       q: () => uI,
-       u: () => mI,
-       x: () => EI
+       e: () => kO,
+       i: () => SO,
+       k: () => TO,
+       l: () => aO,
+       m: () => QO,
+       p: () => HO,
+       q: () => IO
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L18` → after: `L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/108.js#L18) · [Before (L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/108.js#L18)

```diff
-       return `Car Dash ${II} Silhouette`
+       return `Car Dash ${OO} Silhouette`
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L26` → after: `L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/108.js#L26) · [Before (L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/108.js#L26)

```diff
-       return `INTERNAL_MESH_Dash ${II.replace(/^Car Dash /,"")}`
+       return `INTERNAL_MESH_Dash ${OO.replace(/^Car Dash /,"")}`
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L31` → after: `L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/108.js#L31) · [Before (L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/108.js#L31)

```diff
-       return `Car Dash Driver ${II}`
+       return `Car Dash Driver ${OO}`
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/109.js` (kqlyxh.90a31328 → kq0h7.48001e13)

- **File**: `bundles/preprod.bloxd.io/chunks/js/109.js` (70 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80)

#### 1. `bundles/preprod.bloxd.io/chunks/js/109.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/109.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/109.js#L4)

```diff
-   7657: (II, JI, iI) => {
+   7545: (OO, DO, MO) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/109.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/109.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/109.js#L6)

```diff
-       d: () => uI
+       c: () => QO
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/109.js` (Changed code · before: `L8-L11` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/109.js#L8-L11) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/109.js#L8-L11)

```diff
-     var pI = iI(12),
-       rI = iI(19),
-       mI = iI(1680),
-       EI = iI(1746);
+     var TO = MO(13),
+       SO = MO(18),
+       HO = MO(1609),
+       IO = MO(1687);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/109.js` (Changed code · before: `L16` → after: `L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80R16) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80) · [After (L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/109.js#L16) · [Before (L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/109.js#L16)

```diff
-       return "visible" === document.visibilityState && "inGame" === pI.d.get("gameState") && (0, mI.y)()
+       return "visible" === document.visibilityState && "inGame" === TO.e.get("gameState") && (0, HO.t)()
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/109.js` (Changed code · before: `L20` → after: `L20`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80R20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80) · [After (L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/109.js#L20) · [Before (L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/109.js#L20)

```diff
-       (0, EI.u)() || function(II, JI, iI) {
+       (0, IO.m)() || function(OO, DO, MO) {
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/109.js` (Changed code · before: `L27` → after: `L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80R27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80) · [After (L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/109.js#L27) · [Before (L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/109.js#L27)

```diff
-           II(`saved for the player after ${gI/1e3} s of play`), (0, EI.H)(), rI.p.Mx("chat", {
+           OO(`saved for the player after ${uO/1e3} s of play`), (0, IO.y)(), SO.k.kL("chat", {
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/109.js` (Changed code · before: `L39` → after: `L39`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80R39) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80) · [After (L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/109.js#L39) · [Before (L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/109.js#L39)

```diff
-   44497: (II, JI, iI) => {
+   44106: (OO, DO, MO) => {
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/109.js` (Changed code · before: `L41` → after: `L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80R41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80) · [After (L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/109.js#L41) · [Before (L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/109.js#L41)

```diff
-       b: () => DI,
+       d: () => PO,
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/109.js` (Changed code · before: `L43-L44` → after: `L43-L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80R43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80) · [After (L43-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/109.js#L43-L44) · [Before (L43-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/109.js#L43-L44)

```diff
-       j: () => cI,
-       m: () => yI
+       i: () => sO,
+       l: () => UO
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/109.js` (Changed code · before: `L46-L49` → after: `L46-L49`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80R46) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80) · [After (L46-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/109.js#L46-L49) · [Before (L46-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/109.js#L46-L49)

```diff
-     var pI = iI(7657),
-       rI = iI(12418),
-       mI = iI(1746),
-       EI = iI(7864);
+     var TO = MO(7545),
+       SO = MO(12702),
+       HO = MO(1687),
+       IO = MO(7740);
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/109.js` (Changed code · before: `L62` → after: `L62`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80R62) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80) · [After (L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/109.js#L62) · [Before (L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/109.js#L62)

```diff
-       return II === EI.Jb.Waiting ? 3e4 : 5e3
+       return OO === IO.Nb.Waiting ? 3e4 : 5e3
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/109.js` (Changed code · before: `L130` → after: `L130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80R130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80) · [After (L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/109.js#L130) · [Before (L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/109.js#L130)

```diff
-         return "shown" === (null === pI || void 0 === pI ? void 0 : pI.end) && pI.endedAt >= JI.since ? (this.staleChunks.delete(II), void this.staleLine(`stale mesh (${II}) fixed after ${wI(iI-JI.since)} s: job ${pI.jobId} shown`)) : JI.emptiedAt > 0 ? (this.staleChunks.delete(I … [truncated]
+         return "shown" === (null === TO || void 0 === TO ? void 0 : TO.end) && TO.endedAt >= DO.since ? (this.staleChunks.delete(OO), void this.staleLine(`stale mesh (${OO}) fixed after ${kO(MO-DO.since)} s: job ${TO.jobId} shown`)) : DO.emptiedAt > 0 ? (this.staleChunks.delete(O … [truncated]
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/109.js` (Changed code · before: `L151` → after: `L151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80R151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80) · [After (L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/109.js#L151) · [Before (L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/109.js#L151)

```diff
-         return ` | audit: ${JI.stale} stale, ${JI.due} due of ${JI.checked} chunks${iI>0?`, ${iI} stale unlisted`:""}${pI}`
+         return ` | audit: ${DO.stale} stale, ${DO.due} due of ${DO.checked} chunks${MO>0?`, ${MO} stale unlisted`:""}${TO}`
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/109.js` (Changed code · before: `L154-L155` → after: `L154-L155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80R154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80) · [After (L154-L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/109.js#L154-L155) · [Before (L154-L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/109.js#L154-L155)

```diff
-         const pI = Object.keys(gI).filter((II => 0 !== (JI.flags & EI.Jb[II]))).map((II => `, ${gI[II]}`)),
-           rI = JI.shown < 0 ? "no mesh on screen" : `mesh on screen v${JI.shown}`,
+         const TO = Object.keys(uO).filter((OO => 0 !== (DO.flags & IO.Nb[OO]))).map((OO => `, ${uO[OO]}`)),
+           SO = DO.shown < 0 ? "no mesh on screen" : `mesh on screen v${DO.shown}`,
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/109.js` (Changed code · before: `L157-L159` → after: `L157-L159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80R157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80) · [After (L157-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/109.js#L157-L159) · [Before (L157-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/109.js#L157-L159)

```diff
-           MI = II => `${wI(iI-II)} s ago`,
-           uI = void 0 === mI ? "no job seen" : `last job ${mI.jobId} sent ${MI(mI.sentAt)}` + (mI.receivedAt > 0 ? `, back ${MI(mI.receivedAt)}` : ", not back") + (null !== mI.end ? `, ${mI.end} ${MI(mI.endedAt)}` : "");
-         return `stale mesh (${II}) for ${wI(iI-JI.since)} s: voxels v${JI.version}, ${rI}${pI.join("")} | ${uI}`
+           aO = OO => `${kO(MO-OO)} s ago`,
+           QO = void 0 === HO ? "no job seen" : `last job ${HO.jobId} sent ${aO(HO.sentAt)}` + (HO.receivedAt > 0 ? `, back ${aO(HO.receivedAt)}` : ", not back") + (null !== HO.end ? `, ${HO.end} ${aO(HO.endedAt)}` : "");
+         return `stale mesh (${OO}) for ${kO(MO-DO.since)} s: voxels v${DO.version}, ${SO}${TO.join("")} | ${QO}`
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/109.js` (Changed code · before: `L172` → after: `L172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80R172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80) · [After (L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/109.js#L172) · [Before (L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/109.js#L172)

```diff
-       return `${II},${JI},${iI}`
+       return `${OO},${DO},${MO}`
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/109.js` (Changed code · before: `L176` → after: `L176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80R176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80) · [After (L176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/109.js#L176) · [Before (L176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/109.js#L176)

```diff
-         this.remote = (0, mI.u)(), this.summaryMs = this.remote ? 6e4 : 1e3, this.outlierMs = this.remote ? 1e3 : 100, this.staleMeshes = new uI((II => {
+         this.remote = (0, HO.m)(), this.summaryMs = this.remote ? 6e4 : 1e3, this.outlierMs = this.remote ? 1e3 : 100, this.staleMeshes = new QO((OO => {
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/109.js` (Changed code · before: `L182` → after: `L182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80R182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80) · [After (L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/109.js#L182) · [Before (L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/109.js#L182)

```diff
-         const pI = null !== (iI = this.pending.get(II)) && void 0 !== iI ? iI : [];
+         const TO = null !== (MO = this.pending.get(OO)) && void 0 !== MO ? MO : [];
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/109.js` (Changed code · before: `L201` → after: `L201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80R201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80) · [After (L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/109.js#L201) · [Before (L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/109.js#L201)

```diff
-         for (const wI of null !== (gI = this.pending.get(II)) && void 0 !== gI ? gI : []) {
+         for (const kO of null !== (uO = this.pending.get(OO)) && void 0 !== uO ? uO : []) {
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/109.js` (Changed code · before: `L216` → after: `L216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80R216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80) · [After (L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/109.js#L216) · [Before (L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/109.js#L216)

```diff
-         for (const mI of null !== (rI = this.pending.get(II)) && void 0 !== rI ? rI : []) {
+         for (const HO of null !== (SO = this.pending.get(OO)) && void 0 !== SO ? SO : []) {
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/109.js` (Changed code · before: `L246` → after: `L246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80R246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80) · [After (L246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/109.js#L246) · [Before (L246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/109.js#L246)

```diff
-         this.staleMeshes.recordsLost(), this.line(`${II} core records lost to a full log`)
+         this.staleMeshes.recordsLost(), this.line(`${OO} core records lost to a full log`)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/109.js` (Changed code · before: `L250` → after: `L250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80R250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80) · [After (L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/109.js#L250) · [Before (L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/109.js#L250)

```diff
-           if (200 === eI && (eI++, (0, mI.k)("remesh", "line cap (200) reached: no more remesh lines this page")), eI > 200) return;
+           if (200 === zO && (zO++, (0, HO.f)("remesh", "line cap (200) reached: no more remesh lines this page")), zO > 200) return;
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/109.js` (Changed code · before: `L252` → after: `L252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80R252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80) · [After (L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/109.js#L252) · [Before (L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/109.js#L252)

```diff
-         }(0, mI.k)("remesh", II)
+         }(0, HO.f)("remesh", OO)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/109.js` (Changed code · before: `L274` → after: `L274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80R274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80) · [After (L274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/109.js#L274) · [Before (L274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/109.js#L274)

```diff
-         if (this.edits[this.nextEdit] = rI, this.nextEdit = (this.nextEdit + 1) % 500, this.windowEdits.push(rI.totalMs), this.qx(1), rI.totalMs < this.outlierMs || ++this.outliers > 5) return;
+         if (this.edits[this.nextEdit] = SO, this.nextEdit = (this.nextEdit + 1) % 500, this.windowEdits.push(SO.totalMs), this.xL(1), SO.totalMs < this.outlierMs || ++this.outliers > 5) return;
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/109.js` (Changed code · before: `L276` → after: `L276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80R276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80) · [After (L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/109.js#L276) · [Before (L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/109.js#L276)

```diff
-         this.line(`slow edit (${II}) shown in ${mI(rI.totalMs)} ms: slot ${mI(rI.slotMs)}, worker ${mI(rI.workerMs)} (${rI.ahead} ahead, ${rI.inFlight}/${rI.capacity} in flight; job ${mI(rI.jobMs)}), apply ${mI(rI.applyMs)}`)
+         this.line(`slow edit (${OO}) shown in ${HO(SO.totalMs)} ms: slot ${HO(SO.slotMs)}, worker ${HO(SO.workerMs)} (${SO.ahead} ahead, ${SO.inFlight}/${SO.capacity} in flight; job ${HO(SO.jobMs)}), apply ${HO(SO.applyMs)}`)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/109.js` (Changed code · before: `L282` → after: `L282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80R282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80) · [After (L282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/109.js#L282) · [Before (L282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/109.js#L282)

```diff
-           this.gaveUp += pI.length - JI.length, this.qx(pI.length - JI.length), JI.length > 0 ? this.pending.set(iI, JI) : this.pending.delete(iI)
+           this.gaveUp += TO.length - DO.length, this.xL(TO.length - DO.length), DO.length > 0 ? this.pending.set(MO, DO) : this.pending.delete(MO)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/109.js` (Changed code · before: `L289` → after: `L289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80R289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80) · [After (L289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/109.js#L289) · [Before (L289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/109.js#L289)

```diff
-           this.line(`${Math.round(this.frames/JI)} fps (longest ${Math.round(this.maxFrameMs)} ms) | ${this.jobsSent} jobs sent, up to ${this.maxAhead} ahead on a worker, capacity ${this.maxCapacity} | round trip p50 ${Math.round((0,rI.f)(iI,.5))} max ${Math.round((0,rI.f)(iI,1)) … [truncated]
+           this.line(`${Math.round(this.frames/DO)} fps (longest ${Math.round(this.maxFrameMs)} ms) | ${this.jobsSent} jobs sent, up to ${this.maxAhead} ahead on a worker, capacity ${this.maxCapacity} | round trip p50 ${Math.round((0,SO.f)(MO,.5))} max ${Math.round((0,SO.f)(MO,1)) … [truncated]
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/109.js` (Changed code · before: `L296` → after: `L296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80R296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80) · [After (L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/109.js#L296) · [Before (L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/109.js#L296)

```diff
-           return `${II}: p50 ${Math.round((0,rI.f)(JI,.5))} p90 ${Math.round((0,rI.f)(JI,.9))} max ${Math.round((0,rI.f)(JI,1))}`
+           return `${OO}: p50 ${Math.round((0,SO.f)(DO,.5))} p90 ${Math.round((0,SO.f)(DO,.9))} max ${Math.round((0,SO.f)(DO,1))}`
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/109.js` (Changed code · before: `L318` → after: `L318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80R318) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80) · [After (L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/109.js#L318) · [Before (L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/109.js#L318)

```diff
-       return HI = II, (0, mI.u)() || ((0, mI.g)("remesh", (() => II.dump())), (0, mI.b)("remeshStats", (() => {
+       return pO = OO, (0, HO.m)() || ((0, HO.e)("remesh", (() => OO.dump())), (0, HO.b)("remeshStats", (() => {
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/109.js` (Changed code · before: `L320` → after: `L320`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80R320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80) · [After (L320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/109.js#L320) · [Before (L320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/109.js#L320)

```diff
-       })), hI || (hI = !0, (0, pI.d)((JI => {
+       })), CO || (CO = !0, (0, TO.c)((DO => {
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/109.js` (Changed code · before: `L330` → after: `L330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80R330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80) · [After (L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/109.js#L330) · [Before (L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/109.js#L330)

```diff
-   44504: (II, JI, iI) => {
+   44118: (OO, DO, MO) => {
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/109.js` (Changed code · before: `L332-L333` → after: `L332`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80R332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80) · [After (L332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/109.js#L332) · [Before (L332-L333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/109.js#L332-L333)

```diff
-       c: () => WI,
-       e: () => GI,
+       d: () => WO,
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/109.js` (Changed code · before: `L336` → after: `L335`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80R335) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80) · [After (L335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/109.js#L335) · [Before (L336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/109.js#L336)

```diff
-       n: () => sI,
+       m: () => NO,
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/109.js` (Changed code · before: `L338` → after: `L337-L338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80R337) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80) · [After (L337-L338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/109.js#L337-L338) · [Before (L338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/109.js#L338)

```diff
-       r: () => CI
+       s: () => hO,
+       w: () => RO
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/109.js` (Changed code · before: `L340-L342` → after: `L340-L342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80R340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80) · [After (L340-L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/109.js#L340-L342) · [Before (L340-L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/109.js#L340-L342)

```diff
-     var pI = iI(44512),
-       rI = iI(51),
-       mI = iI(4);
+     var TO = MO(44124),
+       SO = MO(42),
+       HO = MO(6);
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/109.js` (Changed code · before: `L359` → after: `L359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80R359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80) · [After (L359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/109.js#L359) · [Before (L359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/109.js#L359)

```diff
-       return -1 === JI ? II : "abcdefghijklmnopqrstuvwxyz" [JI]
+       return -1 === DO ? OO : "abcdefghijklmnopqrstuvwxyz" [DO]
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/109.js` (Changed code · before: `L391` → after: `L391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80R391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80) · [After (L391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/109.js#L391) · [Before (L391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/109.js#L391)

```diff
-       return kI(pI, 0, pI.length, gI) ? rI + mI : rI + (eI ? function(II) {
+       return gO(TO, 0, TO.length, uO) ? SO + HO : SO + (zO ? function(OO) {
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/109.js` (Changed code · before: `L403` → after: `L403`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80R403) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80) · [After (L403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/109.js#L403) · [Before (L403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/109.js#L403)

```diff
-         for (let gI = JI - iI === 2 && kI(II, pI, iI - 1, uI) && -1 !== rI ? rI : pI; gI < JI; gI++) EI += II[gI];
+         for (let uO = DO - MO === 2 && gO(OO, TO, MO - 1, QO) && -1 !== SO ? SO : TO; uO < DO; uO++) IO += OO[uO];
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/109.js` (Changed code · before: `L453` → after: `L453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80R453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80) · [After (L453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/109.js#L453) · [Before (L453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/109.js#L453)

```diff
-         const iI = (0, mI.k)(mI.$, KI, [yI(II, JI)]);
+         const MO = (0, HO.o)(HO.X, KO, [UO(OO, DO)]);
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/109.js` (Changed code · before: `L462` → after: `L462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80R462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80) · [After (L462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/109.js#L462) · [Before (L462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/109.js#L462)

```diff
-       const pI = (0, mI.k)(mI.$, qI, [yI(II, JI)]),
+       const TO = (0, HO.o)(HO.X, wO, [UO(OO, DO)]),
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/109.js` (Changed code · before: `L480` → after: `L480`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80R480) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80) · [After (L480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/109.js#L480) · [Before (L480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/109.js#L480)

```diff
-       return (0, pI.F)(NI(II, JI))
+       return (0, TO.t)(eO(OO, DO))
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/109.js` (Changed code · before: `L487` → after: `L487`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80R487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80) · [After (L487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/109.js#L487) · [Before (L487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/109.js#L487)

```diff
-       return (0, pI.l)(NI(mI, gI < iI ? JI[gI] : null))
+       return (0, TO.g)(eO(HO, uO < MO ? DO[uO] : null))
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/109.js` (Changed code · before: `L497` → after: `L497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80R497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80) · [After (L497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/109.js#L497) · [Before (L497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/109.js#L497)

```diff
-         uI = (0, mI.k)(mI.$, pI, [II]);
+         QO = (0, HO.o)(HO.X, TO, [OO]);
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/109.js` (Changed code · before: `L499` → after: `L499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80R499) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80) · [After (L499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/109.js#L499) · [Before (L499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/109.js#L499)

```diff
-         const iI = (0, mI.k)(mI.$, rI, [uI[0]]),
+         const MO = (0, HO.o)(HO.X, SO, [QO[0]]),
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/109.js` (Changed code · before: `L504-L506` → after: `L504-L506`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80R504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80) · [After (L504-L506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/109.js#L504-L506) · [Before (L504-L506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/109.js#L504-L506)

```diff
-             JI = (0, mI.k)(mI.$, PI, [uI[0]]),
-             pI = null !== (0, mI.k)(mI.$, DI, [II]) ? II : null === JI ? null : JI[1],
-             rI = null === pI ? null : (0, mI.k)(mI.$, gI, [pI]);
+             DO = (0, HO.o)(HO.X, EO, [QO[0]]),
+             TO = null !== (0, HO.o)(HO.X, PO, [OO]) ? OO : null === DO ? null : DO[1],
+             SO = null === TO ? null : (0, HO.o)(HO.X, uO, [TO]);
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/109.js` (Changed code · before: `L509` → after: `L509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80R509) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80) · [After (L509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/109.js#L509) · [Before (L509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/109.js#L509)

```diff
-         null !== iI && (null === wI ? wI = iI[0] : null === MI && iI[0] !== wI && (MI = cI(uI[0], iI))), uI = (0, mI.k)(mI.$, pI, [II])
+         null !== MO && (null === kO ? kO = MO[0] : null === aO && MO[0] !== kO && (aO = sO(QO[0], MO))), QO = (0, HO.o)(HO.X, TO, [OO])
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/109.js` (Changed code · before: `L511` → after: `L511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80R511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80) · [After (L511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/109.js#L511) · [Before (L511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/109.js#L511)

```diff
-       return null !== (iI = MI) && void 0 !== iI ? iI : null === wI ? "none" : "own"
+       return null !== (MO = aO) && void 0 !== MO ? MO : null === kO ? "none" : "own"
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/109.js` (Changed code · before: `L516-L517` → after: `L516-L517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80R516) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80) · [After (L516-L517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/109.js#L516-L517) · [Before (L516-L517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/109.js#L516-L517)

```diff
-       const iI = (0, mI.k)(mI.$, AI, [JI]);
-       return null === iI ? II : II + ":" + iI[1] + ":" + iI[2]
+       const MO = (0, HO.o)(HO.X, yO, [DO]);
+       return null === MO ? OO : OO + ":" + MO[1] + ":" + MO[2]
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/109.js` (Changed code · before: `L526` → after: `L526`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80R526) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80) · [After (L526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/109.js#L526) · [Before (L526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/109.js#L526)

```diff
-         wI = (0, mI.k)(mI.$, JI, [II]);
+         kO = (0, HO.o)(HO.X, DO, [OO]);
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/109.js` (Changed code · before: `L528-L530` → after: `L528-L530`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80R528) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80) · [After (L528-L530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/109.js#L528-L530) · [Before (L528-L530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/109.js#L528-L530)

```diff
-         const MI = (0, mI.k)(mI.$, iI, [wI[0]]),
-           uI = null === MI ? (0, mI.k)(mI.$, PI, [wI[0]]) : null,
-           xI = null !== uI && null !== (0, mI.k)(mI.$, DI, [uI[1]]) && 0 !== EI(uI[1], "wasm:") ? uI[1] : null;
+         const aO = (0, HO.o)(HO.X, MO, [kO[0]]),
+           QO = null === aO ? (0, HO.o)(HO.X, EO, [kO[0]]) : null,
+           LO = null !== QO && null !== (0, HO.o)(HO.X, PO, [QO[1]]) && 0 !== IO(QO[1], "wasm:") ? QO[1] : null;
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/109.js` (Changed code · before: `L557` → after: `L557`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80R557) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80) · [After (L557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/109.js#L557) · [Before (L557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/109.js#L557)

```diff
-         wI = (0, mI.k)(mI.$, JI, [II])
+         kO = (0, HO.o)(HO.X, DO, [OO])
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/109.js` (Changed code · before: `L567` → after: `L567`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80R567) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80) · [After (L567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/109.js#L567) · [Before (L567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/109.js#L567)

```diff
-       return (0, pI.j)(eI(bI(II).reader, II))
+       return (0, TO.e)(zO(YO(OO).reader, OO))
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/109.js` (Changed code · before: `L571` → after: `L571`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80R571) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80) · [After (L571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/109.js#L571) · [Before (L571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/109.js#L571)

```diff
-       return (0, pI.h)(SI(JI), bI(II).frame)
+       return (0, TO.d)(rO(DO), YO(OO).frame)
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/109.js` (Changed code · before: `L578` → after: `L578`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80R578) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80) · [After (L578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/109.js#L578) · [Before (L578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/109.js#L578)

```diff
-       return (0, pI.m)(iI, JI)
+       return (0, TO.h)(MO, DO)
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/109.js` (Changed code · before: `L590` → after: `L590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80R590) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80) · [After (L590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/109.js#L590) · [Before (L590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/109.js#L590)

```diff
-           if (1 === iI && null !== (0, mI.k)(mI.$, oI, [gI])) {
+           if (1 === MO && null !== (0, HO.o)(HO.X, lO, [uO])) {
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/109.js` (Changed code · before: `L600` → after: `L600`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80R600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80) · [After (L600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/109.js#L600) · [Before (L600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/109.js#L600)

```diff
-       return (0, pI.A)(eI(bI(JI).reader, JI))
+       return (0, TO.r)(zO(YO(DO).reader, DO))
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/109.js` (Changed code · before: `L604` → after: `L604`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80R604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80) · [After (L604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/109.js#L604) · [Before (L604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/109.js#L604)

```diff
-       return (0, pI.z)(SI(JI), bI(fI(II)).frame)
+       return (0, TO.p)(rO(DO), YO(dO(OO)).frame)
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/109.js` (Changed code · before: `L611` → after: `L611`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80R611) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80) · [After (L611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/109.js#L611) · [Before (L611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/109.js#L611)

```diff
-       for (let rI = 0; rI <= iI; rI++) JI ^= rI === iI ? II.length : (0, mI.k)(mI.ib, II, [rI]), JI = JI + (JI << 1) + (JI << 4) + (JI << 7) + (JI << 8) + (JI << 24) >>> 0;
+       for (let SO = 0; SO <= MO; SO++) DO ^= SO === MO ? OO.length : (0, HO.o)(HO.ib, OO, [SO]), DO = DO + (DO << 1) + (DO << 4) + (DO << 7) + (DO << 8) + (DO << 24) >>> 0;
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/109.js` (Changed code · before: `L617` → after: `L617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80R617) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80) · [After (L617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/109.js#L617) · [Before (L617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/109.js#L617)

```diff
-   44512: (II, JI, iI) => {
+   44124: (OO, DO, MO) => {
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/109.js` (Changed code · before: `L622-L625` → after: `L622-L623`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80R622) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80) · [After (L622-L623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/109.js#L622-L623) · [Before (L622-L625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/109.js#L622-L625)

```diff
-       A: () => FI,
-       E: () => wI,
-       F: () => qI,
-       J: () => XI,
+       b: () => pO,
+       d: () => eO,
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/109.js` (Changed code · before: `L628` → after: `L627`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80R627) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80) · [After (L627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/109.js#L627) · [Before (L628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/109.js#L628)

```diff
-       j: () => CI,
+       i: () => uO,
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/109.js` (Changed code · before: `L630` → after: `L629`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80R629) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80) · [After (L629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/109.js#L629) · [Before (L630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/109.js#L630)

```diff
-       m: () => WI,
+       o: () => HO,
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/109.js` (Changed code · before: `L633-L634` → after: `L633-L634`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80R633) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80) · [After (L633-L634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/109.js#L633-L634) · [Before (L633-L634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/109.js#L633-L634)

```diff
-       w: () => mI,
-       z: () => AI
+       t: () => wO,
+       v: () => XO
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/109.js` (Changed code · before: `L658` → after: `L658`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80R658) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80) · [After (L658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/109.js#L658) · [Before (L658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/109.js#L658)

```diff
-       return `~${function(II){return II.length<2?II:":"===II[1]?II[0]:II[0]+II[1]}(JI)}~${II}`
+       return `~${function(OO){return OO.length<2?OO:":"===OO[1]?OO[0]:OO[0]+OO[1]}(DO)}~${OO}`
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/109.js` (Changed code · before: `L727` → after: `L727`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80R727) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80) · [After (L727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/109.js#L727) · [Before (L727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/109.js#L727)

```diff
-       if (rI <= JI) return `t ${II}`;
+       if (SO <= DO) return `t ${OO}`;
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/109.js` (Changed code · before: `L779` → after: `L779`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80R779) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80) · [After (L779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/109.js#L779) · [Before (L779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/109.js#L779)

```diff
-   44462: II => {
+   44073: OO => {
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/109.js` (Changed code · before: `L782` → after: `L782`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80R782) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80) · [After (L782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/109.js#L782) · [Before (L782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/109.js#L782)

```diff
-   44446: II => {
+   44056: OO => {
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/109.js` (Changed code · before: `L785` → after: `L785`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80R785) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80) · [After (L785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/109.js#L785) · [Before (L785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/109.js#L785)

```diff
-   44453: II => {
+   44062: OO => {
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/109.js` (Changed code · before: `L788` → after: `L788`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80R788) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80) · [After (L788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/109.js#L788) · [Before (L788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/109.js#L788)

```diff
-   44443: II => {
+   44050: OO => {
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/109.js` (Changed code · before: `L791` → after: `L791`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80R791) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80) · [After (L791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/109.js#L791) · [Before (L791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/109.js#L791)

```diff
-   44457: II => {
+   44070: OO => {
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/110.js` (kqlyxh.90a31328 → kq0h7.48001e13)

- **File**: `bundles/preprod.bloxd.io/chunks/js/110.js` (19 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae)

#### 1. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/110.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/110.js#L4)

```diff
-   7672: (II, JI, iI) => {
+   7561: (OO, DO, MO) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/110.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/110.js#L6)

```diff
-       c: () => Li,
+       b: () => PM,
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L10-L12` → after: `L10-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L10-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/110.js#L10-L12) · [Before (L10-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/110.js#L10-L12)

```diff
-       o: () => Di,
-       q: () => Pi,
-       r: () => SJ
+       l: () => EM,
+       m: () => zM,
+       q: () => rD
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L14` → after: `L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/110.js#L14) · [Before (L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/110.js#L14)

```diff
-     var pI = iI(3453);
+     var TO = MO(3330);
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L53` → after: `L53`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR53) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/110.js#L53) · [Before (L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/110.js#L53)

```diff
-       return II === `function ${JI}() { [native code] }` || II === `function ${JI}() {\n    [native code]\n}`
+       return OO === `function ${DO}() { [native code] }` || OO === `function ${DO}() {\n    [native code]\n}`
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L107` → after: `L107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/110.js#L107) · [Before (L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/110.js#L107)

```diff
-       WI = II >= 3 ? bI : EI, VI = II % 3
+       WO = OO >= 3 ? YO : IO, iO = OO % 3
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L130-L131` → after: `L130-L131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L130-L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/110.js#L130-L131) · [Before (L130-L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/110.js#L130-L131)

```diff
-         pI = iI.length > lI ? lI : iI.length,
-         rI = `#${function(II,JI){const iI=WI(SI,RI,[JI]);if(null===iI)return"s";const pI=iI[1];if("ProxyObject"===pI)return"p";if(""!==pI)return WI(dI,pI,["bound "])?"b":"n";try{const JI=sI(II,"name"),iI=void 0!==JI&&WI(tI,JI,["value"])?JI.value:void 0;return"string"===typeof iI& … [truncated]
+         TO = MO.length > VO ? VO : MO.length,
+         SO = `#${function(OO,DO){const MO=WO(rO,tO,[DO]);if(null===MO)return"s";const TO=MO[1];if("ProxyObject"===TO)return"p";if(""!==TO)return WO(JO,TO,["bound "])?"b":"n";try{const DO=qO(OO,"name"),MO=void 0!==DO&&WO(hO,DO,["value"])?DO.value:void 0;return"string"===typeof MO& … [truncated]
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L134-L137` → after: `L134-L137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L134-L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/110.js#L134-L137) · [Before (L134-L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/110.js#L134-L137)

```diff
-     var IJ = iI(3472);
- 
-     function JJ(II, JI) {
-       return "load" === JI ? `wb:${II}` : `wb:${II}:${JI}`
+     var OD = MO(3353);
+ 
+     function DD(OO, DO) {
+       return "load" === DO ? `wb:${OO}` : `wb:${OO}:${DO}`
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L177` → after: `L177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/110.js#L177) · [Before (L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/110.js#L177)

```diff
-         native: new RegExp(`^function (get )?${iI}\\(\\) \\{\\s*\\[native code\\]\\s*\\}$`)
+         native: new RegExp(`^function (get )?${MO}\\(\\) \\{\\s*\\[native code\\]\\s*\\}$`)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L293` → after: `L293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR293) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/110.js#L293) · [Before (L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/110.js#L293)

```diff
-         return BJ(iI, II) ? jJ(II, !0) : `${jJ(II,!1)}${BI(iI??JI)}`
+         return nD(MO, OO) ? ND(OO, !0) : `${ND(OO,!1)}${nO(MO??DO)}`
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L295` → after: `L295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/110.js#L295) · [Before (L295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/110.js#L295)

```diff
-         return `${jJ(II,!1)}${BI(void 0)}`
+         return `${ND(OO,!1)}${nO(void 0)}`
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L304` → after: `L304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/110.js#L304) · [Before (L304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/110.js#L304)

```diff
-       return `wh:${iI}${JI?"-dbg":""}:${pI}`
+       return `wh:${MO}${DO?"-dbg":""}:${TO}`
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L323` → after: `L323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/110.js#L323) · [Before (L323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/110.js#L323)

```diff
-       return new Set(cJ.filter((JI => JI.tier === II)).map((II => `wh:${II.code}`)))
+       return new Set(sD.filter((DO => DO.tier === OO)).map((OO => `wh:${OO.code}`)))
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L417` → after: `L417`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/110.js#L417) · [Before (L417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/110.js#L417)

```diff
-       const JI = `wh:${II.code}`;
+       const DO = `wh:${OO.code}`;
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L420` → after: `L420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR420) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/110.js#L420) · [Before (L420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/110.js#L420)

```diff
-         return `${JI}${BI(ki(II))}`
+         return `${DO}${nO(LM(OO))}`
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L422` → after: `L422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR422) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/110.js#L422) · [Before (L422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/110.js#L422)

```diff
-         return `${JI}${BI(void 0)}`
+         return `${DO}${nO(void 0)}`
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L436` → after: `L436`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR436) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/110.js#L436) · [Before (L436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/110.js#L436)

```diff
-         return null === JI ? II : JI[1]
+         return null === DO ? OO : DO[1]
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L460` → after: `L460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/110.js#L460) · [Before (L460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/110.js#L460)

```diff
-             JI((0, IJ.p)());
+             DO((0, OD.m)());
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L498` → after: `L498`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/110.js#L498) · [Before (L498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/110.js#L498)

```diff
-       }(II) : `wn:${JI}`
+       }(OO) : `wn:${DO}`
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/111.js` (kqlyxh.90a31328 → kq0h7.48001e13)

- **File**: `bundles/preprod.bloxd.io/chunks/js/111.js` (272 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4)

#### 1. `bundles/preprod.bloxd.io/chunks/js/111.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/111.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/111.js#L2)

```diff
- export const ids = [111, 286, 287];
+ export const ids = [111, 289, 290];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/111.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/111.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/111.js#L4)

```diff
-   39048: (II, JI, iI) => {
+   38948: (OO, DO, MO) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/111.js` (Changed code · before: `L7-L9` → after: `L7-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4R7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4) · [After (L7-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/111.js#L7-L9) · [Before (L7-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/111.js#L7-L9)

```diff
-       g: () => EI,
-       k: () => gI,
-       n: () => mI
+       e: () => IO,
+       i: () => uO,
+       j: () => HO
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/111.js` (Changed code · before: `L11-L12` → after: `L11-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4) · [After (L11-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/111.js#L11-L12) · [Before (L11-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/111.js#L11-L12)

```diff
-     var pI = iI(468),
-       rI = iI(39057);
+     var TO = MO(390),
+       SO = MO(38950);
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/111.js` (Changed code · before: `L20` → after: `L20`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4R20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4) · [After (L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/111.js#L20) · [Before (L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/111.js#L20)

```diff
-       return null !== (iI = null === JI || void 0 === JI || null === (pI = JI[II]) || void 0 === pI ? void 0 : pI.icon) && void 0 !== iI ? iI : `${II} Enchantment`
+       return null !== (MO = null === DO || void 0 === DO || null === (TO = DO[OO]) || void 0 === TO ? void 0 : TO.icon) && void 0 !== MO ? MO : `${OO} Enchantment`
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/111.js` (Changed code · before: `L25` → after: `L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4R25) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4) · [After (L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/111.js#L25) · [Before (L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/111.js#L25)

```diff
-       return `${II}\xa0${null!==(iI=(0,pI.M)(JI))&&void 0!==iI?iI:JI}`
+       return `${OO}\xa0${null!==(MO=(0,TO.R)(DO))&&void 0!==MO?MO:DO}`
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/111.js` (Changed code · before: `L30` → after: `L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4) · [After (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/111.js#L30) · [Before (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/111.js#L30)

```diff
-         MI = (0, pI.Eb)(II);
+         aO = (0, TO.zb)(OO);
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/111.js` (Changed code · before: `L38` → after: `L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4R38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4) · [After (L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/111.js#L38) · [Before (L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/111.js#L38)

```diff
-         str: `${gI(pI,rI)}\n`
+         str: `${uO(TO,SO)}\n`
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/111.js` (Changed code · before: `L46` → after: `L46`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4R46) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4) · [After (L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/111.js#L46) · [Before (L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/111.js#L46)

```diff
-           JI = null !== (uI = null === iI || void 0 === iI || null === (xI = iI[pI]) || void 0 === xI ? void 0 : xI.description) && void 0 !== uI ? uI : (0, rI.d)(pI);
+           DO = null !== (QO = null === MO || void 0 === MO || null === (LO = MO[TO]) || void 0 === LO ? void 0 : LO.description) && void 0 !== QO ? QO : (0, SO.i)(TO);
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/111.js` (Changed code · before: `L67` → after: `L67`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4R67) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4) · [After (L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/111.js#L67) · [Before (L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/111.js#L67)

```diff
-   39059: (II, JI, iI) => {
+   39030: (OO, DO, MO) => {
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/111.js` (Changed code · before: `L69-L71` → after: `L69-L70`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4R69) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4) · [After (L69-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/111.js#L69-L70) · [Before (L69-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/111.js#L69-L71)

```diff
-       A: () => PI,
-       b: () => kI,
-       f: () => ZI,
+       c: () => EO,
+       e: () => QO,
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/111.js` (Changed code · before: `L77-L78` → after: `L143-L146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4R143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4) · [After (L143-L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/111.js#L143-L146) · [Before (L77-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/111.js#L77-L78)

```diff
-       t: () => HI,
-       x: () => xI
+       r: () => PO,
+       u: () => pO,
+       x: () => LO,
+       z: () => EO
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/111.js` (Changed code · before: `L80-L86` → after: `L148-L154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4R148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4) · [After (L148-L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/111.js#L148-L154) · [Before (L80-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/111.js#L80-L86)

```diff
-     var pI = iI(773),
-       rI = iI(453),
-       mI = iI(784),
-       EI = iI(468),
-       gI = iI(4018),
-       wI = iI(39066),
-       MI = iI(39048);
+     var TO = MO(664),
+       SO = MO(383),
+       HO = MO(675),
+       IO = MO(390),
+       uO = MO(3901),
+       kO = MO(38963),
+       aO = MO(38948);
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/111.js` (Changed code · before: `L95` → after: `L163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4R163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4) · [After (L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/111.js#L163) · [Before (L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/111.js#L95)

```diff
-       return JI < pI.length ? null !== (mI = pI[JI]) && void 0 !== mI ? mI : null : null !== (iI = rI[JI - pI.length]) && void 0 !== iI ? iI : null
+       return DO < TO.length ? null !== (HO = TO[DO]) && void 0 !== HO ? HO : null : null !== (MO = SO[DO - TO.length]) && void 0 !== MO ? MO : null
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/111.js` (Changed code · before: `L101-L102` → after: `L169-L170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4R169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4) · [After (L169-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/111.js#L169-L170) · [Before (L101-L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/111.js#L101-L102)

```diff
-       if (JI >= mI || !II.chest) return [0, mI - pI.b.length];
-       const [EI, gI] = null !== (iI = null === (rI = (0, wI.d)(II.chest.type)) || void 0 === rI ? void 0 : rI.quickMoveRange) && void 0 !== iI ? iI : [0, II.chest.numSlots];
+       if (DO >= HO || !OO.chest) return [0, HO - TO.e.length];
+       const [IO, uO] = null !== (MO = null === (SO = (0, kO.c)(OO.chest.type)) || void 0 === SO ? void 0 : SO.quickMoveRange) && void 0 !== MO ? MO : [0, OO.chest.numSlots];
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/111.js` (Changed code · before: `L108` → after: `L176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4R176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4) · [After (L176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/111.js#L176) · [Before (L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/111.js#L108)

```diff
-       return null !== (JI = II.amount) && void 0 !== JI ? JI : 0
+       return null !== (DO = OO.amount) && void 0 !== DO ? DO : 0
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/111.js` (Changed code · before: `L128` → after: `L196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4R196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4) · [After (L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/111.js#L196) · [Before (L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/111.js#L128)

```diff
-       return (0, mI.G)(pI) ? "string" !== typeof JI ? "" : (!LI.has(JI) && LI.size < XI && (LI.add(JI), console.warn(`No item called "${JI}", so its hover shows the name as given`)), JI) : pI
+       return (0, HO.B)(TO) ? "string" !== typeof DO ? "" : (!xO.has(DO) && xO.size < XO && (xO.add(DO), console.warn(`No item called "${DO}", so its hover shows the name as given`)), DO) : TO
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/111.js` (Changed code · before: `L134-L135` → after: `L202-L203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4R202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4) · [After (L202-L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/111.js#L202-L203) · [Before (L134-L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/111.js#L134-L135)

```diff
-         cI = null !== (pI = null === (wI = JI[II.name]) || void 0 === wI ? void 0 : wI.rootName) && void 0 !== pI ? pI : II.name,
-         nI = null !== (uI = null !== (xI = yI.customDisplayName) && void 0 !== xI ? xI : null === (kI = JI[II.name]) || void 0 === kI ? void 0 : kI.displayName) && void 0 !== uI ? uI : HI(JI, cI);
+         sO = null !== (TO = null === (kO = DO[OO.name]) || void 0 === kO ? void 0 : kO.rootName) && void 0 !== TO ? TO : OO.name,
+         AO = null !== (QO = null !== (LO = UO.customDisplayName) && void 0 !== LO ? LO : null === (gO = DO[OO.name]) || void 0 === gO ? void 0 : gO.displayName) && void 0 !== QO ? QO : pO(DO, sO);
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/111.js` (Changed code · before: `L138-L139` → after: `L206-L207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4R206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4) · [After (L206-L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/111.js#L206-L207) · [Before (L138-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/111.js#L138-L139)

```diff
-       FI && (CI = (0, EI.Eb)(nI, {
-         colour: EI.vb[FI]
+       jO && (RO = (0, IO.zb)(AO, {
+         colour: IO.sb[jO]
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/111.js` (Changed code · before: `L144-L145` → after: `L212-L213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4R212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4) · [After (L212-L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/111.js#L212-L213) · [Before (L144-L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/111.js#L144-L145)

```diff
-         const pI = (0, rI.Jc)(II);
-         return pI.every((II => "string" === typeof II)) ? II : pI.map((II => "string" === typeof II ? II : {
+         const TO = (0, SO.zc)(OO);
+         return TO.every((OO => "string" === typeof OO)) ? OO : TO.map((OO => "string" === typeof OO ? OO : {
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/111.js` (Changed code · before: `L151` → after: `L219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4R219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4) · [After (L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/111.js#L219) · [Before (L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/111.js#L151)

```diff
-       }(yI.customDescription, yI)) && void 0 !== LI ? LI : null === (XI = JI[II.name]) || void 0 === XI ? void 0 : XI.description) && void 0 !== DI ? DI : null === (qI = JI[cI]) || void 0 === qI ? void 0 : qI.description) && void 0 !== PI ? PI : "";
+       }(UO.customDescription, UO)) && void 0 !== xO ? xO : null === (XO = DO[OO.name]) || void 0 === XO ? void 0 : XO.description) && void 0 !== PO ? PO : null === (wO = DO[sO]) || void 0 === wO ? void 0 : wO.description) && void 0 !== EO ? EO : "";
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/111.js` (Changed code · before: `L154` → after: `L222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4R222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4) · [After (L222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/111.js#L222) · [Before (L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/111.js#L154)

```diff
-       else if (iI[cI]) AI = (0, EI.Eb)(NI), AI.push({
+       else if (MO[sO]) yO = (0, IO.zb)(eO), yO.push({
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/111.js` (Changed code · before: `L168` → after: `L236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4R236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4) · [After (L236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/111.js#L236) · [Before (L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/111.js#L168)

```diff
-         if (AI = [], (0, mI.G)(yI.customAttributes.health) || (AI.push({
+         if (yO = [], (0, HO.B)(UO.customAttributes.health) || (yO.push({
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/111.js` (Changed code · before: `L179` → after: `L247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4R247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4) · [After (L247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/111.js#L247) · [Before (L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/111.js#L179)

```diff
-           }), (0, mI.G)(II.maxHealth) || (AI.push({
+           }), (0, HO.B)(OO.maxHealth) || (yO.push({
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/111.js` (Changed code · before: `L183` → after: `L251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4R251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4) · [After (L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/111.js#L251) · [Before (L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/111.js#L183)

```diff
-           }))), !(0, mI.G)(II.attackDamage) && II.attackDamage > 0 && (AI.push({
+           }))), !(0, HO.B)(OO.attackDamage) && OO.attackDamage > 0 && (yO.push({
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/111.js` (Changed code · before: `L194` → after: `L262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4R262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4) · [After (L262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/111.js#L262) · [Before (L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/111.js#L194)

```diff
-           })), !(0, mI.G)(II.secondaryAttackDamage) && II.secondaryAttackDamage > 0 && (AI.push({
+           })), !(0, HO.B)(OO.secondaryAttackDamage) && OO.secondaryAttackDamage > 0 && (yO.push({
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/111.js` (Changed code · before: `L205` → after: `L273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4R273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4) · [After (L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/111.js#L273) · [Before (L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/111.js#L205)

```diff
-           })), (0, mI.G)(II.baseRunningSpeed) || (AI.push({
+           })), (0, HO.B)(OO.baseRunningSpeed) || (yO.push({
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/111.js` (Changed code · before: `L225` → after: `L293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4R293) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4) · [After (L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/111.js#L293) · [Before (L225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/111.js#L225)

```diff
-           icon: null !== (WI = null === (GI = II.tameInfo) || void 0 === GI ? void 0 : GI.saddleItemName) && void 0 !== WI ? WI : "Saddle",
+           icon: null !== (WO = null === (fO = OO.tameInfo) || void 0 === fO ? void 0 : fO.saddleItemName) && void 0 !== WO ? WO : "Saddle",
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/111.js` (Changed code · before: `L235` → after: `L303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4R303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4) · [After (L303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/111.js#L303) · [Before (L235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/111.js#L235)

```diff
-           const JI = gI.d.getIconsFromFriendshipPoints(II.petInfo.friendshipPoints);
+           const DO = uO.b.getIconsFromFriendshipPoints(OO.petInfo.friendshipPoints);
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/111.js` (Changed code · before: `L245-L246` → after: `L313-L314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4R313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4) · [After (L313-L314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/111.js#L313-L314) · [Before (L245-L246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/111.js#L245-L246)

```diff
-           const iI = gI.d.getMobHungerLevel(II.petInfo.lastFedAt);
-           for (const II of gI.d.hungerLevelIcons[iI]) AI.push({
+           const MO = uO.b.getMobHungerLevel(OO.petInfo.lastFedAt);
+           for (const OO of uO.b.hungerLevelIcons[MO]) yO.push({
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/111.js` (Changed code · before: `L255` → after: `L323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4R323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4) · [After (L323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/111.js#L323) · [Before (L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/111.js#L255)

```diff
-             str: gI.d.hungerLevelTranslations[iI],
+             str: uO.b.hungerLevelTranslations[MO],
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/111.js` (Changed code · before: `L263` → after: `L331`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4R331) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4) · [After (L331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/111.js#L331) · [Before (L263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/111.js#L263)

```diff
-           let JI = null !== (jI = II.tameInfo.likedFoods) && void 0 !== jI ? jI : [];
+           let DO = null !== (NO = OO.tameInfo.likedFoods) && void 0 !== NO ? NO : [];
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/111.js` (Changed code · before: `L270` → after: `L338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4R338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4) · [After (L338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/111.js#L338) · [Before (L270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/111.js#L270)

```diff
-               color: gI.d.feedTextColours[gI.d.MobFoodType.Superliked]
+               color: uO.b.feedTextColours[uO.b.MobFoodType.Superliked]
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/111.js` (Changed code · before: `L290` → after: `L358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4R358) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4) · [After (L358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/111.js#L358) · [Before (L290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/111.js#L290)

```diff
-               color: gI.d.feedTextColours[gI.d.MobFoodType.Liked]
+               color: uO.b.feedTextColours[uO.b.MobFoodType.Liked]
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/111.js` (Changed code · before: `L307` → after: `L375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4R375) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4) · [After (L375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/111.js#L375) · [Before (L307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/111.js#L307)

```diff
-               color: gI.d.feedTextColours[gI.d.MobFoodType.Neutral]
+               color: uO.b.feedTextColours[uO.b.MobFoodType.Neutral]
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/111.js` (Changed code · before: `L312` → after: `L380`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4R380) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4) · [After (L380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/111.js#L380) · [Before (L312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/111.js#L312)

```diff
-           for (const iI of null !== (fI = II.tameInfo.neutralFoods) && void 0 !== fI ? fI : []) {
+           for (const MO of null !== (dO = OO.tameInfo.neutralFoods) && void 0 !== dO ? dO : []) {
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/111.js` (Changed code · before: `L327` → after: `L395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4R395) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4) · [After (L395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/111.js#L395) · [Before (L327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/111.js#L327)

```diff
-               color: gI.d.feedTextColours[gI.d.MobFoodType.Disliked]
+               color: uO.b.feedTextColours[uO.b.MobFoodType.Disliked]
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/111.js` (Changed code · before: `L332` → after: `L400`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4R400) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4) · [After (L400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/111.js#L400) · [Before (L332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/111.js#L332)

```diff
-           for (const iI of null !== (sI = II.tameInfo.dislikedFoods) && void 0 !== sI ? sI : []) {
+           for (const MO of null !== (qO = OO.tameInfo.dislikedFoods) && void 0 !== qO ? qO : []) {
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/111.js` (Changed code · before: `L342` → after: `L410`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4R410) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4) · [After (L410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/111.js#L410) · [Before (L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/111.js#L342)

```diff
-         AI.length > 0 ? (AI.shift(), AI.unshift(...(0, EI.Eb)(NI))) : AI = (0, EI.Eb)(NI)
+         yO.length > 0 ? (yO.shift(), yO.unshift(...(0, IO.zb)(eO))) : yO = (0, IO.zb)(eO)
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/111.js` (Changed code · before: `L359-L360` → after: `L427-L428`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4R427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4) · [After (L427-L428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/111.js#L427-L428) · [Before (L359-L360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/111.js#L359-L360)

```diff
-         const II = null !== (wI = null === (MI = rI.attributes.customAttributes) || void 0 === MI ? void 0 : MI.enchantmentTier) && void 0 !== wI ? wI : "Tier 0",
-           JI = null !== (xI = null === (kI = mI.attributes.customAttributes) || void 0 === kI ? void 0 : kI.enchantmentTier) && void 0 !== xI ? xI : "Tier 0";
+         const OO = null !== (kO = null === (aO = SO.attributes.customAttributes) || void 0 === aO ? void 0 : aO.enchantmentTier) && void 0 !== kO ? kO : "Tier 0",
+           DO = null !== (LO = null === (gO = HO.attributes.customAttributes) || void 0 === gO ? void 0 : gO.enchantmentTier) && void 0 !== LO ? LO : "Tier 0";
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/111.js` (Changed code · before: `L369` → after: `L437`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4R437) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4) · [After (L437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/111.js#L437) · [Before (L369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/111.js#L369)

```diff
-         const iI = document.querySelector(`[data-inven-idx="${II}"]`);
+         const MO = document.querySelector(`[data-inven-idx="${OO}"]`);
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/111.js` (Changed code · before: `L379` → after: `L447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4R447) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4) · [After (L447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/111.js#L447) · [Before (L379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/111.js#L379)

```diff
-   38810: (II, JI, iI) => {
+   38822: (OO, DO, MO) => {
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/111.js` (Changed code · before: `L381` → after: `L449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4R449) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4) · [After (L449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/111.js#L449) · [Before (L381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/111.js#L381)

```diff
-       e: () => eI,
+       b: () => zO,
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/111.js` (Changed code · before: `L383` → after: `L451`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4R451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4) · [After (L451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/111.js#L451) · [Before (L383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/111.js#L383)

```diff
-       g: () => DI
+       i: () => PO
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/111.js` (Changed code · before: `L385-L394` → after: `L453-L462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4R453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4) · [After (L453-L462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/111.js#L453-L462) · [Before (L385-L394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/111.js#L385-L394)

```diff
-     var pI = iI(1639),
-       rI = iI(66),
-       mI = iI(38817),
-       EI = iI(1821),
-       gI = iI(7080),
-       wI = iI(4317),
-       MI = iI(114),
-       uI = iI(2734),
-       xI = iI(2021),
-       kI = iI(1453);
+     var TO = MO(1564),
+       SO = MO(63),
+       HO = MO(38828),
+       IO = MO(1770),
+       uO = MO(6974),
+       kO = MO(4184),
+       aO = MO(96),
+       QO = MO(2654),
+       LO = MO(1951),
+       gO = MO(1386);
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/111.js` (Changed code · before: `L405-L406` → after: `L473-L474`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4R473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4) · [After (L473-L474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/111.js#L473-L474) · [Before (L405-L406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/111.js#L405-L406)

```diff
-       } = (0, uI.n)("connectedGame"), eI = (0, wI.d)(rI, mI, !1);
-       return MI.featureFlags.canUseInviteLinks && (0, kI.jsx)(gI.c, {
+       } = (0, QO.i)("connectedGame"), zO = (0, kO.d)(SO, HO, !1);
+       return aO.featureFlags.canUseInviteLinks && (0, gO.jsx)(uO.b, {
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/111.js` (Changed code · before: `L414` → after: `L482`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4R482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4) · [After (L482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/111.js#L482) · [Before (L414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/111.js#L414)

```diff
-         children: (0, kI.jsxs)(pI.d, {
+         children: (0, gO.jsxs)(TO.b, {
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/111.js` (Changed code · before: `L426` → after: `L494`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4R494) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4) · [After (L494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/111.js#L494) · [Before (L426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/111.js#L426)

```diff
-             }), "Game: ", null === eI ? (0, kI.jsx)(xI.d, {}) : eI, (0, kI.jsx)("br", {}), "Lobby Name: ", EI, (0, kI.jsx)("br", {}), (0, kI.jsx)("br", {}), (0, kI.jsx)("br", {}), (0, kI.jsx)("div", {
+             }), "Game: ", null === zO ? (0, gO.jsx)(LO.c, {}) : zO, (0, gO.jsx)("br", {}), "Lobby Name: ", IO, (0, gO.jsx)("br", {}), (0, gO.jsx)("br", {}), (0, gO.jsx)("br", {}), (0, gO.jsx)("div", {
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/111.js` (Changed code · before: `L437-L438` → after: `L505-L506`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4R505) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4) · [After (L505-L506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/111.js#L505-L506) · [Before (L437-L438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/111.js#L437-L438)

```diff
-       const JI = null !== (II = DI(MI.featureFlags.canUseInviteLinks)) && void 0 !== II ? II : "Loading Link...";
-       return MI.featureFlags.canUseInviteLinks && (0, kI.jsx)(mI.d, {
+       const DO = null !== (OO = PO(aO.featureFlags.canUseInviteLinks)) && void 0 !== OO ? OO : "Loading Link...";
+       return aO.featureFlags.canUseInviteLinks && (0, gO.jsx)(HO.b, {
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/111.js` (Changed code · before: `L448` → after: `L516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4R516) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4) · [After (L516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/111.js#L516) · [Before (L448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/111.js#L448)

```diff
-         return (0, EI.z)().then((II => {
+         return (0, IO.D)().then((OO => {
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/111.js` (Changed code · before: `L458` → after: `L526`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4R526) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4) · [After (L526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/111.js#L526) · [Before (L458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/111.js#L458)

```diff
-   38629: (II, JI, iI) => {
+   38733: (OO, DO, MO) => {
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/111.js` (Changed code · before: `L460` → after: `L528`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4R528) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4) · [After (L528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/111.js#L528) · [Before (L460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/111.js#L460)

```diff
-       c: () => XI
+       b: () => XO
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/111.js` (Changed code · before: `L462` → after: `L530`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4R530) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4) · [After (L530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/111.js#L530) · [Before (L462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/111.js#L462)

```diff
-     var pI = iI(1427),
+     var TO = MO(1348),
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/111.js` (Changed code · before: `L464-L475` → after: `L532-L543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4R532) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4) · [After (L532-L543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/111.js#L532-L543) · [Before (L464-L475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/111.js#L464-L475)

```diff
-       mI = iI(66),
-       EI = iI(88),
-       gI = iI(38638),
-       wI = iI(38617),
-       MI = iI(9951),
-       uI = iI(5349),
-       xI = iI(5158),
-       kI = iI(1477),
-       eI = iI(38647),
-       PI = iI(1182),
-       DI = iI(5361),
-       LI = iI(1453);
+       HO = MO(63),
+       IO = MO(80),
+       uO = MO(38739),
+       kO = MO(38719),
+       aO = MO(10151),
+       QO = MO(5173),
+       LO = MO(4987),
+       gO = MO(1407),
+       zO = MO(38746),
+       EO = MO(1109),
+       PO = MO(5182),
+       xO = MO(1386);
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/111.js` (Changed code · before: `L489` → after: `L557`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4R557) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4) · [After (L557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/111.js#L557) · [Before (L489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/111.js#L489)

```diff
-         yI = null !== qI && void 0 !== qI ? qI : KI,
+         UO = null !== wO && void 0 !== wO ? wO : KO,
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/111.js` (Changed code · before: `L492-L494` → after: `L560-L563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4R560) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4) · [After (L560-L563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/111.js#L560-L563) · [Before (L492-L494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/111.js#L492-L494)

```diff
-           body: nI
-         } = (0, mI.useContext)(wI.g);
-       (0, MI.e)(nI, hI && null !== cI, (II => {
+           body: AO,
+           pageTabs: RO
+         } = (0, HO.useContext)(kO.f);
+       (0, aO.f)(AO, CO && null !== sO, (OO => {
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/111.js` (Changed code · before: `L499-L501` → after: `L568-L571`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4R568) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4) · [After (L568-L571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/111.js#L568-L571) · [Before (L499-L501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/111.js#L499-L501)

```diff
-       const CI = (0, PI.n)(kI.t) || ZI;
-       if ((0, eI.b)(yI, {
-           attached: null !== cI
+       const jO = (0, EO.r)(gO.y) || ZO || RO,
+         eO = RO && DO.length < 2;
+       if ((0, zO.d)(UO, {
+           attached: null !== sO && !eO
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/111.js` (Changed code · before: `L505-L506` → after: `L575-L576`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4R575) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4) · [After (L575-L576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/111.js#L575-L576) · [Before (L505-L506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/111.js#L505-L506)

```diff
-           II && JI && (0, DI.c)(II, JI, "x")
-         }), [iI, cI, yI, CI]), null === cI) return null;
+           OO && DO && (0, PO.b)(OO, DO, "x")
+         }), [MO, sO, UO, jO]), null === sO || eO) return null;
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/111.js` (Changed code · before: `L527` → after: `L597`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4R597) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4) · [After (L597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/111.js#L597) · [Before (L527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/111.js#L527)

```diff
-         children: [CI && (0, LI.jsx)(uI.e, {
+         children: [jO && (0, xO.jsx)(QO.d, {
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/111.js` (Changed code · before: `L546` → after: `L616`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4R616) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4) · [After (L616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/111.js#L616) · [Before (L546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/111.js#L546)

```diff
-   38624: (II, JI, iI) => {
+   38727: (OO, DO, MO) => {
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/111.js` (Changed code · before: `L548-L550` → after: `L618-L620`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4R618) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4) · [After (L618-L620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/111.js#L618-L620) · [Before (L548-L550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/111.js#L548-L550)

```diff
-       e: () => LI,
-       f: () => HI,
-       g: () => XI
+       b: () => xO,
+       d: () => pO,
+       h: () => XO
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/111.js` (Changed code · before: `L552` → after: `L622`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4R622) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4) · [After (L622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/111.js#L622) · [Before (L552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/111.js#L552)

```diff
-     var pI = iI(1427),
+     var TO = MO(1348),
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/111.js` (Changed code · before: `L554-L564` → after: `L624-L634`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4R624) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4) · [After (L624-L634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/111.js#L624-L634) · [Before (L554-L564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/111.js#L554-L564)

```diff
-       mI = iI(66),
-       EI = iI(38617),
-       gI = iI(38629),
-       wI = iI(38654),
-       MI = iI(38661),
-       uI = iI(1477),
-       xI = iI(1182),
-       kI = iI(5361),
-       eI = iI(12),
-       PI = iI(4646),
-       DI = iI(1453);
+       HO = MO(63),
+       IO = MO(38719),
+       uO = MO(38733),
+       kO = MO(38749),
+       aO = MO(38755),
+       QO = MO(1407),
+       LO = MO(1109),
+       gO = MO(5182),
+       zO = MO(13),
+       EO = MO(4464),
+       PO = MO(1386);
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/111.js` (Changed code · before: `L574` → after: `L645-L646`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4R645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4) · [After (L645-L646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/111.js#L645-L646) · [Before (L574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/111.js#L574)

```diff
-           FullScreenMenuBleed: pI
+           FullScreenMenuBleed: TO,
+           FullScreenMenuClearFoot: HO
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/111.js` (Changed code · before: `L583-L584` → after: `L655-L656`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4R655) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4) · [After (L655-L656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/111.js#L655-L656) · [Before (L583-L584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/111.js#L583-L584)

```diff
-       } = (0, eI.o)(["gameState"]);
-       return (0, xI.n)(uI.j) ? "upright" : !(0, eI.e)(II) && (0, PI.n)() ? "sideways" : null
+       } = (0, zO.n)(["gameState"]);
+       return (0, LO.r)(QO.k) ? "upright" : !(0, zO.g)(OO) && (0, EO.k)() ? "sideways" : null
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/111.js` (Changed code · before: `L599-L600` → after: `L671-L675`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4R671) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4) · [After (L671-L675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/111.js#L671-L675) · [Before (L599-L600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/111.js#L599-L600)

```diff
-       const qI = null !== XI();
-       (0, EI.h)(!qI);
+       const wO = null !== XO(),
+         {
+           pageTabs: CO
+         } = (0, HO.useContext)(IO.f);
+       (0, IO.g)(!wO && !CO);
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/111.js` (Changed code · before: `L608` → after: `L683`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4R683) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4) · [After (L683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/111.js#L683) · [Before (L608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/111.js#L608)

```diff
-         II && JI && (0, kI.c)(II, JI, "y")
+         OO && DO && (0, gO.b)(OO, DO, "y")
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/111.js` (Changed code · before: `L611` → after: `L686-L687`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4R686) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4) · [After (L686-L687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/111.js#L686-L687) · [Before (L611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/111.js#L611)

```diff
-           TabbedMenuTabsInBar: qI
+           TabbedMenuTabsInBar: wO,
+           TabbedMenuUnderBar: CO && !wO
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/111.js` (Changed code · before: `L613` → after: `L689`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4R689) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4) · [After (L689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/111.js#L689) · [Before (L613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/111.js#L613)

```diff
-         children: [qI && (0, DI.jsx)(gI.c, {
+         children: [wO && (0, PO.jsx)(uO.b, {
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/111.js` (Changed code · before: `L623` → after: `L699`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4R699) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4) · [After (L699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/111.js#L699) · [Before (L623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/111.js#L623)

```diff
-           children: [(0, DI.jsx)(wI.d, {
+           children: [!CO && (0, PO.jsx)(kO.e, {
```

#### 71. `bundles/preprod.bloxd.io/chunks/js/111.js` (Changed code · before: `L628` → after: `L704`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4R704) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4) · [After (L704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/111.js#L704) · [Before (L628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/111.js#L628)

```diff
-             children: (0, DI.jsx)(MI.d, {
+             children: (0, PO.jsx)(aO.b, {
```

#### 72. `bundles/preprod.bloxd.io/chunks/js/111.js` (Changed code · before: `L650` → after: `L727`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4R727) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4) · [After (L727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/111.js#L727) · [Before (L650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/111.js#L650)

```diff
-   38654: (II, JI, iI) => {
+   38749: (OO, DO, MO) => {
```

#### 73. `bundles/preprod.bloxd.io/chunks/js/111.js` (Changed code · before: `L652-L653` → after: `L729-L730`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4R729) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4) · [After (L729-L730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/111.js#L729-L730) · [Before (L652-L653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/111.js#L652-L653)

```diff
-       b: () => DI,
-       d: () => LI
+       d: () => PO,
+       e: () => xO
```

#### 74. `bundles/preprod.bloxd.io/chunks/js/111.js` (Changed code · before: `L655-L656` → after: `L732-L733`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4R732) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4) · [After (L732-L733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/111.js#L732-L733) · [Before (L655-L656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/111.js#L655-L656)

```diff
-     var pI = iI(66),
-       rI = iI(1427),
+     var TO = MO(63),
+       SO = MO(1348),
```

#### 75. `bundles/preprod.bloxd.io/chunks/js/111.js` (Changed code · before: `L658-L666` → after: `L735-L743`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4R735) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4) · [After (L735-L743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/111.js#L735-L743) · [Before (L658-L666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/111.js#L658-L666)

```diff
-       EI = iI(12),
-       gI = iI(12451),
-       wI = iI(1429),
-       MI = iI(1445),
-       uI = iI(1441),
-       xI = iI(1566),
-       kI = iI(1908),
-       eI = iI(2008),
-       PI = iI(1453);
+       IO = MO(13),
+       uO = MO(12731),
+       kO = MO(1357),
+       aO = MO(1381),
+       QO = MO(1372),
+       LO = MO(1489),
+       gO = MO(1844),
+       zO = MO(1940),
+       EO = MO(1386);
```

#### 76. `bundles/preprod.bloxd.io/chunks/js/111.js` (Changed code · before: `L677-L678` → after: `L755-L756`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4R755) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4) · [After (L755-L756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/111.js#L755-L756) · [Before (L677-L678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/111.js#L677-L678)

```diff
-       } = (0, xI.D)();
-       return (0, PI.jsx)(eI.Q, {
+       } = (0, LO.E)(), kO = IO("settingsMenu:exitGame");
+       return (0, EO.jsx)(zO.R, {
```

#### 77. `bundles/preprod.bloxd.io/chunks/js/111.js` (Changed code · before: `L688` → after: `L767`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4R767) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4) · [After (L767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/111.js#L767) · [Before (L688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/111.js#L688)

```diff
-           children: [(0, PI.jsx)(kI.d, {
+           children: [(0, EO.jsx)(gO.b, {
```

#### 78. `bundles/preprod.bloxd.io/chunks/js/111.js` (Changed code · before: `L692` → after: `L771`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4R771) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4) · [After (L771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/111.js#L771) · [Before (L692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/111.js#L692)

```diff
-             children: mI("settingsMenu:exitGame")
+             children: kO
```

#### 79. `bundles/preprod.bloxd.io/chunks/js/111.js` (Changed code · before: `L703` → after: `L782`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4R782) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4) · [After (L782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/111.js#L782) · [Before (L703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/111.js#L703)

```diff
-       } = (0, EI.o)(["gameState"]), pI = (0, uI.D)((0, MI.d)((0, wI.f)()));
+       } = (0, IO.n)(["gameState"]), TO = (0, QO.z)((0, aO.b)((0, kO.n)()));
```

#### 80. `bundles/preprod.bloxd.io/chunks/js/111.js` (Changed code · before: `L713` → after: `L793`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4R793) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4) · [After (L793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/111.js#L793) · [Before (L713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/111.js#L713)

```diff
-           value: (0, uI.m)(pI).toLowerCase()
+           value: (0, QO.m)(TO)
```

#### 81. `bundles/preprod.bloxd.io/chunks/js/111.js` (Changed code · before: `L718` → after: `L798`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4R798) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4) · [After (L798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/111.js#L798) · [Before (L718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/111.js#L718)

```diff
-   38983: (II, JI, iI) => {
+   38931: (OO, DO, MO) => {
```

#### 82. `bundles/preprod.bloxd.io/chunks/js/111.js` (Changed code · before: `L722-L723` → after: `L802-L803`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4R802) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4) · [After (L802-L803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/111.js#L802-L803) · [Before (L722-L723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/111.js#L722-L723)

```diff
-     var pI = iI(66),
-       rI = iI(1427),
+     var TO = MO(63),
+       SO = MO(1348),
```

#### 83. `bundles/preprod.bloxd.io/chunks/js/111.js` (Changed code · before: `L725-L726` → after: `L805-L806`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4R805) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4) · [After (L805-L806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/111.js#L805-L806) · [Before (L725-L726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/111.js#L725-L726)

```diff
-       EI = iI(2734),
-       gI = iI(1453);
+       IO = MO(2654),
+       uO = MO(1386);
```

#### 84. `bundles/preprod.bloxd.io/chunks/js/111.js` (Changed code · before: `L732-L733` → after: `L812-L813`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4R812) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4) · [After (L812-L813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/111.js#L812-L813) · [Before (L732-L733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/111.js#L732-L733)

```diff
-         rI = `${iI.toString().padStart(2,"0")}:${pI.toString().padStart(2,"0")}`;
-       return JI > 0 ? `${JI}:${rI}` : rI
+         SO = `${MO.toString().padStart(2,"0")}:${TO.toString().padStart(2,"0")}`;
+       return DO > 0 ? `${DO}:${SO}` : SO
```

#### 85. `bundles/preprod.bloxd.io/chunks/js/111.js` (Changed code · before: `L742` → after: `L822`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4R822) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4) · [After (L822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/111.js#L822) · [Before (L742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/111.js#L742)

```diff
-       } = (0, EI.n)("replayRecorder");
+       } = (0, IO.i)("replayRecorder");
```

#### 86. `bundles/preprod.bloxd.io/chunks/js/111.js` (Changed code · before: `L758` → after: `L838`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4R838) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4) · [After (L838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/111.js#L838) · [Before (L758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/111.js#L758)

```diff
-   39366: (II, JI, iI) => {
+   39132: (OO, DO, MO) => {
```

#### 87. `bundles/preprod.bloxd.io/chunks/js/111.js` (Changed code · before: `L762` → after: `L842`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4R842) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4) · [After (L842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/111.js#L842) · [Before (L762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/111.js#L762)

```diff
-     var pI = iI(1427),
+     var TO = MO(1348),
```

#### 88. `bundles/preprod.bloxd.io/chunks/js/111.js` (Changed code · before: `L764` → after: `L844`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4R844) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4) · [After (L844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/111.js#L844) · [Before (L764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/111.js#L764)

```diff
-       mI = iI(1453);
+       HO = MO(1386);
```

#### 89. `bundles/preprod.bloxd.io/chunks/js/111.js` (Changed code · before: `L814` → after: `L894`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4R894) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4) · [After (L894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/111.js#L894) · [Before (L814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/111.js#L814)

```diff
-             strokeDasharray: `${uI*gI} ${gI}`,
+             strokeDasharray: `${QO*uO} ${uO}`,
```

#### 90. `bundles/preprod.bloxd.io/chunks/js/111.js` (Changed code · before: `L829` → after: `L909`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4R909) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4) · [After (L909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/111.js#L909) · [Before (L829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/111.js#L829)

```diff
-   8070: (II, JI, iI) => {
+   7933: (OO, DO, MO) => {
```

#### 91. `bundles/preprod.bloxd.io/chunks/js/111.js` (Changed code · before: `L833-L834` → after: `L913-L914`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4R913) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4) · [After (L913-L914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/111.js#L913-L914) · [Before (L833-L834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/111.js#L833-L834)

```diff
-     var pI = iI(66),
-       rI = iI(1427),
+     var TO = MO(63),
+       SO = MO(1348),
```

#### 92. `bundles/preprod.bloxd.io/chunks/js/111.js` (Changed code · before: `L836-L845` → after: `L916-L925`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4R916) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4) · [After (L916-L925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/111.js#L916-L925) · [Before (L836-L845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/111.js#L836-L845)

```diff
-       EI = iI(8028),
-       gI = iI(2021),
-       wI = iI(1566),
-       MI = iI(6179),
-       uI = iI(6345),
-       xI = iI(1908),
-       kI = iI(6187),
-       eI = iI(8077),
-       PI = iI(8083),
-       DI = iI(1453);
+       IO = MO(7900),
+       uO = MO(1951),
+       kO = MO(1489),
+       aO = MO(6067),
+       QO = MO(6211),
+       LO = MO(1844),
+       gO = MO(6073),
+       zO = MO(7937),
+       EO = MO(7944),
+       PO = MO(1386);
```

#### 93. `bundles/preprod.bloxd.io/chunks/js/111.js` (Changed code · before: `L857` → after: `L937`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4R937) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4) · [After (L937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/111.js#L937) · [Before (L857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/111.js#L857)

```diff
-       } = (0, wI.D)(), [hI, ZI] = (0, pI.useState)(!1), [KI, yI] = (0, pI.useState)(null), [cI, nI] = (0, pI.useState)(null), CI = (0, pI.useRef)(null);
+       } = (0, kO.E)(), [CO, ZO] = (0, TO.useState)(!1), [KO, UO] = (0, TO.useState)(null), [sO, AO] = (0, TO.useState)(null), RO = (0, TO.useRef)(null);
```

#### 94. `bundles/preprod.bloxd.io/chunks/js/111.js` (Changed code · before: `L861-L862` → after: `L941-L942`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4R941) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4) · [After (L941-L942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/111.js#L941-L942) · [Before (L861-L862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/111.js#L861-L862)

```diff
-           const JI = await (0, MI.n)(II);
-           if ("customGame" === HI && (0, uI.n)(JI)) return void yI(qI(uI.e));
+           const DO = await (0, aO.t)(OO);
+           if ("customGame" === pO && (0, QO.m)(DO)) return void UO(wO(QO.e));
```

#### 95. `bundles/preprod.bloxd.io/chunks/js/111.js` (Changed code · before: `L873` → after: `L953`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4R953) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4) · [After (L953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/111.js#L953) · [Before (L873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/111.js#L873)

```diff
-               pI && iI.e(305).then((() => iI(39511))).then((iI => {
+               TO && MO.e(309).then((() => MO(39233))).then((MO => {
```

#### 96. `bundles/preprod.bloxd.io/chunks/js/111.js` (Changed code · before: `L888-L890` → after: `L968-L970`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4R968) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4) · [After (L968-L970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/111.js#L968-L970) · [Before (L888-L890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/111.js#L888-L890)

```diff
-           if (JI instanceof kI.e) {
-             const II = "customTexturePack:invalidPack" !== JI.translationKey || (0, PI.e)() ? JI.translationKey : "customTexturePack:invalidPackZip";
-             yI((0, eI.j)(qI, II, JI.params))
+           if (DO instanceof gO.b) {
+             const OO = "customTexturePack:invalidPack" !== DO.translationKey || (0, EO.d)() ? DO.translationKey : "customTexturePack:invalidPackZip";
+             UO((0, zO.g)(wO, OO, DO.params))
```

#### 97. `bundles/preprod.bloxd.io/chunks/js/111.js` (Changed code · before: `L901` → after: `L981`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4R981) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4) · [After (L981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/111.js#L981) · [Before (L901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/111.js#L901)

```diff
-       } = (0, EI.d)({
+       } = (0, IO.c)({
```

#### 98. `bundles/preprod.bloxd.io/chunks/js/111.js` (Changed code · before: `L937` → after: `L1017`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4R1017) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4) · [After (L1017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/111.js#L1017) · [Before (L937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/111.js#L937)

```diff
-             children: (0, DI.jsx)(gI.d, {})
+             children: (0, PO.jsx)(uO.c, {})
```

#### 99. `bundles/preprod.bloxd.io/chunks/js/111.js` (Changed code · before: `L941` → after: `L1021`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4R1021) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4) · [After (L1021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/111.js#L1021) · [Before (L941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/111.js#L941)

```diff
-               children: (0, DI.jsx)(xI.d, {
+               children: (0, PO.jsx)(LO.b, {
```

#### 100. `bundles/preprod.bloxd.io/chunks/js/111.js` (Changed code · before: `L951` → after: `L1031`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4R1031) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4) · [After (L1031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/111.js#L1031) · [Before (L951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/111.js#L951)

```diff
-               children: (0, DI.jsx)(xI.d, {
+               children: (0, PO.jsx)(LO.b, {
```

#### 101. `bundles/preprod.bloxd.io/chunks/js/111.js` (Changed code · before: `L956` → after: `L1036`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4R1036) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4) · [After (L1036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/111.js#L1036) · [Before (L956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/111.js#L956)

```diff
-               children: qI((0, PI.e)() ? "customTexturePack:dropHere" : "customTexturePack:chooseZipInstructions")
+               children: wO((0, EO.d)() ? "customTexturePack:dropHere" : "customTexturePack:chooseZipInstructions")
```

#### 102. `bundles/preprod.bloxd.io/chunks/js/111.js` (Changed code · before: `L958` → after: `L1038`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4R1038) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4) · [After (L1038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/111.js#L1038) · [Before (L958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/111.js#L958)

```diff
-           }), !hI && (0, DI.jsx)(PI.c, {
+           }), !CO && (0, PO.jsx)(EO.b, {
```

#### 103. `bundles/preprod.bloxd.io/chunks/js/111.js` (Changed code · before: `L969` → after: `L1049`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4R1049) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4) · [After (L1049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/111.js#L1049) · [Before (L969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/111.js#L969)

```diff
-   8083: (II, JI, iI) => {
+   7944: (OO, DO, MO) => {
```

#### 104. `bundles/preprod.bloxd.io/chunks/js/111.js` (Changed code · before: `L971-L972` → after: `L1051-L1052`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4R1051) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4) · [After (L1051-L1052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/111.js#L1051-L1052) · [Before (L971-L972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/111.js#L971-L972)

```diff
-       c: () => uI,
-       e: () => MI
+       b: () => QO,
+       d: () => aO
```

#### 105. `bundles/preprod.bloxd.io/chunks/js/111.js` (Changed code · before: `L974-L979` → after: `L1054-L1059`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4R1054) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4) · [After (L1054-L1059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/111.js#L1054-L1059) · [Before (L974-L979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/111.js#L974-L979)

```diff
-     var pI = iI(66),
-       rI = iI(2008),
-       mI = iI(1566),
-       EI = iI(114),
-       gI = iI(6138),
-       wI = iI(1453);
+     var TO = MO(63),
+       SO = MO(1940),
+       HO = MO(1489),
+       IO = MO(96),
+       uO = MO(6020),
+       kO = MO(1386);
```

#### 106. `bundles/preprod.bloxd.io/chunks/js/111.js` (Changed code · before: `L993` → after: `L1073`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4R1073) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4) · [After (L1073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/111.js#L1073) · [Before (L993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/111.js#L993)

```diff
-       } = (0, mI.D)(), xI = (0, pI.useRef)(null);
+       } = (0, HO.E)(), LO = (0, TO.useRef)(null);
```

#### 107. `bundles/preprod.bloxd.io/chunks/js/111.js` (Changed code · before: `L1006` → after: `L1086`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4R1086) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4) · [After (L1086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/111.js#L1086) · [Before (L1006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/111.js#L1006)

```diff
-         }), MI() && (0, wI.jsx)(rI.g, {
+         }), aO() && (0, kO.jsx)(SO.f, {
```

#### 108. `bundles/preprod.bloxd.io/chunks/js/111.js` (Changed code · before: `L1010` → after: `L1090`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4R1090) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4) · [After (L1090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/111.js#L1090) · [Before (L1010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/111.js#L1010)

```diff
-         }), (0, wI.jsx)(rI.g, {
+         }), (0, kO.jsx)(SO.f, {
```

#### 109. `bundles/preprod.bloxd.io/chunks/js/111.js` (Changed code · before: `L1013` → after: `L1093`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4R1093) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4) · [After (L1093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/111.js#L1093) · [Before (L1013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/111.js#L1013)

```diff
-             (0, gI.f)(xI.current)
+             (0, uO.e)(LO.current)
```

#### 110. `bundles/preprod.bloxd.io/chunks/js/111.js` (Changed code · before: `L1020` → after: `L1100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4R1100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4) · [After (L1100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/111.js#L1100) · [Before (L1020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/111.js#L1020)

```diff
-   8065: (II, JI, iI) => {
+   7931: (OO, DO, MO) => {
```

#### 111. `bundles/preprod.bloxd.io/chunks/js/111.js` (Changed code · before: `L1025-L1028` → after: `L1105-L1108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4R1105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4) · [After (L1105-L1108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/111.js#L1105-L1108) · [Before (L1025-L1028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/111.js#L1025-L1028)

```diff
-     var pI = iI(6179),
-       rI = iI(3070),
-       mI = iI(66),
-       EI = iI(1427),
+     var TO = MO(6067),
+       SO = MO(2988),
+       HO = MO(63),
+       IO = MO(1348),
```

#### 112. `bundles/preprod.bloxd.io/chunks/js/111.js` (Changed code · before: `L1030-L1036` → after: `L1110-L1116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4R1110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4) · [After (L1110-L1116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/111.js#L1110-L1116) · [Before (L1030-L1036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/111.js#L1030-L1036)

```diff
-       wI = iI(1639),
-       MI = iI(2021),
-       uI = iI(6171),
-       xI = iI(1857),
-       kI = iI(8070),
-       eI = iI(8092),
-       PI = iI(1453);
+       kO = MO(1564),
+       aO = MO(1951),
+       QO = MO(6065),
+       LO = MO(1804),
+       gO = MO(7933),
+       zO = MO(7950),
+       EO = MO(1386);
```

#### 113. `bundles/preprod.bloxd.io/chunks/js/111.js` (Changed code · before: `L1043-L1045` → after: `L1123-L1125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4R1123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4) · [After (L1123-L1125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/111.js#L1123-L1125) · [Before (L1043-L1045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/111.js#L1043-L1045)

```diff
-         uI.c.setFromJson(II, "player");
-         const iI = uI.c.saveTexturePack(),
-           pI = uI.c.toJson();
+         QO.b.setFromJson(OO, "player");
+         const MO = QO.b.saveTexturePack(),
+           TO = QO.b.toJson();
```

#### 114. `bundles/preprod.bloxd.io/chunks/js/111.js` (Changed code · before: `L1051-L1052` → after: `L1131-L1132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4R1131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4) · [After (L1131-L1132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/111.js#L1131-L1132) · [Before (L1051-L1052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/111.js#L1051-L1052)

```diff
-         if (uI.c.getId() !== II.metaData.id) {
-           if (uI.c.getId() === rI.o.CUSTOM && uI.c.getFromFolderName()) {
+         if (QO.b.getId() !== OO.metaData.id) {
+           if (QO.b.getId() === SO.n.CUSTOM && QO.b.getFromFolderName()) {
```

#### 115. `bundles/preprod.bloxd.io/chunks/js/111.js` (Changed code · before: `L1057` → after: `L1137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4R1137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4) · [After (L1137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/111.js#L1137) · [Before (L1057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/111.js#L1057)

```diff
-               destructive: !0,
+               tone: "destructive",
```

#### 116. `bundles/preprod.bloxd.io/chunks/js/111.js` (Changed code · before: `L1067-L1068` → after: `L1147-L1148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4R1147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4) · [After (L1147-L1148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/111.js#L1147-L1148) · [Before (L1067-L1068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/111.js#L1067-L1068)

```diff
-       const gI = pI.b,
-         wI = [gI, ...Object.values(rI.o).filter((II => II !== gI))];
+       const uO = TO.d,
+         kO = [uO, ...Object.values(SO.n).filter((OO => OO !== uO))];
```

#### 117. `bundles/preprod.bloxd.io/chunks/js/111.js` (Changed code · before: `L1076` → after: `L1156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4R1156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4) · [After (L1156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/111.js#L1156) · [Before (L1076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/111.js#L1076)

```diff
-               isSelected: II === uI.c.getId(),
+               isSelected: OO === QO.b.getId(),
```

#### 118. `bundles/preprod.bloxd.io/chunks/js/111.js` (Changed code · before: `L1079-L1080` → after: `L1159-L1160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4R1159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4) · [After (L1159-L1160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/111.js#L1159-L1160) · [Before (L1079-L1080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/111.js#L1079-L1080)

```diff
-           }), uI.c.getId() === rI.o.CUSTOM && (0, PI.jsx)(kI.c, {
-             folderName: null !== (II = uI.c.getFromFolderName()) && void 0 !== II ? II : null,
+           }), QO.b.getId() === SO.n.CUSTOM && (0, EO.jsx)(gO.c, {
+             folderName: null !== (OO = QO.b.getFromFolderName()) && void 0 !== OO ? OO : null,
```

#### 119. `bundles/preprod.bloxd.io/chunks/js/111.js` (Changed code · before: `L1099` → after: `L1179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4R1179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4) · [After (L1179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/111.js#L1179) · [Before (L1099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/111.js#L1099)

```diff
-         (0, pI.l)(JI).then((II => {
+         (0, TO.q)(DO).then((OO => {
```

#### 120. `bundles/preprod.bloxd.io/chunks/js/111.js` (Changed code · before: `L1101` → after: `L1181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4R1181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4) · [After (L1181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/111.js#L1181) · [Before (L1101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/111.js#L1101)

```diff
-           II && (hI.current = II, kI(!1), DI(hI.current.metaData.name), XI(hI.current.metaData.author), qI(null !== (JI = hI.current.metaData.previewImage) && void 0 !== JI ? JI : ""))
+           OO && (CO.current = OO, gO(!1), PO(CO.current.metaData.name), XO(CO.current.metaData.author), wO(null !== (DO = CO.current.metaData.previewImage) && void 0 !== DO ? DO : ""))
```

#### 121. `bundles/preprod.bloxd.io/chunks/js/111.js` (Changed code · before: `L1103` → after: `L1183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4R1183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4) · [After (L1183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/111.js#L1183) · [Before (L1103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/111.js#L1103)

```diff
-           console.warn(`Failed to fetch texture pack ${JI}`, II)
+           console.warn(`Failed to fetch texture pack ${DO}`, OO)
```

#### 122. `bundles/preprod.bloxd.io/chunks/js/111.js` (Changed code · before: `L1105` → after: `L1185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4R1185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4) · [After (L1185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/111.js#L1185) · [Before (L1105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/111.js#L1105)

```diff
-       }), [JI]), (0, PI.jsxs)(wI.d, {
+       }), [DO]), (0, EO.jsxs)(kO.b, {
```

#### 123. `bundles/preprod.bloxd.io/chunks/js/111.js` (Changed code · before: `L1111` → after: `L1191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4R1191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4) · [After (L1191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/111.js#L1191) · [Before (L1111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/111.js#L1111)

```diff
-           Custom: JI === rI.o.CUSTOM,
+           Custom: DO === SO.n.CUSTOM,
```

#### 124. `bundles/preprod.bloxd.io/chunks/js/111.js` (Changed code · before: `L1120` → after: `L1200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4R1200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4) · [After (L1200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/111.js#L1200) · [Before (L1120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/111.js#L1120)

```diff
-             backgroundImage: HI ? `url(${HI})` : void 0
+             backgroundImage: pO ? `url(${pO})` : void 0
```

#### 125. `bundles/preprod.bloxd.io/chunks/js/111.js` (Changed code · before: `L1124` → after: `L1204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4R1204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4) · [After (L1204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/111.js#L1204) · [Before (L1124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/111.js#L1124)

```diff
-           children: (0, PI.jsx)(MI.d, {})
+           children: (0, EO.jsx)(aO.c, {})
```

#### 126. `bundles/preprod.bloxd.io/chunks/js/111.js` (Changed code · before: `L1135` → after: `L1215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4R1215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4) · [After (L1215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/111.js#L1215) · [Before (L1135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/111.js#L1135)

```diff
-   8077: (II, JI, iI) => {
+   7937: (OO, DO, MO) => {
```

#### 127. `bundles/preprod.bloxd.io/chunks/js/111.js` (Changed code · before: `L1138-L1139` → after: `L1218-L1219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4R1218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4) · [After (L1218-L1219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/111.js#L1218-L1219) · [Before (L1138-L1139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/111.js#L1138-L1139)

```diff
-       g: () => EI,
-       j: () => mI
+       d: () => IO,
+       g: () => HO
```

#### 128. `bundles/preprod.bloxd.io/chunks/js/111.js` (Changed code · before: `L1141` → after: `L1221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4R1221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4) · [After (L1221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/111.js#L1221) · [Before (L1141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/111.js#L1141)

```diff
-     var pI = iI(5837);
+     var TO = MO(5672);
```

#### 129. `bundles/preprod.bloxd.io/chunks/js/111.js` (Changed code · before: `L1147` → after: `L1227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4R1227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4) · [After (L1227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/111.js#L1227) · [Before (L1147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/111.js#L1147)

```diff
-       for (const rI in iI) pI[rI] = `\0${rI}\0`;
+       for (const SO in MO) TO[SO] = `\0${SO}\0`;
```

#### 130. `bundles/preprod.bloxd.io/chunks/js/111.js` (Changed code · before: `L1152` → after: `L1232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4R1232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4) · [After (L1232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/111.js#L1232) · [Before (L1152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/111.js#L1152)

```diff
-       return null === II.file ? null : II.line > 0 ? `${II.file}:${II.line}` : II.file
+       return null === OO.file ? null : OO.line > 0 ? `${OO.file}:${OO.line}` : OO.file
```

#### 131. `bundles/preprod.bloxd.io/chunks/js/111.js` (Changed code · before: `L1186` → after: `L1266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4R1266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4) · [After (L1266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/111.js#L1266) · [Before (L1186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/111.js#L1186)

```diff
-         iI.set(II, [...null !== (pI = iI.get(II)) && void 0 !== pI ? pI : [], rI])
+         MO.set(OO, [...null !== (TO = MO.get(OO)) && void 0 !== TO ? TO : [], SO])
```

#### 132. `bundles/preprod.bloxd.io/chunks/js/111.js` (Changed code · before: `L1191` → after: `L1271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4R1271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4) · [After (L1271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/111.js#L1271) · [Before (L1191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/111.js#L1191)

```diff
-   38817: (II, JI, iI) => {
+   38828: (OO, DO, MO) => {
```

#### 133. `bundles/preprod.bloxd.io/chunks/js/111.js` (Changed code · before: `L1193` → after: `L1273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4R1273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4) · [After (L1273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/111.js#L1273) · [Before (L1193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/111.js#L1193)

```diff
-       d: () => wI
+       b: () => kO
```

#### 134. `bundles/preprod.bloxd.io/chunks/js/111.js` (Changed code · before: `L1195-L1199` → after: `L1275-L1279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4R1275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4) · [After (L1275-L1279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/111.js#L1275-L1279) · [Before (L1195-L1199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/111.js#L1195-L1199)

```diff
-     var pI = iI(5483),
-       rI = iI(1566),
-       mI = iI(5520),
-       EI = iI(2008),
-       gI = iI(1453);
+     var TO = MO(5307),
+       SO = MO(1489),
+       HO = MO(5342),
+       IO = MO(1940),
+       uO = MO(1386);
```

#### 135. `bundles/preprod.bloxd.io/chunks/js/111.js` (Changed code · before: `L1208` → after: `L1288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4R1288) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4) · [After (L1288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/111.js#L1288) · [Before (L1208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/111.js#L1208)

```diff
-       } = (0, rI.D)(), [MI, uI] = (0, mI.g)(), xI = void 0 !== iI && (0, mI.b)();
+       } = (0, SO.E)(), [aO, QO] = (0, HO.k)(), LO = void 0 !== MO && (0, HO.e)();
```

#### 136. `bundles/preprod.bloxd.io/chunks/js/111.js` (Changed code · before: `L1214` → after: `L1294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4R1294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4) · [After (L1294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/111.js#L1294) · [Before (L1214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/111.js#L1214)

```diff
-         }), (0, gI.jsx)(EI.g, {
+         }), (0, uO.jsx)(IO.f, {
```

#### 137. `bundles/preprod.bloxd.io/chunks/js/111.js` (Changed code · before: `L1217` → after: `L1297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4R1297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4) · [After (L1297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/111.js#L1297) · [Before (L1217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/111.js#L1217)

```diff
-             xI ? (0, mI.f)(JI, {
+             LO ? (0, HO.i)(DO, {
```

#### 138. `bundles/preprod.bloxd.io/chunks/js/111.js` (Changed code · before: `L1222` → after: `L1302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4R1302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4) · [After (L1302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/111.js#L1302) · [Before (L1222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/111.js#L1222)

```diff
-             }) : ((0, pI.f)(JI).catch((II => {
+             }) : ((0, TO.l)(DO).catch((OO => {
```

#### 139. `bundles/preprod.bloxd.io/chunks/js/111.js` (Changed code · before: `L1227` → after: `L1307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4R1307) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4) · [After (L1307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/111.js#L1307) · [Before (L1227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/111.js#L1227)

```diff
-           children: MI ? wI("general:copied") : xI ? iI : wI("general:copy")
+           children: aO ? kO("general:copied") : LO ? MO : kO("general:copy")
```

#### 140. `bundles/preprod.bloxd.io/chunks/js/111.js` (Changed code · before: `L1232` → after: `L1312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4R1312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4) · [After (L1312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/111.js#L1312) · [Before (L1232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/111.js#L1232)

```diff
-   38661: (II, JI, iI) => {
+   38755: (OO, DO, MO) => {
```

#### 141. `bundles/preprod.bloxd.io/chunks/js/111.js` (Changed code · before: `L1234` → after: `L1314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4R1314) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4) · [After (L1314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/111.js#L1314) · [Before (L1234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/111.js#L1234)

```diff
-       d: () => uI
+       b: () => QO
```

#### 142. `bundles/preprod.bloxd.io/chunks/js/111.js` (Changed code · before: `L1236` → after: `L1316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4R1316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4) · [After (L1316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/111.js#L1316) · [Before (L1236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/111.js#L1236)

```diff
-     var pI = iI(1427),
+     var TO = MO(1348),
```

#### 143. `bundles/preprod.bloxd.io/chunks/js/111.js` (Changed code · before: `L1238-L1242` → after: `L1318-L1322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4R1318) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4) · [After (L1318-L1322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/111.js#L1318-L1322) · [Before (L1238-L1242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/111.js#L1238-L1242)

```diff
-       mI = iI(1908),
-       EI = iI(2904),
-       gI = iI(2008),
-       wI = iI(38638),
-       MI = iI(1453);
+       HO = MO(1844),
+       IO = MO(2828),
+       uO = MO(1940),
+       kO = MO(38739),
+       aO = MO(1386);
```

#### 144. `bundles/preprod.bloxd.io/chunks/js/111.js` (Changed code · before: `L1273` → after: `L1353`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4R1353) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4) · [After (L1353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/111.js#L1353) · [Before (L1273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/111.js#L1273)

```diff
-             onMouseDown: gI.cb,
+             onMouseDown: uO.gb,
```

#### 145. `bundles/preprod.bloxd.io/chunks/js/111.js` (Changed code · before: `L1285` → after: `L1365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4R1365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4) · [After (L1365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/111.js#L1365) · [Before (L1285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/111.js#L1285)

```diff
-             }), II.redDot && (0, MI.jsx)(EI.e, {
+             }), OO.redDot && (0, aO.jsx)(IO.c, {
```

#### 146. `bundles/preprod.bloxd.io/chunks/js/111.js` (Changed code · before: `L1291` → after: `L1371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4R1371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4) · [After (L1371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/111.js#L1371) · [Before (L1291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/111.js#L1291)

```diff
-           ...(0, gI.fb)(),
+           ...(0, uO.kb)(),
```

#### 147. `bundles/preprod.bloxd.io/chunks/js/111.js` (Changed code · before: `L1297` → after: `L1377`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4R1377) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4) · [After (L1377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/111.js#L1377) · [Before (L1297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/111.js#L1297)

```diff
-             children: (0, MI.jsx)(mI.d, {
+             children: (0, aO.jsx)(HO.b, {
```

#### 148. `bundles/preprod.bloxd.io/chunks/js/111.js` (Changed code · before: `L1302` → after: `L1382`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4R1382) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4) · [After (L1382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/111.js#L1382) · [Before (L1302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/111.js#L1302)

```diff
-           }), (0, MI.jsx)(mI.d, {
+           }), (0, aO.jsx)(HO.b, {
```

#### 149. `bundles/preprod.bloxd.io/chunks/js/111.js` (Changed code · before: `L1310` → after: `L1390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4R1390) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4) · [After (L1390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/111.js#L1390) · [Before (L1310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/111.js#L1310)

```diff
-   9826: (II, JI, iI) => {
+   39039: (OO, DO, MO) => {
```

#### 150. `bundles/preprod.bloxd.io/chunks/js/111.js` (Changed code · before: `L1314-L1315` → after: `L1394-L1413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4R1394) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4) · [After (L1394-L1413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/111.js#L1394-L1413) · [Before (L1314-L1315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/111.js#L1314-L1315)

```diff
-     var pI = iI(66),
-       rI = iI(32);
+     var TO = MO(685),
+       SO = MO(2654),
+       HO = MO(4238),
+       IO = MO(4184);
+ 
+     function uO() {
+       const {
+         requestedGameNameWithVariation: OO,
+         gameNameWithVariation: DO,
+         lobbyName: MO
+       } = (0, SO.i)("connectedGame"), uO = (0, IO.d)(OO, MO, !1), kO = (0, HO.i)("customVariationTitle") || (0, TO.t)(DO || OO || "");
+       return null !== uO && kO ? `${uO} ${kO}` : uO
+     }
+   },
+   10020: (OO, DO, MO) => {
+     MO.d(DO, {
+ ... (4 more added lines; see GitHub link above)
```

#### 151. `bundles/preprod.bloxd.io/chunks/js/111.js` (Changed code · before: `L1319` → after: `L1417`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4R1417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4) · [After (L1417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/111.js#L1417) · [Before (L1319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/111.js#L1319)

```diff
-       const [mI, EI] = (0, pI.useState)(null !== (iI = rI.g.getItem(II)) && void 0 !== iI ? iI : JI);
+       const [HO, IO] = (0, TO.useState)(null !== (MO = SO.g.getItem(OO)) && void 0 !== MO ? MO : DO);
```

#### 152. `bundles/preprod.bloxd.io/chunks/js/111.js` (Changed code · before: `L1325` → after: `L1423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4R1423) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4) · [After (L1423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/111.js#L1423) · [Before (L1325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/111.js#L1325)

```diff
-   38647: (II, JI, iI) => {
+   38746: (OO, DO, MO) => {
```

#### 153. `bundles/preprod.bloxd.io/chunks/js/111.js` (Changed code · before: `L1327` → after: `L1425`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4R1425) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4) · [After (L1425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/111.js#L1425) · [Before (L1327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/111.js#L1327)

```diff
-       b: () => rI
+       d: () => SO
```

#### 154. `bundles/preprod.bloxd.io/chunks/js/111.js` (Changed code · before: `L1329` → after: `L1427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4R1427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4) · [After (L1427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/111.js#L1427) · [Before (L1329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/111.js#L1329)

```diff
-     var pI = iI(66);
+     var TO = MO(63);
```

#### 155. `bundles/preprod.bloxd.io/chunks/js/111.js` (Changed code · before: `L1353` → after: `L1451`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4R1451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4) · [After (L1451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/111.js#L1451) · [Before (L1353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/111.js#L1353)

```diff
-   39109: (II, JI, iI) => {
+   39e3: (OO, DO, MO) => {
```

#### 156. `bundles/preprod.bloxd.io/chunks/js/111.js` (Changed code · before: `L1355-L1356` → after: `L1453-L1454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4R1453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4) · [After (L1453-L1454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/111.js#L1453-L1454) · [Before (L1355-L1356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/111.js#L1355-L1356)

```diff
-       d: () => uI,
-       h: () => xI
+       b: () => QO,
+       c: () => LO
```

#### 157. `bundles/preprod.bloxd.io/chunks/js/111.js` (Changed code · before: `L1358-L1362` → after: `L1456-L1460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4R1456) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4) · [After (L1456-L1460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/111.js#L1456-L1460) · [Before (L1358-L1362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/111.js#L1358-L1362)

```diff
-     var pI = iI(12343),
-       rI = iI(19),
-       mI = iI(2002),
-       EI = iI(39075),
-       gI = iI(39101);
+     var TO = MO(12615),
+       SO = MO(18),
+       HO = MO(1926),
+       IO = MO(38976),
+       uO = MO(38985);
```

#### 158. `bundles/preprod.bloxd.io/chunks/js/111.js` (Changed code · before: `L1367-L1368` → after: `L1465-L1466`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4R1465) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4) · [After (L1465-L1466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/111.js#L1465-L1466) · [Before (L1367-L1368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/111.js#L1367-L1368)

```diff
-       const iI = (0, gI.E)(II, (II => (0, EI.f)(JI, II, (0, pI.d)(II, null))));
-       JSON.stringify(iI) !== JSON.stringify(MI) && (MI = iI, rI.p.Mx(wI, iI, !0))
+       const MO = (0, uO.J)(OO, (OO => (0, IO.g)(DO, OO, (0, TO.e)(OO, null))));
+       JSON.stringify(MO) !== JSON.stringify(aO) && (aO = MO, SO.k.kL(kO, MO, !0))
```

#### 159. `bundles/preprod.bloxd.io/chunks/js/111.js` (Changed code · before: `L1372` → after: `L1470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4R1470) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4) · [After (L1470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/111.js#L1470) · [Before (L1372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/111.js#L1372)

```diff
-       return (0, mI.h)(wI, MI)
+       return (0, HO.g)(kO, aO)
```

#### 160. `bundles/preprod.bloxd.io/chunks/js/111.js` (Changed code · before: `L1375` → after: `L1473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4R1473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4) · [After (L1473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/111.js#L1473) · [Before (L1375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/111.js#L1375)

```diff
-   39101: (II, JI, iI) => {
+   38985: (OO, DO, MO) => {
```

#### 161. `bundles/preprod.bloxd.io/chunks/js/111.js` (Changed code · before: `L1377-L1380` → after: `L1475-L1477`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4R1475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4) · [After (L1475-L1477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/111.js#L1475-L1477) · [Before (L1377-L1380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/111.js#L1377-L1380)

```diff
-       B: () => XI,
-       E: () => VI,
-       F: () => cI,
-       I: () => yI,
+       C: () => QO,
+       D: () => jO,
+       H: () => XO,
```

#### 162. `bundles/preprod.bloxd.io/chunks/js/111.js` (Changed code · before: `L1382-L1384` → after: `L1479-L1485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4R1479) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4) · [After (L1479-L1485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/111.js#L1479-L1485) · [Before (L1382-L1384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/111.js#L1382-L1384)

```diff
-       N: () => qI,
-       d: () => LI,
-       g: () => wI,
+       K: () => sO,
+       O: () => UO,
+       S: () => ZO,
+       W: () => wO,
+       b: () => xO,
+       f: () => kO,
+       h: () => gO,
```

#### 163. `bundles/preprod.bloxd.io/chunks/js/111.js` (Changed code · before: `L1386-L1388` → after: `L1487`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4R1487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4) · [After (L1487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/111.js#L1487) · [Before (L1386-L1388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/111.js#L1386-L1388)

```diff
-       l: () => nI,
-       m: () => eI,
-       q: () => KI,
+       n: () => zO,
```

#### 164. `bundles/preprod.bloxd.io/chunks/js/111.js` (Changed code · before: `L1392` → after: `L1490`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4R1490) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4) · [After (L1490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/111.js#L1490) · [Before (L1392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/111.js#L1392)

```diff
-       y: () => FI
+       z: () => aO
```

#### 165. `bundles/preprod.bloxd.io/chunks/js/111.js` (Changed code · before: `L1394-L1396` → after: `L1492-L1494`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4R1492) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4) · [After (L1492-L1494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/111.js#L1492-L1494) · [Before (L1394-L1396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/111.js#L1394-L1396)

```diff
-     var pI = iI(39107),
-       rI = iI(39075),
-       mI = iI(1477);
+     var TO = MO(38994),
+       SO = MO(38976),
+       HO = MO(1407);
```

#### 166. `bundles/preprod.bloxd.io/chunks/js/111.js` (Changed code · before: `L1411` → after: `L1509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4R1509) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4) · [After (L1509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/111.js#L1509) · [Before (L1411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/111.js#L1411)

```diff
-       return (0, mI.t)(II, JI) ? "upright" : (0, mI.m)(II, JI) ? "phone" : "wide"
+       return (0, HO.y)(OO, DO) ? "upright" : (0, HO.n)(OO, DO) ? "phone" : "wide"
```

#### 167. `bundles/preprod.bloxd.io/chunks/js/111.js` (Changed code · before: `L1429` → after: `L1527`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4R1527) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4) · [After (L1527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/111.js#L1527) · [Before (L1429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/111.js#L1429)

```diff
-       for (const pI of (0, rI.m)(II)) {
+       for (const TO of (0, SO.q)(OO)) {
```

#### 168. `bundles/preprod.bloxd.io/chunks/js/111.js` (Changed code · before: `L1458` → after: `L1556`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4R1556) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4) · [After (L1556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/111.js#L1556) · [Before (L1458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/111.js#L1458)

```diff
-       }))) || void 0 === pI ? void 0 : pI.categoryKey) && void 0 !== iI ? iI : null
+       }))) || void 0 === TO ? void 0 : TO.categoryKey) && void 0 !== MO ? MO : null
```

#### 169. `bundles/preprod.bloxd.io/chunks/js/111.js` (Changed code · before: `L1484` → after: `L1582`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4R1582) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4) · [After (L1582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/111.js#L1582) · [Before (L1484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/111.js#L1484)

```diff
-       } : "upright" === JI ? gI : EI
+       } : "upright" === DO ? uO : IO
```

#### 170. `bundles/preprod.bloxd.io/chunks/js/111.js` (Changed code · before: `L1511-L1512` → after: `L1609-L1610`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4R1609) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4) · [After (L1609-L1610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/111.js#L1609-L1610) · [Before (L1511-L1512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/111.js#L1511-L1512)

```diff
-           wI = KI(EI) ? gI : 0;
-         pI.set(`${gI}:${wI}`, {
+           kO = KO(IO) ? uO : 0;
+         TO.set(`${uO}:${kO}`, {
```

#### 171. `bundles/preprod.bloxd.io/chunks/js/111.js` (Changed code · before: `L1521` → after: `L1619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4R1619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4) · [After (L1619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/111.js#L1619) · [Before (L1521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/111.js#L1521)

```diff
-       return `max(${[{rows:XI(II,JI),chipRows:0},...HI(II,JI,iI)].map((II=>{let{rows:JI,chipRows:iI}=II;return`
+       return `max(${[{rows:XO(OO,DO),chipRows:0},...pO(OO,DO,MO)].map((OO=>{let{rows:DO,chipRows:MO}=OO;return`
```

#### 172. `bundles/preprod.bloxd.io/chunks/js/111.js` (Changed code · before: `L1536` → after: `L1634`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4R1634) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4) · [After (L1634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/111.js#L1634) · [Before (L1536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/111.js#L1536)

```diff
-       const pI = null !== iI && void 0 !== iI ? iI : Math.ceil(cI(II).length / JI);
+       const TO = null !== MO && void 0 !== MO ? MO : Math.ceil(sO(OO).length / DO);
```

#### 173. `bundles/preprod.bloxd.io/chunks/js/111.js` (Changed code · before: `L1559` → after: `L1657`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4R1657) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4) · [After (L1657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/111.js#L1657) · [Before (L1559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/111.js#L1559)

```diff
-       return (0, rI.m)(II).filter((JI => {
+       return (0, SO.q)(OO).filter((DO => {
```

#### 174. `bundles/preprod.bloxd.io/chunks/js/111.js` (Changed code · before: `L1567` → after: `L1665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4R1665) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4) · [After (L1665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/111.js#L1665) · [Before (L1567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/111.js#L1567)

```diff
-       for (const rI of pI.g)
+       for (const SO of TO.h)
```

#### 175. `bundles/preprod.bloxd.io/chunks/js/111.js` (Changed code · before: `L1585` → after: `L1683`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4R1683) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4) · [After (L1683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/111.js#L1683) · [Before (L1585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/111.js#L1585)

```diff
-       return null !== (JI = PI(II, FI)) && void 0 !== JI ? JI : PI(II, (II => "upgrades" === II))
+       return null !== (DO = EO(OO, jO)) && void 0 !== DO ? DO : EO(OO, (OO => "upgrades" === OO))
```
