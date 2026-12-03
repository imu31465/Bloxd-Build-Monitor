# Changed — Bundle Modifications Report (Part 036 / 087)

- **Updated at**: `2026-12-04T01:13 JST`
- **Part**: `36 / 87` (**390** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 035](part-035.md) · [Part 037 →](part-037.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/92.js` (rnibpp.06cc369f → gn1nl.b9ab5dee · continued)

- **File**: `bundles/bloxd.io/chunks/js/92.js` (1679 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca)

#### 1150. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L5972-L5974` → after: `L8571-L8578`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR8571) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L8571-L8578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L8571-L8578) · [Before (L5972-L5974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L5972-L5974)

```diff
-           type: "Item",
-           textureInfo: "root_flounder",
-           weight: 1,
+           ttb: 1e3,
+           itemTexture: "ladder_spectral",
+           model: "rotatableOffset",
+           harvestType: "wood",
+           rootMetaDesc: "Spectral Ladder|meta|rot1",
+           modelScale: 1,
+           solid: !1,
+           blockModel: "Spectral Ladder",
```

#### 1151. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L5976-L5978` → after: `L8580-L8582`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR8580) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L8580-L8582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L8580-L8582) · [Before (L5976-L5978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L5976-L5978)

```diff
-           stackable: !0
-         },
-         "Abyss Carp": {
+           blockModelItem: !0
+         }),
+         ...(0, bU.Hb)("Wood Enchanting Table", {
```

#### 1152. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L5980` → after: `L8584`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR8584) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L8584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L8584) · [Before (L5980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L5980)

```diff
-             translationKey: "item:abyssCarp"
+             translationKey: "item:woodEnchantingTable"
```

#### 1153. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L5982-L5988` → after: `L8586-L8598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR8586) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L8586-L8598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L8586-L8598) · [Before (L5982-L5988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L5982-L5988)

```diff
-           type: "Item",
-           textureInfo: "abyss_carp",
-           weight: 1,
-           heldItemScale: 1.5,
-           stackable: !0
-         },
-         "Boulder Bass": {
+           ttb: 800,
+           harvestType: "wood",
+           model: "rotatable",
+           itemTexture: "wood_enchanting_table",
+           rootMetaDesc: "Wood Enchanting Table|meta|rot1",
+           modelScale: 10,
+           blockModel: "Wood Enchanting Table",
+           description: {
+             translationKey: "item:enchantingTableDescription"
+           },
+           mx: [2, 0, 2]
+         }),
+         ...(0, bU.Hb)("Stone Enchanting Table", {
```

#### 1154. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L5990` → after: `L8600`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR8600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L8600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L8600) · [Before (L5990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L5990)

```diff
-             translationKey: "item:boulderBass"
+             translationKey: "item:stoneEnchantingTable"
```

#### 1155. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L5992-L5998` → after: `L8602-L8614`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR8602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L8602-L8614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L8602-L8614) · [Before (L5992-L5998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L5992-L5998)

```diff
-           type: "Item",
-           textureInfo: "boulder_bass",
-           weight: 1,
-           heldItemScale: 2,
-           stackable: !0
-         },
-         Barnaclejaw: {
+           ttb: 1e3,
+           harvestType: "wood",
+           model: "rotatable",
+           itemTexture: "stone_enchanting_table",
+           rootMetaDesc: "Stone Enchanting Table|meta|rot1",
+           modelScale: 10,
+           blockModel: "Stone Enchanting Table",
+           description: {
+             translationKey: "item:enchantingTableDescription"
+           },
+           mx: [4, 0, 4]
+         }),
+         ...(0, bU.Hb)("Iron Enchanting Table", {
```

#### 1156. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L6000` → after: `L8616`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR8616) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L8616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L8616) · [Before (L6000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L6000)

```diff
-             translationKey: "item:barnacleJaw"
+             translationKey: "item:ironEnchantingTable"
```

#### 1157. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L6002-L6008` → after: `L8618-L8630`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR8618) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L8618-L8630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L8618-L8630) · [Before (L6002-L6008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L6002-L6008)

```diff
-           type: "Item",
-           textureInfo: "barnaclejaw",
-           weight: 1,
-           heldItemScale: 2,
-           stackable: !0
-         },
-         "Crystalized Wheatfish": {
+           ttb: 1200,
+           harvestType: "wood",
+           model: "rotatable",
+           itemTexture: "iron_enchanting_table",
+           rootMetaDesc: "Iron Enchanting Table|meta|rot1",
+           modelScale: 10,
+           blockModel: "Iron Enchanting Table",
+           description: {
+             translationKey: "item:enchantingTableDescription"
+           },
+           mx: [6, 0, 6]
+         }),
+         ...(0, bU.Hb)("Gold Enchanting Table", {
```

#### 1158. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L6010` → after: `L8632`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR8632) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L8632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L8632) · [Before (L6010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L6010)

```diff
-             translationKey: "item:crystalizedWheatfish"
+             translationKey: "item:goldEnchantingTable"
```

#### 1159. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L6012-L6018` → after: `L8634-L8646`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR8634) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L8634-L8646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L8634-L8646) · [Before (L6012-L6018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L6012-L6018)

```diff
-           type: "Item",
-           textureInfo: "crystalized_wheatfish",
-           weight: 1,
-           heldItemScale: 1,
-           stackable: !0
-         },
-         Darter: {
+           ttb: 1500,
+           harvestType: "wood",
+           model: "rotatable",
+           itemTexture: "gold_enchanting_table",
+           rootMetaDesc: "Gold Enchanting Table|meta|rot1",
+           modelScale: 10,
+           blockModel: "Gold Enchanting Table",
+           description: {
+             translationKey: "item:enchantingTableDescription"
+           },
+           mx: [8, 0, 8]
+         }),
+         ...(0, bU.Hb)("Diamond Enchanting Table", {
```

#### 1160. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L6020` → after: `L8648`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR8648) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L8648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L8648) · [Before (L6020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L6020)

```diff
-             translationKey: "item:darter"
+             translationKey: "item:diamondEnchantingTable"
```

#### 1161. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L6022-L6026` → after: `L8650-L8656`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR8650) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L8650-L8656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L8650-L8656) · [Before (L6022-L6026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L6022-L6026)

```diff
-           type: "Chargeable",
-           textureInfo: "darter",
-           weight: 1,
-           heldItemScale: .5,
-           stackable: !0,
+           ttb: 2e3,
+           harvestType: "wood",
+           model: "rotatable",
+           itemTexture: "diamond_enchanting_table",
+           rootMetaDesc: "Diamond Enchanting Table|meta|rot1",
+           modelScale: 10,
+           blockModel: "Diamond Enchanting Table",
```

#### 1162. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L6028` → after: `L8658`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR8658) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L8658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L8658) · [Before (L6028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L6028)

```diff
-             translationKey: "item:darterDescription"
+             translationKey: "item:enchantingTableDescription"
```

#### 1163. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L6030-L6037` → after: `L8660-L8662`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR8660) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L8660-L8662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L8660-L8662) · [Before (L6030-L6037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L6030-L6037)

```diff
-           chargeStages: 1,
-           eatable: !0,
-           chargeSound: "eat1",
-           chargeTime: 750,
-           eatHealAmt: 10,
-           rootMetaDesc: "Darter|meta|charging1"
-         },
-         "Shadow Darter": {
+           mx: [10, 0, 10]
+         }),
+         "Pine Grass Block": {
```

#### 1164. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L6039` → after: `L8664`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR8664) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L8664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L8664) · [Before (L6039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L6039)

```diff
-             translationKey: "item:shadowDarter"
+             translationKey: "item:pineGrassBlock"
```

#### 1165. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L6041-L6045` → after: `L8666-L8673`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR8666) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L8666-L8673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L8666-L8673) · [Before (L6041-L6045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L6041-L6045)

```diff
-           type: "Item",
-           textureInfo: "darter_shadow",
-           weight: 1,
-           heldItemScale: .5,
-           stackable: !0
+           ttb: 720,
+           textureInfo: ["pine_grass_block_side", "pine_grass_block", "dirt"],
+           texturePerSide: [0, 0, 1, 2, 0, 0],
+           harvestType: "granule",
+           soundType: {
+             break: "grass",
+             place: "grass"
+           }
```

#### 1166. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L6047` → after: `L8675`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR8675) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L8675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L8675) · [Before (L6047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L6047)

```diff
-         "Electric Eel": {
+         ...(0, bU.Nb)("Pine Grass Slab", {
```

#### 1167. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L6049` → after: `L8677`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR8677) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L8677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L8677) · [Before (L6049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L6049)

```diff
-             translationKey: "item:electricEel"
+             translationKey: "item:pineGrassSlab"
```

#### 1168. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L6051-L6057` → after: `L8679-L8687`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR8679) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L8679-L8687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L8679-L8687) · [Before (L6051-L6057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L6051-L6057)

```diff
-           type: "Item",
-           textureInfo: "electric_eel",
-           weight: 1,
-           heldItemScale: 1,
-           stackable: !0
-         },
-         "Grass Snapper": {
+           ttb: 1200,
+           textureInfo: ["slab_pine_grass_top_side", "pine_grass_block"],
+           texturePerSide: [0, 0, 1, 1, 0, 0],
+           model: "Slab",
+           harvestType: "granule",
+           slabFullBlock: "Pine Grass Block",
+           rootMetaDesc: "Pine Grass Slab|meta|rot1|bot"
+         }),
+         "Pine Grass": {
```

#### 1169. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L6059` → after: `L8689`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR8689) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L8689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L8689) · [Before (L6059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L6059)

```diff
-             translationKey: "item:grassSnapper"
+             translationKey: "item:pineGrass"
```

#### 1170. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L6061-L6065` → after: `L8691-L8701`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR8691) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L8691-L8701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L8691-L8701) · [Before (L6061-L6065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L6061-L6065)

```diff
-           type: "Item",
-           textureInfo: "grass_snapper",
-           weight: 1,
-           heldItemScale: 1.5,
-           stackable: !0
+           ttb: 1,
+           textureInfo: "pine_grass",
+           model: "CentreCross",
+           solid: !1,
+           drops: null,
+           harvestType: "cuttable",
+           specialToolDrop: {
+             tool: "Shears",
+             drops: "Pine Grass"
+           },
+           canBePlacedOver: !0
```

#### 1171. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L6067` → after: `L8703`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR8703) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L8703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L8703) · [Before (L6067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L6067)

```diff
-         "Jungle Spinefish": {
+         "Pine Fern": {
```

#### 1172. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L6069` → after: `L8705-L8715`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR8705) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L8705-L8715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L8705-L8715) · [Before (L6069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L6069)

```diff
-             translationKey: "item:jungleSpinefish"
+             translationKey: "item:pineFern"
+           },
+           ttb: 1,
+           textureInfo: "pine_fern",
+           model: "CentreCross",
+           solid: !1,
+           drops: null,
+           harvestType: "cuttable",
+           specialToolDrop: {
+             tool: "Shears",
+             drops: "Pine Fern"
```

#### 1173. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L6071-L6075` → after: `L8717`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR8717) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L8717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L8717) · [Before (L6071-L6075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L6071-L6075)

```diff
-           type: "Item",
-           textureInfo: "jungle_spinefish",
-           weight: 1,
-           heldItemScale: 1.5,
-           stackable: !0
+           canBePlacedOver: !0
```

#### 1174. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L6077` → after: `L8719`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR8719) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L8719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L8719) · [Before (L6077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L6077)

```diff
-         "Mangler Catfish": {
+         "Fallen Pine Cone": {
```

#### 1175. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L6079` → after: `L8721`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR8721) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L8721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L8721) · [Before (L6079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L6079)

```diff
-             translationKey: "item:manglerCatfish"
+             translationKey: "item:fallenPineCone"
```

#### 1176. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L6081-L6085` → after: `L8723-L8727`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR8723) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L8723-L8727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L8723-L8727) · [Before (L6081-L6085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L6081-L6085)

```diff
-           type: "Item",
-           textureInfo: "mangler_catfish",
-           weight: 1,
-           heldItemScale: 1.5,
-           stackable: !0
+           ttb: 1,
+           textureInfo: "fallen_pine_cone",
+           model: "CentreCross",
+           solid: !1,
+           harvestType: "cuttable"
```

#### 1177. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L6087` → after: `L8729`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR8729) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L8729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L8729) · [Before (L6087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L6087)

```diff
-         "Mossback Arapaima": {
+         "Pine Cone Block": {
```

#### 1178. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L6089` → after: `L8731`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR8731) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L8731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L8731) · [Before (L6089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L6089)

```diff
-             translationKey: "item:mossbackArapaima"
+             translationKey: "item:pineConeBlock"
```

#### 1179. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L6091-L6095` → after: `L8733-L8736`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR8733) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L8733-L8736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L8733-L8736) · [Before (L6091-L6095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L6091-L6095)

```diff
-           type: "Item",
-           textureInfo: "mossback_arapaima",
-           weight: 1,
-           heldItemScale: 1.5,
-           stackable: !0
+           ttb: 600,
+           textureInfo: ["pine_cone_block_side", "pine_cone_block_top"],
+           texturePerSide: [0, 0, 1, 1, 0, 0],
+           harvestType: "wood"
```

#### 1180. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L6097` → after: `L8738-L8742`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR8738) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L8738-L8742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L8738-L8742) · [Before (L6097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L6097)

```diff
-         "Sandbelly Piranha": {
+         ...(0, bU.kb)("Wolf"),
+         ...(0, bU.kb)("Bear"),
+         ...(0, bU.kb)("Deer"),
+         ...(0, bU.kb)("Stag"),
+         ...(0, bU.Hb)("Bone Antlers", {
```

#### 1181. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L6099` → after: `L8744`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR8744) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L8744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L8744) · [Before (L6099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L6099)

```diff
-             translationKey: "item:sandbellyPiranha"
+             translationKey: "item:boneAntlers"
```

#### 1182. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L6107` → after: `L8747`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR8747) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L8747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L8747) · [Before (L6107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L6107)

```diff
-             translationKey: "item:sandbellyPiranhaDescription"
+             translationKey: "item:antlersDescription"
```

#### 1183. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L6109-L6116` → after: `L8749-L8759`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR8749) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L8749-L8759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L8749-L8759) · [Before (L6109-L6116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L6109-L6116)

```diff
-           chargeStages: 1,
-           eatable: !0,
-           chargeSound: "eat1",
-           chargeTime: 750,
-           eatHealAmt: 10,
-           rootMetaDesc: "Sandbelly Piranha|meta|charging1"
-         },
-         "Shadeback Ray": {
+           ttb: 1500,
+           itemTexture: "bone_antlers_icon",
+           model: "rotatableOffset",
+           harvestType: "rock",
+           rootMetaDesc: "Bone Antlers|meta|rot1",
+           solid: !1,
+           blockModel: "bone_antlers_model",
+           modelScale: 10,
+           particlesIgnoreBlack: !0
+         }),
+         ...(0, bU.Hb)("Gold Antlers", {
```

#### 1184. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L6118` → after: `L8761`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR8761) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L8761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L8761) · [Before (L6118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L6118)

```diff
-             translationKey: "item:shadebackRay"
+             translationKey: "item:goldAntlers"
```

#### 1185. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L6120-L6126` → after: `L8763-L8778`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR8763) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L8763-L8778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L8763-L8778) · [Before (L6120-L6126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L6120-L6126)

```diff
-           type: "Item",
-           textureInfo: "shadeback_ray",
-           weight: 2,
-           heldItemScale: 1,
-           stackable: !0
-         },
-         "Mudbelly Tilapia": {
+           description: {
+             translationKey: "item:antlersDescription"
+           },
+           ttb: 1500,
+           itemTexture: "gold_antlers_icon",
+           model: "rotatableOffset",
+           harvestType: "rock",
+           rootMetaDesc: "Gold Antlers|meta|rot1",
+           solid: !1,
+           blockModel: "gold_antlers_model",
+           modelScale: 10,
+           particlesIgnoreBlack: !0,
+           mx: [7, 7, 2]
+         }),
+         ...(0, bU.kb)("Gold Watermelon Stag"),
+         ...(0, bU.Hb)("Salvaging Table", {
```

#### 1186. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L6128` → after: `L8780-L8792`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR8780) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L8780-L8792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L8780-L8792) · [Before (L6128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L6128)

```diff
-             translationKey: "item:mudbellyTilapia"
+             translationKey: "item:salvagingTable"
+           },
+           ttb: 1200,
+           harvestType: "wood",
+           rootMetaDesc: "Salvaging Table|meta|rot1",
+           description: {
+             translationKey: "item:salvagingTableDescription"
+           },
+           ...PU("Salvaging Table", "salvaging_table")
+         }),
+         Chalk: {
+           displayName: {
+             translationKey: "item:chalk"
```

#### 1187. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L6136` → after: `L8795`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR8795) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L8795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L8795) · [Before (L6136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L6136)

```diff
-             translationKey: "item:mudbellyTilapiaDescription"
+             translationKey: "item:chalkDescription"
```

#### 1188. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L6138-L6143` → after: `L8797-L8799`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR8797) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L8797-L8799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L8797-L8799) · [Before (L6138-L6143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L6138-L6143)

```diff
-           chargeStages: 1,
-           eatable: !0,
-           chargeSound: "eat1",
-           chargeTime: 750,
-           eatHealAmt: 30,
-           rootMetaDesc: "Mudbelly Tilapia|meta|charging1"
+           ttb: 850,
+           textureInfo: "chalk",
+           harvestType: "rock"
```

#### 1189. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L6145` → after: `L8801-L8867`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR8801) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L8801-L8867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L8801-L8867) · [Before (L6145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L6145)

```diff
-         "Mireback Carp": {
+         ...(0, bU.I)((UU => `${UU} Chalk`), {
+           displayName: UU => ({
+             translationKey: "item:colouredChalk",
+             params: {
+               colour: `$t(colour:${(0,WU.Fe)(UU)})`
+             }
+           }),
+           description: UU => ({
+             translationKey: "item:colouredChalkDescription",
+             params: {
+               colour: `$t(colour:${(0,WU.Fe)(UU)})`
+             }
+           }),
+           ttb: 850,
+           textureInfo: UU => `chalk_${(0,WU.Fe)(UU)}`,
+           harvestType: "rock"
+ ... (51 more added lines; see GitHub link above)
```

#### 1190. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L6147` → after: `L8869`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR8869) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L8869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L8869) · [Before (L6147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L6147)

```diff
-             translationKey: "item:mirebackCarp"
+             translationKey: "item:jungleGrassBlock"
```

#### 1191. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L6149-L6153` → after: `L8871-L8878`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR8871) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L8871-L8878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L8871-L8878) · [Before (L6149-L6153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L6149-L6153)

```diff
-           type: "Item",
-           textureInfo: "mireback_carp",
-           weight: 1,
-           heldItemScale: 1.5,
-           stackable: !0
+           ttb: 720,
+           textureInfo: ["jungle_grass_block_side", "jungle_grass_block", "dirt"],
+           texturePerSide: [0, 0, 1, 2, 0, 0],
+           harvestType: "granule",
+           soundType: {
+             break: "grass",
+             place: "grass"
+           }
```

#### 1192. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L6155` → after: `L8880`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR8880) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L8880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L8880) · [Before (L6155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L6155)

```diff
-         "Rotslab Eel": {
+         ...(0, bU.Nb)("Jungle Grass Slab", {
```

#### 1193. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L6157` → after: `L8882`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR8882) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L8882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L8882) · [Before (L6157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L6157)

```diff
-             translationKey: "item:rotslabEel"
+             translationKey: "item:jungleGrassSlab"
```

#### 1194. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L6159-L6163` → after: `L8884-L8923`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR8884) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L8884-L8923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L8884-L8923) · [Before (L6159-L6163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L6159-L6163)

```diff
-           type: "Item",
-           textureInfo: "rotslab_eel",
-           weight: 1,
-           heldItemScale: 1,
-           stackable: !0
+           ttb: 1200,
+           textureInfo: ["slab_jungle_grass_top_side", "jungle_grass_block"],
+           texturePerSide: [0, 0, 1, 1, 0, 0],
+           model: "Slab",
+           harvestType: "granule",
+           slabFullBlock: "Jungle Grass Block",
+           rootMetaDesc: "Jungle Grass Slab|meta|rot1|bot"
+         }),
+         "Jungle Tall Grass": {
+           displayName: {
+             translationKey: "item:jungleTallGrass"
+           },
+           ttb: 1,
+           textureInfo: "jungle_tall_grass_bottom",
+           model: "CentreCross",
+           heldItemScale: .5,
+ ... (24 more added lines; see GitHub link above)
```

#### 1195. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L6165` → after: `L8925`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR8925) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L8925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L8925) · [Before (L6165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L6165)

```diff
-         "Aether Minnow": {
+         Catnip: {
```

#### 1196. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L6167` → after: `L8927`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR8927) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L8927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L8927) · [Before (L6167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L6167)

```diff
-             translationKey: "item:aetherMinnow"
+             translationKey: "item:catnip"
```

#### 1197. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L6169-L6171` → after: `L8929-L8931`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR8929) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L8929-L8931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L8929-L8931) · [Before (L6169-L6171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L6169-L6171)

```diff
-           type: "Item",
-           textureInfo: "aether_minnow",
-           weight: 1,
+           ttb: 1,
+           textureInfo: "catnip",
+           model: "CentreCross",
```

#### 1198. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L6173` → after: `L8933-L8940`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR8933) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L8933-L8940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L8933-L8940) · [Before (L6173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L6173)

```diff
-           stackable: !0
+           solid: !1,
+           drops: null,
+           harvestType: "cuttable",
+           specialToolDrop: {
+             tool: "Shears",
+             drops: "Catnip"
+           },
+           canBePlacedOver: !0
```

#### 1199. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L6175` → after: `L8942`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR8942) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L8942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L8942) · [Before (L6175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L6175)

```diff
-         "Murkborne Ray": {
+         "Mango Log": {
```

#### 1200. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L6177` → after: `L8944`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR8944) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L8944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L8944) · [Before (L6177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L6177)

```diff
-             translationKey: "item:murkborneRay"
+             translationKey: "item:mangoLog"
```

#### 1201. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L6179-L6183` → after: `L8946-L8948`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR8946) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L8946-L8948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L8946-L8948) · [Before (L6179-L6183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L6179-L6183)

```diff
-           type: "Item",
-           textureInfo: "murkborne_ray",
-           weight: 1,
-           heldItemScale: 2,
-           stackable: !0
+           ttb: 2400,
+           textureInfo: "log_mango",
+           harvestType: "wood"
```

#### 1202. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L6185` → after: `L8950`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR8950) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L8950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L8950) · [Before (L6185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L6185)

```diff
-         "Eldertide Leviathan": {
+         "Barkless Mango Log": {
```

#### 1203. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L6187` → after: `L8952`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR8952) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L8952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L8952) · [Before (L6187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L6187)

```diff
-             translationKey: "item:eldertideLeviathan"
+             translationKey: "item:barklessMangoLog"
```

#### 1204. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L6189-L6193` → after: `L8954-L8962`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR8954) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L8954-L8962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L8954-L8962) · [Before (L6189-L6193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L6189-L6193)

```diff
-           type: "Item",
-           textureInfo: "eldertide_leviathan",
-           weight: 1,
-           heldItemScale: 3,
-           stackable: !0
+           ttb: 2e3,
+           textureInfo: "stripped_mango_log",
+           harvestType: "wood"
+         },
+         "Barkless Mango Log|TreeBase|Mango": {
+           ttb: 2e3,
+           textureInfo: "stripped_mango_log",
+           harvestType: "wood",
+           drops: "Barkless Mango Log"
```

#### 1205. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L6195` → after: `L8964`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR8964) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L8964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L8964) · [Before (L6195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L6195)

```diff
-         Oarfish: {
+         "Mango Wood Planks": {
```

#### 1206. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L6197` → after: `L8966`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR8966) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L8966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L8966) · [Before (L6197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L6197)

```diff
-             translationKey: "item:oarfish"
+             translationKey: "item:mangoWoodPlanks"
```

#### 1207. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L6199-L6203` → after: `L8968-L8970`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR8968) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L8968-L8970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L8968-L8970) · [Before (L6199-L6203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L6199-L6203)

```diff
-           type: "Item",
-           textureInfo: "oarfish",
-           weight: 1,
-           heldItemScale: 2,
-           stackable: !0
+           ttb: 1800,
+           textureInfo: "planks_mango",
+           harvestType: "wood"
```

#### 1208. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L6205` → after: `L8972`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR8972) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L8972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L8972) · [Before (L6205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L6205)

```diff
-         "Alpha Moon Strongfish": {
+         "Mango Leaves": {
```

#### 1209. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L6207` → after: `L8974`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR8974) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L8974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L8974) · [Before (L6207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L6207)

```diff
-             translationKey: "item:alphaMoonStrongfish"
+             translationKey: "item:mangoLeaves"
```

#### 1210. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L6209-L6213` → after: `L8976-L8978`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR8976) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L8976-L8978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L8976-L8978) · [Before (L6209-L6213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L6209-L6213)

```diff
-           type: "Item",
-           textureInfo: "alpha_moon_strongfish",
-           weight: 1,
-           heldItemScale: 1,
-           stackable: !0
+           ttb: 350,
+           textureInfo: "leaves_mango",
+           harvestType: "cuttable"
```

#### 1211. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L6215` → after: `L8980`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR8980) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L8980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L8980) · [Before (L6215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L6215)

```diff
-         "Bamboo Catfish": {
+         "Mango Door": {
```

#### 1212. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L6217` → after: `L8982`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR8982) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L8982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L8982) · [Before (L6217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L6217)

```diff
-             translationKey: "item:bambooCatfish"
+             translationKey: "item:mangoDoor"
```

#### 1213. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L6219-L6223` → after: `L8984-L8998`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR8984) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L8984-L8998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L8984-L8998) · [Before (L6219-L6223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L6219-L6223)

```diff
-           type: "Item",
-           textureInfo: "bamboo_catfish",
-           weight: 1,
-           heldItemScale: 1,
-           stackable: !0
+           ttb: 3600,
+           itemTexture: "mango_door",
+           model: "door",
+           harvestType: "wood",
+           rootMetaDesc: "Mango Door|meta|rot1|closed",
+           particlesIgnoreBlack: !0,
+           blockModel: "Mango Door"
+         },
+         "Mango Door|meta|rot1|open": {
+           ttb: 3600,
+           harvestType: "wood"
+         },
+         "Mango Door|meta|rot2|closed": {
+           ttb: 3600,
+           harvestType: "wood"
```

#### 1214. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L6225` → after: `L9000-L9145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR9000) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L9000-L9145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L9000-L9145) · [Before (L6225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L6225)

```diff
-         "Blackwater Bream": {
+         "Mango Door|meta|rot2|open": {
+           ttb: 3600,
+           harvestType: "wood"
+         },
+         "Mango Door|meta|rot3|closed": {
+           ttb: 3600,
+           harvestType: "wood"
+         },
+         "Mango Door|meta|rot3|open": {
+           ttb: 3600,
+           harvestType: "wood"
+         },
+         "Mango Door|meta|rot4|closed": {
+           ttb: 3600,
+           harvestType: "wood"
+         },
+ ... (130 more added lines; see GitHub link above)
```

#### 1215. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L6227` → after: `L9147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR9147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L9147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L9147) · [Before (L6227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L6227)

```diff
-             translationKey: "item:blackwaterBream"
+             translationKey: "item:mangoLadder"
```

#### 1216. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L6229-L6231` → after: `L9149-L9156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR9149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L9149-L9156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L9149-L9156) · [Before (L6229-L6231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L6229-L6231)

```diff
-           type: "Item",
-           textureInfo: "blackwater_bream",
-           weight: 1,
+           ttb: 1e3,
+           itemTexture: "ladder_mango",
+           model: "rotatableOffset",
+           harvestType: "wood",
+           rootMetaDesc: "Mango Ladder|meta|rot1",
+           modelScale: 1,
+           solid: !1,
+           blockModel: "Mango Ladder",
```

#### 1217. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L6233-L6235` → after: `L9158-L9160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR9158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L9158-L9160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L9158-L9160) · [Before (L6233-L6235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L6233-L6235)

```diff
-           stackable: !0
-         },
-         "Blackwater Leviathan": {
+           blockModelItem: !0
+         }),
+         "Mango Block": {
```

#### 1218. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L6237` → after: `L9162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR9162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L9162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L9162) · [Before (L6237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L6237)

```diff
-             translationKey: "item:blackwaterLeviathan"
+             translationKey: "item:mangoBlock"
```

#### 1219. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L6239-L6243` → after: `L9164-L9167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR9164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L9164-L9167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L9164-L9167) · [Before (L6239-L6243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L6239-L6243)

```diff
-           type: "Item",
-           textureInfo: "blackwater_leviathan",
-           weight: 1,
-           heldItemScale: 5,
-           stackable: !0
+           ttb: 600,
+           textureInfo: ["mango_block_side", "mango_block_top", "mango_block_bottom"],
+           texturePerSide: [0, 0, 1, 2, 0, 0],
+           harvestType: "wood"
```

#### 1220. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L6245` → after: `L9169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR9169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L9169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L9169) · [Before (L6245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L6245)

```diff
-         "Boned Sturgeon": {
+         "Banana Block": {
```

#### 1221. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L6247` → after: `L9171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR9171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L9171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L9171) · [Before (L6247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L6247)

```diff
-             translationKey: "item:bonedSturgeon"
+             translationKey: "item:bananaBlock"
```

#### 1222. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L6249-L6253` → after: `L9173-L9176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR9173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L9173-L9176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L9173-L9176) · [Before (L6249-L6253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L6249-L6253)

```diff
-           type: "Item",
-           textureInfo: "boned_sturgeon",
-           weight: 1,
-           heldItemScale: 1,
-           stackable: !0
+           ttb: 1200,
+           textureInfo: ["banana_block_side", "banana_block_top"],
+           texturePerSide: [0, 0, 1, 1, 0, 0],
+           harvestType: "wood"
```

#### 1223. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L6255` → after: `L9178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR9178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L9178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L9178) · [Before (L6255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L6255)

```diff
-         "Bull Shark": {
+         "Banana Seeds": {
```

#### 1224. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L6257` → after: `L9180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR9180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L9180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L9180) · [Before (L6257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L6257)

```diff
-             translationKey: "item:bullShark"
+             translationKey: "item:bananaSeeds"
```

#### 1225. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L6259-L6263` → after: `L9182-L9190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR9182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L9182-L9190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L9182-L9190) · [Before (L6259-L6263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L6259-L6263)

```diff
-           type: "Item",
-           textureInfo: "bull_shark",
-           weight: 1,
-           heldItemScale: 2,
-           stackable: !0
+           ttb: 400,
+           textureInfo: "banana_stem",
+           model: "CentreCross",
+           solid: !1,
+           harvestType: "cuttable",
+           itemTexture: "banana_seeds",
+           description: {
+             translationKey: "item:bananaSeedsDescription"
+           }
```

#### 1226. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L6265` → after: `L9192-L9222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR9192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L9192-L9222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L9192-L9222) · [Before (L6265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L6265)

```diff
-         "Channel Sawfish": {
+         "Banana Seeds|Growing": {
+           ttb: 400,
+           textureInfo: "banana_stem",
+           model: "CentreCross",
+           solid: !1,
+           harvestType: "cuttable",
+           drops: "Banana Seeds"
+         },
+         ...(0, bU.Hb)("Attached Banana Stem", {
+           displayName: {
+             translationKey: "item:attachedBananaStem"
+           },
+           ttb: 400,
+           textureInfo: ["attached_banana_stem_wrapper", "attached_banana_stem"],
+           model: "CustomPlanes|rotatable",
+           solid: !1,
+ ... (15 more added lines; see GitHub link above)
```

#### 1227. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L6267` → after: `L9224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR9224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L9224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L9224) · [Before (L6267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L6267)

```diff
-             translationKey: "item:channelSawfish"
+             translationKey: "item:danglingRope"
```

#### 1228. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L6269-L6273` → after: `L9226-L9242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR9226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L9226-L9242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L9226-L9242) · [Before (L6269-L6273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L6269-L6273)

```diff
-           type: "Item",
-           textureInfo: "channel_sawfish",
-           weight: 1,
-           heldItemScale: 1,
-           stackable: !0
+           ttb: 225,
+           itemTexture: "dangling_rope",
+           model: "CustomModel",
+           harvestType: "cuttable",
+           solid: !1,
+           blockModel: "Dangling Rope",
+           modelScale: 10,
+           customModelInfo: {
+             yOffset: -.4375,
+             backFaceCulling: !0
+           },
+           description: {
+             translationKey: "item:ceilingClimbableDescription"
+           },
+           climbableInside: {
+             upForceScalar: .95
+ ... (1 more added lines; see GitHub link above)
```

#### 1229. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L6275` → after: `L9244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR9244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L9244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L9244) · [Before (L6275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L6275)

```diff
-         "Coastal Mullet": {
+         "Dangling Vine": {
```

#### 1230. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L6277` → after: `L9246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR9246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L9246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L9246) · [Before (L6277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L6277)

```diff
-             translationKey: "item:coastalMullet"
+             translationKey: "item:danglingVine"
```

#### 1231. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L6279-L6283` → after: `L9248-L9264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR9248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L9248-L9264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L9248-L9264) · [Before (L6279-L6283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L6279-L6283)

```diff
-           type: "Item",
-           textureInfo: "coastal_mullet",
-           weight: 1,
-           heldItemScale: 1,
-           stackable: !0
+           ttb: 225,
+           itemTexture: "dangling_vine",
+           model: "CustomModel",
+           harvestType: "cuttable",
+           solid: !1,
+           blockModel: "Dangling Vine",
+           modelScale: 10,
+           customModelInfo: {
+             yOffset: -.4375,
+             backFaceCulling: !0
+           },
+           description: {
+             translationKey: "item:ceilingClimbableDescription"
+           },
+           climbableInside: {
+             upForceScalar: .95
+ ... (1 more added lines; see GitHub link above)
```

#### 1232. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L6285` → after: `L9266-L9268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR9266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L9266-L9268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L9266-L9268) · [Before (L6285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L6285)

```diff
-         Coelacanth: {
+         ...(0, bU.kb)("Gorilla"),
+         ...(0, bU.kb)("Wildcat"),
+         "Fruity Maple Leaves": {
```

#### 1233. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L6287` → after: `L9270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR9270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L9270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L9270) · [Before (L6287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L6287)

```diff
-             translationKey: "item:coelacanth"
+             translationKey: "item:fruityMapleLeaves"
```

#### 1234. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L6289-L6293` → after: `L9272-L9279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR9272) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L9272-L9279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L9272-L9279) · [Before (L6289-L6293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L6289-L6293)

```diff
-           type: "Item",
-           textureInfo: "coelacanth",
-           weight: 1,
-           heldItemScale: 4,
-           stackable: !0
+           ttb: 350,
+           textureInfo: "leaves_maple_fruity",
+           harvestType: "cuttable",
+           drops: null,
+           specialToolDrop: {
+             tool: "Shears",
+             drops: "Fruity Maple Leaves"
+           }
```

#### 1235. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L6295` → after: `L9281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR9281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L9281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L9281) · [Before (L6295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L6295)

```diff
-         "Driftwood Catfish": {
+         "Pine Cone Leaves": {
```

#### 1236. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L6297` → after: `L9283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR9283) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L9283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L9283) · [Before (L6297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L6297)

```diff
-             translationKey: "item:driftwoodCatfish"
+             translationKey: "item:pineConeLeaves"
```

#### 1237. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L6299-L6303` → after: `L9285-L9292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR9285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L9285-L9292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L9285-L9292) · [Before (L6299-L6303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L6299-L6303)

```diff
-           type: "Item",
-           textureInfo: "driftwood_catfish",
-           weight: 1,
-           heldItemScale: 1,
-           stackable: !0
+           ttb: 350,
+           textureInfo: "leaves_pine_cone",
+           harvestType: "cuttable",
+           drops: null,
+           specialToolDrop: {
+             tool: "Shears",
+             drops: "Pine Cone Leaves"
+           }
```

#### 1238. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L6305` → after: `L9294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR9294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L9294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L9294) · [Before (L6305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L6305)

```diff
-         "Eagle Ray": {
+         "Fruity Plum Leaves": {
```

#### 1239. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L6307` → after: `L9296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR9296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L9296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L9296) · [Before (L6307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L6307)

```diff
-             translationKey: "item:eagleRay"
+             translationKey: "item:fruityPlumLeaves"
```

#### 1240. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L6309-L6313` → after: `L9298-L9305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR9298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L9298-L9305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L9298-L9305) · [Before (L6309-L6313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L6309-L6313)

```diff
-           type: "Item",
-           textureInfo: "eagle_ray",
-           weight: 1,
-           heldItemScale: 1.5,
-           stackable: !0
+           ttb: 350,
+           textureInfo: "leaves_plum_fruity",
+           harvestType: "cuttable",
+           drops: null,
+           specialToolDrop: {
+             tool: "Shears",
+             drops: "Fruity Plum Leaves"
+           }
```

#### 1241. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L6315` → after: `L9307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR9307) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L9307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L9307) · [Before (L6315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L6315)

```diff
-         "Giant Grouper": {
+         "Fruity Palm Leaves": {
```

#### 1242. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L6317` → after: `L9309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR9309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L9309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L9309) · [Before (L6317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L6317)

```diff
-             translationKey: "item:giantGrouper"
+             translationKey: "item:fruityPalmLeaves"
```

#### 1243. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L6319-L6323` → after: `L9311-L9318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR9311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L9311-L9318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L9311-L9318) · [Before (L6319-L6323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L6319-L6323)

```diff
-           type: "Item",
-           textureInfo: "giant_grouper",
-           weight: 1,
-           heldItemScale: 1.25,
-           stackable: !0
+           ttb: 350,
+           textureInfo: "leaves_palm_fruity",
+           harvestType: "cuttable",
+           drops: null,
+           specialToolDrop: {
+             tool: "Shears",
+             drops: "Fruity Palm Leaves"
+           }
```

#### 1244. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L6325` → after: `L9320`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR9320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L9320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L9320) · [Before (L6325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L6325)

```diff
-         "Giant Moray": {
+         "Fruity Pear Leaves": {
```

#### 1245. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L6327` → after: `L9322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR9322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L9322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L9322) · [Before (L6327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L6327)

```diff
-             translationKey: "item:giantMoray"
+             translationKey: "item:fruityPearLeaves"
```

#### 1246. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L6329-L6333` → after: `L9324-L9331`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR9324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L9324-L9331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L9324-L9331) · [Before (L6329-L6333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L6329-L6333)

```diff
-           type: "Item",
-           textureInfo: "giant_moray",
-           weight: 1,
-           heldItemScale: 1.25,
-           stackable: !0
+           ttb: 350,
+           textureInfo: "leaves_pear_fruity",
+           harvestType: "cuttable",
+           drops: null,
+           specialToolDrop: {
+             tool: "Shears",
+             drops: "Fruity Pear Leaves"
+           }
```

#### 1247. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L6335` → after: `L9333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR9333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L9333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L9333) · [Before (L6335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L6335)

```diff
-         "Giant Stingray": {
+         "Fruity Cherry Leaves": {
```

#### 1248. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L6337` → after: `L9335`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR9335) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L9335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L9335) · [Before (L6337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L6337)

```diff
-             translationKey: "item:giantStingray"
+             translationKey: "item:fruityCherryLeaves"
```

#### 1249. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L6339-L6343` → after: `L9337-L9344`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR9337) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L9337-L9344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L9337-L9344) · [Before (L6339-L6343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L6339-L6343)

```diff
-           type: "Item",
-           textureInfo: "giant_stingray",
-           weight: 1,
-           heldItemScale: 2,
-           stackable: !0
+           ttb: 350,
+           textureInfo: "leaves_cherry_fruity",
+           harvestType: "cuttable",
+           drops: null,
+           specialToolDrop: {
+             tool: "Shears",
+             drops: "Fruity Cherry Leaves"
+           }
```

#### 1250. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L6345-L6348` → after: `L9346`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR9346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L9346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L9346) · [Before (L6345-L6348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L6345-L6348)

```diff
-         "Golden Mahseer": {
-           description: {
-             translationKey: "item:goldenMahseerDescription"
-           },
+         "Fruity Mango Leaves": {
```

#### 1251. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L6350` → after: `L9348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR9348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L9348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L9348) · [Before (L6350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L6350)

```diff
-             translationKey: "item:goldenMahseer"
+             translationKey: "item:fruityMangoLeaves"
```

#### 1252. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L6352-L6356` → after: `L9350-L9357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR9350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L9350-L9357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L9350-L9357) · [Before (L6352-L6356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L6352-L6356)

```diff
-           type: "Item",
-           textureInfo: "golden_mahseer",
-           weight: 1,
-           heldItemScale: 1.5,
-           stackable: !0
+           ttb: 350,
+           textureInfo: "leaves_mango_fruity",
+           harvestType: "cuttable",
+           drops: null,
+           specialToolDrop: {
+             tool: "Shears",
+             drops: "Fruity Mango Leaves"
+           }
```

#### 1253. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L6358` → after: `L9359-L9361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR9359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L9359-L9361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L9359-L9361) · [Before (L6358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L6358)

```diff
-         "Greenfin Loach": {
+         ...(0, bU.kb)("Draugr Huntress"),
+         ...(0, bU.kb)("Magma Golem"),
+         "Black Portal": {
```

#### 1254. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L6360` → after: `L9363`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR9363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L9363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L9363) · [Before (L6360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L6360)

```diff
-             translationKey: "item:greenfinLoach"
+             translationKey: "item:blackPortal"
```

#### 1255. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L6362-L6366` → after: `L9365-L9373`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR9365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L9365-L9373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L9365-L9373) · [Before (L6362-L6366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L6362-L6366)

```diff
-           type: "Item",
-           textureInfo: "greenfin_loach",
-           weight: 1,
-           heldItemScale: 1,
-           stackable: !0
+           textureInfo: {
+             animTextures: ["black_portal0", "black_portal1", "black_portal2", "black_portal3"],
+             animationInterval: 500,
+             interpolateFrames: !1
+           },
+           drops: null,
+           harvestType: "rock",
+           solid: !0,
+           mx: (0, bU.yb)("Black")
```

#### 1256. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L6368` → after: `L9375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR9375) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L9375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L9375) · [Before (L6368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L6368)

```diff
-         "Mangrove Herring": {
+         "Blue Portal": {
```

#### 1257. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L6370` → after: `L9377`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR9377) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L9377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L9377) · [Before (L6370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L6370)

```diff
-             translationKey: "item:mangroveHerring"
+             translationKey: "item:bluePortal"
```

#### 1258. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L6372-L6376` → after: `L9379-L9387`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR9379) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L9379-L9387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L9379-L9387) · [Before (L6372-L6376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L6372-L6376)

```diff
-           type: "Item",
-           textureInfo: "mangrove_herring",
-           weight: 1,
-           heldItemScale: 1,
-           stackable: !0
+           textureInfo: {
+             animTextures: ["blue_portal0", "blue_portal1", "blue_portal2", "blue_portal3"],
+             animationInterval: 500,
+             interpolateFrames: !1
+           },
+           drops: null,
+           harvestType: "rock",
+           solid: !0,
+           mx: (0, bU.yb)("Blue")
```

#### 1259. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L6378` → after: `L9389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR9389) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L9389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L9389) · [Before (L6378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L6378)

```diff
-         "Moonlit Boomerang Fish": {
+         "Brown Portal": {
```

#### 1260. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L6380` → after: `L9391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR9391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L9391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L9391) · [Before (L6380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L6380)

```diff
-             translationKey: "item:moonlitBoomerangFish"
+             translationKey: "item:brownPortal"
```

#### 1261. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L6382-L6386` → after: `L9393-L9401`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR9393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L9393-L9401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L9393-L9401) · [Before (L6382-L6386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L6382-L6386)

```diff
-           type: "Item",
-           textureInfo: "moonlit_boomerang_fish",
-           weight: 1,
-           heldItemScale: 1,
-           stackable: !0
+           textureInfo: {
+             animTextures: ["brown_portal0", "brown_portal1", "brown_portal2", "brown_portal3"],
+             animationInterval: 500,
+             interpolateFrames: !1
+           },
+           drops: null,
+           harvestType: "rock",
+           solid: !0,
+           mx: (0, bU.yb)("Brown")
```

#### 1262. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L6388` → after: `L9403`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR9403) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L9403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L9403) · [Before (L6388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L6388)

```diff
-         "Moonstone Pupfish": {
+         "Cyan Portal": {
```

#### 1263. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L6390` → after: `L9405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR9405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L9405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L9405) · [Before (L6390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L6390)

```diff
-             translationKey: "item:moonstonePupfish"
+             translationKey: "item:cyanPortal"
```

#### 1264. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L6392-L6398` → after: `L9407-L9410`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR9407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L9407-L9410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L9407-L9410) · [Before (L6392-L6398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L6392-L6398)

```diff
-           type: "Chargeable",
-           textureInfo: "moonstone_pupfish",
-           weight: 1,
-           heldItemScale: .75,
-           stackable: !0,
-           description: {
-             translationKey: "item:moonstonePupfishDescription"
+           textureInfo: {
+             animTextures: ["cyan_portal0", "cyan_portal1", "cyan_portal2", "cyan_portal3"],
+             animationInterval: 500,
+             interpolateFrames: !1
```

#### 1265. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L6400-L6405` → after: `L9412-L9415`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR9412) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L9412-L9415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L9412-L9415) · [Before (L6400-L6405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L6400-L6405)

```diff
-           chargeStages: 1,
-           eatable: !0,
-           chargeSound: "eat1",
-           chargeTime: 750,
-           eatHealAmt: 10,
-           rootMetaDesc: "Moonstone Pupfish|meta|charging1"
+           drops: null,
+           harvestType: "rock",
+           solid: !0,
+           mx: (0, bU.yb)("Cyan")
```

#### 1266. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L6407` → after: `L9417`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR9417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L9417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L9417) · [Before (L6407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L6407)

```diff
-         "Mudline Perch": {
+         "Gray Portal": {
```

#### 1267. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L6409` → after: `L9419`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR9419) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L9419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L9419) · [Before (L6409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L6409)

```diff
-             translationKey: "item:mudlinePerch"
+             translationKey: "item:grayPortal"
```

#### 1268. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L6411-L6415` → after: `L9421-L9429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR9421) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L9421-L9429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L9421-L9429) · [Before (L6411-L6415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L6411-L6415)

```diff
-           type: "Item",
-           textureInfo: "mudline_perch",
-           weight: 1,
-           heldItemScale: 1,
-           stackable: !0
+           textureInfo: {
+             animTextures: ["gray_portal0", "gray_portal1", "gray_portal2", "gray_portal3"],
+             animationInterval: 500,
+             interpolateFrames: !1
+           },
+           drops: null,
+           harvestType: "rock",
+           solid: !0,
+           mx: (0, bU.yb)("Gray")
```

#### 1269. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L6417` → after: `L9431`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR9431) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L9431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L9431) · [Before (L6417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L6417)

```diff
-         "Murk Stingray": {
+         "Green Portal": {
```

#### 1270. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L6419` → after: `L9433`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR9433) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L9433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L9433) · [Before (L6419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L6419)

```diff
-             translationKey: "item:murkStingray"
+             translationKey: "item:greenPortal"
```

#### 1271. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L6421-L6425` → after: `L9435-L9443`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR9435) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L9435-L9443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L9435-L9443) · [Before (L6421-L6425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L6421-L6425)

```diff
-           type: "Item",
-           textureInfo: "murk_stingray",
-           weight: 1,
-           heldItemScale: 1.5,
-           stackable: !0
+           textureInfo: {
+             animTextures: ["green_portal0", "green_portal1", "green_portal2", "green_portal3"],
+             animationInterval: 500,
+             interpolateFrames: !1
+           },
+           drops: null,
+           harvestType: "rock",
+           solid: !0,
+           mx: (0, bU.yb)("Green")
```

#### 1272. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L6427` → after: `L9445`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR9445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L9445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L9445) · [Before (L6427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L6427)

```diff
-         Needlefish: {
+         "Grey Portal": {
```

#### 1273. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L6429` → after: `L9447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR9447) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L9447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L9447) · [Before (L6429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L6429)

```diff
-             translationKey: "item:needlefish"
+             translationKey: "item:greyPortal"
```

#### 1274. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L6431-L6435` → after: `L9449-L9457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR9449) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L9449-L9457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L9449-L9457) · [Before (L6431-L6435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L6431-L6435)

```diff
-           type: "Item",
-           textureInfo: "needlefish",
-           weight: 1,
-           heldItemScale: 1,
-           stackable: !0
+           textureInfo: {
+             animTextures: ["grey_portal0", "grey_portal1", "grey_portal2", "grey_portal3"],
+             animationInterval: 500,
+             interpolateFrames: !1
+           },
+           drops: null,
+           harvestType: "rock",
+           solid: !0,
+           mx: (0, bU.yb)("Grey")
```

#### 1275. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L6437` → after: `L9459`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR9459) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L9459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L9459) · [Before (L6437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L6437)

```diff
-         "Nomai Moray": {
+         "Light Blue Portal": {
```

#### 1276. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L6439` → after: `L9461-L9466`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR9461) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L9461-L9466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L9461-L9466) · [Before (L6439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L6439)

```diff
-             translationKey: "item:nomaiMoray"
+             translationKey: "item:lightbluePortal"
+           },
+           textureInfo: {
+             animTextures: ["lightblue_portal0", "lightblue_portal1", "lightblue_portal2", "lightblue_portal3"],
+             animationInterval: 500,
+             interpolateFrames: !1
```

#### 1277. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L6441-L6445` → after: `L9468-L9471`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR9468) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L9468-L9471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L9468-L9471) · [Before (L6441-L6445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L6441-L6445)

```diff
-           type: "Item",
-           textureInfo: "nomai_moray",
-           weight: 1,
-           heldItemScale: 1.5,
-           stackable: !0
+           drops: null,
+           harvestType: "rock",
+           solid: !0,
+           mx: (0, bU.yb)("Light Blue")
```

#### 1278. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L6447` → after: `L9473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR9473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L9473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L9473) · [Before (L6447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L6447)

```diff
-         "Pearlescent Moonfish": {
+         "Light Gray Portal": {
```

#### 1279. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L6449` → after: `L9475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR9475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L9475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L9475) · [Before (L6449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L6449)

```diff
-             translationKey: "item:pearlescentMoonfish"
+             translationKey: "item:lightgrayPortal"
```

#### 1280. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L6451-L6455` → after: `L9477-L9485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR9477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L9477-L9485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L9477-L9485) · [Before (L6451-L6455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L6451-L6455)

```diff
-           type: "Item",
-           textureInfo: "pearlescent_moonfish",
-           weight: 1,
-           heldItemScale: .75,
-           stackable: !0
+           textureInfo: {
+             animTextures: ["lightgray_portal0", "lightgray_portal1", "lightgray_portal2", "lightgray_portal3"],
+             animationInterval: 500,
+             interpolateFrames: !1
+           },
+           drops: null,
+           harvestType: "rock",
+           solid: !0,
+           mx: (0, bU.yb)("Light Gray")
```

#### 1281. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L6457` → after: `L9487`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR9487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L9487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L9487) · [Before (L6457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L6457)

```diff
-         "Rainbow Guppy": {
+         "Lime Portal": {
```

#### 1282. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L6459` → after: `L9489`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR9489) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L9489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L9489) · [Before (L6459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L6459)

```diff
-             translationKey: "item:rainbowGuppy"
+             translationKey: "item:limePortal"
```

#### 1283. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L6461-L6465` → after: `L9491-L9499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR9491) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L9491-L9499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L9491-L9499) · [Before (L6461-L6465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L6461-L6465)

```diff
-           type: "Item",
-           textureInfo: "rainbow_guppy",
-           weight: 1,
-           heldItemScale: 1,
-           stackable: !0
+           textureInfo: {
+             animTextures: ["lime_portal0", "lime_portal1", "lime_portal2", "lime_portal3"],
+             animationInterval: 500,
+             interpolateFrames: !1
+           },
+           drops: null,
+           harvestType: "rock",
+           solid: !0,
+           mx: (0, bU.yb)("Lime")
```

#### 1284. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L6467` → after: `L9501`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR9501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L9501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L9501) · [Before (L6467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L6467)

```diff
-         "Red Snapper": {
+         "Magenta Portal": {
```

#### 1285. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L6469` → after: `L9503`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR9503) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L9503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L9503) · [Before (L6469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L6469)

```diff
-             translationKey: "item:redSnapper"
+             translationKey: "item:magentaPortal"
```

#### 1286. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L6471-L6475` → after: `L9505-L9513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR9505) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L9505-L9513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L9505-L9513) · [Before (L6471-L6475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L6471-L6475)

```diff
-           type: "Item",
-           textureInfo: "red_snapper",
-           weight: 1,
-           heldItemScale: 1,
-           stackable: !0
+           textureInfo: {
+             animTextures: ["magenta_portal0", "magenta_portal1", "magenta_portal2", "magenta_portal3"],
+             animationInterval: 500,
+             interpolateFrames: !1
+           },
+           drops: null,
+           harvestType: "rock",
+           solid: !0,
+           mx: (0, bU.yb)("Magenta")
```

#### 1287. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L6477` → after: `L9515`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR9515) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L9515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L9515) · [Before (L6477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L6477)

```diff
-         "Reedglass Minnow": {
+         "Orange Portal": {
```

#### 1288. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L6479` → after: `L9517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR9517) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L9517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L9517) · [Before (L6479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L6479)

```diff
-             translationKey: "item:reedglassMinnow"
+             translationKey: "item:orangePortal"
```

#### 1289. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L6481-L6485` → after: `L9519-L9527`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR9519) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L9519-L9527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L9519-L9527) · [Before (L6481-L6485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L6481-L6485)

```diff
-           type: "Item",
-           textureInfo: "reedglass_minnow",
-           weight: 1,
-           heldItemScale: 1,
-           stackable: !0
+           textureInfo: {
+             animTextures: ["orange_portal0", "orange_portal1", "orange_portal2", "orange_portal3"],
+             animationInterval: 500,
+             interpolateFrames: !1
+           },
+           drops: null,
+           harvestType: "rock",
+           solid: !0,
+           mx: (0, bU.yb)("Orange")
```

#### 1290. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L6487` → after: `L9529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR9529) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L9529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L9529) · [Before (L6487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L6487)

```diff
-         "Reef Sardine": {
+         "Pink Portal": {
```

#### 1291. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L6489` → after: `L9531`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR9531) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L9531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L9531) · [Before (L6489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L6489)

```diff
-             translationKey: "item:reefSardine"
+             translationKey: "item:pinkPortal"
```

#### 1292. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L6491-L6495` → after: `L9533-L9541`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR9533) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L9533-L9541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L9533-L9541) · [Before (L6491-L6495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L6491-L6495)

```diff
-           type: "Item",
-           textureInfo: "reef_sardine",
-           weight: 1,
-           heldItemScale: 1,
-           stackable: !0
+           textureInfo: {
+             animTextures: ["pink_portal0", "pink_portal1", "pink_portal2", "pink_portal3"],
+             animationInterval: 500,
+             interpolateFrames: !1
+           },
+           drops: null,
+           harvestType: "rock",
+           solid: !0,
+           mx: (0, bU.yb)("Pink")
```

#### 1293. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L6497` → after: `L9543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR9543) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L9543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L9543) · [Before (L6497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L6497)

```diff
-         "Root Perch": {
+         "Purple Portal": {
```

#### 1294. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L6499` → after: `L9545`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR9545) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L9545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L9545) · [Before (L6499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L6499)

```diff
-             translationKey: "item:rootPerch"
+             translationKey: "item:purplePortal"
```

#### 1295. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L6501-L6505` → after: `L9547-L9555`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR9547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L9547-L9555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L9547-L9555) · [Before (L6501-L6505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L6501-L6505)

```diff
-           type: "Item",
-           textureInfo: "root_perch",
-           weight: 1,
-           heldItemScale: 1,
-           stackable: !0
+           textureInfo: {
+             animTextures: ["purple_portal0", "purple_portal1", "purple_portal2", "purple_portal3"],
+             animationInterval: 500,
+             interpolateFrames: !1
+           },
+           drops: null,
+           harvestType: "rock",
+           solid: !0,
+           mx: (0, bU.yb)("Purple")
```

#### 1296. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L6507` → after: `L9557`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR9557) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L9557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L9557) · [Before (L6507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L6507)

```diff
-         "Rust Scad": {
+         "Red Portal": {
```

#### 1297. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L6509` → after: `L9559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR9559) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L9559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L9559) · [Before (L6509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L6509)

```diff
-             translationKey: "item:rustScad"
+             translationKey: "item:redPortal"
```

#### 1298. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L6511-L6515` → after: `L9561-L9569`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR9561) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L9561-L9569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L9561-L9569) · [Before (L6511-L6515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L6511-L6515)

```diff
-           type: "Item",
-           textureInfo: "rust_scad",
-           weight: 1,
-           heldItemScale: 1,
-           stackable: !0
+           textureInfo: {
+             animTextures: ["red_portal0", "red_portal1", "red_portal2", "red_portal3"],
+             animationInterval: 500,
+             interpolateFrames: !1
+           },
+           drops: null,
+           harvestType: "rock",
+           solid: !0,
+           mx: (0, bU.yb)("Red")
```

#### 1299. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L6517` → after: `L9571`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR9571) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L9571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L9571) · [Before (L6517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L6517)

```diff
-         Seahorse: {
+         "White Portal": {
```

#### 1300. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L6519` → after: `L9573`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR9573) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L9573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L9573) · [Before (L6519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L6519)

```diff
-             translationKey: "item:seahorse"
+             translationKey: "item:whitePortal"
```

#### 1301. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L6521-L6525` → after: `L9575-L9583`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR9575) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L9575-L9583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L9575-L9583) · [Before (L6521-L6525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L6521-L6525)

```diff
-           type: "Item",
-           textureInfo: "seahorse",
-           weight: 1,
-           heldItemScale: 1,
-           stackable: !0
+           textureInfo: {
+             animTextures: ["white_portal0", "white_portal1", "white_portal2", "white_portal3"],
+             animationInterval: 500,
+             interpolateFrames: !1
+           },
+           drops: null,
+           harvestType: "rock",
+           solid: !0,
+           mx: (0, bU.yb)("White")
```

#### 1302. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L6527` → after: `L9585`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR9585) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L9585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L9585) · [Before (L6527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L6527)

```diff
-         Snakehead: {
+         "Yellow Portal": {
```

#### 1303. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L6529` → after: `L9587`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR9587) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L9587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L9587) · [Before (L6529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L6529)

```diff
-             translationKey: "item:snakehead"
+             translationKey: "item:yellowPortal"
```

#### 1304. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L6531-L6535` → after: `L9589-L9597`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR9589) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L9589-L9597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L9589-L9597) · [Before (L6531-L6535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L6531-L6535)

```diff
-           type: "Item",
-           textureInfo: "snakehead",
-           weight: 1,
-           heldItemScale: 1,
-           stackable: !0
+           textureInfo: {
+             animTextures: ["yellow_portal0", "yellow_portal1", "yellow_portal2", "yellow_portal3"],
+             animationInterval: 500,
+             interpolateFrames: !1
+           },
+           drops: null,
+           harvestType: "rock",
+           solid: !0,
+           mx: (0, bU.yb)("Yellow")
```

#### 1305. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L6537` → after: `L9599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR9599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L9599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L9599) · [Before (L6537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L6537)

```diff
-         "Spined Stickleback": {
+         "Leather Block": {
```

#### 1306. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L6539` → after: `L9601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR9601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L9601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L9601) · [Before (L6539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L6539)

```diff
-             translationKey: "item:spinedStickleback"
+             translationKey: "item:leatherBlock"
```

#### 1307. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L6541-L6545` → after: `L9603-L9610`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR9603) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L9603-L9610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L9603-L9610) · [Before (L6541-L6545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L6541-L6545)

```diff
-           type: "Item",
-           textureInfo: "spined_stickleback",
-           weight: 1,
-           heldItemScale: 1,
-           stackable: !0
+           ttb: 960,
+           textureInfo: ["leather_block_side", "leather_block_top"],
+           texturePerSide: [0, 0, 1, 1, 0, 0],
+           harvestType: "cuttable",
+           soundType: {
+             break: "cloth",
+             place: "cloth"
+           }
```

#### 1308. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L6547` → after: `L9612-L9613`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR9612) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L9612-L9613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L9612-L9613) · [Before (L6547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L6547)

```diff
-         "Stone Grouper": {
+         ...(0, bU.kb)("Horse"),
+         "Tomato Plant": {
```

#### 1309. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L6549` → after: `L9615`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR9615) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L9615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L9615) · [Before (L6549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L6549)

```diff
-             translationKey: "item:stoneGrouper"
+             translationKey: "item:tomato"
```

#### 1310. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L6551-L6555` → after: `L9617-L9622`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR9617) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L9617-L9622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L9617-L9622) · [Before (L6551-L6555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L6551-L6555)

```diff
-           type: "Item",
-           textureInfo: "stone_grouper",
-           weight: 1,
-           heldItemScale: 1,
-           stackable: !0
+           ttb: 400,
+           textureInfo: "tomato_plant_stage0",
+           itemTexture: "tomato_plant_stage0",
+           model: "CentreCross",
+           solid: !1,
+           harvestType: "cuttable"
```

#### 1311. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L6557` → after: `L9624`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR9624) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L9624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L9624) · [Before (L6557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L6557)

```diff
-         "Sumpback Carp": {
+         ...(0, bU.ub)("Tomato Plant", {
```

#### 1312. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L6559` → after: `L9626`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR9626) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L9626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L9626) · [Before (L6559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L6559)

```diff
-             translationKey: "item:sumpbackCarp"
+             translationKey: "item:tomato"
```

#### 1313. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L6561-L6567` → after: `L9628-L9638`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR9628) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L9628-L9638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L9628-L9638) · [Before (L6561-L6567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L6561-L6567)

```diff
-           type: "Item",
-           textureInfo: "sumpback_carp",
-           weight: 1,
-           heldItemScale: 1,
-           stackable: !0
-         },
-         "Sunset Minnow": {
+           ttb: 400,
+           model: "CentreCross",
+           solid: !1,
+           harvestType: "cuttable",
+           drops: null
+         }, ["tomato_plant_stage1"], {
+           1: {
+             itemTexture: "tomato_plant_stage1"
+           }
+         }),
+         "Tomato Plant|FreshlyGrown": {
```

#### 1314. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L6569` → after: `L9640`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR9640) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L9640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L9640) · [Before (L6569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L6569)

```diff
-             translationKey: "item:sunsetMinnow"
+             translationKey: "item:tomato"
```

#### 1315. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L6571-L6575` → after: `L9642-L9648`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR9642) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L9642-L9648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L9642-L9648) · [Before (L6571-L6575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L6571-L6575)

```diff
-           type: "Item",
-           textureInfo: "sunset_minnow",
-           weight: 1,
-           heldItemScale: .5,
-           stackable: !0
+           ttb: 400,
+           textureInfo: "tomato_plant_stage2",
+           itemTexture: "tomato_plant_stage2",
+           model: "CentreCross",
+           solid: !1,
+           harvestType: "cuttable",
+           onMinedAura: 5
```

#### 1316. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L6577` → after: `L9650`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR9650) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L9650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L9650) · [Before (L6577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L6577)

```diff
-         Tarpon: {
+         "Tomato Plant|Top|FreshlyGrown": {
```

#### 1317. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L6579` → after: `L9652`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR9652) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L9652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L9652) · [Before (L6579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L6579)

```diff
-             translationKey: "item:tarpon"
+             translationKey: "item:tomato"
```

#### 1318. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L6581-L6585` → after: `L9654-L9660`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR9654) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L9654-L9660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L9654-L9660) · [Before (L6581-L6585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L6581-L6585)

```diff
-           type: "Item",
-           textureInfo: "tarpon",
-           weight: 1,
-           heldItemScale: 1,
-           stackable: !0
+           ttb: 400,
+           textureInfo: "tomato_plant_stage2_top",
+           itemTexture: "tomato_plant_stage2_top",
+           model: "CentreCross",
+           solid: !1,
+           harvestType: "cuttable",
+           onMinedAura: 5
```

#### 1319. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L6587` → after: `L9662`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR9662) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L9662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L9662) · [Before (L6587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L6587)

```diff
-         "Threadfin Bream": {
+         "Carrot Plant": {
```

#### 1320. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L6589` → after: `L9664`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR9664) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L9664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L9664) · [Before (L6589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L6589)

```diff
-             translationKey: "item:threadfinBream"
+             translationKey: "item:carrotSeeds"
```

#### 1321. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L6591-L6595` → after: `L9666-L9675`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR9666) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L9666-L9675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L9666-L9675) · [Before (L6591-L6595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L6591-L6595)

```diff
-           type: "Item",
-           textureInfo: "threadfin_bream",
-           weight: 1,
-           heldItemScale: 1,
-           stackable: !0
+           ttb: 400,
+           textureInfo: "carrot_plant_stage0",
+           itemTexture: "carrot_seeds",
+           model: "CentreCross",
+           solid: !1,
+           harvestType: "cuttable",
+           drops: "Carrot Seeds",
+           description: {
+             translationKey: "item:carrotSeedsDescription"
+           }
```

#### 1322. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L6597` → after: `L9677`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR9677) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L9677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L9677) · [Before (L6597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L6597)

```diff
-         "Tri-Pointed Needlefish": {
+         ...(0, bU.ub)("Carrot Plant", {
```

#### 1323. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L6599` → after: `L9679`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR9679) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L9679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L9679) · [Before (L6599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L6599)

```diff
-             translationKey: "item:triPointedNeedlefish"
+             translationKey: "item:carrotSeeds"
```

#### 1324. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L6601-L6607` → after: `L9681-L9691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR9681) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L9681-L9691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L9681-L9691) · [Before (L6601-L6607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L6601-L6607)

```diff
-           type: "Item",
-           textureInfo: "tri_pointed_needlefish",
-           weight: 1,
-           heldItemScale: 1,
-           stackable: !0
-         },
-         "Game Dev Fish": {
+           ttb: 400,
+           model: "CentreCross",
+           solid: !1,
+           harvestType: "cuttable",
+           itemTexture: "carrot_seeds",
+           drops: "Carrot Seeds",
+           description: {
+             translationKey: "item:carrotSeedsDescription"
+           }
+         }, ["carrot_plant_stage1"]),
+         "Carrot Plant|FreshlyGrown": {
```

#### 1325. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L6609` → after: `L9693-L9702`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR9693) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L9693-L9702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L9693-L9702) · [Before (L6609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L6609)

```diff
-             translationKey: "item:gameDevFish"
+             translationKey: "item:carrotSeeds"
+           },
+           ttb: 400,
+           textureInfo: "carrot_plant_stage2",
+           itemTexture: "carrot_seeds",
+           model: "CentreCross",
+           solid: !1,
+           harvestType: "cuttable",
+           description: {
+             translationKey: "item:carrotSeedsDescription"
```

#### 1326. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L6611-L6615` → after: `L9704`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR9704) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L9704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L9704) · [Before (L6611-L6615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L6611-L6615)

```diff
-           type: "Item",
-           textureInfo: "ellie_fish",
-           weight: 1,
-           heldItemScale: 1.75,
-           stackable: !0
+           onMinedAura: 5
```

#### 1327. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L6617` → after: `L9706`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR9706) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L9706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L9706) · [Before (L6617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L6617)

```diff
-         "Armoured Searobin": {
+         "Potato Plant": {
```

#### 1328. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L6619` → after: `L9708`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR9708) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L9708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L9708) · [Before (L6619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L6619)

```diff
-             translationKey: "item:armouredSearobin"
+             translationKey: "item:potatoSeeds"
```

#### 1329. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L6621-L6625` → after: `L9710-L9719`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR9710) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L9710-L9719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L9710-L9719) · [Before (L6621-L6625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L6621-L6625)

```diff
-           type: "Item",
-           textureInfo: "armoured_searobin",
-           weight: 1,
-           heldItemScale: 1,
-           stackable: !0
+           ttb: 400,
+           textureInfo: "potato_plant_stage0",
+           itemTexture: "potato_seeds",
+           model: "CentreCross",
+           solid: !1,
+           harvestType: "cuttable",
+           drops: "Potato Seeds",
+           description: {
+             translationKey: "item:potatoSeedsDescription"
+           }
```

#### 1330. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L6627` → after: `L9721`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR9721) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L9721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L9721) · [Before (L6627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L6627)

```diff
-         "Ash Lionfish": {
+         ...(0, bU.ub)("Potato Plant", {
```

#### 1331. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L6629` → after: `L9723`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR9723) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L9723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L9723) · [Before (L6629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L6629)

```diff
-             translationKey: "item:ashLionfish"
+             translationKey: "item:potatoSeeds"
```

#### 1332. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L6631-L6637` → after: `L9725-L9735`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR9725) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L9725-L9735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L9725-L9735) · [Before (L6631-L6637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L6631-L6637)

```diff
-           type: "Item",
-           textureInfo: "ash_lionfish",
-           weight: 1,
-           heldItemScale: 1,
-           stackable: !0
-         },
-         "Barefrost Toothfish": {
+           ttb: 400,
+           model: "CentreCross",
+           solid: !1,
+           harvestType: "cuttable",
+           itemTexture: "potato_seeds",
+           drops: "Potato Seeds",
+           description: {
+             translationKey: "item:potatoSeedsDescription"
+           }
+         }, ["potato_plant_stage1"]),
+         "Potato Plant|FreshlyGrown": {
```

#### 1333. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L6639` → after: `L9737`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR9737) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L9737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L9737) · [Before (L6639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L6639)

```diff
-             translationKey: "item:barefrostToothfish"
+             translationKey: "item:potatoSeeds"
```

#### 1334. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L6641-L6645` → after: `L9739-L9748`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR9739) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L9739-L9748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L9739-L9748) · [Before (L6641-L6645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L6641-L6645)

```diff
-           type: "Item",
-           textureInfo: "barefrost_toothfish",
-           weight: 1,
-           heldItemScale: 1.25,
-           stackable: !0
+           ttb: 400,
+           textureInfo: "potato_plant_stage2",
+           itemTexture: "potato_seeds",
+           model: "CentreCross",
+           solid: !1,
+           harvestType: "cuttable",
+           onMinedAura: 5,
+           description: {
+             translationKey: "item:potatoSeedsDescription"
+           }
```

#### 1335. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L6647` → after: `L9750`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR9750) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L9750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L9750) · [Before (L6647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L6647)

```diff
-         "Blackfin Icefish": {
+         "Strawberry Bush": {
```

#### 1336. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L6649` → after: `L9752`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR9752) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L9752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L9752) · [Before (L6649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L6649)

```diff
-             translationKey: "item:blackfinIcefish"
+             translationKey: "item:strawberries"
```

#### 1337. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L6651-L6655` → after: `L9754-L9759`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR9754) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L9754-L9759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L9754-L9759) · [Before (L6651-L6655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L6651-L6655)

```diff
-           type: "Item",
-           textureInfo: "blackfin_icefish",
-           weight: 1,
-           heldItemScale: 1,
-           stackable: !0
+           ttb: 400,
+           textureInfo: "strawberry_bush_stage0",
+           itemTexture: "strawberry_bush_stage0",
+           model: "CentreCross",
+           solid: !1,
+           harvestType: "cuttable"
```

#### 1338. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L6657` → after: `L9761`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR9761) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L9761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L9761) · [Before (L6657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L6657)

```diff
-         "Basalt Pipefish": {
+         ...(0, bU.ub)("Strawberry Bush", {
```

#### 1339. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L6659` → after: `L9763`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR9763) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L9763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L9763) · [Before (L6659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L6659)

```diff
-             translationKey: "item:basaltPipefish"
+             translationKey: "item:strawberries"
```

#### 1340. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L6661-L6667` → after: `L9765-L9779`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR9765) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L9765-L9779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L9765-L9779) · [Before (L6661-L6667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L6661-L6667)

```diff
-           type: "Item",
-           textureInfo: "basalt_pipefish",
-           weight: 1,
-           heldItemScale: .5,
-           stackable: !0
-         },
-         "Brimstone Spikefish": {
+           ttb: 400,
+           model: "CentreCross",
+           solid: !1,
+           harvestType: "cuttable",
+           drops: null
+         }, ["strawberry_bush_stage1", "strawberry_bush_stage2"], {
+           1: {
+             itemTexture: "strawberry_bush_stage1"
+           },
+           2: {
+             itemTexture: "strawberry_bush_stage2",
+             onMinedAura: 5
+           }
+         }),
+         "Sugar Cane Plant": {
```

#### 1341. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L6669` → after: `L9781`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR9781) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L9781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L9781) · [Before (L6669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L6669)

```diff
-             translationKey: "item:brimstoneSpikefish"
+             translationKey: "item:sugarCane"
```

#### 1342. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L6671-L6675` → after: `L9783-L9788`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR9783) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L9783-L9788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L9783-L9788) · [Before (L6671-L6675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L6671-L6675)

```diff
-           type: "Item",
-           textureInfo: "brimstone_spikefish",
-           weight: 1,
-           heldItemScale: 1,
-           stackable: !0
+           ttb: 400,
+           textureInfo: "sugar_cane_plant_stage0",
+           itemTexture: "sugar_cane_plant_stage0",
+           model: "CentreCross",
+           solid: !1,
+           harvestType: "cuttable"
```

#### 1343. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L6677` → after: `L9790`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR9790) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L9790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L9790) · [Before (L6677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L6677)

```diff
-         "Cinder Leviathan": {
+         ...(0, bU.ub)("Sugar Cane Plant", {
```

#### 1344. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L6679` → after: `L9792`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR9792) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L9792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L9792) · [Before (L6679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L6679)

```diff
-             translationKey: "item:cinderLeviathan"
+             translationKey: "item:sugarCane"
```

#### 1345. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L6681-L6687` → after: `L9794-L9804`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR9794) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L9794-L9804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L9794-L9804) · [Before (L6681-L6687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L6681-L6687)

```diff
-           type: "Item",
-           textureInfo: "cinder_leviathan",
-           weight: 1,
-           heldItemScale: 3,
-           stackable: !0
-         },
-         "Crowned Flame Angelfish": {
+           ttb: 400,
+           model: "CentreCross",
+           solid: !1,
+           harvestType: "cuttable",
+           drops: null
+         }, ["sugar_cane_plant_stage1"], {
+           1: {
+             itemTexture: "sugar_cane_plant_stage1"
+           }
+         }),
+         "Sugar Cane Plant|FreshlyGrown": {
```

#### 1346. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L6689` → after: `L9806`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR9806) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L9806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L9806) · [Before (L6689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L6689)

```diff
-             translationKey: "item:crownedFlameAngelfish"
+             translationKey: "item:sugarCane"
```

#### 1347. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L6691-L6695` → after: `L9808-L9814`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR9808) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L9808-L9814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L9808-L9814) · [Before (L6691-L6695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L6691-L6695)

```diff
-           type: "Item",
-           textureInfo: "crowned_flame_angelfish",
-           weight: 1,
-           heldItemScale: 1,
-           stackable: !0
+           ttb: 400,
+           textureInfo: "sugar_cane_plant_stage2",
+           itemTexture: "sugar_cane_plant_stage2",
+           model: "CentreCross",
+           solid: !1,
+           harvestType: "cuttable",
+           onMinedAura: 5
```

#### 1348. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L6697` → after: `L9816`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR9816) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L9816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L9816) · [Before (L6697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L6697)

```diff
-         "Deepwater Lanternfish": {
+         "Sugar Cane Plant|Top|FreshlyGrown": {
```

#### 1349. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L6699` → after: `L9818`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR9818) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L9818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L9818) · [Before (L6699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L6699)

```diff
-             translationKey: "item:deepwaterLanternfish"
+             translationKey: "item:sugarCane"
```

#### 1350. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L6701-L6705` → after: `L9820-L9826`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR9820) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L9820-L9826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L9820-L9826) · [Before (L6701-L6705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L6701-L6705)

```diff
-           type: "Item",
-           textureInfo: "deepwater_lanternfish",
-           weight: 1,
-           heldItemScale: .5,
-           stackable: !0
+           ttb: 400,
+           textureInfo: "sugar_cane_plant_stage2_top",
+           itemTexture: "sugar_cane_plant_stage2_top",
+           model: "CentreCross",
+           solid: !1,
+           harvestType: "cuttable",
+           onMinedAura: 5
```

#### 1351. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L6707` → after: `L9828`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR9828) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L9828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L9828) · [Before (L6707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L6707)

```diff
-         "Driftice Capelin": {
+         "Lettuce Plant": {
```

#### 1352. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L6709` → after: `L9830`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR9830) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L9830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L9830) · [Before (L6709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L6709)

```diff
-             translationKey: "item:drifticeCapelin"
+             translationKey: "item:lettuce"
```

#### 1353. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L6711-L6715` → after: `L9832-L9837`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR9832) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L9832-L9837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L9832-L9837) · [Before (L6711-L6715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L6711-L6715)

```diff
-           type: "Item",
-           textureInfo: "driftice_capelin",
-           weight: 1,
-           heldItemScale: .5,
-           stackable: !0
+           ttb: 400,
+           textureInfo: "lettuce_plant_stage0",
+           itemTexture: "lettuce_plant_stage0",
+           model: "CentreCross",
+           solid: !1,
+           harvestType: "cuttable"
```

#### 1354. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L6717` → after: `L9839`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR9839) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L9839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L9839) · [Before (L6717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L6717)

```diff
-         "Ember Chub": {
+         ...(0, bU.ub)("Lettuce Plant", {
```

#### 1355. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L6719` → after: `L9841`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR9841) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L9841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L9841) · [Before (L6719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L6719)

```diff
-             translationKey: "item:emberChub"
+             translationKey: "item:lettuce"
```

#### 1356. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L6721-L6727` → after: `L9843-L9853`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR9843) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L9843-L9853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L9843-L9853) · [Before (L6721-L6727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L6721-L6727)

```diff
-           type: "Item",
-           textureInfo: "ember_chub",
-           weight: 1,
-           heldItemScale: .5,
-           stackable: !0
-         },
-         "Embermark Wrasse": {
+           ttb: 400,
+           model: "CentreCross",
+           solid: !1,
+           harvestType: "cuttable",
+           drops: null
+         }, ["lettuce_plant_stage1"], {
+           1: {
+             itemTexture: "lettuce_plant_stage1"
+           }
+         }),
+         "Lettuce Plant|FreshlyGrown": {
```

#### 1357. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L6729` → after: `L9855`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR9855) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L9855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L9855) · [Before (L6729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L6729)

```diff
-             translationKey: "item:embermarkWrasse"
+             translationKey: "item:lettuce"
```

#### 1358. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L6731-L6737` → after: `L9857-L9890`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR9857) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L9857-L9890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L9857-L9890) · [Before (L6731-L6737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L6731-L6737)

```diff
-           type: "Item",
-           textureInfo: "embermark_wrasse",
-           weight: 1,
-           heldItemScale: 1,
-           stackable: !0
-         },
-         "Eviota Vader": {
+           ttb: 400,
+           textureInfo: "lettuce_plant_stage2",
+           itemTexture: "lettuce_plant_stage2",
+           model: "CentreCross",
+           solid: !1,
+           harvestType: "cuttable",
+           onMinedAura: 5
+         },
+         "Coffee Plant": {
+           displayName: {
+             translationKey: "item:coffeeBean"
+           },
+           ttb: 400,
+           textureInfo: "coffee_plant_stage0",
+           itemTexture: "coffee_plant_stage0",
+           model: "CentreCross",
+ ... (18 more added lines; see GitHub link above)
```

#### 1359. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L6739` → after: `L9892`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR9892) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L9892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L9892) · [Before (L6739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L6739)

```diff
-             translationKey: "item:eviotaVader"
+             translationKey: "item:coffeeBean"
```

#### 1360. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L6741-L6745` → after: `L9894-L9900`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR9894) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L9894-L9900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L9894-L9900) · [Before (L6741-L6745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L6741-L6745)

```diff
-           type: "Item",
-           textureInfo: "eviota_vader",
-           weight: 1,
-           heldItemScale: .5,
-           stackable: !0
+           ttb: 400,
+           textureInfo: "coffee_plant_stage2",
+           itemTexture: "coffee_plant_stage2",
+           model: "CentreCross",
+           solid: !1,
+           harvestType: "cuttable",
+           onMinedAura: 5
```

#### 1361. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L6747` → after: `L9902`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR9902) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L9902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L9902) · [Before (L6747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L6747)

```diff
-         "Frost Herring": {
+         "Cauliflower Plant": {
```

#### 1362. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L6749` → after: `L9904`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR9904) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L9904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L9904) · [Before (L6749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L6749)

```diff
-             translationKey: "item:frostHerring"
+             translationKey: "item:cauliflower"
```

#### 1363. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L6751-L6755` → after: `L9906-L9911`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR9906) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L9906-L9911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L9906-L9911) · [Before (L6751-L6755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L6751-L6755)

```diff
-           type: "Item",
-           textureInfo: "frost_herring",
-           weight: 1,
-           heldItemScale: .5,
-           stackable: !0
+           ttb: 400,
+           textureInfo: "cauliflower_plant_stage0",
+           itemTexture: "cauliflower_plant_stage0",
+           model: "CentreCross",
+           solid: !1,
+           harvestType: "cuttable"
```

#### 1364. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L6757` → after: `L9913`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR9913) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L9913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L9913) · [Before (L6757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L6757)

```diff
-         "Frost Wolf Eel": {
+         ...(0, bU.ub)("Cauliflower Plant", {
```

#### 1365. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L6759` → after: `L9915`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR9915) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L9915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L9915) · [Before (L6759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L6759)

```diff
-             translationKey: "item:frostWolfEel"
+             translationKey: "item:cauliflower"
```

#### 1366. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L6761-L6767` → after: `L9917-L9927`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR9917) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L9917-L9927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L9917-L9927) · [Before (L6761-L6767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L6761-L6767)

```diff
-           type: "Item",
-           textureInfo: "frost_wolf_eel",
-           weight: 1,
-           heldItemScale: 1.25,
-           stackable: !0
-         },
-         "Frostpaint Notie": {
+           ttb: 400,
+           model: "CentreCross",
+           solid: !1,
+           harvestType: "cuttable",
+           drops: null
+         }, ["cauliflower_plant_stage1"], {
+           1: {
+             itemTexture: "cauliflower_plant_stage1"
+           }
+         }),
+         "Cauliflower Plant|FreshlyGrown": {
```

#### 1367. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L6769` → after: `L9929`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR9929) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L9929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L9929) · [Before (L6769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L6769)

```diff
-             translationKey: "item:frostpaintNotie"
+             translationKey: "item:cauliflower"
```

#### 1368. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L6771-L6775` → after: `L9931-L9937`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR9931) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L9931-L9937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L9931-L9937) · [Before (L6771-L6775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L6771-L6775)

```diff
-           type: "Item",
-           textureInfo: "frostpaint_notie",
-           weight: 1,
-           heldItemScale: 1,
-           stackable: !0
+           ttb: 400,
+           textureInfo: "cauliflower_plant_stage2",
+           itemTexture: "cauliflower_plant_stage2",
+           model: "CentreCross",
+           solid: !1,
+           harvestType: "cuttable",
+           onMinedAura: 5
```

#### 1369. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L6777` → after: `L9939`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR9939) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L9939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L9939) · [Before (L6777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L6777)

```diff
-         "Frozen Grenadier": {
+         "Parsnip Plant": {
```

#### 1370. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L6779` → after: `L9941`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR9941) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L9941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L9941) · [Before (L6779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L6779)

```diff
-             translationKey: "item:frozenGrenadier"
+             translationKey: "item:parsnip"
```

#### 1371. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L6781-L6785` → after: `L9943-L9948`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR9943) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L9943-L9948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L9943-L9948) · [Before (L6781-L6785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L6781-L6785)

```diff
-           type: "Item",
-           textureInfo: "frozen_grenadier",
-           weight: 1,
-           heldItemScale: 1,
-           stackable: !0
+           ttb: 400,
+           textureInfo: "parsnip_plant_stage0",
+           itemTexture: "parsnip_plant_stage0",
+           model: "CentreCross",
+           solid: !1,
+           harvestType: "cuttable"
```

#### 1372. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L6787` → after: `L9950`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR9950) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L9950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L9950) · [Before (L6787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L6787)

```diff
-         "Giant Trevally": {
+         ...(0, bU.ub)("Parsnip Plant", {
```

#### 1373. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L6789` → after: `L9952`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR9952) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L9952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L9952) · [Before (L6789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L6789)

```diff
-             translationKey: "item:giantTrevally"
+             translationKey: "item:parsnip"
```

#### 1374. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L6791-L6797` → after: `L9954-L9964`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR9954) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L9954-L9964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L9954-L9964) · [Before (L6791-L6797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L6791-L6797)

```diff
-           type: "Item",
-           textureInfo: "giant_trevally",
-           weight: 1,
-           heldItemScale: 1.25,
-           stackable: !0
-         },
-         "Glacial Lanternfish": {
+           ttb: 400,
+           model: "CentreCross",
+           solid: !1,
+           harvestType: "cuttable",
+           drops: null
+         }, ["parsnip_plant_stage1"], {
+           1: {
+             itemTexture: "parsnip_plant_stage1"
+           }
+         }),
+         "Parsnip Plant|FreshlyGrown": {
```

#### 1375. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L6799` → after: `L9966`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR9966) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L9966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L9966) · [Before (L6799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L6799)

```diff
-             translationKey: "item:glacialLanternfish"
+             translationKey: "item:parsnip"
```

#### 1376. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L6801-L6805` → after: `L9968-L9974`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR9968) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L9968-L9974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L9968-L9974) · [Before (L6801-L6805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L6801-L6805)

```diff
-           type: "Item",
-           textureInfo: "glacial_lanternfish",
-           weight: 1,
-           heldItemScale: .5,
-           stackable: !0
+           ttb: 400,
+           textureInfo: "parsnip_plant_stage2",
+           itemTexture: "parsnip_plant_stage2",
+           model: "CentreCross",
+           solid: !1,
+           harvestType: "cuttable",
+           onMinedAura: 5
```

#### 1377. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L6807` → after: `L9976`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR9976) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L9976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L9976) · [Before (L6807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L6807)

```diff
-         "Glacial Silverfish": {
+         "Blueberry Bush": {
```

#### 1378. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L6809` → after: `L9978`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR9978) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L9978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L9978) · [Before (L6809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L6809)

```diff
-             translationKey: "item:glacialSilverfish"
+             translationKey: "item:blueberries"
```

#### 1379. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L6811-L6815` → after: `L9980-L9985`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR9980) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L9980-L9985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L9980-L9985) · [Before (L6811-L6815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L6811-L6815)

```diff
-           type: "Item",
-           textureInfo: "glacial_silverfish",
-           weight: 1,
-           heldItemScale: .5,
-           stackable: !0
+           ttb: 400,
+           textureInfo: "blueberry_bush_stage0",
+           itemTexture: "blueberry_bush_stage0",
+           model: "CentreCross",
+           solid: !1,
+           harvestType: "cuttable"
```

#### 1380. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L6817` → after: `L9987`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR9987) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L9987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L9987) · [Before (L6817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L6817)

```diff
-         "Heatwarp Flounder": {
+         ...(0, bU.ub)("Blueberry Bush", {
```

#### 1381. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L6819` → after: `L9989`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR9989) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L9989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L9989) · [Before (L6819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L6819)

```diff
-             translationKey: "item:heatwarpFlounder"
+             translationKey: "item:blueberries"
```

#### 1382. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L6821-L6829` → after: `L9991-L9998`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR9991) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L9991-L9998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L9991-L9998) · [Before (L6821-L6829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L6821-L6829)

```diff
-           type: "Item",
-           textureInfo: "heatwarp_flounder",
-           weight: 1,
-           heldItemScale: 1,
-           stackable: !0
-         },
-         Hatchetfish: {
-           displayName: {
-             translationKey: "item:hatchetfish"
+           ttb: 400,
+           model: "CentreCross",
+           solid: !1,
+           harvestType: "cuttable",
+           drops: null
+         }, ["blueberry_bush_stage1", "blueberry_bush_stage2"], {
+           1: {
+             itemTexture: "blueberry_bush_stage1"
```

#### 1383. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L6831-L6837` → after: `L10000-L10005`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR10000) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L10000-L10005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L10000-L10005) · [Before (L6831-L6837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L6831-L6837)

```diff
-           type: "Item",
-           textureInfo: "hatchetfish",
-           weight: 1,
-           heldItemScale: .5,
-           stackable: !0
-         },
-         "Ice Spined Notothenia": {
+           2: {
+             itemTexture: "blueberry_bush_stage2",
+             onMinedAura: 5
+           }
+         }),
+         "Red Cabbage Plant": {
```

#### 1384. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L6839` → after: `L10007`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR10007) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L10007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L10007) · [Before (L6839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L6839)

```diff
-             translationKey: "item:iceSpinedNotothenia"
+             translationKey: "item:redCabbage"
```

#### 1385. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L6841-L6845` → after: `L10009-L10014`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR10009) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L10009-L10014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L10009-L10014) · [Before (L6841-L6845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L6841-L6845)

```diff
-           type: "Item",
-           textureInfo: "ice_spined_notothenia",
-           weight: 1,
-           heldItemScale: 1,
-           stackable: !0
+           ttb: 400,
+           textureInfo: "red_cabbage_stage0",
+           itemTexture: "red_cabbage_stage0",
+           model: "CentreCross",
+           solid: !1,
+           harvestType: "cuttable"
```

#### 1386. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L6847` → after: `L10016`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR10016) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L10016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L10016) · [Before (L6847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L6847)

```diff
-         "Iceshelf Skate": {
+         ...(0, bU.ub)("Red Cabbage Plant", {
```

#### 1387. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L6849` → after: `L10018`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR10018) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L10018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L10018) · [Before (L6849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L6849)

```diff
-             translationKey: "item:iceshelfSkate"
+             translationKey: "item:redCabbage"
```

#### 1388. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L6851-L6857` → after: `L10020-L10030`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR10020) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L10020-L10030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L10020-L10030) · [Before (L6851-L6857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L6851-L6857)

```diff
-           type: "Item",
-           textureInfo: "iceshelf_skate",
-           weight: 1,
-           heldItemScale: 1.25,
-           stackable: !0
-         },
-         "Icy Sculpin": {
+           ttb: 400,
+           model: "CentreCross",
+           solid: !1,
+           harvestType: "cuttable",
+           drops: null
+         }, ["red_cabbage_stage1"], {
+           1: {
+             itemTexture: "red_cabbage_stage1"
+           }
+         }),
+         "Red Cabbage Plant|FreshlyGrown": {
```

#### 1389. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L6859` → after: `L10032`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR10032) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L10032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L10032) · [Before (L6859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L6859)

```diff
-             translationKey: "item:icySculpin"
+             translationKey: "item:redCabbage"
```

#### 1390. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L6861-L6865` → after: `L10034-L10040`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR10034) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L10034-L10040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L10034-L10040) · [Before (L6861-L6865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L6861-L6865)

```diff
-           type: "Item",
-           textureInfo: "icy_sculpin",
-           weight: 1,
-           heldItemScale: .5,
-           stackable: !0
+           ttb: 400,
+           textureInfo: "red_cabbage_stage2",
+           itemTexture: "red_cabbage_stage2",
+           model: "CentreCross",
+           solid: !1,
+           harvestType: "cuttable",
+           onMinedAura: 5
```

#### 1391. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L6867` → after: `L10042`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR10042) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L10042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L10042) · [Before (L6867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L6867)

```diff
-         "Lavaflow Trout": {
+         "Beetroot Plant": {
```

#### 1392. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L6869` → after: `L10044`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR10044) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L10044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L10044) · [Before (L6869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L6869)

```diff
-             translationKey: "item:lavaflowTrout"
+             translationKey: "item:beetrootSeeds"
```

#### 1393. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L6871-L6875` → after: `L10046-L10055`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR10046) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L10046-L10055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L10046-L10055) · [Before (L6871-L6875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L6871-L6875)

```diff
-           type: "Item",
-           textureInfo: "lavaflow_trout",
-           weight: 1,
-           heldItemScale: 1,
-           stackable: !0
+           ttb: 400,
+           textureInfo: "beetroot_plant_stage0",
+           itemTexture: "beetroot_seeds",
+           model: "CentreCross",
+           solid: !1,
+           harvestType: "cuttable",
+           drops: "Beetroot Seeds",
+           description: {
+             translationKey: "item:beetrootSeedsDescription"
+           }
```

#### 1394. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L6877` → after: `L10057`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR10057) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L10057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L10057) · [Before (L6877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L6877)

```diff
-         "Lavawake Slopefish": {
+         ...(0, bU.ub)("Beetroot Plant", {
```

#### 1395. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L6879` → after: `L10059`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR10059) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L10059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L10059) · [Before (L6879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L6879)

```diff
-             translationKey: "item:lavawakeSlopefish"
+             translationKey: "item:beetrootSeeds"
```

#### 1396. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L6881-L6887` → after: `L10061-L10071`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR10061) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L10061-L10071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L10061-L10071) · [Before (L6881-L6887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L6881-L6887)

```diff
-           type: "Item",
-           textureInfo: "lavawake_slopefish",
-           weight: 1,
-           heldItemScale: 1,
-           stackable: !0
-         },
-         "Magma Sardinella": {
+           ttb: 400,
+           model: "CentreCross",
+           solid: !1,
+           harvestType: "cuttable",
+           itemTexture: "beetroot_seeds",
+           drops: "Beetroot Seeds",
+           description: {
+             translationKey: "item:beetrootSeedsDescription"
+           }
+         }, ["beetroot_plant_stage1"]),
+         "Beetroot Plant|FreshlyGrown": {
```

#### 1397. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L6889` → after: `L10073`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR10073) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L10073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L10073) · [Before (L6889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L6889)

```diff
-             translationKey: "item:magmaSardinella"
+             translationKey: "item:beetrootSeeds"
```

#### 1398. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L6891-L6895` → after: `L10075-L10084`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR10075) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L10075-L10084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L10075-L10084) · [Before (L6891-L6895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L6891-L6895)

```diff
-           type: "Item",
-           textureInfo: "magma_sardinella",
-           weight: 1,
-           heldItemScale: .5,
-           stackable: !0
+           ttb: 400,
+           textureInfo: "beetroot_plant_stage2",
+           itemTexture: "beetroot_seeds",
+           model: "CentreCross",
+           solid: !1,
+           harvestType: "cuttable",
+           onMinedAura: 5,
+           description: {
+             translationKey: "item:beetrootSeedsDescription"
+           }
```

#### 1399. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L6897` → after: `L10086`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR10086) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L10086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L10086) · [Before (L6897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L6897)

```diff
-         "Magma Trout": {
+         "Autumn Aspen Leaves": {
```

#### 1400. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L6899` → after: `L10088`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR10088) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L10088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L10088) · [Before (L6899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L6899)

```diff
-             translationKey: "item:magmaTrout"
+             translationKey: "item:autumnAspenLeaves"
```

#### 1401. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L6901-L6905` → after: `L10090-L10092`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR10090) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L10090-L10092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L10090-L10092) · [Before (L6901-L6905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L6901-L6905)

```diff
-           type: "Item",
-           textureInfo: "magma_trout",
-           weight: 1,
-           heldItemScale: 1,
-           stackable: !0
+           ttb: 350,
+           textureInfo: "leaves_aspen_autumn",
+           harvestType: "cuttable"
```

#### 1402. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L6907-L6915` → after: `L10094-L10098`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR10094) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L10094-L10098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L10094-L10098) · [Before (L6907-L6915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L6907-L6915)

```diff
-         "Marbled Moray Cod": {
-           displayName: {
-             translationKey: "item:marbledMorayCod"
-           },
-           type: "Item",
-           textureInfo: "marbled_moray_cod",
-           weight: 1,
-           heldItemScale: 1.25,
-           stackable: !0
+         "Autumn Aspen Leaves|TreeCanopy": {
+           ttb: 350,
+           textureInfo: "leaves_aspen_autumn",
+           harvestType: "cuttable",
+           drops: "Autumn Aspen Leaves"
```

#### 1403. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L6917` → after: `L10100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR10100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L10100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L10100) · [Before (L6917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L6917)

```diff
-         "Molten Lotella Cod": {
+         "Autumn Fern": {
```

#### 1404. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L6919` → after: `L10102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR10102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L10102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L10102) · [Before (L6919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L6919)

```diff
-             translationKey: "item:moltenLotellaCod"
+             translationKey: "item:autumnFern"
```

#### 1405. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L6921-L6929` → after: `L10104-L10113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR10104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L10104-L10113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L10104-L10113) · [Before (L6921-L6929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L6921-L6929)

```diff
-           type: "Item",
-           textureInfo: "molten_lotella_cod",
-           weight: 1,
-           heldItemScale: 1,
-           stackable: !0
-         },
-         "Northern Wolffish": {
-           displayName: {
-             translationKey: "item:northernWolffish"
+           ttb: 1,
+           textureInfo: "autumn_fern",
+           model: "CentreCross",
+           heldItemScale: .5,
+           solid: !1,
+           drops: null,
+           harvestType: "cuttable",
+           specialToolDrop: {
+             tool: "Shears",
+             drops: "Autumn Fern"
```

#### 1406. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L6931-L6935` → after: `L10115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR10115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L10115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L10115) · [Before (L6931-L6935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L6931-L6935)

```diff
-           type: "Item",
-           textureInfo: "northern_wolffish",
-           weight: 1,
-           heldItemScale: 1.25,
-           stackable: !0
+           canBePlacedOver: !0
```

#### 1407. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L6937` → after: `L10117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR10117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L10117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L10117) · [Before (L6937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L6937)

```diff
-         "Paleice Rockcod": {
+         ...(0, bU.Jb)("Iron Chest", {
```

#### 1408. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L6939` → after: `L10119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR10119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L10119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L10119) · [Before (L6939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L6939)

```diff
-             translationKey: "item:paleiceRockcod"
+             translationKey: "item:ironChest"
```

#### 1409. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L6941-L6947` → after: `L10121-L10134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR10121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L10121-L10134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L10121-L10134) · [Before (L6941-L6947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L6941-L6947)

```diff
-           type: "Item",
-           textureInfo: "paleice_rockcod",
-           weight: 1,
-           heldItemScale: 1,
-           stackable: !0
-         },
-         "Permafrost Halibut": {
+           ttb: 7200,
+           textureInfo: ["iron_chest_front", "iron_chest_side", "iron_chest_top[rot[1", "iron_chest_top[rot[2", "iron_chest_top[rot[3", "iron_chest_top[rot[4", "iron_chest_back"],
+           harvestType: "rock",
+           rootMetaDesc: "Iron Chest|meta|rot1",
+           description: {
+             translationKey: "item:ironChestDescription"
+           }
+         }, [
+           [1, 1, 2, 2, 0, 6],
+           [0, 6, 3, 3, 1, 1],
+           [1, 1, 4, 4, 6, 0],
+           [6, 0, 5, 5, 1, 1]
+         ]),
+         Crate: {
```

#### 1410. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L6949` → after: `L10136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR10136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L10136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L10136) · [Before (L6949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L6949)

```diff
-             translationKey: "item:permafrostHalibut"
+             translationKey: "item:crate"
```

#### 1411. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L6951-L6955` → after: `L10138-L10140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR10138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L10138-L10140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L10138-L10140) · [Before (L6951-L6955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L6951-L6955)

```diff
-           type: "Item",
-           textureInfo: "permafrost_halibut",
-           weight: 1,
-           heldItemScale: 1.25,
-           stackable: !0
+           ttb: 600,
+           textureInfo: "crate",
+           harvestType: "wood"
```

#### 1412. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L6957` → after: `L10142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR10142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L10142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L10142) · [Before (L6957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L6957)

```diff
-         Pithead: {
+         "Carrot Block": {
```

#### 1413. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L6959` → after: `L10144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR10144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L10144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L10144) · [Before (L6959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L6959)

```diff
-             translationKey: "item:pithead"
+             translationKey: "item:carrotBlock"
```

#### 1414. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L6961-L6965` → after: `L10146-L10149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR10146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L10146-L10149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L10146-L10149) · [Before (L6961-L6965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L6961-L6965)

```diff
-           type: "Item",
-           textureInfo: "pithead",
-           weight: 1,
-           heldItemScale: 1,
-           stackable: !0
+           ttb: 600,
+           textureInfo: ["carrot_block_side", "carrot_block_top", "carrot_block_bottom"],
+           texturePerSide: [0, 0, 1, 2, 0, 0],
+           harvestType: "wood"
```

#### 1415. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L6967` → after: `L10151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR10151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L10151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L10151) · [Before (L6967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L6967)

```diff
-         "Polarflash Electron": {
+         "Carrot Seeds": {
```

#### 1416. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L6969` → after: `L10153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR10153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L10153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L10153) · [Before (L6969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L6969)

```diff
-             translationKey: "item:polarflashElectron"
+             translationKey: "item:carrotSeeds"
```

#### 1417. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L6971-L6975` → after: `L10155-L10163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR10155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L10155-L10163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L10155-L10163) · [Before (L6971-L6975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L6971-L6975)

```diff
-           type: "Item",
-           textureInfo: "polarflash_electron",
-           weight: 1,
-           heldItemScale: .5,
-           stackable: !0
+           ttb: 400,
+           textureInfo: "carrot_plant_stage0",
+           itemTexture: "carrot_seeds",
+           model: "CentreCross",
+           solid: !1,
+           harvestType: "cuttable",
+           description: {
+             translationKey: "item:carrotSeedsDescription"
+           }
```

#### 1418. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L6977` → after: `L10165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR10165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L10165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L10165) · [Before (L6977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L6977)

```diff
-         "Pyroclast Eel": {
+         "Potato Block": {
```

#### 1419. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L6979` → after: `L10167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR10167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L10167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L10167) · [Before (L6979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L6979)

```diff
-             translationKey: "item:pyroclastEel"
+             translationKey: "item:potatoBlock"
```

#### 1420. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L6981-L6985` → after: `L10169-L10171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR10169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L10169-L10171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L10169-L10171) · [Before (L6981-L6985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L6981-L6985)

```diff
-           type: "Item",
-           textureInfo: "pyroclast_eel",
-           weight: 1,
-           heldItemScale: 1.25,
-           stackable: !0
+           ttb: 600,
+           textureInfo: "potato_block",
+           harvestType: "wood"
```

#### 1421. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L6987` → after: `L10173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR10173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L10173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L10173) · [Before (L6987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L6987)

```diff
-         "Pyroscale Grouper": {
+         "Potato Seeds": {
```

#### 1422. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L6989` → after: `L10175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR10175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L10175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L10175) · [Before (L6989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L6989)

```diff
-             translationKey: "item:pyroscaleGrouper"
+             translationKey: "item:potatoSeeds"
```

#### 1423. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L6991-L6995` → after: `L10177-L10185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR10177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L10177-L10185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L10177-L10185) · [Before (L6991-L6995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L6991-L6995)

```diff
-           type: "Item",
-           textureInfo: "pyroscale_grouper",
-           weight: 1,
-           heldItemScale: 1.25,
-           stackable: !0
+           ttb: 400,
+           textureInfo: "potato_plant_stage0",
+           itemTexture: "potato_seeds",
+           model: "CentreCross",
+           solid: !1,
+           harvestType: "cuttable",
+           description: {
+             translationKey: "item:potatoSeedsDescription"
+           }
```

#### 1424. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L6997` → after: `L10187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR10187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L10187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L10187) · [Before (L6997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L6997)

```diff
-         "Red Pyreside": {
+         "Beetroot Block": {
```

#### 1425. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L6999` → after: `L10189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR10189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L10189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L10189) · [Before (L6999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L6999)

```diff
-             translationKey: "item:redPyreside"
+             translationKey: "item:beetrootBlock"
```

#### 1426. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L7001-L7005` → after: `L10191-L10194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR10191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L10191-L10194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L10191-L10194) · [Before (L7001-L7005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L7001-L7005)

```diff
-           type: "Item",
-           textureInfo: "red_pyreside",
-           weight: 1,
-           heldItemScale: 1,
-           stackable: !0
+           ttb: 600,
+           textureInfo: ["beetroot_block_side", "beetroot_block_top", "beetroot_block_bottom"],
+           texturePerSide: [0, 0, 1, 2, 0, 0],
+           harvestType: "wood"
```

#### 1427. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L7007` → after: `L10196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR10196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L10196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L10196) · [Before (L7007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L7007)

```diff
-         "Rimesnouted Lancetfish": {
+         "Beetroot Seeds": {
```

#### 1428. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L7009` → after: `L10198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR10198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L10198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L10198) · [Before (L7009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L7009)

```diff
-             translationKey: "item:rimesnoutedLancetfish"
+             translationKey: "item:beetrootSeeds"
```

#### 1429. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L7011-L7015` → after: `L10200-L10208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR10200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L10200-L10208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L10200-L10208) · [Before (L7011-L7015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L7011-L7015)

```diff
-           type: "Item",
-           textureInfo: "rimesnouted_lancetfish",
-           weight: 1,
-           heldItemScale: 1,
-           stackable: !0
+           ttb: 400,
+           textureInfo: "beetroot_plant_stage0",
+           itemTexture: "beetroot_seeds",
+           model: "CentreCross",
+           solid: !1,
+           harvestType: "cuttable",
+           description: {
+             translationKey: "item:beetrootSeedsDescription"
+           }
```

#### 1430. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L7017` → after: `L10210-L10621`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR10210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L10210-L10621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L10210-L10621) · [Before (L7017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L7017)

```diff
-         "Scorched Sunfish": {
+         ...(0, bU.C)("White Banner", {
+           displayName: {
+             translationKey: "item:whiteBanner"
+           },
+           ttb: 240,
+           itemTexture: "banner_white",
+           model: "rotatable",
+           harvestType: "cuttable",
+           rootMetaDesc: "White Banner|meta|rot1|bot",
+           particlesIgnoreBlack: !0,
+           modelScale: 8,
+           customModelInfo: {
+             yOffset: -.5
+           },
+           solid: !1,
+           blockModel: "White Banner",
+ ... (396 more added lines; see GitHub link above)
```

#### 1431. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L7019` → after: `L10623`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR10623) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L10623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L10623) · [Before (L7019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L7019)

```diff
-             translationKey: "item:scorchedSunfish"
+             translationKey: "item:luckyBlock"
```

#### 1432. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L7021-L7025` → after: `L10625-L10627`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR10625) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L10625-L10627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L10625-L10627) · [Before (L7021-L7025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L7021-L7025)

```diff
-           type: "Item",
-           textureInfo: "scorched_sunfish",
-           weight: 1,
-           heldItemScale: 1.25,
-           stackable: !0
+           ttb: 1200,
+           textureInfo: "yellow_lucky_block",
+           harvestType: "rock"
```

#### 1433. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L7027` → after: `L10629`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR10629) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L10629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L10629) · [Before (L7027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L7027)

```diff
-         "Scored Dace": {
+         "Ultra Lucky Block": {
```

#### 1434. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L7029` → after: `L10631`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR10631) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L10631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L10631) · [Before (L7029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L7029)

```diff
-             translationKey: "item:scoredDace"
+             translationKey: "item:ultraLuckyBlock"
```

#### 1435. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L7031-L7035` → after: `L10633-L10635`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR10633) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L10633-L10635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L10633-L10635) · [Before (L7031-L7035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L7031-L7035)

```diff
-           type: "Item",
-           textureInfo: "scored_dace",
-           weight: 1,
-           heldItemScale: .5,
-           stackable: !0
+           ttb: 1200,
+           textureInfo: "light_blue_lucky_block",
+           harvestType: "rock"
```

#### 1436. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L7037` → after: `L10637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR10637) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L10637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L10637) · [Before (L7037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L7037)

```diff
-         "Silver Dragonfish": {
+         ...(0, bU.Hb)("Gold Trophy", {
```

#### 1437. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L7039` → after: `L10639`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR10639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L10639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L10639) · [Before (L7039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L7039)

```diff
-             translationKey: "item:silverDragonfish"
+             translationKey: "item:goldTrophy"
```

#### 1438. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L7041-L7049` → after: `L10641-L10648`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR10641) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L10641-L10648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L10641-L10648) · [Before (L7041-L7049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L7041-L7049)

```diff
-           type: "Item",
-           textureInfo: "silver_dragonfish",
-           weight: 1,
-           heldItemScale: 1,
-           stackable: !0
-         },
-         "Snow Haddock": {
-           displayName: {
-             translationKey: "item:snowHaddock"
+           ttb: 2e3,
+           harvestType: "rock",
+           model: "rotatable",
+           itemTexture: "gold_trophy",
+           rootMetaDesc: "Gold Trophy|meta|rot1",
+           modelScale: 8,
+           customModelInfo: {
+             yOffset: -.5
```

#### 1439. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L7051-L7055` → after: `L10650-L10731`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR10650) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L10650-L10731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L10650-L10731) · [Before (L7051-L7055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L7051-L7055)

```diff
-           type: "Item",
-           textureInfo: "snow_haddock",
-           weight: 1,
-           heldItemScale: 1,
-           stackable: !0
+           blockModel: "Gold Trophy"
+         }),
+         ...(0, bU.Rb)("Magenta"),
+         ...(0, bU.Rb)("Light Gray"),
+         ...(0, bU.Rb)("Red"),
+         "INTERNAL_MESH_Gold Trophy": {
+           ttb: 2e3,
+           harvestType: "rock",
+           blockModel: "Gold Trophy",
+           blockModelItem: !0,
+           twoDBlockItem: !0,
+           modelScale: 1
+         },
+         ...(0, bU.kb)("Frost Wraith"),
+         ...(0, bU.kb)("Draugr Reaver"),
+         ...(0, bU.Rb)("White"),
+ ... (66 more added lines; see GitHub link above)
```

#### 1440. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L7057-L7065` → after: `L10733-L10744`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR10733) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L10733-L10744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L10733-L10744) · [Before (L7057-L7065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L7057-L7065)

```diff
-         "Volcanic Catfish": {
-           displayName: {
-             translationKey: "item:volcanicCatfish"
-           },
-           type: "Item",
-           textureInfo: "volcanic_catfish",
-           weight: 1,
-           heldItemScale: 1,
-           stackable: !0
+         "Bebek Bebek Bebek Statue": {
+           ttb: 2e3,
+           harvestType: "rock",
+           model: "CustomModel",
+           itemTexture: "bebek_bebek_bebek",
+           blockModel: "bebek_bebek_bebek",
+           blockModelItem: !0,
+           twoDBlockItem: !0,
+           modelScale: 3,
+           customModelInfo: {
+             yOffset: -.5
+           }
```

#### 1441. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L7067-L7075` → after: `L10746-L10757`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR10746) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L10746-L10757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L10746-L10757) · [Before (L7067-L7075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L7067-L7075)

```diff
-         "Volcanic Semperi": {
-           displayName: {
-             translationKey: "item:volcanicSemperi"
-           },
-           type: "Item",
-           textureInfo: "volcanic_semperi",
-           weight: 1,
-           heldItemScale: 1,
-           stackable: !0
+         "Bobino Musculino Statue": {
+           ttb: 2e3,
+           harvestType: "rock",
+           model: "CustomModel",
+           itemTexture: "bobino_musculino",
+           blockModel: "bobino_musculino",
+           blockModelItem: !0,
+           twoDBlockItem: !0,
+           modelScale: 3,
+           customModelInfo: {
+             yOffset: -.5
+           }
```

#### 1442. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L7077-L7091` → after: `L10759-L10770`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR10759) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L10759-L10770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L10759-L10770) · [Before (L7077-L7091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L7077-L7091)

```diff
-         "Rusty Rod": {
-           description: {
-             translationKey: "item:rustyRodDescription"
-           },
-           displayName: {
-             translationKey: "item:rustyRod"
-           },
-           type: "Item",
-           fishingRodInfo: {
-             biteDelayMs: [7e3, 9e3]
-           },
-           textureInfo: "rusty_rod",
-           weight: 1,
-           heldItemScale: 1.25,
-           stackable: !1
+         "Bobzilla Statue": {
+           ttb: 2e3,
+           harvestType: "rock",
+           model: "CustomModel",
+           itemTexture: "bobzilla",
+           blockModel: "bobzilla",
+           blockModelItem: !0,
+           twoDBlockItem: !0,
+           modelScale: 3,
+           customModelInfo: {
+             yOffset: -.5
+           }
```

#### 1443. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L7093-L7107` → after: `L10772-L10783`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR10772) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L10772-L10783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L10772-L10783) · [Before (L7093-L7107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L7093-L7107)

```diff
-         "Lucky Rod": {
-           description: {
-             translationKey: "item:luckyRodDescription"
-           },
-           displayName: {
-             translationKey: "item:luckyRod"
-           },
-           type: "Item",
-           fishingRodInfo: {
-             biteDelayMs: [2e3, 4e3]
-           },
-           textureInfo: "lucky_rod",
-           weight: 1,
-           heldItemScale: 1.25,
-           stackable: !1
+         "Brra Brra Pachim Statue": {
+           ttb: 2e3,
+           harvestType: "rock",
+           model: "CustomModel",
+           itemTexture: "brra_brra_pachim",
+           blockModel: "brra_brra_pachim",
+           blockModelItem: !0,
+           twoDBlockItem: !0,
+           modelScale: 2.5,
+           customModelInfo: {
+             yOffset: -.5
+           }
```

#### 1444. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L7109-L7123` → after: `L10785-L10796`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR10785) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L10785-L10796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L10785-L10796) · [Before (L7109-L7123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L7109-L7123)

```diff
-         "Sturdy Rod": {
-           description: {
-             translationKey: "item:sturdyRodDescription"
-           },
-           displayName: {
-             translationKey: "item:sturdyRod"
-           },
-           type: "Item",
-           fishingRodInfo: {
-             biteDelayMs: [5e3, 7e3]
-           },
-           textureInfo: "sturdy_rod",
-           weight: 1,
-           heldItemScale: 1.25,
-           stackable: !1
+         "Capitano Explovissimo Statue": {
+           ttb: 2e3,
+           harvestType: "rock",
+           model: "CustomModel",
+           itemTexture: "capitano_explovissimo",
+           blockModel: "capitano_explovissimo",
+           blockModelItem: !0,
+           twoDBlockItem: !0,
+           modelScale: 3,
+           customModelInfo: {
+             yOffset: -.5
+           }
```

#### 1445. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L7125-L7136` → after: `L10798-L10809`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR10798) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L10798-L10809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L10798-L10809) · [Before (L7125-L7136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L7125-L7136)

```diff
-         "Jungle Rod": {
-           displayName: {
-             translationKey: "item:jungleRod"
-           },
-           type: "Item",
-           fishingRodInfo: {
-             biteDelayMs: [2e3, 4e3]
-           },
-           textureInfo: "jungle_rod",
-           weight: 1,
-           heldItemScale: 1.25,
-           stackable: !1
+         "Cappuccino Ninjino Statue": {
+           ttb: 2e3,
+           harvestType: "rock",
+           model: "CustomModel",
+           itemTexture: "cappuccino_ninjino",
+           blockModel: "cappuccino_ninjino",
+           blockModelItem: !0,
+           twoDBlockItem: !0,
+           modelScale: 3,
+           customModelInfo: {
+             yOffset: -.5
+           }
```

#### 1446. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L7138-L7149` → after: `L10811-L10822`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR10811) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L10811-L10822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L10811-L10822) · [Before (L7138-L7149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L7138-L7149)

```diff
-         "Draugr Rod": {
-           displayName: {
-             translationKey: "item:draugrRod"
-           },
-           type: "Item",
-           fishingRodInfo: {
-             biteDelayMs: [2e3, 4e3]
-           },
-           textureInfo: "draugr_rod",
-           weight: 1,
-           heldItemScale: 1.25,
-           stackable: !1
+         "Chimpanzano Bananano Statue": {
+           ttb: 2e3,
+           harvestType: "rock",
+           model: "CustomModel",
+           itemTexture: "chimpanzano_bananano",
+           blockModel: "chimpanzano_bananano",
+           blockModelItem: !0,
+           twoDBlockItem: !0,
+           modelScale: 3,
+           customModelInfo: {
+             yOffset: -.5
+           }
```

#### 1447. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L7151-L7162` → after: `L10824-L10835`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR10824) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L10824-L10835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L10824-L10835) · [Before (L7151-L7162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L7151-L7162)

```diff
-         "Cursed Rod": {
-           displayName: {
-             translationKey: "item:cursedRod"
-           },
-           type: "Item",
-           fishingRodInfo: {
-             biteDelayMs: [2e3, 4e3]
-           },
-           textureInfo: "cursed_rod",
-           weight: 1,
-           heldItemScale: 1.25,
-           stackable: !1
+         "Il Wizardini Del Porko Statue": {
+           ttb: 2e3,
+           harvestType: "rock",
+           model: "CustomModel",
+           itemTexture: "il_wizardini_del_porko",
+           blockModel: "il_wizardini_del_porko",
+           blockModelItem: !0,
+           twoDBlockItem: !0,
+           modelScale: 3,
+           customModelInfo: {
+             yOffset: -.5
+           }
```

#### 1448. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L7164-L7175` → after: `L10837-L10848`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR10837) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L10837-L10848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L10837-L10848) · [Before (L7164-L7175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L7164-L7175)

```diff
-         "Tangle Resistant Rod": {
-           displayName: {
-             translationKey: "item:tangleResistantRod"
-           },
-           type: "Item",
-           fishingRodInfo: {
-             biteDelayMs: [2e3, 4e3]
-           },
-           textureInfo: "tangle_resistant_rod",
-           weight: 1,
-           heldItemScale: 1.25,
-           stackable: !1
+         "Lucchia Blocchi Statue": {
+           ttb: 2e3,
+           harvestType: "rock",
+           model: "CustomModel",
+           itemTexture: "lucchia_blocchi",
+           blockModel: "lucchia_blocchi",
+           blockModelItem: !0,
+           twoDBlockItem: !0,
+           modelScale: 3,
+           customModelInfo: {
+             yOffset: -.5
+           }
```

#### 1449. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L7177-L7191` → after: `L10850-L10861`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR10850) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L10850-L10861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L10850-L10861) · [Before (L7177-L7191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L7177-L7191)

```diff
-         "Speed Rod": {
-           description: {
-             translationKey: "item:speedRodDescription"
-           },
-           displayName: {
-             translationKey: "item:speedRod"
-           },
-           type: "Item",
-           fishingRodInfo: {
-             biteDelayMs: [2e3, 4e3]
-           },
-           textureInfo: "speed_rod",
-           weight: 1,
-           heldItemScale: 1.25,
-           stackable: !1
+         "Monsieur Bedwar Statue": {
+           ttb: 2e3,
+           harvestType: "rock",
+           model: "CustomModel",
+           itemTexture: "monsieur_bedwar",
+           blockModel: "monsieur_bedwar",
+           blockModelItem: !0,
+           twoDBlockItem: !0,
+           modelScale: 3,
+           customModelInfo: {
+             yOffset: -.5
+           }
```

#### 1450. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L7193-L7204` → after: `L10863-L10874`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR10863) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L10863-L10874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L10863-L10874) · [Before (L7193-L7204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L7193-L7204)

```diff
-         "Carbon Rod": {
-           displayName: {
-             translationKey: "item:carbonRod"
-           },
-           type: "Item",
-           fishingRodInfo: {
-             biteDelayMs: [2e3, 4e3]
-           },
-           textureInfo: "carbon_rod",
-           weight: 1,
-           heldItemScale: 1.25,
-           stackable: !1
+         "Twirlina Cappucina Statue": {
+           ttb: 2e3,
+           harvestType: "rock",
+           model: "CustomModel",
+           itemTexture: "twirlina_cappucina",
+           blockModel: "twirlina_cappucina",
+           blockModelItem: !0,
+           twoDBlockItem: !0,
+           modelScale: 3,
+           customModelInfo: {
+             yOffset: -.5
+           }
```

#### 1451. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L7206-L7217` → after: `L10876-L10896`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR10876) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L10876-L10896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L10876-L10896) · [Before (L7206-L7217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L7206-L7217)

```diff
-         "Deep Sea Rod": {
-           displayName: {
-             translationKey: "item:deepSeaRod"
-           },
-           type: "Item",
-           fishingRodInfo: {
-             biteDelayMs: [2e3, 4e3]
-           },
-           textureInfo: "deep_sea_rod",
-           weight: 1,
-           heldItemScale: 1.25,
-           stackable: !1
+         "Weapon Lucky Block": {
+           displayName: {
+             translationKey: "item:weaponLuckyBlock"
+           },
+           ttb: 1200,
+           textureInfo: ["red_lucky_block", "weapon_lucky_block"],
+           texturePerSide: [1, 1, 0, 0, 0, 0],
+           harvestType: "rock"
+         },
+         "Boiling Pot": {
+           ttb: 2e3,
+           harvestType: "rock",
+           model: "CustomModel",
+           itemTexture: "boiling_pot",
+           blockModel: "boiling_pot",
+           blockModelItem: !0,
+ ... (5 more added lines; see GitHub link above)
```

#### 1452. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L7219-L7230` → after: `L10898-L10909`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR10898) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L10898-L10909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L10898-L10909) · [Before (L7219-L7230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L7219-L7230)

```diff
-         "Master Rod": {
-           displayName: {
-             translationKey: "item:masterRod"
-           },
-           type: "Item",
-           fishingRodInfo: {
-             biteDelayMs: [2e3, 4e3]
-           },
-           textureInfo: "master_rod",
-           weight: 1,
-           heldItemScale: 1.25,
-           stackable: !1
+         "Chopping Board": {
+           ttb: 2e3,
+           harvestType: "rock",
+           model: "CustomModel",
+           itemTexture: "chopping_board",
+           blockModel: "chopping_board",
+           blockModelItem: !0,
+           twoDBlockItem: !0,
+           modelScale: 8,
+           customModelInfo: {
+             yOffset: -.5
+           }
```

#### 1453. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L7232-L7243` → after: `L10911-L10922`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR10911) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L10911-L10922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L10911-L10922) · [Before (L7232-L7243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L7232-L7243)

```diff
-         "Obsidian Rod": {
-           displayName: {
-             translationKey: "item:obsidianRod"
-           },
-           type: "Item",
-           fishingRodInfo: {
-             biteDelayMs: [2e3, 4e3]
-           },
-           textureInfo: "obsidian_rod",
-           weight: 1,
-           heldItemScale: 1.25,
-           stackable: !1
+         "Frying Pan": {
+           ttb: 2e3,
+           harvestType: "rock",
+           model: "CustomModel",
+           itemTexture: "frying_pan",
+           blockModel: "frying_pan",
+           blockModelItem: !0,
+           twoDBlockItem: !0,
+           modelScale: 8,
+           customModelInfo: {
+             yOffset: -.5
+           }
```

#### 1454. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L7245-L7256` → after: `L10924-L10935`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR10924) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L10924-L10935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L10924-L10935) · [Before (L7245-L7256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L7245-L7256)

```diff
-         "Molten Magma Rod": {
-           displayName: {
-             translationKey: "item:moltenMagmaRod"
-           },
-           type: "Item",
-           fishingRodInfo: {
-             biteDelayMs: [2e3, 4e3]
-           },
-           textureInfo: "molten_magma_rod",
-           weight: 1,
-           heldItemScale: 1.25,
-           stackable: !1
+         "Hob Boiling": {
+           ttb: 2e3,
+           harvestType: "rock",
+           model: "CustomModel",
+           itemTexture: "hob_boiling",
+           blockModel: "hob_boiling",
+           blockModelItem: !0,
+           twoDBlockItem: !0,
+           modelScale: 8,
+           customModelInfo: {
+             yOffset: -.5
+           }
```

#### 1455. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L7258-L7269` → after: `L10937-L10948`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR10937) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L10937-L10948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L10937-L10948) · [Before (L7258-L7269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L7258-L7269)

```diff
-         "Frost Rod": {
-           displayName: {
-             translationKey: "item:frostRod"
-           },
-           type: "Item",
-           fishingRodInfo: {
-             biteDelayMs: [2e3, 4e3]
-           },
-           textureInfo: "frost_rod",
-           weight: 1,
-           heldItemScale: 1.25,
-           stackable: !1
+         "Hob Frying": {
+           ttb: 2e3,
+           harvestType: "rock",
+           model: "CustomModel",
+           itemTexture: "hob_frying",
+           blockModel: "hob_frying",
+           blockModelItem: !0,
+           twoDBlockItem: !0,
+           modelScale: 8,
+           customModelInfo: {
+             yOffset: -.5
+           }
```

#### 1456. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L7271-L7282` → after: `L10950-L10961`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR10950) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L10950-L10961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L10950-L10961) · [Before (L7271-L7282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L7271-L7282)

```diff
-         "Black Ice Rod": {
-           displayName: {
-             translationKey: "item:blackIceRod"
-           },
-           type: "Item",
-           fishingRodInfo: {
-             biteDelayMs: [2e3, 4e3]
-           },
-           textureInfo: "black_ice_rod",
-           weight: 1,
-           heldItemScale: 1.25,
-           stackable: !1
+         "Kitchen Worktop": {
+           ttb: 2e3,
+           harvestType: "rock",
+           model: "CustomModel",
+           itemTexture: "kitchen_worktop",
+           blockModel: "kitchen_worktop",
+           blockModelItem: !0,
+           twoDBlockItem: !0,
+           modelScale: 8,
+           customModelInfo: {
+             yOffset: -.5
+           }
```

#### 1457. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L7284-L7295` → after: `L10963-L10974`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR10963) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L10963-L10974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L10963-L10974) · [Before (L7284-L7295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L7284-L7295)

```diff
-         "Mythic Rod": {
-           displayName: {
-             translationKey: "item:mythicRod"
-           },
-           type: "Item",
-           fishingRodInfo: {
-             biteDelayMs: [2e3, 4e3]
-           },
-           textureInfo: "mythic_rod",
-           weight: 1,
-           heldItemScale: 1.25,
-           stackable: !1
+         "Slicing Board": {
+           ttb: 2e3,
+           harvestType: "rock",
+           model: "CustomModel",
+           itemTexture: "slicing_board",
+           blockModel: "slicing_board",
+           blockModelItem: !0,
+           twoDBlockItem: !0,
+           modelScale: 8,
+           customModelInfo: {
+             yOffset: -.5
+           }
```

#### 1458. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L7297` → after: `L10976`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR10976) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L10976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L10976) · [Before (L7297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L7297)

```diff
-         Acorn: {
+         ...(0, bU.Hb)("Wood Trophy", {
```

#### 1459. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L7299` → after: `L10978`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR10978) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L10978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L10978) · [Before (L7299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L7299)

```diff
-             translationKey: "item:acorn"
+             translationKey: "item:woodTrophy"
```

#### 1460. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L7301-L7307` → after: `L10980-L10987`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR10980) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L10980-L10987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L10980-L10987) · [Before (L7301-L7307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L7301-L7307)

```diff
-           type: "Chargeable",
-           textureInfo: "acorn",
-           weight: 1,
-           heldItemScale: 1,
-           stackable: !0,
-           description: {
-             translationKey: "item:acornDescription"
+           ttb: 2e3,
+           harvestType: "rock",
+           model: "rotatable",
+           itemTexture: "wood_trophy",
+           rootMetaDesc: "Wood Trophy|meta|rot1",
+           modelScale: 8,
+           customModelInfo: {
+             yOffset: -.5
```

#### 1461. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L7309-L7314` → after: `L10989-L11102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR10989) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L10989-L11102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L10989-L11102) · [Before (L7309-L7314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L7309-L7314)

```diff
-           chargeStages: 1,
-           eatable: !0,
-           chargeSound: "eat1",
-           chargeTime: 500,
-           eatHealAmt: 3,
-           rootMetaDesc: "Acorn|meta|charging1"
+           blockModel: "Wood Trophy"
+         }),
+         "INTERNAL_MESH_Wood Trophy": {
+           ttb: 2e3,
+           harvestType: "wood",
+           blockModel: "Wood Trophy",
+           blockModelItem: !0,
+           twoDBlockItem: !0,
+           modelScale: 1
+         },
+         ...(0, bU.Hb)("Stone Trophy", {
+           displayName: {
+             translationKey: "item:stoneTrophy"
+           },
+           ttb: 2e3,
+           harvestType: "rock",
+ ... (98 more added lines; see GitHub link above)
```

#### 1462. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L7316-L7332` → after: `L11104-L11114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR11104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L11104-L11114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L11104-L11114) · [Before (L7316-L7332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L7316-L7332)

```diff
-         "Acorn Jelly": {
-           displayName: {
-             translationKey: "item:acornJelly"
-           },
-           type: "Chargeable",
-           textureInfo: "acorn_jelly",
-           weight: 1,
-           heldItemScale: 1,
-           stackable: !0,
-           description: {
-             translationKey: "item:acornJellyDescription"
-           },
-           chargeStages: 1,
-           eatable: !0,
-           chargeSound: "eat1",
-           chargeTime: 750,
- ... (1 more removed lines; see GitHub link above)
+         "Blue Wave": {
+           ttb: 2e3,
+           harvestType: "rock",
+           model: "CustomModel",
+           blockModel: "wave_blue",
+           blockModelItem: !0,
+           twoDBlockItem: !0,
+           modelScale: 1,
+           customModelInfo: {
+             yOffset: -.5
+           }
```

#### 1463. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L7334-L7351` → after: `L11116-L11126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR11116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L11116-L11126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L11116-L11126) · [Before (L7334-L7351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L7334-L7351)

```diff
-         "Cow's Milk": {
-           displayName: {
-             translationKey: "item:cowsMilk"
-           },
-           type: "Chargeable",
-           textureInfo: "cows_milk",
-           weight: 1,
-           heldItemScale: 1,
-           stackable: !0,
-           description: {
-             translationKey: "item:cowsMilkDescription"
-           },
-           chargeStages: 1,
-           eatable: !0,
-           chargeSound: "drink",
-           chargeTime: 500,
- ... (2 more removed lines; see GitHub link above)
+         "Brown Wave": {
+           ttb: 2e3,
+           harvestType: "rock",
+           model: "CustomModel",
+           blockModel: "wave_brown",
+           blockModelItem: !0,
+           twoDBlockItem: !0,
+           modelScale: 1,
+           customModelInfo: {
+             yOffset: -.5
+           }
```

#### 1464. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L7353-L7369` → after: `L11128-L11138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR11128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L11128-L11138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L11128-L11138) · [Before (L7353-L7369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L7353-L7369)

```diff
-         Cheese: {
-           displayName: {
-             translationKey: "item:cheese"
-           },
-           type: "Chargeable",
-           textureInfo: "cheese",
-           weight: 1,
-           heldItemScale: 1,
-           stackable: !0,
-           description: {
-             translationKey: "item:cheeseDescription"
-           },
-           chargeStages: 1,
-           eatable: !0,
-           chargeSound: "eat1",
-           chargeTime: 750,
- ... (1 more removed lines; see GitHub link above)
+         "Cyan Wave": {
+           ttb: 2e3,
+           harvestType: "rock",
+           model: "CustomModel",
+           blockModel: "wave_cyan",
+           blockModelItem: !0,
+           twoDBlockItem: !0,
+           modelScale: 1,
+           customModelInfo: {
+             yOffset: -.5
+           }
```

#### 1465. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L7371-L7388` → after: `L11140-L11150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR11140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L11140-L11150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L11140-L11150) · [Before (L7371-L7388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L7371-L7388)

```diff
-         "Caught Fish": {
-           displayName: {
-             translationKey: "item:caughtFish"
-           },
-           type: "Chargeable",
-           textureInfo: "caught_fish",
-           weight: 1,
-           heldItemScale: 1,
-           stackable: !0,
-           description: {
-             translationKey: "item:caughtFishDescription"
-           },
-           chargeStages: 1,
-           eatable: !0,
-           chargeSound: "eat1",
-           chargeTime: 500,
- ... (2 more removed lines; see GitHub link above)
+         "Green Wave": {
+           ttb: 2e3,
+           harvestType: "rock",
+           model: "CustomModel",
+           blockModel: "wave_green",
+           blockModelItem: !0,
+           twoDBlockItem: !0,
+           modelScale: 1,
+           customModelInfo: {
+             yOffset: -.5
+           }
```

#### 1466. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L7390-L7406` → after: `L11152-L11162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR11152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L11152-L11162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L11152-L11162) · [Before (L7390-L7406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L7390-L7406)

```diff
-         "Fish Fillet": {
-           displayName: {
-             translationKey: "item:fishFillet"
-           },
-           type: "Chargeable",
-           textureInfo: "fish_fillet",
-           weight: 1,
-           heldItemScale: 1,
-           stackable: !0,
-           description: {
-             translationKey: "item:fishFilletDescription"
-           },
-           chargeStages: 1,
-           eatable: !0,
-           chargeSound: "eat1",
-           chargeTime: 750,
- ... (1 more removed lines; see GitHub link above)
+         "Grey Wave": {
+           ttb: 2e3,
+           harvestType: "rock",
+           model: "CustomModel",
+           blockModel: "wave_grey",
+           blockModelItem: !0,
+           twoDBlockItem: !0,
+           modelScale: 1,
+           customModelInfo: {
+             yOffset: -.5
+           }
```

#### 1467. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L7408-L7425` → after: `L11164-L11174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR11164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L11164-L11174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L11164-L11174) · [Before (L7408-L7425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L7408-L7425)

```diff
-         "Meaty Bone": {
-           displayName: {
-             translationKey: "item:meatyBone"
-           },
-           type: "Chargeable",
-           textureInfo: "meaty_bone",
-           weight: 1,
-           heldItemScale: 1,
-           stackable: !0,
-           description: {
-             translationKey: "item:meatyBoneDescription"
-           },
-           chargeStages: 1,
-           eatable: !0,
-           chargeSound: "eat1",
-           chargeTime: 500,
- ... (2 more removed lines; see GitHub link above)
+         "Light Blue Wave": {
+           ttb: 2e3,
+           harvestType: "rock",
+           model: "CustomModel",
+           blockModel: "wave_light_blue",
+           blockModelItem: !0,
+           twoDBlockItem: !0,
+           modelScale: 1,
+           customModelInfo: {
+             yOffset: -.5
+           }
```

#### 1468. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L7427-L7439` → after: `L11176-L11186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR11176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L11176-L11186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L11176-L11186) · [Before (L7427-L7439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L7427-L7439)

```diff
-         "Blinding Pebble": {
-           displayName: {
-             translationKey: "item:blindingPebble"
-           },
-           type: "Item",
-           textureInfo: "blinding_pebble",
-           weight: 1,
-           heldItemScale: 1,
-           stackable: !0,
-           description: {
-             translationKey: "item:blindingPebbleDescription"
-           },
-           secondaryDamage: 15
+         "Light Grey Wave": {
+           ttb: 2e3,
+           harvestType: "rock",
+           model: "CustomModel",
+           blockModel: "wave_light_grey",
+           blockModelItem: !0,
+           twoDBlockItem: !0,
+           modelScale: 1,
+           customModelInfo: {
+             yOffset: -.5
+           }
```

#### 1469. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L7441-L7458` → after: `L11188-L11198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR11188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L11188-L11198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L11188-L11198) · [Before (L7441-L7458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L7441-L7458)

```diff
-         "Sheep's Milk": {
-           displayName: {
-             translationKey: "item:sheepsMilk"
-           },
-           type: "Chargeable",
-           textureInfo: "sheeps_milk",
-           weight: 1,
-           heldItemScale: 1,
-           stackable: !0,
-           description: {
-             translationKey: "item:sheepsMilkDescription"
-           },
-           chargeStages: 1,
-           eatable: !0,
-           chargeSound: "drink",
-           chargeTime: 500,
- ... (2 more removed lines; see GitHub link above)
+         "Lime Wave": {
+           ttb: 2e3,
+           harvestType: "rock",
+           model: "CustomModel",
+           blockModel: "wave_lime",
+           blockModelItem: !0,
+           twoDBlockItem: !0,
+           modelScale: 1,
+           customModelInfo: {
+             yOffset: -.5
+           }
```

#### 1470. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L7460-L7476` → after: `L11200-L11210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR11200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L11200-L11210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L11200-L11210) · [Before (L7460-L7476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L7460-L7476)

```diff
-         "Yoghurt Pot": {
-           displayName: {
-             translationKey: "item:yoghurtPot"
-           },
-           type: "Chargeable",
-           textureInfo: "yoghurt_pot",
-           weight: 1,
-           heldItemScale: 1,
-           stackable: !0,
-           description: {
-             translationKey: "item:yoghurtPotDescription"
-           },
-           chargeStages: 1,
-           eatable: !0,
-           chargeSound: "eat1",
-           chargeTime: 750,
- ... (1 more removed lines; see GitHub link above)
+         "Magenta Wave": {
+           ttb: 2e3,
+           harvestType: "rock",
+           model: "CustomModel",
+           blockModel: "wave_magenta",
+           blockModelItem: !0,
+           twoDBlockItem: !0,
+           modelScale: 1,
+           customModelInfo: {
+             yOffset: -.5
+           }
```

#### 1471. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L7478-L7495` → after: `L11212-L11222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR11212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L11212-L11222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L11212-L11222) · [Before (L7478-L7495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L7478-L7495)

```diff
-         Truffle: {
-           displayName: {
-             translationKey: "item:truffle"
-           },
-           type: "Chargeable",
-           textureInfo: "truffle",
-           weight: 1,
-           heldItemScale: 1,
-           stackable: !0,
-           description: {
-             translationKey: "item:truffleDescription"
-           },
-           chargeStages: 1,
-           eatable: !0,
-           chargeSound: "eat1",
-           chargeTime: 500,
- ... (2 more removed lines; see GitHub link above)
+         "Orange Wave": {
+           ttb: 2e3,
+           harvestType: "rock",
+           model: "CustomModel",
+           blockModel: "wave_orange",
+           blockModelItem: !0,
+           twoDBlockItem: !0,
+           modelScale: 1,
+           customModelInfo: {
+             yOffset: -.5
+           }
```

#### 1472. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L7497-L7513` → after: `L11224-L11234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR11224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L11224-L11234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L11224-L11234) · [Before (L7497-L7513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L7497-L7513)

```diff
-         "Truffle Oil": {
-           displayName: {
-             translationKey: "item:truffleOil"
-           },
-           type: "Chargeable",
-           textureInfo: "truffle_oil",
-           weight: 1,
-           heldItemScale: 1,
-           stackable: !0,
-           description: {
-             translationKey: "item:truffleOilDescription"
-           },
-           chargeStages: 1,
-           eatable: !0,
-           chargeSound: "drink",
-           chargeTime: 750,
- ... (1 more removed lines; see GitHub link above)
+         "Pink Wave": {
+           ttb: 2e3,
+           harvestType: "rock",
+           model: "CustomModel",
+           blockModel: "wave_pink",
+           blockModelItem: !0,
+           twoDBlockItem: !0,
+           modelScale: 1,
+           customModelInfo: {
+             yOffset: -.5
+           }
```

#### 1473. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L7515-L7532` → after: `L11236-L11246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR11236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L11236-L11246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L11236-L11246) · [Before (L7515-L7532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L7515-L7532)

```diff
-         Oats: {
-           displayName: {
-             translationKey: "item:oats"
-           },
-           type: "Chargeable",
-           textureInfo: "oats",
-           weight: 1,
-           heldItemScale: 1,
-           stackable: !0,
-           description: {
-             translationKey: "item:oatsDescription"
-           },
-           chargeStages: 1,
-           eatable: !0,
-           chargeSound: "eat1",
-           chargeTime: 500,
- ... (2 more removed lines; see GitHub link above)
+         "Purple Wave": {
+           ttb: 2e3,
+           harvestType: "rock",
+           model: "CustomModel",
+           blockModel: "wave_purple",
+           blockModelItem: !0,
+           twoDBlockItem: !0,
+           modelScale: 1,
+           customModelInfo: {
+             yOffset: -.5
+           }
```

#### 1474. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L7534-L7550` → after: `L11248-L11258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR11248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L11248-L11258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L11248-L11258) · [Before (L7534-L7550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L7534-L7550)

```diff
-         Porridge: {
-           displayName: {
-             translationKey: "item:porridge"
-           },
-           type: "Chargeable",
-           textureInfo: "porridge",
-           weight: 1,
-           heldItemScale: 1,
-           stackable: !0,
-           description: {
-             translationKey: "item:porridgeDescription"
-           },
-           chargeStages: 1,
-           eatable: !0,
-           chargeSound: "eat1",
-           chargeTime: 750,
- ... (1 more removed lines; see GitHub link above)
+         "Red Wave": {
+           ttb: 2e3,
+           harvestType: "rock",
+           model: "CustomModel",
+           blockModel: "wave_red",
+           blockModelItem: !0,
+           twoDBlockItem: !0,
+           modelScale: 1,
+           customModelInfo: {
+             yOffset: -.5
+           }
```

#### 1475. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L7552-L7569` → after: `L11260-L11270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR11260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L11260-L11270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L11260-L11270) · [Before (L7552-L7569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L7552-L7569)

```diff
-         Dates: {
-           displayName: {
-             translationKey: "item:dates"
-           },
-           type: "Chargeable",
-           textureInfo: "dates",
-           weight: 1,
-           heldItemScale: 1,
-           stackable: !0,
-           description: {
-             translationKey: "item:datesDescription"
-           },
-           chargeStages: 1,
-           eatable: !0,
-           chargeSound: "eat1",
-           chargeTime: 500,
- ... (2 more removed lines; see GitHub link above)
+         "White Wave": {
+           ttb: 2e3,
+           harvestType: "rock",
+           model: "CustomModel",
+           blockModel: "wave_white",
+           blockModelItem: !0,
+           twoDBlockItem: !0,
+           modelScale: 1,
+           customModelInfo: {
+             yOffset: -.5
+           }
```

#### 1476. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L7571-L7587` → after: `L11272-L11282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR11272) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L11272-L11282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L11272-L11282) · [Before (L7571-L7587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L7571-L7587)

```diff
-         "Date Pudding": {
-           displayName: {
-             translationKey: "item:datePudding"
-           },
-           type: "Chargeable",
-           textureInfo: "date_pudding",
-           weight: 1,
-           heldItemScale: 1,
-           stackable: !0,
-           description: {
-             translationKey: "item:datePuddingDescription"
-           },
-           chargeStages: 1,
-           eatable: !0,
-           chargeSound: "eat1",
-           chargeTime: 750,
- ... (1 more removed lines; see GitHub link above)
+         "Yellow Wave": {
+           ttb: 2e3,
+           harvestType: "rock",
+           model: "CustomModel",
+           blockModel: "wave_yellow",
+           blockModelItem: !0,
+           twoDBlockItem: !0,
+           modelScale: 1,
+           customModelInfo: {
+             yOffset: -.5
+           }
```

#### 1477. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L7589` → after: `L11284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR11284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L11284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L11284) · [Before (L7589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L7589)

```diff
-         Poop: {
+         ...(0, bU.Hb)("White Directional Arrow", {
```

#### 1478. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L7591-L7599` → after: `L11286-L11289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR11286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L11286-L11289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L11286-L11289) · [Before (L7591-L7599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L7591-L7599)

```diff
-             translationKey: "item:poop"
-           },
-           type: "Item",
-           textureInfo: "poop",
-           weight: 1,
-           heldItemScale: 1,
-           stackable: !0,
-           description: {
-             translationKey: "item:poopDescription"
+             translationKey: "item:directionalArrow",
+             params: {
+               colour: "$t(colour:white)"
+             }
```

#### 1479. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L7601-L7603` → after: `L11291-L11303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR11291) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L11291-L11303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L11291-L11303) · [Before (L7601-L7603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L7601-L7603)

```diff
-           secondaryDamage: 1
-         },
-         Fertiliser: {
+           ttb: 400,
+           itemTexture: "white_directional_arrow",
+           model: "rotatable",
+           harvestType: "cuttable",
+           rootMetaDesc: "White Directional Arrow|meta|rot1",
+           solid: !1,
+           blockModel: "White Directional Arrow",
+           modelScale: 8,
+           customModelInfo: {
+             yOffset: -.5
+           }
+         }),
+         ...(0, bU.Hb)("Orange Directional Arrow", {
```

#### 1480. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L7605` → after: `L11305-L11308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR11305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L11305-L11308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L11305-L11308) · [Before (L7605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L7605)

```diff
-             translationKey: "item:fertiliser"
+             translationKey: "item:directionalArrow",
+             params: {
+               colour: "$t(colour:orange)"
+             }
```

#### 1481. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L7607-L7613` → after: `L11310-L11319`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR11310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L11310-L11319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L11310-L11319) · [Before (L7607-L7613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L7607-L7613)

```diff
-           type: "Item",
-           textureInfo: "fertiliser",
-           weight: 1,
-           heldItemScale: 1,
-           stackable: !0,
-           description: {
-             translationKey: "item:fertiliserDescription"
+           ttb: 400,
+           itemTexture: "orange_directional_arrow",
+           model: "rotatable",
+           harvestType: "cuttable",
+           rootMetaDesc: "Orange Directional Arrow|meta|rot1",
+           solid: !1,
+           blockModel: "Orange Directional Arrow",
+           modelScale: 8,
+           customModelInfo: {
+             yOffset: -.5
```

#### 1482. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L7615-L7616` → after: `L11321-L11322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR11321) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L11321-L11322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L11321-L11322) · [Before (L7615-L7616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L7615-L7616)

```diff
-         },
-         Medkit: {
+         }),
+         ...(0, bU.Hb)("Magenta Directional Arrow", {
```

#### 1483. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L7618` → after: `L11324-L11327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR11324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L11324-L11327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L11324-L11327) · [Before (L7618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L7618)

```diff
-             translationKey: "item:medkit"
+             translationKey: "item:directionalArrow",
+             params: {
+               colour: "$t(colour:magenta)"
+             }
```

#### 1484. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L7620-L7626` → after: `L11329-L11341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR11329) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L11329-L11341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L11329-L11341) · [Before (L7620-L7626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L7620-L7626)

```diff
-           type: "Item",
-           textureInfo: "medkit",
-           weight: 1,
-           heldItemScale: 1,
-           stackable: !0
-         },
-         "Wood Spear": {
+           ttb: 400,
+           itemTexture: "magenta_directional_arrow",
+           model: "rotatable",
+           harvestType: "cuttable",
+           rootMetaDesc: "Magenta Directional Arrow|meta|rot1",
+           solid: !1,
+           blockModel: "Magenta Directional Arrow",
+           modelScale: 8,
+           customModelInfo: {
+             yOffset: -.5
+           }
+         }),
+         ...(0, bU.Hb)("Light Blue Directional Arrow", {
```

#### 1485. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L7628-L7637` → after: `L11343-L11346`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR11343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L11343-L11346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L11343-L11346) · [Before (L7628-L7637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L7628-L7637)

```diff
-             translationKey: "item:woodSpear"
-           },
-           type: "Tool",
-           textureInfo: "wood_spear",
-           weight: 1,
-           heldItemScale: 1.1,
-           damage: 18,
-           attackRange: 5,
-           description: {
-             translationKey: "item:spearDescription"
+             translationKey: "item:directionalArrow",
+             params: {
+               colour: "$t(colour:light_blue)"
+             }
```

#### 1486. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L7639-L7646` → after: `L11348-L11360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR11348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L11348-L11360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L11348-L11360) · [Before (L7639-L7646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L7639-L7646)

```diff
-           stackable: !1,
-           harvests: null,
-           multiplier: 2,
-           level: 1,
-           abilityCooldownMs: 1600,
-           dashImpulse: 18
-         },
-         "Stone Spear": {
+           ttb: 400,
+           itemTexture: "light_blue_directional_arrow",
+           model: "rotatable",
+           harvestType: "cuttable",
+           rootMetaDesc: "Light Blue Directional Arrow|meta|rot1",
+           solid: !1,
+           blockModel: "Light Blue Directional Arrow",
+           modelScale: 8,
+           customModelInfo: {
+             yOffset: -.5
+           }
+         }),
+         ...(0, bU.Hb)("Yellow Directional Arrow", {
```

#### 1487. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L7648-L7657` → after: `L11362-L11365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR11362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L11362-L11365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L11362-L11365) · [Before (L7648-L7657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L7648-L7657)

```diff
-             translationKey: "item:stoneSpear"
-           },
-           type: "Tool",
-           textureInfo: "stone_spear",
-           weight: 1,
-           heldItemScale: 1.1,
-           damage: 22,
-           attackRange: 5,
-           description: {
-             translationKey: "item:spearDescription"
+             translationKey: "item:directionalArrow",
+             params: {
+               colour: "$t(colour:yellow)"
+             }
```

#### 1488. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L7659-L7666` → after: `L11367-L11379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR11367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L11367-L11379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L11367-L11379) · [Before (L7659-L7666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L7659-L7666)

```diff
-           stackable: !1,
-           harvests: null,
-           multiplier: 2,
-           level: 2,
-           abilityCooldownMs: 1600,
-           dashImpulse: 20
-         },
-         "Iron Spear": {
+           ttb: 400,
+           itemTexture: "yellow_directional_arrow",
+           model: "rotatable",
+           harvestType: "cuttable",
+           rootMetaDesc: "Yellow Directional Arrow|meta|rot1",
+           solid: !1,
+           blockModel: "Yellow Directional Arrow",
+           modelScale: 8,
+           customModelInfo: {
+             yOffset: -.5
+           }
+         }),
+         ...(0, bU.Hb)("Lime Directional Arrow", {
```

#### 1489. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L7668-L7677` → after: `L11381-L11384`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR11381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L11381-L11384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L11381-L11384) · [Before (L7668-L7677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L7668-L7677)

```diff
-             translationKey: "item:ironSpear"
-           },
-           type: "Tool",
-           textureInfo: "iron_spear",
-           weight: 1,
-           heldItemScale: 1.1,
-           damage: 28,
-           attackRange: 5,
-           description: {
-             translationKey: "item:spearDescription"
+             translationKey: "item:directionalArrow",
+             params: {
+               colour: "$t(colour:lime)"
+             }
```

#### 1490. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L7679-L7686` → after: `L11386-L11398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR11386) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L11386-L11398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L11386-L11398) · [Before (L7679-L7686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L7679-L7686)

```diff
-           stackable: !1,
-           harvests: null,
-           multiplier: 2,
-           level: 3,
-           abilityCooldownMs: 1600,
-           dashImpulse: 22
-         },
-         "Gold Spear": {
+           ttb: 400,
+           itemTexture: "lime_directional_arrow",
+           model: "rotatable",
+           harvestType: "cuttable",
+           rootMetaDesc: "Lime Directional Arrow|meta|rot1",
+           solid: !1,
+           blockModel: "Lime Directional Arrow",
+           modelScale: 8,
+           customModelInfo: {
+             yOffset: -.5
+           }
+         }),
+         ...(0, bU.Hb)("Pink Directional Arrow", {
```

#### 1491. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L7688` → after: `L11400-L11403`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR11400) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L11400-L11403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L11400-L11403) · [Before (L7688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L7688)

```diff
-             translationKey: "item:goldSpear"
+             translationKey: "item:directionalArrow",
+             params: {
+               colour: "$t(colour:pink)"
+             }
```

#### 1492. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L7690-L7697` → after: `L11405-L11422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR11405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L11405-L11422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L11405-L11422) · [Before (L7690-L7697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L7690-L7697)

```diff
-           type: "Tool",
-           textureInfo: "gold_spear",
-           weight: 1,
-           heldItemScale: 1.1,
-           damage: 30,
-           attackRange: 5,
-           description: {
-             translationKey: "item:spearDescription"
+           ttb: 400,
+           itemTexture: "pink_directional_arrow",
+           model: "rotatable",
+           harvestType: "cuttable",
+           rootMetaDesc: "Pink Directional Arrow|meta|rot1",
+           solid: !1,
+           blockModel: "Pink Directional Arrow",
+           modelScale: 8,
+           customModelInfo: {
+             yOffset: -.5
+           }
+         }),
+         ...(0, bU.Hb)("Grey Directional Arrow", {
+           displayName: {
+             translationKey: "item:directionalArrow",
+             params: {
+ ... (2 more added lines; see GitHub link above)
```

#### 1493. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L7699-L7706` → after: `L11424-L11436`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR11424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L11424-L11436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L11424-L11436) · [Before (L7699-L7706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L7699-L7706)

```diff
-           stackable: !1,
-           harvests: null,
-           multiplier: 2,
-           level: 4,
-           abilityCooldownMs: 1600,
-           dashImpulse: 25
-         },
-         "Diamond Spear": {
+           ttb: 400,
+           itemTexture: "grey_directional_arrow",
+           model: "rotatable",
+           harvestType: "cuttable",
+           rootMetaDesc: "Grey Directional Arrow|meta|rot1",
+           solid: !1,
+           blockModel: "Grey Directional Arrow",
+           modelScale: 8,
+           customModelInfo: {
+             yOffset: -.5
+           }
+         }),
+         ...(0, bU.Hb)("Light Grey Directional Arrow", {
```

#### 1494. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L7708` → after: `L11438-L11441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR11438) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L11438-L11441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L11438-L11441) · [Before (L7708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L7708)

```diff
-             translationKey: "item:diamondSpear"
+             translationKey: "item:directionalArrow",
+             params: {
+               colour: "$t(colour:light_gray)"
+             }
```

#### 1495. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L7710-L7717` → after: `L11443-L11460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR11443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L11443-L11460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L11443-L11460) · [Before (L7710-L7717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L7710-L7717)

```diff
-           type: "Tool",
-           textureInfo: "diamond_spear",
-           weight: 1,
-           heldItemScale: 1.1,
-           damage: 32,
-           attackRange: 5,
-           description: {
-             translationKey: "item:spearDescription"
+           ttb: 400,
+           itemTexture: "light_grey_directional_arrow",
+           model: "rotatable",
+           harvestType: "cuttable",
+           rootMetaDesc: "Light Grey Directional Arrow|meta|rot1",
+           solid: !1,
+           blockModel: "Light Grey Directional Arrow",
+           modelScale: 8,
+           customModelInfo: {
+             yOffset: -.5
+           }
+         }),
+         ...(0, bU.Hb)("Cyan Directional Arrow", {
+           displayName: {
+             translationKey: "item:directionalArrow",
+             params: {
+ ... (2 more added lines; see GitHub link above)
```

#### 1496. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L7719-L7726` → after: `L11462-L11474`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR11462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L11462-L11474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L11462-L11474) · [Before (L7719-L7726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L7719-L7726)

```diff
-           stackable: !1,
-           harvests: null,
-           multiplier: 2,
-           level: 5,
-           abilityCooldownMs: 1600,
-           dashImpulse: 28
-         },
-         "Moonstone Spear": {
+           ttb: 400,
+           itemTexture: "cyan_directional_arrow",
+           model: "rotatable",
+           harvestType: "cuttable",
+           rootMetaDesc: "Cyan Directional Arrow|meta|rot1",
+           solid: !1,
+           blockModel: "Cyan Directional Arrow",
+           modelScale: 8,
+           customModelInfo: {
+             yOffset: -.5
+           }
+         }),
+         ...(0, bU.Hb)("Purple Directional Arrow", {
```

#### 1497. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L7728` → after: `L11476-L11479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR11476) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L11476-L11479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L11476-L11479) · [Before (L7728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L7728)

```diff
-             translationKey: "item:moonstoneSpear"
+             translationKey: "item:directionalArrow",
+             params: {
+               colour: "$t(colour:purple)"
+             }
```

#### 1498. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L7730-L7871` → after: `L11481-L11498`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR11481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L11481-L11498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L11481-L11498) · [Before (L7730-L7871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L7730-L7871)

```diff
-           type: "Tool",
-           textureInfo: "moonstone_spear",
-           weight: 1,
-           heldItemScale: 1.1,
-           damage: 32,
-           attackRange: 5,
-           description: {
-             translationKey: "item:spearDescription"
-           },
-           stackable: !1,
-           harvests: null,
-           multiplier: 2,
-           level: 5,
-           abilityCooldownMs: 1600,
-           dashImpulse: 28
-         },
- ... (126 more removed lines; see GitHub link above)
+           ttb: 400,
+           itemTexture: "purple_directional_arrow",
+           model: "rotatable",
+           harvestType: "cuttable",
+           rootMetaDesc: "Purple Directional Arrow|meta|rot1",
+           solid: !1,
+           blockModel: "Purple Directional Arrow",
+           modelScale: 8,
+           customModelInfo: {
+             yOffset: -.5
+           }
+         }),
+         ...(0, bU.Hb)("Blue Directional Arrow", {
+           displayName: {
+             translationKey: "item:directionalArrow",
+             params: {
+ ... (2 more added lines; see GitHub link above)
```

#### 1499. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L7873-L7878` → after: `L11500-L11512`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR11500) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L11500-L11512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L11500-L11512) · [Before (L7873-L7878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L7873-L7878)

```diff
-           stackable: !1,
-           harvests: null,
-           multiplier: 2,
-           level: 5
-         },
-         "Wood Boomerang": {
+           ttb: 400,
+           itemTexture: "blue_directional_arrow",
+           model: "rotatable",
+           harvestType: "cuttable",
+           rootMetaDesc: "Blue Directional Arrow|meta|rot1",
+           solid: !1,
+           blockModel: "Blue Directional Arrow",
+           modelScale: 8,
+           customModelInfo: {
+             yOffset: -.5
+           }
+         }),
+         ...(0, bU.Hb)("Brown Directional Arrow", {
```

#### 1500. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L7880` → after: `L11514-L11517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR11514) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L11514-L11517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L11514-L11517) · [Before (L7880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L7880)

```diff
-             translationKey: "item:woodBoomerang"
+             translationKey: "item:directionalArrow",
+             params: {
+               colour: "$t(colour:brown)"
+             }
```

#### 1501. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L7882-L7889` → after: `L11519-L11536`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR11519) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L11519-L11536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L11519-L11536) · [Before (L7882-L7889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L7882-L7889)

```diff
-           type: "Tool",
-           textureInfo: "wood_boomerang",
-           weight: 1,
-           heldItemScale: 1.1,
-           damage: 11,
-           secondaryDamage: 11,
-           description: {
-             translationKey: "item:boomerangDescription"
+           ttb: 400,
+           itemTexture: "brown_directional_arrow",
+           model: "rotatable",
+           harvestType: "cuttable",
+           rootMetaDesc: "Brown Directional Arrow|meta|rot1",
+           solid: !1,
+           blockModel: "Brown Directional Arrow",
+           modelScale: 8,
+           customModelInfo: {
+             yOffset: -.5
+           }
+         }),
+         ...(0, bU.Hb)("Green Directional Arrow", {
+           displayName: {
+             translationKey: "item:directionalArrow",
+             params: {
+ ... (2 more added lines; see GitHub link above)
```

#### 1502. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L7891-L7896` → after: `L11538-L11550`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR11538) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L11538-L11550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L11538-L11550) · [Before (L7891-L7896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L7891-L7896)

```diff
-           stackable: !1,
-           harvests: null,
-           multiplier: 2,
-           level: 1
-         },
-         "Stone Boomerang": {
+           ttb: 400,
+           itemTexture: "green_directional_arrow",
+           model: "rotatable",
+           harvestType: "cuttable",
+           rootMetaDesc: "Green Directional Arrow|meta|rot1",
+           solid: !1,
+           blockModel: "Green Directional Arrow",
+           modelScale: 8,
+           customModelInfo: {
+             yOffset: -.5
+           }
+         }),
+         ...(0, bU.Hb)("Red Directional Arrow", {
```

#### 1503. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L7898` → after: `L11552-L11555`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR11552) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L11552-L11555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L11552-L11555) · [Before (L7898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L7898)

```diff
-             translationKey: "item:stoneBoomerang"
+             translationKey: "item:directionalArrow",
+             params: {
+               colour: "$t(colour:red)"
+             }
```

#### 1504. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L7900-L7907` → after: `L11557-L11574`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR11557) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L11557-L11574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L11557-L11574) · [Before (L7900-L7907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L7900-L7907)

```diff
-           type: "Tool",
-           textureInfo: "stone_boomerang",
-           weight: 1,
-           heldItemScale: 1.1,
-           damage: 14,
-           secondaryDamage: 14,
-           description: {
-             translationKey: "item:boomerangDescription"
+           ttb: 400,
+           itemTexture: "red_directional_arrow",
+           model: "rotatable",
+           harvestType: "cuttable",
+           rootMetaDesc: "Red Directional Arrow|meta|rot1",
+           solid: !1,
+           blockModel: "Red Directional Arrow",
+           modelScale: 8,
+           customModelInfo: {
+             yOffset: -.5
+           }
+         }),
+         ...(0, bU.Hb)("Black Directional Arrow", {
+           displayName: {
+             translationKey: "item:directionalArrow",
+             params: {
+ ... (2 more added lines; see GitHub link above)
```

#### 1505. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L7909-L7912` → after: `L11576-L11675`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR11576) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L11576-L11675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L11576-L11675) · [Before (L7909-L7912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L7909-L7912)

```diff
-           stackable: !1,
-           harvests: null,
-           multiplier: 2,
-           level: 2
+           ttb: 400,
+           itemTexture: "black_directional_arrow",
+           model: "rotatable",
+           harvestType: "cuttable",
+           rootMetaDesc: "Black Directional Arrow|meta|rot1",
+           solid: !1,
+           blockModel: "Black Directional Arrow",
+           modelScale: 8,
+           customModelInfo: {
+             yOffset: -.5
+           }
+         }),
+         Bin: {
+           ttb: 2e3,
+           harvestType: "rock",
+           model: "CustomModel",
+ ... (84 more added lines; see GitHub link above)
```

#### 1506. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L7914` → after: `L11677-L11886`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR11677) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L11677-L11886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L11677-L11886) · [Before (L7914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L7914)

```diff
-         "Iron Boomerang": {
+         UFO: {
+           ttb: 2e3,
+           harvestType: "rock",
+           model: "CustomModel",
+           blockModel: "ufo",
+           blockModelItem: !0,
+           twoDBlockItem: !0,
+           modelScale: 1
+         },
+         ...(0, bU.ob)("Torch", {
+           ttb: 300,
+           harvestType: "cuttable",
+           itemTexture: "torch",
+           solid: !1,
+           model: "CustomModel",
+           modelScale: 8,
+ ... (194 more added lines; see GitHub link above)
```

#### 1507. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L7916-L7925` → after: `L11888`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR11888) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L11888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L11888) · [Before (L7916-L7925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L7916-L7925)

```diff
-             translationKey: "item:ironBoomerang"
-           },
-           type: "Tool",
-           textureInfo: "iron_boomerang",
-           weight: 1,
-           heldItemScale: 1.1,
-           damage: 17,
-           secondaryDamage: 17,
-           description: {
-             translationKey: "item:boomerangDescription"
+             translationKey: "item:overgrownGrassBlock"
```

#### 1508. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L7927-L7930` → after: `L11890-L11896`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR11890) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L11890-L11896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L11890-L11896) · [Before (L7927-L7930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L7927-L7930)

```diff
-           stackable: !1,
-           harvests: null,
-           multiplier: 2,
-           level: 3
+           ttb: 720,
+           textureInfo: "grass_top",
+           harvestType: "granule",
+           soundType: {
+             break: "grass",
+             place: "grass"
+           }
```

#### 1509. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L7932` → after: `L11898`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR11898) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L11898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L11898) · [Before (L7932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L7932)

```diff
-         "Gold Boomerang": {
+         "Overgrown Pine Grass Block": {
```

#### 1510. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L7934-L7943` → after: `L11900`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR11900) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L11900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L11900) · [Before (L7934-L7943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L7934-L7943)

```diff
-             translationKey: "item:goldBoomerang"
-           },
-           type: "Tool",
-           textureInfo: "gold_boomerang",
-           weight: 1,
-           heldItemScale: 1.1,
-           damage: 19,
-           secondaryDamage: 19,
-           description: {
-             translationKey: "item:boomerangDescription"
+             translationKey: "item:overgrownPineGrassBlock"
```

#### 1511. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L7945-L7948` → after: `L11902-L11908`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR11902) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L11902-L11908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L11902-L11908) · [Before (L7945-L7948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L7945-L7948)

```diff
-           stackable: !1,
-           harvests: null,
-           multiplier: 2,
-           level: 4
+           ttb: 720,
+           textureInfo: "pine_grass_block",
+           harvestType: "granule",
+           soundType: {
+             break: "grass",
+             place: "grass"
+           }
```

#### 1512. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L7950` → after: `L11910`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR11910) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L11910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L11910) · [Before (L7950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L7950)

```diff
-         "Diamond Boomerang": {
+         "Overgrown Jungle Grass Block": {
```

#### 1513. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L7952` → after: `L11912`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR11912) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L11912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L11912) · [Before (L7952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L7952)

```diff
-             translationKey: "item:diamondBoomerang"
+             translationKey: "item:overgrownJungleGrassBlock"
```

#### 1514. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L7954-L7961` → after: `L11914-L11927`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR11914) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L11914-L11927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L11914-L11927) · [Before (L7954-L7961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L7954-L7961)

```diff
-           type: "Tool",
-           textureInfo: "diamond_boomerang",
-           weight: 1,
-           heldItemScale: 1.1,
-           damage: 20,
-           secondaryDamage: 20,
-           description: {
-             translationKey: "item:boomerangDescription"
+           ttb: 720,
+           textureInfo: "jungle_grass_block",
+           harvestType: "granule",
+           soundType: {
+             break: "grass",
+             place: "grass"
+           }
+         },
+         "Smoke Block": {
+           displayName: "Smoke Block",
+           ttb: 100,
+           textureInfo: {
+             animTextures: ["smoke0", "smoke1", "smoke2", "smoke3"],
+             animationInterval: 400
```

#### 1515. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L7963-L7966` → after: `L11929-L11932`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR11929) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L11929-L11932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L11929-L11932) · [Before (L7963-L7966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L7963-L7966)

```diff
-           stackable: !1,
-           harvests: null,
-           multiplier: 2,
-           level: 5
+           transTex: !0,
+           solid: !1,
+           drops: null,
+           harvestType: "cuttable"
```

#### 1516. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L7968` → after: `L11934`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR11934) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L11934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L11934) · [Before (L7968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L7968)

```diff
-         "Moonstone Boomerang": {
+         ...(0, bU.tb)("Pipe", "pipe", {
```

#### 1517. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L7970` → after: `L11936`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR11936) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L11936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L11936) · [Before (L7970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L7970)

```diff
-             translationKey: "item:moonstoneBoomerang"
+             translationKey: "item:pipe"
```

#### 1518. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L7979` → after: `L11939`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR11939) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L11939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L11939) · [Before (L7979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L7979)

```diff
-             translationKey: "item:boomerangDescription"
+             translationKey: "item:pipeDescription"
```

#### 1519. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L7981-L7986` → after: `L11941-L11953`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR11941) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L11941-L11953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L11941-L11953) · [Before (L7981-L7986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L7981-L7986)

```diff
-           stackable: !1,
-           harvests: null,
-           multiplier: 2,
-           level: 5
-         },
-         "Wood Club": {
+           ttb: 600,
+           itemTexture: "pipe",
+           model: "CustomModel",
+           harvestType: "rock",
+           solid: !1,
+           blockModelItem: !0,
+           modelScale: 8,
+           heldItemScale: 6,
+           particlesIgnoreBlack: !0,
+           rootMetaDesc: "Pipe|meta|conn|none"
+         }),
+         ...(0, bU.y)(),
+         "Auto Crafter": {
```

#### 1520. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L7988` → after: `L11955`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR11955) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L11955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L11955) · [Before (L7988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L7988)

```diff
-             translationKey: "item:woodClub"
+             translationKey: "item:autoCrafter"
```

#### 1521. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L7998` → after: `L11958`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR11958) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L11958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L11958) · [Before (L7998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L7998)

```diff
-             translationKey: "item:clubDescription"
+             translationKey: "item:autoCrafterDescription"
```

#### 1522. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L8000-L8003` → after: `L11960-L11965`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR11960) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L11960-L11965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L11960-L11965) · [Before (L8000-L8003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L8000-L8003)

```diff
-           stackable: !1,
-           harvests: null,
-           multiplier: 2,
-           level: 1
+           ttb: 3600,
+           textureInfo: ["autocrafter_side", "crafting_table_top", "autocrafter_bottom"],
+           texturePerSide: [0, 0, 1, 2, 0, 0],
+           harvestType: "rock",
+           particlesIgnoreBlack: !0,
+           altActionable: !0
```

#### 1523. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L8005` → after: `L11967-L11968`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR11967) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L11967-L11968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L11967-L11968) · [Before (L8005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L8005)

```diff
-         "Stone Club": {
+         ...(0, bU.Eb)(),
+         ...(0, bU.tb)("Extractor Pipe", "extractor_pipe", {
```

#### 1524. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L8007` → after: `L11970`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR11970) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L11970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L11970) · [Before (L8007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L8007)

```diff
-             translationKey: "item:stoneClub"
+             translationKey: "item:extractorPipe"
```

#### 1525. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L8017` → after: `L11973`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR11973) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L11973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L11973) · [Before (L8017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L8017)

```diff
-             translationKey: "item:clubDescription"
+             translationKey: "item:extractorPipeDescription"
```

#### 1526. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L8019-L8024` → after: `L11975-L11986`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR11975) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L11975-L11986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L11975-L11986) · [Before (L8019-L8024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L8019-L8024)

```diff
-           stackable: !1,
-           harvests: null,
-           multiplier: 2,
-           level: 2
-         },
-         "Iron Club": {
+           ttb: 600,
+           itemTexture: "extractor_pipe",
+           model: "CustomModel",
+           harvestType: "rock",
+           solid: !1,
+           modelScale: 8,
+           heldItemScale: 6,
+           blockModelItem: !0,
+           particlesIgnoreBlack: !0,
+           rootMetaDesc: "Extractor Pipe|meta|conn|none"
+         }),
+         "Splitter Pipe": {
```

#### 1527. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L8026` → after: `L11988`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR11988) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L11988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L11988) · [Before (L8026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L8026)

```diff
-             translationKey: "item:ironClub"
+             translationKey: "item:splitterPipe"
```

#### 1528. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L8036` → after: `L11991`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR11991) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L11991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L11991) · [Before (L8036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L8036)

```diff
-             translationKey: "item:clubDescription"
+             translationKey: "item:splitterPipeDescription"
```

#### 1529. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L8038-L8041` → after: `L11993-L12002`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR11993) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L11993-L12002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L11993-L12002) · [Before (L8038-L8041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L8038-L8041)

```diff
-           stackable: !1,
-           harvests: null,
-           multiplier: 2,
-           level: 3
+           ttb: 600,
+           itemTexture: "splitter_pipe",
+           model: "CustomModel",
+           blockModel: "splitter_pipe",
+           blockModelItem: !0,
+           harvestType: "rock",
+           solid: !1,
+           modelScale: 8,
+           heldItemScale: 6,
+           particlesIgnoreBlack: !0
```

#### 1530. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L8043` → after: `L12004-L12005`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR12004) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L12004-L12005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L12004-L12005) · [Before (L8043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L8043)

```diff
-         "Gold Club": {
+         ...(0, bU.Tb)(),
+         ...(0, bU.tb)("Wire", "wire", {
```

#### 1531. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L8045` → after: `L12007`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR12007) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L12007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L12007) · [Before (L8045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L8045)

```diff
-             translationKey: "item:goldClub"
+             translationKey: "item:wire"
```

#### 1532. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L8055` → after: `L12010`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR12010) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L12010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L12010) · [Before (L8055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L8055)

```diff
-             translationKey: "item:clubDescription"
+             translationKey: "item:wireDescription"
```

#### 1533. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L8057-L8062` → after: `L12012-L12023`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR12012) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L12012-L12023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L12012-L12023) · [Before (L8057-L8062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L8057-L8062)

```diff
-           stackable: !1,
-           harvests: null,
-           multiplier: 2,
-           level: 4
-         },
-         "Diamond Club": {
+           ttb: 400,
+           itemTexture: "wire",
+           model: "CustomModel",
+           harvestType: "rock",
+           solid: !1,
+           modelScale: 8,
+           heldItemScale: 6,
+           blockModelItem: !0,
+           particlesIgnoreBlack: !0,
+           rootMetaDesc: "Wire|meta|conn|none"
+         }),
+         ...(0, bU.X)("Filter Pipe", "filter_pipe", "pz", {
```

#### 1534. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L8064` → after: `L12025`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR12025) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L12025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L12025) · [Before (L8064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L8064)

```diff
-             translationKey: "item:diamondClub"
+             translationKey: "item:filterPipe"
```

#### 1535. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L8074` → after: `L12028`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR12028) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L12028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L12028) · [Before (L8074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L8074)

```diff
-             translationKey: "item:clubDescription"
+             translationKey: "item:filterPipeDescription"
```

#### 1536. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L8076-L8081` → after: `L12030-L12042`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR12030) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L12030-L12042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L12030-L12042) · [Before (L8076-L8081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L8076-L8081)

```diff
-           stackable: !1,
-           harvests: null,
-           multiplier: 2,
-           level: 5
-         },
-         "Moonstone Club": {
+           ttb: 600,
+           itemTexture: "filter_pipe",
+           model: "CustomModel",
+           harvestType: "rock",
+           solid: !1,
+           modelScale: 8,
+           heldItemScale: 6,
+           blockModelItem: !0,
+           particlesIgnoreBlack: !0,
+           altActionable: !0,
+           rootMetaDesc: "Filter Pipe|meta|input|none"
+         }),
+         ...(0, bU.eb)("Merger Pipe", "merger_pipe", "pz", {
```

#### 1537. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L8083` → after: `L12044`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR12044) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L12044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L12044) · [Before (L8083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L8083)

```diff
-             translationKey: "item:moonstoneClub"
+             translationKey: "item:mergerPipe"
```

#### 1538. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L8093` → after: `L12047`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR12047) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L12047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L12047) · [Before (L8093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L8093)

```diff
-             translationKey: "item:clubDescription"
+             translationKey: "item:mergerPipeDescription"
```

#### 1539. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L8095-L8100` → after: `L12049-L12061`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR12049) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L12049-L12061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L12049-L12061) · [Before (L8095-L8100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L8095-L8100)

```diff
-           stackable: !1,
-           harvests: null,
-           multiplier: 2,
-           level: 5
-         },
-         "Wood Mace": {
+           ttb: 600,
+           itemTexture: "merger_pipe",
+           model: "CustomModel",
+           harvestType: "rock",
+           solid: !1,
+           modelScale: 8,
+           heldItemScale: 6,
+           blockModelItem: !0,
+           particlesIgnoreBlack: !0,
+           altActionable: !0,
+           rootMetaDesc: "Merger Pipe|meta|output|none"
+         }),
+         "Auto Harvester": {
```
