# Changed — Bundle Modifications Report (Part 035 / 087)

- **Updated at**: `2026-12-04T01:13 JST`
- **Part**: `35 / 87` (**399** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 034](part-034.md) · [Part 036 →](part-036.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/92.js` (rnibpp.06cc369f → gn1nl.b9ab5dee · continued)

- **File**: `bundles/bloxd.io/chunks/js/92.js` (1679 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca)

#### 751. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L3958` → after: `L5337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR5337) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L5337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L5337) · [Before (L3958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L3958)

```diff
-             translationKey: "item:slownessPotionII"
+             translationKey: "item:engravedRedSandstoneSlab"
```

#### 752. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L3960-L3970` → after: `L5339-L5349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR5339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L5339-L5349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L5339-L5349) · [Before (L3960-L3970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L3960-L3970)

```diff
-           type: "Chargeable",
-           textureInfo: "slowness_potion",
-           weight: 1,
-           heldItemScale: 1,
-           heldItemGlb: "Slowness Potion",
-           eatable: !0,
-           chargeSound: "drink",
-           stackable: !1,
-           afterEatenItem: "Empty Bottle",
-           description: {
-             translationKey: "item:slownessPotionDescription"
+           ttb: 640,
+           textureInfo: ["slab_chiseled_red_sandstone_side", "chiseled_red_sandstone"],
+           texturePerSide: [0, 0, 1, 1, 0, 0],
+           model: "Slab",
+           harvestType: "rock",
+           slabFullBlock: "Engraved Red Sandstone",
+           rootMetaDesc: "Engraved Red Sandstone Slab|meta|rot1|bot"
+         }),
+         ...(0, bU.Nb)("Marked Red Sandstone Slab", {
+           displayName: {
+             translationKey: "item:markedRedSandstoneSlab"
```

#### 753. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L3972-L3976` → after: `L5351-L5359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR5351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L5351-L5359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L5351-L5359) · [Before (L3972-L3976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L3972-L3976)

```diff
-           chargeStages: 1,
-           chargeTime: 1600,
-           rootMetaDesc: "Slowness Potion II|meta|charging1"
-         },
-         "Splash Slowness Potion": {
+           ttb: 640,
+           textureInfo: ["slab_cut_red_sandstone_side", "cut_red_sandstone"],
+           texturePerSide: [0, 0, 1, 1, 0, 0],
+           model: "Slab",
+           harvestType: "rock",
+           slabFullBlock: "Marked Red Sandstone",
+           rootMetaDesc: "Marked Red Sandstone Slab|meta|rot1|bot"
+         }),
+         ...(0, bU.Nb)("Red Sandstone Bricks Slab", {
```

#### 754. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L3978` → after: `L5361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR5361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L5361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L5361) · [Before (L3978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L3978)

```diff
-             translationKey: "item:splashSlownessPotion"
+             translationKey: "item:redSandstoneBricksSlab"
```

#### 755. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L3980-L3986` → after: `L5363-L5373`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR5363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L5363-L5373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L5363-L5373) · [Before (L3980-L3986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L3980-L3986)

```diff
-           type: "Item",
-           textureInfo: "splash_slowness_potion",
-           weight: 1,
-           heldItemScale: 1,
-           stackable: !1,
-           description: {
-             translationKey: "item:splashSlownessPotionDescription"
+           ttb: 640,
+           textureInfo: ["slab_red_sandstone_brick_side", "red_sandstone_brick"],
+           texturePerSide: [0, 0, 1, 1, 0, 0],
+           model: "Slab",
+           harvestType: "rock",
+           slabFullBlock: "Red Sandstone Bricks",
+           rootMetaDesc: "Red Sandstone Bricks Slab|meta|rot1|bot"
+         }),
+         ...(0, bU.Nb)("Bricks Slab", {
+           displayName: {
+             translationKey: "item:bricksSlab"
```

#### 756. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L3988` → after: `L5375-L5449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR5375) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L5375-L5449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L5375-L5449) · [Before (L3988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L3988)

```diff
-           rootMetaDesc: "Splash Slowness Potion|meta|charging1"
+           ttb: 1600,
+           textureInfo: ["slab_brick_side", "brick"],
+           texturePerSide: [0, 0, 1, 1, 0, 0],
+           model: "Slab",
+           harvestType: "rock",
+           slabFullBlock: "Bricks",
+           rootMetaDesc: "Bricks Slab|meta|rot1|bot"
+         }),
+         ...(0, bU.Nb)("Ice Bricks Slab", {
+           displayName: {
+             translationKey: "item:iceBricksSlab"
+           },
+           ttb: 1200,
+           textureInfo: ["slab_ice_brick_side", "ice_brick"],
+           texturePerSide: [0, 0, 1, 1, 0, 0],
+           model: "Slab",
+ ... (59 more added lines; see GitHub link above)
```

#### 757. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L3990` → after: `L5451`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR5451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L5451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L5451) · [Before (L3990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L3990)

```diff
-         "Splash Slowness Potion II": {
+         "Plum Block": {
```

#### 758. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L3992` → after: `L5453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR5453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L5453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L5453) · [Before (L3992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L3992)

```diff
-             translationKey: "item:splashSlownessPotionII"
+             translationKey: "item:plumBlock"
```

#### 759. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L3994-L4003` → after: `L5455-L5458`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR5455) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L5455-L5458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L5455-L5458) · [Before (L3994-L4003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L3994-L4003)

```diff
-           type: "Item",
-           textureInfo: "splash_slowness_potion",
-           weight: 1,
-           heldItemScale: 1,
-           heldItemGlb: "Splash Slowness Potion",
-           stackable: !1,
-           description: {
-             translationKey: "item:splashSlownessPotionDescription"
-           },
-           rootMetaDesc: "Splash Slowness Potion II|meta|charging1"
+           ttb: 600,
+           textureInfo: ["plum_block_side", "plum_block_top", "plum_block_bottom"],
+           texturePerSide: [0, 0, 1, 2, 0, 0],
+           harvestType: "wood"
```

#### 760. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L4005` → after: `L5460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR5460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L5460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L5460) · [Before (L4005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L4005)

```diff
-         "Arrow of Slowness": {
+         "Coconut Block": {
```

#### 761. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L4007` → after: `L5462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR5462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L5462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L5462) · [Before (L4007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L4007)

```diff
-             translationKey: "item:arrowOfSlowness"
+             translationKey: "item:coconutBlock"
```

#### 762. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L4009-L4014` → after: `L5464-L5467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR5464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L5464-L5467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L5464-L5467) · [Before (L4009-L4014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L4009-L4014)

```diff
-           type: "Item",
-           textureInfo: "slowness_arrow",
-           weight: 1,
-           heldItemScale: 1,
-           stackable: !0,
-           secondaryDamage: 1
+           ttb: 600,
+           textureInfo: ["coconut_block_side", "coconut_block_top", "coconut_block_bottom"],
+           texturePerSide: [0, 0, 1, 2, 0, 0],
+           harvestType: "wood"
```

#### 763. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L4016` → after: `L5469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR5469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L5469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L5469) · [Before (L4016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L4016)

```diff
-         "Poison Potion": {
+         "Pear Log": {
```

#### 764. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L4018` → after: `L5471`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR5471) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L5471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L5471) · [Before (L4018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L4018)

```diff
-             translationKey: "item:poisonPotion"
+             translationKey: "item:pearLog"
```

#### 765. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L4020-L4033` → after: `L5473-L5475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR5473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L5473-L5475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L5473-L5475) · [Before (L4020-L4033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L4020-L4033)

```diff
-           type: "Chargeable",
-           textureInfo: "poison",
-           weight: 1,
-           heldItemScale: 1,
-           eatable: !0,
-           chargeSound: "drink",
-           stackable: !1,
-           afterEatenItem: "Empty Bottle",
-           description: {
-             translationKey: "item:poisonPotionDescription"
-           },
-           chargeStages: 1,
-           chargeTime: 1600,
-           rootMetaDesc: "Poison Potion|meta|charging1"
+           ttb: 2400,
+           textureInfo: "log_pear",
+           harvestType: "wood"
```

#### 766. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L4035` → after: `L5477`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR5477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L5477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L5477) · [Before (L4035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L4035)

```diff
-         "Poison Potion II": {
+         "Pear Wood Planks": {
```

#### 767. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L4037-L4049` → after: `L5479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR5479) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L5479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L5479) · [Before (L4037-L4049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L4037-L4049)

```diff
-             translationKey: "item:poisonPotionII"
-           },
-           type: "Chargeable",
-           textureInfo: "poison",
-           weight: 1,
-           heldItemScale: 1,
-           heldItemGlb: "Poison Potion",
-           eatable: !0,
-           chargeSound: "drink",
-           stackable: !1,
-           afterEatenItem: "Empty Bottle",
-           description: {
-             translationKey: "item:poisonPotionDescription"
+             translationKey: "item:pearWoodPlanks"
```

#### 768. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L4051-L4053` → after: `L5481-L5483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR5481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L5481-L5483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L5481-L5483) · [Before (L4051-L4053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L4051-L4053)

```diff
-           chargeStages: 1,
-           chargeTime: 1600,
-           rootMetaDesc: "Poison Potion II|meta|charging1"
+           ttb: 1800,
+           textureInfo: "planks_pear",
+           harvestType: "wood"
```

#### 769. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L4055` → after: `L5485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR5485) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L5485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L5485) · [Before (L4055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L4055)

```diff
-         "Splash Poison Potion": {
+         "Pear Leaves": {
```

#### 770. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L4057-L4065` → after: `L5487`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR5487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L5487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L5487) · [Before (L4057-L4065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L4057-L4065)

```diff
-             translationKey: "item:splashPoisonPotion"
-           },
-           type: "Item",
-           textureInfo: "splash_poison",
-           weight: 1,
-           heldItemScale: 1,
-           stackable: !1,
-           description: {
-             translationKey: "item:splashPoisonPotionDescription"
+             translationKey: "item:pearLeaves"
```

#### 771. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L4067` → after: `L5489-L5491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR5489) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L5489-L5491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L5489-L5491) · [Before (L4067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L4067)

```diff
-           rootMetaDesc: "Splash Poison Potion|meta|charging1"
+           ttb: 350,
+           textureInfo: "leaves_pear",
+           harvestType: "cuttable"
```

#### 772. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L4069` → after: `L5493`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR5493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L5493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L5493) · [Before (L4069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L4069)

```diff
-         "Splash Poison Potion II": {
+         "Pear Door": {
```

#### 773. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L4071-L4080` → after: `L5495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR5495) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L5495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L5495) · [Before (L4071-L4080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L4071-L4080)

```diff
-             translationKey: "item:splashPoisonPotionII"
-           },
-           type: "Item",
-           textureInfo: "splash_poison",
-           weight: 1,
-           heldItemScale: 1,
-           heldItemGlb: "Splash Poison Potion",
-           stackable: !1,
-           description: {
-             translationKey: "item:splashPoisonPotionDescription"
+             translationKey: "item:pearDoor"
```

#### 774. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L4082` → after: `L5497-L5541`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR5497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L5497-L5541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L5497-L5541) · [Before (L4082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L4082)

```diff
-           rootMetaDesc: "Splash Poison Potion II|meta|charging1"
+           ttb: 3600,
+           itemTexture: "pear_door",
+           model: "door",
+           harvestType: "wood",
+           rootMetaDesc: "Pear Door|meta|rot1|closed",
+           particlesIgnoreBlack: !0,
+           blockModel: "Pear Door"
+         },
+         "Pear Door|meta|rot1|open": {
+           ttb: 3600,
+           harvestType: "wood"
+         },
+         "Pear Door|meta|rot2|closed": {
+           ttb: 3600,
+           harvestType: "wood"
+         },
+ ... (29 more added lines; see GitHub link above)
```

#### 775. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L4084` → after: `L5543-L5658`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR5543) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L5543-L5658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L5543-L5658) · [Before (L4084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L4084)

```diff
-         "Arrow of Poison": {
+         "_Pear Door Top|meta|rot1|open": {
+           ttb: 3600,
+           harvestType: "wood",
+           drops: "Pear Door"
+         },
+         "_Pear Door Top|meta|rot2|closed": {
+           ttb: 3600,
+           harvestType: "wood",
+           drops: "Pear Door"
+         },
+         "_Pear Door Top|meta|rot2|open": {
+           ttb: 3600,
+           harvestType: "wood",
+           drops: "Pear Door"
+         },
+         "_Pear Door Top|meta|rot3|closed": {
+ ... (100 more added lines; see GitHub link above)
```

#### 776. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L4086` → after: `L5660`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR5660) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L5660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L5660) · [Before (L4086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L4086)

```diff
-             translationKey: "item:arrowOfPoison"
+             translationKey: "item:pearBlock"
```

#### 777. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L4088-L4093` → after: `L5662-L5665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR5662) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L5662-L5665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L5662-L5665) · [Before (L4088-L4093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L4088-L4093)

```diff
-           type: "Item",
-           textureInfo: "poison_arrow",
-           weight: 1,
-           heldItemScale: 1,
-           stackable: !0,
-           secondaryDamage: 1
+           ttb: 600,
+           textureInfo: ["pear_block_side", "pear_block_top", "pear_block_bottom"],
+           texturePerSide: [0, 0, 1, 2, 0, 0],
+           harvestType: "wood"
```

#### 778. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L4095` → after: `L5667`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR5667) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L5667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L5667) · [Before (L4095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L4095)

```diff
-         "Weakness Potion": {
+         "Compressed Messy Stone": {
```

#### 779. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L4097` → after: `L5669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR5669) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L5669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L5669) · [Before (L4097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L4097)

```diff
-             translationKey: "item:weaknessPotion"
+             translationKey: "item:compressedMessyStone"
```

#### 780. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L4099-L4112` → after: `L5671-L5673`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR5671) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L5671-L5673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L5671-L5673) · [Before (L4099-L4112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L4099-L4112)

```diff
-           type: "Chargeable",
-           textureInfo: "weakness_potion",
-           weight: 1,
-           heldItemScale: 1,
-           eatable: !0,
-           chargeSound: "drink",
-           stackable: !1,
-           afterEatenItem: "Empty Bottle",
-           description: {
-             translationKey: "item:weaknessPotionDescription"
-           },
-           chargeStages: 1,
-           chargeTime: 1600,
-           rootMetaDesc: "Weakness Potion|meta|charging1"
+           ttb: 12e3,
+           textureInfo: "compressed_messy_stone",
+           harvestType: "rock"
```

#### 781. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L4114` → after: `L5675`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR5675) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L5675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L5675) · [Before (L4114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L4114)

```diff
-         "Weakness Potion II": {
+         "Extra Compressed Messy Stone": {
```

#### 782. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L4116-L4128` → after: `L5677`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR5677) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L5677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L5677) · [Before (L4116-L4128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L4116-L4128)

```diff
-             translationKey: "item:weaknessPotionII"
-           },
-           type: "Chargeable",
-           textureInfo: "weakness_potion",
-           weight: 1,
-           heldItemScale: 1,
-           heldItemGlb: "Weakness Potion",
-           eatable: !0,
-           chargeSound: "drink",
-           stackable: !1,
-           afterEatenItem: "Empty Bottle",
-           description: {
-             translationKey: "item:weaknessPotionDescription"
+             translationKey: "item:extraCompressedMessyStone"
```

#### 783. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L4130-L4132` → after: `L5679-L5681`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR5679) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L5679-L5681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L5679-L5681) · [Before (L4130-L4132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L4130-L4132)

```diff
-           chargeStages: 1,
-           chargeTime: 1600,
-           rootMetaDesc: "Weakness Potion II|meta|charging1"
+           ttb: 24e3,
+           textureInfo: "extra_compressed_messy_stone",
+           harvestType: "rock"
```

#### 784. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L4134` → after: `L5683`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR5683) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L5683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L5683) · [Before (L4134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L4134)

```diff
-         "Splash Weakness Potion": {
+         "Super Compressed Messy Stone": {
```

#### 785. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L4136` → after: `L5685`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR5685) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L5685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L5685) · [Before (L4136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L4136)

```diff
-             translationKey: "item:splashWeaknessPotion"
+             translationKey: "item:superCompressedMessyStone"
```

#### 786. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L4138-L4145` → after: `L5687-L5689`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR5687) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L5687-L5689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L5687-L5689) · [Before (L4138-L4145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L4138-L4145)

```diff
-           type: "Item",
-           textureInfo: "splash_weakness_potion",
-           weight: 1,
-           heldItemScale: 1,
-           stackable: !1,
-           description: {
-             translationKey: "item:splashWeaknessPotionDescription"
-           }
+           ttb: 36e3,
+           textureInfo: "super_compressed_messy_stone",
+           harvestType: "rock"
```

#### 787. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L4147` → after: `L5691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR5691) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L5691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L5691) · [Before (L4147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L4147)

```diff
-         "Splash Weakness Potion II": {
+         "Hyper Compressed Messy Stone": {
```

#### 788. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L4149` → after: `L5693`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR5693) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L5693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L5693) · [Before (L4149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L4149)

```diff
-             translationKey: "item:splashWeaknessPotionII"
+             translationKey: "item:hyperCompressedMessyStone"
```

#### 789. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L4151-L4159` → after: `L5695-L5697`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR5695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L5695-L5697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L5695-L5697) · [Before (L4151-L4159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L4151-L4159)

```diff
-           type: "Item",
-           textureInfo: "splash_weakness_potion",
-           weight: 1,
-           heldItemScale: 1,
-           heldItemGlb: "Splash Weakness Potion",
-           stackable: !1,
-           description: {
-             translationKey: "item:splashWeaknessPotionDescription"
-           }
+           ttb: 48e3,
+           textureInfo: "hyper_compressed_messy_stone",
+           harvestType: "rock"
```

#### 790. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L4161` → after: `L5699`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR5699) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L5699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L5699) · [Before (L4161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L4161)

```diff
-         "Arrow of Weakness": {
+         "Ultra Compressed Messy Stone": {
```

#### 791. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L4163` → after: `L5701`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR5701) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L5701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L5701) · [Before (L4163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L4163)

```diff
-             translationKey: "item:arrowOfWeakness"
+             translationKey: "item:ultraCompressedMessyStone"
```

#### 792. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L4165-L4170` → after: `L5703-L5705`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR5703) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L5703-L5705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L5703-L5705) · [Before (L4165-L4170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L4165-L4170)

```diff
-           type: "Item",
-           textureInfo: "weakness_arrow",
-           weight: 1,
-           heldItemScale: 1,
-           stackable: !0,
-           secondaryDamage: 1
+           ttb: 6e4,
+           textureInfo: "ultra_compressed_messy_stone",
+           harvestType: "rock"
```

#### 793. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L4172` → after: `L5707`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR5707) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L5707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L5707) · [Before (L4172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L4172)

```diff
-         "Instant Damage Potion": {
+         "Mega Compressed Messy Stone": {
```

#### 794. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L4174-L4185` → after: `L5709`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR5709) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L5709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L5709) · [Before (L4174-L4185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L4174-L4185)

```diff
-             translationKey: "item:instantDamagePotion"
-           },
-           type: "Chargeable",
-           textureInfo: "instant_damage_potion",
-           weight: 1,
-           heldItemScale: 1,
-           eatable: !0,
-           chargeSound: "drink",
-           stackable: !1,
-           afterEatenItem: "Empty Bottle",
-           description: {
-             translationKey: "item:instantDamagePotionDescription"
+             translationKey: "item:megaCompressedMessyStone"
```

#### 795. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L4187-L4189` → after: `L5711-L5713`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR5711) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L5711-L5713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L5711-L5713) · [Before (L4187-L4189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L4187-L4189)

```diff
-           chargeStages: 1,
-           chargeTime: 1600,
-           rootMetaDesc: "Instant Damage Potion|meta|charging1"
+           ttb: 72e3,
+           textureInfo: "mega_compressed_messy_stone",
+           harvestType: "rock"
```

#### 796. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L4191` → after: `L5715`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR5715) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L5715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L5715) · [Before (L4191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L4191)

```diff
-         "Instant Damage Potion II": {
+         ...(0, bU.Hb)("Board", {
```

#### 797. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L4193` → after: `L5717`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR5717) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L5717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L5717) · [Before (L4193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L4193)

```diff
-             translationKey: "item:instantDamagePotionII"
+             translationKey: "item:board"
```

#### 798. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L4195-L4197` → after: `L5719-L5735`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR5719) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L5719-L5735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L5719-L5735) · [Before (L4195-L4197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L4195-L4197)

```diff
-           type: "Chargeable",
-           textureInfo: "instant_damage_potion",
-           weight: 1,
+           ttb: 1200,
+           itemTexture: "board",
+           model: "rotatableOffset",
+           harvestType: "wood",
+           solid: !1,
+           rootMetaDesc: "Board|meta|rot1",
+           particlesIgnoreBlack: !0,
+           modelScale: .8,
+           blockModel: "Board"
+         }),
+         Net: {
+           displayName: {
+             translationKey: "item:net"
+           },
+           ttb: 400,
+           textureInfo: "net",
+ ... (1 more added lines; see GitHub link above)
```

#### 799. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L4199-L4203` → after: `L5737-L5738`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR5737) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L5737-L5738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L5737-L5738) · [Before (L4199-L4203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L4199-L4203)

```diff
-           heldItemGlb: "Instant Damage Potion",
-           eatable: !0,
-           chargeSound: "drink",
-           stackable: !1,
-           afterEatenItem: "Empty Bottle",
+           solid: !1,
+           harvestType: "wood",
```

#### 800. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L4205` → after: `L5740`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR5740) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L5740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L5740) · [Before (L4205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L4205)

```diff
-             translationKey: "item:instantDamagePotionDescription"
+             translationKey: "item:netDescription"
```

#### 801. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L4207-L4209` → after: `L5742`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR5742) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L5742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L5742) · [Before (L4207-L4209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L4207-L4209)

```diff
-           chargeStages: 1,
-           chargeTime: 1600,
-           rootMetaDesc: "Instant Damage Potion II|meta|charging1"
+           itemTexture: "net"
```

#### 802. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L4211` → after: `L5744`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR5744) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L5744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L5744) · [Before (L4211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L4211)

```diff
-         "Splash Instant Damage Potion": {
+         Cobweb: {
```

#### 803. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L4213` → after: `L5746`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR5746) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L5746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L5746) · [Before (L4213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L4213)

```diff
-             translationKey: "item:splashInstantDamagePotion"
+             translationKey: "item:cobweb"
```

#### 804. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L4215-L4217` → after: `L5748-L5750`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR5748) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L5748-L5750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L5748-L5750) · [Before (L4215-L4217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L4215-L4217)

```diff
-           type: "Item",
-           textureInfo: "splash_instant_damage_potion",
-           weight: 1,
+           ttb: 300,
+           textureInfo: "cobweb",
+           model: "CentreCross",
```

#### 805. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L4219` → after: `L5752-L5753`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR5752) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L5752-L5753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L5752-L5753) · [Before (L4219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L4219)

```diff
-           stackable: !1,
+           solid: !1,
+           harvestType: "cuttable",
```

#### 806. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L4221-L4222` → after: `L5755-L5757`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR5755) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L5755-L5757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L5755-L5757) · [Before (L4221-L4222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L4221-L4222)

```diff
-             translationKey: "item:splashInstantDamagePotionDescription"
-           }
+             translationKey: "item:cobwebDescription"
+           },
+           itemTexture: "cobweb"
```

#### 807. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L4224` → after: `L5759`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR5759) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L5759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L5759) · [Before (L4224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L4224)

```diff
-         "Splash Instant Damage Potion II": {
+         "Brown Mushroom Block": {
```

#### 808. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L4226` → after: `L5761`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR5761) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L5761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L5761) · [Before (L4226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L4226)

```diff
-             translationKey: "item:splashInstantDamagePotionII"
+             translationKey: "item:brownMushroomBlock"
```

#### 809. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L4228-L4236` → after: `L5763-L5765`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR5763) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L5763-L5765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L5763-L5765) · [Before (L4228-L4236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L4228-L4236)

```diff
-           type: "Item",
-           textureInfo: "splash_instant_damage_potion",
-           weight: 1,
-           heldItemScale: 1,
-           heldItemGlb: "Splash Instant Damage Potion",
-           stackable: !1,
-           description: {
-             translationKey: "item:splashInstantDamagePotionDescription"
-           }
+           ttb: 1200,
+           textureInfo: "brown_mushroom_block",
+           harvestType: "cuttable"
```

#### 810. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L4238` → after: `L5767`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR5767) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L5767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L5767) · [Before (L4238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L4238)

```diff
-         "Arrow of Instant Damage": {
+         "Red Mushroom Block": {
```

#### 811. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L4240` → after: `L5769`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR5769) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L5769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L5769) · [Before (L4240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L4240)

```diff
-             translationKey: "item:arrowOfInstantDamage"
+             translationKey: "item:redMushroomBlock"
```

#### 812. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L4242-L4247` → after: `L5771-L5773`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR5771) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L5771-L5773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L5771-L5773) · [Before (L4242-L4247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L4242-L4247)

```diff
-           type: "Item",
-           textureInfo: "instant_damage_arrow",
-           weight: 1,
-           heldItemScale: 1,
-           stackable: !0,
-           secondaryDamage: 1
+           ttb: 1200,
+           textureInfo: "red_mushroom_block",
+           harvestType: "cuttable"
```

#### 813. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L4249` → after: `L5775`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR5775) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L5775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L5775) · [Before (L4249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L4249)

```diff
-         "Milk Potion": {
+         "Mushroom Stem": {
```

#### 814. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L4251-L4262` → after: `L5777`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR5777) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L5777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L5777) · [Before (L4251-L4262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L4251-L4262)

```diff
-             translationKey: "item:milkPotion"
-           },
-           type: "Chargeable",
-           textureInfo: "milk_potion",
-           weight: 1,
-           heldItemScale: 1,
-           eatable: !0,
-           chargeSound: "drink",
-           stackable: !1,
-           afterEatenItem: "Empty Bottle",
-           description: {
-             translationKey: "item:milkPotionDescription"
+             translationKey: "item:mushroomStem"
```

#### 815. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L4264-L4266` → after: `L5779-L5781`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR5779) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L5779-L5781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L5779-L5781) · [Before (L4264-L4266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L4264-L4266)

```diff
-           chargeStages: 1,
-           chargeTime: 1600,
-           rootMetaDesc: "Milk Potion|meta|charging1"
+           ttb: 1200,
+           textureInfo: "mushroom_stem",
+           harvestType: "cuttable"
```

#### 816. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L4268` → after: `L5783`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR5783) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L5783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L5783) · [Before (L4268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L4268)

```diff
-         "Splash Milk Potion": {
+         "Fireball Block": {
```

#### 817. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L4270` → after: `L5785`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR5785) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L5785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L5785) · [Before (L4270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L4270)

```diff
-             translationKey: "item:splashMilkPotion"
+             translationKey: "item:fireballBlock"
```

#### 818. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L4272-L4279` → after: `L5787-L5790`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR5787) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L5787-L5790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L5787-L5790) · [Before (L4272-L4279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L4272-L4279)

```diff
-           type: "Item",
-           textureInfo: "splash_milk_potion",
-           weight: 1,
-           heldItemScale: 1,
-           stackable: !1,
-           description: {
-             translationKey: "item:milkPotionDescription"
-           }
+           ttb: 1,
+           textureInfo: "fireball_block",
+           harvestType: "rock",
+           unlitStandaloneMesh: !0
```

#### 819. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L4281` → after: `L5792`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR5792) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L5792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L5792) · [Before (L4281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L4281)

```diff
-         "Arrow of Milk": {
+         "Iceball Block": {
```

#### 820. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L4283` → after: `L5794`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR5794) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L5794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L5794) · [Before (L4283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L4283)

```diff
-             translationKey: "item:arrowOfMilk"
+             translationKey: "item:iceballBlock"
```

#### 821. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L4285-L4290` → after: `L5796-L5799`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR5796) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L5796-L5799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L5796-L5799) · [Before (L4285-L4290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L4285-L4290)

```diff
-           type: "Item",
-           textureInfo: "milk_arrow",
-           weight: 1,
-           heldItemScale: 1,
-           stackable: !0,
-           secondaryDamage: 1
+           ttb: 1,
+           textureInfo: "iceball_block",
+           harvestType: "rock",
+           unlitStandaloneMesh: !0
```

#### 822. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L4292` → after: `L5801`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR5801) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L5801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L5801) · [Before (L4292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L4292)

```diff
-         "Speed Potion": {
+         "Watermelon Seeds": {
```

#### 823. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L4294` → after: `L5803`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR5803) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L5803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L5803) · [Before (L4294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L4294)

```diff
-             translationKey: "item:speedPotion"
+             translationKey: "item:watermelonSeeds"
```

#### 824. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L4296-L4303` → after: `L5805-L5810`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR5805) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L5805-L5810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L5805-L5810) · [Before (L4296-L4303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L4296-L4303)

```diff
-           type: "Chargeable",
-           textureInfo: "speed_potion",
-           weight: 1,
-           heldItemScale: 1,
-           eatable: !0,
-           chargeSound: "drink",
-           stackable: !1,
-           afterEatenItem: "Empty Bottle",
+           ttb: 400,
+           textureInfo: "melon_stem",
+           model: "CentreCross",
+           solid: !1,
+           harvestType: "cuttable",
+           itemTexture: "watermelon_seeds",
```

#### 825. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L4305-L4309` → after: `L5812-L5813`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR5812) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L5812-L5813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L5812-L5813) · [Before (L4305-L4309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L4305-L4309)

```diff
-             translationKey: "item:speedPotionDescription"
-           },
-           chargeStages: 1,
-           chargeTime: 1600,
-           rootMetaDesc: "Speed Potion|meta|charging1"
+             translationKey: "item:watermelonSeedsDescription"
+           }
```

#### 826. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L4311` → after: `L5815-L5845`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR5815) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L5815-L5845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L5815-L5845) · [Before (L4311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L4311)

```diff
-         "Speed Potion II": {
+         "Watermelon Seeds|Growing": {
+           ttb: 400,
+           textureInfo: "melon_stem",
+           model: "CentreCross",
+           solid: !1,
+           harvestType: "cuttable",
+           drops: "Watermelon Seeds"
+         },
+         ...(0, bU.Hb)("Attached Watermelon Stem", {
+           displayName: {
+             translationKey: "item:attachedWatermelonStem"
+           },
+           ttb: 400,
+           textureInfo: ["attached_melon_stem_wrapper", "attached_melon_stem"],
+           model: "CustomPlanes|rotatable",
+           solid: !1,
+ ... (15 more added lines; see GitHub link above)
```

#### 827. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L4313` → after: `L5847`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR5847) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L5847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L5847) · [Before (L4313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L4313)

```diff
-             translationKey: "item:speedPotionII"
+             translationKey: "item:pumpkinSeeds"
```

#### 828. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L4315-L4323` → after: `L5849-L5854`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR5849) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L5849-L5854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L5849-L5854) · [Before (L4315-L4323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L4315-L4323)

```diff
-           type: "Chargeable",
-           textureInfo: "speed_potion",
-           weight: 1,
-           heldItemScale: 1,
-           heldItemGlb: "Speed Potion",
-           eatable: !0,
-           chargeSound: "drink",
-           stackable: !1,
-           afterEatenItem: "Empty Bottle",
+           ttb: 400,
+           textureInfo: "melon_stem",
+           model: "CentreCross",
+           solid: !1,
+           harvestType: "cuttable",
+           itemTexture: "pumpkin_seeds",
```

#### 829. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L4325` → after: `L5856-L5891`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR5856) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L5856-L5891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L5856-L5891) · [Before (L4325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L4325)

```diff
-             translationKey: "item:speedPotionDescription"
+             translationKey: "item:pumpkinSeedsDescription"
+           }
+         },
+         "Pumpkin Seeds|Growing": {
+           ttb: 400,
+           textureInfo: "melon_stem",
+           model: "CentreCross",
+           solid: !1,
+           harvestType: "cuttable",
+           drops: "Pumpkin Seeds"
+         },
+         ...(0, bU.Hb)("Attached Pumpkin Stem", {
+           displayName: {
+             translationKey: "item:attachedPumpkinStem"
+           },
+           ttb: 400,
+ ... (20 more added lines; see GitHub link above)
```

#### 830. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L4327-L4329` → after: `L5893-L5896`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR5893) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L5893-L5896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L5893-L5896) · [Before (L4327-L4329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L4327-L4329)

```diff
-           chargeStages: 1,
-           chargeTime: 1600,
-           rootMetaDesc: "Speed Potion II|meta|charging1"
+           ttb: 1200,
+           textureInfo: ["pumpkin_side", "pumpkin_top"],
+           texturePerSide: [0, 0, 1, 1, 0, 0],
+           harvestType: "wood"
```

#### 831. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L4331` → after: `L5898`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR5898) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L5898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L5898) · [Before (L4331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L4331)

```diff
-         "Splash Speed Potion": {
+         ...(0, bU.Jb)("Carved Pumpkin", {
```

#### 832. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L4333` → after: `L5900`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR5900) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L5900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L5900) · [Before (L4333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L4333)

```diff
-             translationKey: "item:splashSpeedPotion"
+             translationKey: "item:carvedPumpkin"
```

#### 833. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L4335-L4341` → after: `L5902-L5909`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR5902) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L5902-L5909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L5902-L5909) · [Before (L4335-L4341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L4335-L4341)

```diff
-           type: "Item",
-           textureInfo: "splash_speed_potion",
-           weight: 1,
-           heldItemScale: 1,
-           stackable: !1,
-           description: {
-             translationKey: "item:splashSpeedPotionDescription"
+           ttb: 1200,
+           textureInfo: ["carved_pumpkin", "pumpkin_side", "pumpkin_top"],
+           harvestType: "wood",
+           rootMetaDesc: "Carved Pumpkin|meta|rot1"
+         }),
+         ...(0, bU.Jb)("Jack o'Lantern", {
+           displayName: {
+             translationKey: "item:jackO'Lantern"
```

#### 834. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L4343-L4345` → after: `L5911-L5917`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR5911) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L5911-L5917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L5911-L5917) · [Before (L4343-L4345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L4343-L4345)

```diff
-           rootMetaDesc: "Splash Speed Potion|meta|charging1"
-         },
-         "Splash Speed Potion II": {
+           ttb: 1200,
+           textureInfo: ["pumpkin_face_on", "pumpkin_side", "pumpkin_top"],
+           harvestType: "wood",
+           rootMetaDesc: "Jack o'Lantern|meta|rot1",
+           mx: [14, 10, 4]
+         }),
+         "Melon Seeds": {
```

#### 835. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L4347` → after: `L5919`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR5919) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L5919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L5919) · [Before (L4347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L4347)

```diff
-             translationKey: "item:splashSpeedPotionII"
+             translationKey: "item:melonSeeds"
```

#### 836. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L4349-L4354` → after: `L5921-L5926`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR5921) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L5921-L5926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L5921-L5926) · [Before (L4349-L4354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L4349-L4354)

```diff
-           type: "Item",
-           textureInfo: "splash_speed_potion",
-           weight: 1,
-           heldItemScale: 1,
-           heldItemGlb: "Splash Speed Potion",
-           stackable: !1,
+           ttb: 400,
+           textureInfo: "melon_stem",
+           model: "CentreCross",
+           solid: !1,
+           harvestType: "cuttable",
+           itemTexture: "melon_seeds",
```

#### 837. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L4356` → after: `L5928`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR5928) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L5928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L5928) · [Before (L4356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L4356)

```diff
-             translationKey: "item:splashSpeedPotionDescription"
+             translationKey: "item:melonSeedsDescription"
```

#### 838. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L4359` → after: `L5931-L5961`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR5931) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L5931-L5961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L5931-L5961) · [Before (L4359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L4359)

```diff
-         "Arrow of Speed": {
+         "Melon Seeds|Growing": {
+           ttb: 400,
+           textureInfo: "melon_stem",
+           model: "CentreCross",
+           solid: !1,
+           harvestType: "cuttable",
+           drops: "Melon Seeds"
+         },
+         ...(0, bU.Hb)("Attached Melon Stem", {
+           displayName: {
+             translationKey: "item:attachedMelonStem"
+           },
+           ttb: 400,
+           textureInfo: ["attached_melon_stem_wrapper", "attached_melon_stem"],
+           model: "CustomPlanes|rotatable",
+           solid: !1,
+ ... (15 more added lines; see GitHub link above)
```

#### 839. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L4361` → after: `L5963`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR5963) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L5963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L5963) · [Before (L4361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L4361)

```diff
-             translationKey: "item:arrowOfSpeed"
+             translationKey: "item:melon"
```

#### 840. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L4363-L4368` → after: `L5965-L5968`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR5965) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L5965-L5968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L5965-L5968) · [Before (L4363-L4368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L4363-L4368)

```diff
-           type: "Item",
-           textureInfo: "speed_arrow",
-           weight: 1,
-           heldItemScale: 1,
-           stackable: !0,
-           secondaryDamage: 1
+           ttb: 1200,
+           textureInfo: ["melon_side", "melon_top"],
+           texturePerSide: [0, 0, 1, 1, 0, 0],
+           harvestType: "wood"
```

#### 841. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L4370` → after: `L5970`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR5970) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L5970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L5970) · [Before (L4370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L4370)

```diff
-         "Defense Potion": {
+         "Iron Watermelon": {
```

#### 842. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L4372-L4383` → after: `L5972`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR5972) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L5972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L5972) · [Before (L4372-L4383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L4372-L4383)

```diff
-             translationKey: "item:defensePotion"
-           },
-           type: "Chargeable",
-           textureInfo: "defense_potion",
-           weight: 1,
-           heldItemScale: 1,
-           eatable: !0,
-           chargeSound: "drink",
-           afterEatenItem: "Empty Bottle",
-           stackable: !1,
-           description: {
-             translationKey: "item:defensePotionDescription"
+             translationKey: "item:ironWatermelon"
```

#### 843. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L4385-L4387` → after: `L5974-L5977`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR5974) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L5974-L5977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L5974-L5977) · [Before (L4385-L4387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L4385-L4387)

```diff
-           chargeStages: 1,
-           chargeTime: 1600,
-           rootMetaDesc: "Defense Potion|meta|charging1"
+           ttb: 1200,
+           textureInfo: ["iron_watermelon_side", "iron_watermelon_top"],
+           texturePerSide: [0, 0, 1, 1, 0, 0],
+           harvestType: "rock"
```

#### 844. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L4389` → after: `L5979`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR5979) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L5979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L5979) · [Before (L4389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L4389)

```diff
-         "Defense Potion II": {
+         "Patterned Black Glass": {
```

#### 845. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L4391` → after: `L5981`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR5981) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L5981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L5981) · [Before (L4391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L4391)

```diff
-             translationKey: "item:defensePotionII"
+             translationKey: "item:patternedBlackGlass"
```

#### 846. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L4393-L4407` → after: `L5983-L5990`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR5983) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L5983-L5990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L5983-L5990) · [Before (L4393-L4407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L4393-L4407)

```diff
-           type: "Chargeable",
-           textureInfo: "defense_potion",
-           weight: 1,
-           heldItemScale: 1,
-           heldItemGlb: "Defense Potion",
-           eatable: !0,
-           chargeSound: "drink",
-           afterEatenItem: "Empty Bottle",
-           stackable: !1,
-           description: {
-             translationKey: "item:defensePotionDescription"
-           },
-           chargeStages: 1,
-           chargeTime: 1600,
-           rootMetaDesc: "Defense Potion II|meta|charging1"
+           ttb: 450,
+           textureInfo: "patterned_glass_black",
+           transTex: !0,
+           harvestType: "wood",
+           soundType: {
+             break: "glass",
+             place: "stone"
+           }
```

#### 847. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L4409` → after: `L5992`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR5992) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L5992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L5992) · [Before (L4409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L4409)

```diff
-         "Splash Defense Potion": {
+         "Patterned Blue Glass": {
```

#### 848. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L4411` → after: `L5994`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR5994) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L5994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L5994) · [Before (L4411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L4411)

```diff
-             translationKey: "item:splashDefensePotion"
+             translationKey: "item:patternedBlueGlass"
```

#### 849. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L4413-L4419` → after: `L5996-L6002`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR5996) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L5996-L6002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L5996-L6002) · [Before (L4413-L4419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L4413-L4419)

```diff
-           type: "Item",
-           textureInfo: "splash_defense_potion",
-           weight: 1,
-           heldItemScale: 1,
-           stackable: !1,
-           description: {
-             translationKey: "item:splashDefensePotionDescription"
+           ttb: 450,
+           textureInfo: "patterned_glass_blue",
+           transTex: !0,
+           harvestType: "wood",
+           soundType: {
+             break: "glass",
+             place: "stone"
```

#### 850. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L4422` → after: `L6005`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR6005) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L6005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L6005) · [Before (L4422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L4422)

```diff
-         "Splash Defense Potion II": {
+         "Patterned Brown Glass": {
```

#### 851. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L4424` → after: `L6007`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR6007) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L6007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L6007) · [Before (L4424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L4424)

```diff
-             translationKey: "item:splashDefensePotionII"
+             translationKey: "item:patternedBrownGlass"
```

#### 852. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L4426-L4433` → after: `L6009-L6015`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR6009) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L6009-L6015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L6009-L6015) · [Before (L4426-L4433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L4426-L4433)

```diff
-           type: "Item",
-           textureInfo: "splash_defense_potion",
-           weight: 1,
-           heldItemScale: 1,
-           heldItemGlb: "Splash Defense Potion",
-           stackable: !1,
-           description: {
-             translationKey: "item:splashDefensePotionDescription"
+           ttb: 450,
+           textureInfo: "patterned_glass_brown",
+           transTex: !0,
+           harvestType: "wood",
+           soundType: {
+             break: "glass",
+             place: "stone"
```

#### 853. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L4436` → after: `L6018`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR6018) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L6018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L6018) · [Before (L4436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L4436)

```diff
-         "Arrow of Defense": {
+         "Patterned Cyan Glass": {
```

#### 854. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L4438` → after: `L6020`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR6020) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L6020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L6020) · [Before (L4438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L4438)

```diff
-             translationKey: "item:arrowOfDefense"
+             translationKey: "item:patternedCyanGlass"
```

#### 855. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L4440-L4445` → after: `L6022-L6029`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR6022) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L6022-L6029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L6022-L6029) · [Before (L4440-L4445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L4440-L4445)

```diff
-           type: "Item",
-           textureInfo: "defense_arrow",
-           weight: 1,
-           heldItemScale: 1,
-           stackable: !0,
-           secondaryDamage: 1
+           ttb: 450,
+           textureInfo: "patterned_glass_cyan",
+           transTex: !0,
+           harvestType: "wood",
+           soundType: {
+             break: "glass",
+             place: "stone"
+           }
```

#### 856. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L4447` → after: `L6031`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR6031) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L6031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L6031) · [Before (L4447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L4447)

```diff
-         "Strength Potion": {
+         "Patterned Gray Glass": {
```

#### 857. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L4449-L4460` → after: `L6033`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR6033) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L6033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L6033) · [Before (L4449-L4460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L4449-L4460)

```diff
-             translationKey: "item:strengthPotion"
-           },
-           type: "Chargeable",
-           textureInfo: "strength_potion",
-           weight: 1,
-           heldItemScale: 1,
-           eatable: !0,
-           chargeSound: "drink",
-           afterEatenItem: "Empty Bottle",
-           stackable: !1,
-           description: {
-             translationKey: "item:strengthPotionDescription"
+             translationKey: "item:patternedGrayGlass"
```

#### 858. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L4462-L4464` → after: `L6035-L6042`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR6035) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L6035-L6042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L6035-L6042) · [Before (L4462-L4464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L4462-L4464)

```diff
-           chargeStages: 1,
-           chargeTime: 1600,
-           rootMetaDesc: "Strength Potion|meta|charging1"
+           ttb: 450,
+           textureInfo: "patterned_glass_gray",
+           transTex: !0,
+           harvestType: "wood",
+           soundType: {
+             break: "glass",
+             place: "stone"
+           }
```

#### 859. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L4466` → after: `L6044`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR6044) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L6044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L6044) · [Before (L4466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L4466)

```diff
-         "Strength Potion II": {
+         "Patterned Light Gray Glass": {
```

#### 860. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L4468-L4480` → after: `L6046`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR6046) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L6046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L6046) · [Before (L4468-L4480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L4468-L4480)

```diff
-             translationKey: "item:strengthPotionII"
-           },
-           type: "Chargeable",
-           textureInfo: "strength_potion",
-           weight: 1,
-           heldItemScale: 1,
-           heldItemGlb: "Strength Potion",
-           eatable: !0,
-           chargeSound: "drink",
-           afterEatenItem: "Empty Bottle",
-           stackable: !1,
-           description: {
-             translationKey: "item:strengthPotionDescription"
+             translationKey: "item:patternedLightGrayGlass"
```

#### 861. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L4482-L4484` → after: `L6048-L6055`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR6048) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L6048-L6055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L6048-L6055) · [Before (L4482-L4484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L4482-L4484)

```diff
-           chargeStages: 1,
-           chargeTime: 1600,
-           rootMetaDesc: "Strength Potion II|meta|charging1"
+           ttb: 450,
+           textureInfo: "patterned_glass_light_gray",
+           transTex: !0,
+           harvestType: "wood",
+           soundType: {
+             break: "glass",
+             place: "stone"
+           }
```

#### 862. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L4486` → after: `L6057`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR6057) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L6057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L6057) · [Before (L4486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L4486)

```diff
-         "Splash Strength Potion": {
+         "Patterned Green Glass": {
```

#### 863. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L4488` → after: `L6059`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR6059) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L6059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L6059) · [Before (L4488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L4488)

```diff
-             translationKey: "item:splashStrengthPotion"
+             translationKey: "item:patternedGreenGlass"
```

#### 864. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L4490-L4496` → after: `L6061-L6067`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR6061) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L6061-L6067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L6061-L6067) · [Before (L4490-L4496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L4490-L4496)

```diff
-           type: "Item",
-           textureInfo: "splash_strength_potion",
-           weight: 1,
-           heldItemScale: 1,
-           stackable: !1,
-           description: {
-             translationKey: "item:splashStrengthPotionDescription"
+           ttb: 450,
+           textureInfo: "patterned_glass_green",
+           transTex: !0,
+           harvestType: "wood",
+           soundType: {
+             break: "glass",
+             place: "stone"
```

#### 865. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L4499` → after: `L6070`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR6070) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L6070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L6070) · [Before (L4499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L4499)

```diff
-         "Splash Strength Potion II": {
+         "Patterned Light Blue Glass": {
```

#### 866. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L4501` → after: `L6072`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR6072) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L6072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L6072) · [Before (L4501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L4501)

```diff
-             translationKey: "item:splashStrengthPotionII"
+             translationKey: "item:patternedLightBlueGlass"
```

#### 867. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L4503-L4510` → after: `L6074-L6080`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR6074) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L6074-L6080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L6074-L6080) · [Before (L4503-L4510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L4503-L4510)

```diff
-           type: "Item",
-           textureInfo: "splash_strength_potion",
-           weight: 1,
-           heldItemScale: 1,
-           heldItemGlb: "Splash Strength Potion",
-           stackable: !1,
-           description: {
-             translationKey: "item:splashStrengthPotionDescription"
+           ttb: 450,
+           textureInfo: "patterned_glass_light_blue",
+           transTex: !0,
+           harvestType: "wood",
+           soundType: {
+             break: "glass",
+             place: "stone"
```

#### 868. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L4513` → after: `L6083`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR6083) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L6083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L6083) · [Before (L4513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L4513)

```diff
-         "Arrow of Strength": {
+         "Patterned Lime Glass": {
```

#### 869. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L4515` → after: `L6085`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR6085) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L6085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L6085) · [Before (L4515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L4515)

```diff
-             translationKey: "item:arrowOfStrength"
+             translationKey: "item:patternedLimeGlass"
```

#### 870. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L4517-L4522` → after: `L6087-L6094`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR6087) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L6087-L6094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L6087-L6094) · [Before (L4517-L4522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L4517-L4522)

```diff
-           type: "Item",
-           textureInfo: "strength_arrow",
-           weight: 1,
-           heldItemScale: 1,
-           stackable: !0,
-           secondaryDamage: 1
+           ttb: 450,
+           textureInfo: "patterned_glass_lime",
+           transTex: !0,
+           harvestType: "wood",
+           soundType: {
+             break: "glass",
+             place: "stone"
+           }
```

#### 871. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L4524` → after: `L6096`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR6096) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L6096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L6096) · [Before (L4524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L4524)

```diff
-         "Invisibility Potion": {
+         "Patterned Magenta Glass": {
```

#### 872. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L4526` → after: `L6098`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR6098) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L6098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L6098) · [Before (L4526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L4526)

```diff
-             translationKey: "item:invisibilityPotion"
+             translationKey: "item:patternedMagentaGlass"
```

#### 873. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L4528-L4541` → after: `L6100-L6107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR6100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L6100-L6107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L6100-L6107) · [Before (L4528-L4541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L4528-L4541)

```diff
-           type: "Chargeable",
-           textureInfo: "invisibility_potion",
-           weight: 1,
-           heldItemScale: 1,
-           eatable: !0,
-           chargeSound: "drink",
-           afterEatenItem: "Empty Bottle",
-           stackable: !1,
-           description: {
-             translationKey: "item:invisibilityPotionDescription"
-           },
-           chargeStages: 1,
-           chargeTime: 1600,
-           rootMetaDesc: "Invisibility Potion|meta|charging1"
+           ttb: 450,
+           textureInfo: "patterned_glass_magenta",
+           transTex: !0,
+           harvestType: "wood",
+           soundType: {
+             break: "glass",
+             place: "stone"
+           }
```

#### 874. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L4543` → after: `L6109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR6109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L6109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L6109) · [Before (L4543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L4543)

```diff
-         "Splash Invisibility Potion": {
+         "Patterned Orange Glass": {
```

#### 875. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L4545` → after: `L6111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR6111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L6111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L6111) · [Before (L4545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L4545)

```diff
-             translationKey: "item:splashInvisibilityPotion"
+             translationKey: "item:patternedOrangeGlass"
```

#### 876. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L4547-L4553` → after: `L6113-L6119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR6113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L6113-L6119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L6113-L6119) · [Before (L4547-L4553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L4547-L4553)

```diff
-           type: "Item",
-           textureInfo: "splash_invisibility_potion",
-           weight: 1,
-           heldItemScale: 1,
-           stackable: !1,
-           description: {
-             translationKey: "item:splashInvisibilityPotionDescription"
+           ttb: 450,
+           textureInfo: "patterned_glass_orange",
+           transTex: !0,
+           harvestType: "wood",
+           soundType: {
+             break: "glass",
+             place: "stone"
```

#### 877. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L4556` → after: `L6122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR6122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L6122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L6122) · [Before (L4556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L4556)

```diff
-         "Arrow of Invisibility": {
+         "Patterned Pink Glass": {
```

#### 878. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L4558` → after: `L6124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR6124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L6124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L6124) · [Before (L4558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L4558)

```diff
-             translationKey: "item:arrowOfInvisibility"
+             translationKey: "item:patternedPinkGlass"
```

#### 879. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L4560-L4565` → after: `L6126-L6133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR6126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L6126-L6133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L6126-L6133) · [Before (L4560-L4565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L4560-L4565)

```diff
-           type: "Item",
-           textureInfo: "invisibility_arrow",
-           weight: 1,
-           heldItemScale: 1,
-           stackable: !0,
-           secondaryDamage: 1
+           ttb: 450,
+           textureInfo: "patterned_glass_pink",
+           transTex: !0,
+           harvestType: "wood",
+           soundType: {
+             break: "glass",
+             place: "stone"
+           }
```

#### 880. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L4567` → after: `L6135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR6135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L6135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L6135) · [Before (L4567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L4567)

```diff
-         "Jump Potion": {
+         "Patterned Purple Glass": {
```

#### 881. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L4569` → after: `L6137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR6137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L6137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L6137) · [Before (L4569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L4569)

```diff
-             translationKey: "item:jumpPotion"
+             translationKey: "item:patternedPurpleGlass"
```

#### 882. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L4571-L4584` → after: `L6139-L6146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR6139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L6139-L6146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L6139-L6146) · [Before (L4571-L4584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L4571-L4584)

```diff
-           type: "Chargeable",
-           textureInfo: "jump_potion",
-           weight: 1,
-           heldItemScale: 1,
-           eatable: !0,
-           chargeSound: "drink",
-           afterEatenItem: "Empty Bottle",
-           stackable: !1,
-           description: {
-             translationKey: "item:jumpPotionDescription"
-           },
-           chargeStages: 1,
-           chargeTime: 1e3,
-           rootMetaDesc: "Jump Potion|meta|charging1"
+           ttb: 450,
+           textureInfo: "patterned_glass_purple",
+           transTex: !0,
+           harvestType: "wood",
+           soundType: {
+             break: "glass",
+             place: "stone"
+           }
```

#### 883. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L4586` → after: `L6148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR6148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L6148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L6148) · [Before (L4586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L4586)

```diff
-         "Jump Potion II": {
+         "Patterned Red Glass": {
```

#### 884. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L4588` → after: `L6150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR6150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L6150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L6150) · [Before (L4588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L4588)

```diff
-             translationKey: "item:jumpPotionII"
+             translationKey: "item:patternedRedGlass"
```

#### 885. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L4590-L4604` → after: `L6152-L6159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR6152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L6152-L6159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L6152-L6159) · [Before (L4590-L4604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L4590-L4604)

```diff
-           type: "Chargeable",
-           textureInfo: "jump_potion",
-           weight: 1,
-           heldItemScale: 1,
-           heldItemGlb: "Jump Potion",
-           eatable: !0,
-           chargeSound: "drink",
-           afterEatenItem: "Empty Bottle",
-           stackable: !1,
-           description: {
-             translationKey: "item:jumpPotionDescription"
-           },
-           chargeStages: 1,
-           chargeTime: 1e3,
-           rootMetaDesc: "Jump Potion II|meta|charging1"
+           ttb: 450,
+           textureInfo: "patterned_glass_red",
+           transTex: !0,
+           harvestType: "wood",
+           soundType: {
+             break: "glass",
+             place: "stone"
+           }
```

#### 886. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L4606` → after: `L6161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR6161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L6161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L6161) · [Before (L4606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L4606)

```diff
-         "Splash Jump Potion": {
+         "Patterned White Glass": {
```

#### 887. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L4608` → after: `L6163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR6163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L6163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L6163) · [Before (L4608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L4608)

```diff
-             translationKey: "item:splashJumpPotion"
+             translationKey: "item:patternedWhiteGlass"
```

#### 888. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L4610-L4616` → after: `L6165-L6171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR6165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L6165-L6171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L6165-L6171) · [Before (L4610-L4616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L4610-L4616)

```diff
-           type: "Item",
-           textureInfo: "splash_jump_potion",
-           weight: 1,
-           heldItemScale: 1,
-           stackable: !1,
-           description: {
-             translationKey: "item:splashJumpPotionDescription"
+           ttb: 450,
+           textureInfo: "patterned_glass_white",
+           transTex: !0,
+           harvestType: "wood",
+           soundType: {
+             break: "glass",
+             place: "stone"
```

#### 889. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L4619` → after: `L6174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR6174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L6174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L6174) · [Before (L4619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L4619)

```diff
-         "Splash Jump Potion II": {
+         "Patterned Yellow Glass": {
```

#### 890. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L4621` → after: `L6176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR6176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L6176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L6176) · [Before (L4621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L4621)

```diff
-             translationKey: "item:splashJumpPotionII"
+             translationKey: "item:patternedYellowGlass"
```

#### 891. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L4623-L4630` → after: `L6178-L6184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR6178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L6178-L6184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L6178-L6184) · [Before (L4623-L4630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L4623-L4630)

```diff
-           type: "Item",
-           textureInfo: "splash_jump_potion",
-           weight: 1,
-           heldItemScale: 1,
-           heldItemGlb: "Splash Jump Potion",
-           stackable: !1,
-           description: {
-             translationKey: "item:splashJumpPotionDescription"
+           ttb: 450,
+           textureInfo: "patterned_glass_yellow",
+           transTex: !0,
+           harvestType: "wood",
+           soundType: {
+             break: "glass",
+             place: "stone"
```

#### 892. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L4633` → after: `L6187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR6187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L6187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L6187) · [Before (L4633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L4633)

```diff
-         "Arrow of Jumping": {
+         ...(0, bU.Hb)("Potion Table", {
```

#### 893. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L4635` → after: `L6189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR6189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L6189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L6189) · [Before (L4635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L4635)

```diff
-             translationKey: "item:arrowOfJumping"
+             translationKey: "item:potionTable"
```

#### 894. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L4637-L4646` → after: `L6191-L6195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR6191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L6191-L6195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L6191-L6195) · [Before (L4637-L4646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L4637-L4646)

```diff
-           type: "Item",
-           textureInfo: "jump_arrow",
-           weight: 1,
-           heldItemScale: 1,
-           stackable: !0,
-           secondaryDamage: 1
-         },
-         "Knockback Potion": {
-           displayName: {
-             translationKey: "item:knockbackPotion"
+           ttb: 1200,
+           harvestType: "wood",
+           rootMetaDesc: "Potion Table|meta|rot1",
+           description: {
+             translationKey: "item:potionTableDescription"
```

#### 895. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L4648-L4663` → after: `L6197-L6595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR6197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L6197-L6595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L6197-L6595) · [Before (L4648-L4663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L4648-L4663)

```diff
-           type: "Chargeable",
-           textureInfo: "knockback_potion",
-           weight: 1,
-           heldItemScale: 1,
-           eatable: !0,
-           chargeSound: "drink",
-           stackable: !1,
-           afterEatenItem: "Empty Bottle",
-           description: {
-             translationKey: "item:knockbackPotionDescription"
-           },
-           chargeStages: 1,
-           chargeTime: 1600,
-           rootMetaDesc: "Knockback Potion|meta|charging1"
-         },
-         "Splash Knockback Potion": {
+           ...PU("Potion Table", "potion_table", {
+             textureAnimation: {
+               frames: 4,
+               animationInterval: 200
+             }
+           })
+         }),
+         ...(0, bU.Hb)("Pine Ladder", {
+           displayName: {
+             translationKey: "item:pineLadder"
+           },
+           ttb: 1e3,
+           itemTexture: "ladder_pine",
+           model: "rotatableOffset",
+           harvestType: "wood",
+           rootMetaDesc: "Pine Ladder|meta|rot1",
+ ... (383 more added lines; see GitHub link above)
```

#### 896. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L4665` → after: `L6597`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR6597) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L6597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L6597) · [Before (L4665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L4665)

```diff
-             translationKey: "item:splashKnockbackPotion"
+             translationKey: "item:mailbox"
```

#### 897. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L4667-L4671` → after: `L6599-L6603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR6599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L6599-L6603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L6599-L6603) · [Before (L4667-L4671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L4667-L4671)

```diff
-           type: "Item",
-           textureInfo: "splash_knockback_potion",
-           weight: 1,
-           heldItemScale: 1,
-           stackable: !1,
+           ttb: 4200,
+           textureInfo: ["mailbox_front", "mailbox_side"],
+           texturePerSide: [1, 1, 1, 1, 0, 1],
+           harvestType: "wood",
+           rootMetaDesc: "Mailbox|meta|rot1|empty",
```

#### 898. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L4673` → after: `L6605`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR6605) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L6605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L6605) · [Before (L4673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L4673)

```diff
-             translationKey: "item:splashKnockbackPotionDescription"
+             translationKey: "item:mailboxDescription"
```

#### 899. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L4675-L4676` → after: `L6607-L6608`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR6607) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L6607-L6608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L6607-L6608) · [Before (L4675-L4676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L4675-L4676)

```diff
-         },
-         "Splash Knockback Potion II": {
+         }),
+         Rice: {
```

#### 900. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L4678` → after: `L6610`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR6610) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L6610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L6610) · [Before (L4678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L4678)

```diff
-             translationKey: "item:splashKnockbackPotionII"
+             translationKey: "item:rice"
```

#### 901. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L4680-L4685` → after: `L6612-L6617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR6612) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L6612-L6617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L6612-L6617) · [Before (L4680-L4685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L4680-L4685)

```diff
-           type: "Item",
-           textureInfo: "splash_knockback_potion",
-           weight: 1,
-           heldItemScale: 1,
-           heldItemGlb: "Splash Knockback Potion",
-           stackable: !1,
+           ttb: 400,
+           textureInfo: "rice_stage0",
+           model: "SquareSided",
+           solid: !1,
+           harvestType: "cuttable",
+           itemTexture: "rice",
```

#### 902. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L4687` → after: `L6619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR6619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L6619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L6619) · [Before (L4687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L4687)

```diff
-             translationKey: "item:splashKnockbackPotionDescription"
+             translationKey: "item:riceDescription"
```

#### 903. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L4690` → after: `L6622`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR6622) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L6622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L6622) · [Before (L4690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L4690)

```diff
-         "Arrow of Knockback": {
+         ...(0, bU.ub)("Rice", {
```

#### 904. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L4692` → after: `L6624`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR6624) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L6624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L6624) · [Before (L4692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L4692)

```diff
-             translationKey: "item:arrowOfKnockback"
+             translationKey: "item:rice"
```

#### 905. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L4694-L4699` → after: `L6626-L6638`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR6626) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L6626-L6638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L6626-L6638) · [Before (L4694-L4699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L4694-L4699)

```diff
-           type: "Item",
-           textureInfo: "knockback_arrow",
-           weight: 1,
-           heldItemScale: 1,
-           stackable: !0,
-           secondaryDamage: 1
+           ttb: 400,
+           model: "SquareSided",
+           solid: !1,
+           harvestType: "cuttable",
+           drops: "Rice"
+         }, ["rice_stage2", "rice_stage3", "rice_stage4", "rice_stage5", "rice_stage6"]),
+         "Rice|FreshlyGrown": {
+           ttb: 400,
+           textureInfo: "rice_stage7",
+           model: "SquareSided",
+           solid: !1,
+           harvestType: "cuttable",
+           onMinedAura: 5
```

#### 906. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L4701` → after: `L6640`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR6640) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L6640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L6640) · [Before (L4701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L4701)

```diff
-         "Regeneration Potion": {
+         Cranberries: {
```

#### 907. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L4703` → after: `L6642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR6642) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L6642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L6642) · [Before (L4703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L4703)

```diff
-             translationKey: "item:regenerationPotion"
+             translationKey: "item:cranberries"
```

#### 908. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L4705-L4712` → after: `L6644-L6649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR6644) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L6644-L6649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L6644-L6649) · [Before (L4705-L4712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L4705-L4712)

```diff
-           type: "Chargeable",
-           textureInfo: "regen_potion",
-           weight: 1,
-           heldItemScale: 1,
-           eatable: !0,
-           chargeSound: "drink",
-           afterEatenItem: "Empty Bottle",
-           stackable: !1,
+           ttb: 400,
+           textureInfo: "berry_bush_stage0",
+           model: "CentreCross",
+           solid: !1,
+           harvestType: "cuttable",
+           itemTexture: "cranberries",
```

#### 909. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L4714-L4718` → after: `L6651-L6652`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR6651) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L6651-L6652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L6651-L6652) · [Before (L4714-L4718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L4714-L4718)

```diff
-             translationKey: "item:regenerationPotionDescription"
-           },
-           chargeStages: 1,
-           chargeTime: 1600,
-           rootMetaDesc: "Regeneration Potion|meta|charging1"
+             translationKey: "item:cranberriesDescription"
+           }
```

#### 910. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L4720` → after: `L6654-L6665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR6654) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L6654-L6665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L6654-L6665) · [Before (L4720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L4720)

```diff
-         "Regeneration Potion II": {
+         ...(0, bU.ub)("Cranberries", {
+           ttb: 400,
+           model: "CentreCross",
+           solid: !1,
+           harvestType: "cuttable",
+           drops: "Cranberries"
+         }, ["berry_bush_stage1", "berry_bush_stage2"], {
+           2: {
+             onMinedAura: 5
+           }
+         }),
+         "Red Mushroom": {
```

#### 911. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L4722` → after: `L6667`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR6667) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L6667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L6667) · [Before (L4722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L4722)

```diff
-             translationKey: "item:regenerationPotionII"
+             translationKey: "item:redMushroom"
```

#### 912. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L4724-L4738` → after: `L6669-L6674`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR6669) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L6669-L6674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L6669-L6674) · [Before (L4724-L4738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L4724-L4738)

```diff
-           type: "Chargeable",
-           textureInfo: "regen_potion",
-           weight: 1,
-           heldItemScale: 1,
-           heldItemGlb: "Regeneration Potion",
-           eatable: !0,
-           chargeSound: "drink",
-           afterEatenItem: "Empty Bottle",
-           stackable: !1,
-           description: {
-             translationKey: "item:regenerationPotionDescription"
-           },
-           chargeStages: 1,
-           chargeTime: 1600,
-           rootMetaDesc: "Regeneration Potion II|meta|charging1"
+           ttb: 400,
+           textureInfo: "red_mushroom",
+           model: "CentreCross",
+           solid: !1,
+           harvestType: "cuttable",
+           itemTexture: "red_mushroom"
```

#### 913. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L4740` → after: `L6676`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR6676) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L6676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L6676) · [Before (L4740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L4740)

```diff
-         "Splash Regeneration Potion": {
+         "Brown Mushroom": {
```

#### 914. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L4742` → after: `L6678`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR6678) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L6678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L6678) · [Before (L4742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L4742)

```diff
-             translationKey: "item:splashRegenerationPotion"
+             translationKey: "item:brownMushroom"
```

#### 915. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L4744-L4751` → after: `L6680-L6685`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR6680) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L6680-L6685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L6680-L6685) · [Before (L4744-L4751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L4744-L4751)

```diff
-           type: "Item",
-           textureInfo: "splash_regen_potion",
-           weight: 1,
-           heldItemScale: 1,
-           stackable: !1,
-           description: {
-             translationKey: "item:splashRegenerationPotionDescription"
-           }
+           ttb: 400,
+           textureInfo: "brown_mushroom",
+           model: "CentreCross",
+           solid: !1,
+           harvestType: "cuttable",
+           itemTexture: "brown_mushroom"
```

#### 916. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L4753` → after: `L6687`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR6687) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L6687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L6687) · [Before (L4753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L4753)

```diff
-         "Splash Regeneration Potion II": {
+         "Cotton Seeds": {
```

#### 917. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L4755` → after: `L6689`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR6689) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L6689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L6689) · [Before (L4755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L4755)

```diff
-             translationKey: "item:splashRegenerationPotionII"
+             translationKey: "item:cottonSeeds"
```

#### 918. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L4757-L4762` → after: `L6691-L6696`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR6691) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L6691-L6696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L6691-L6696) · [Before (L4757-L4762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L4757-L4762)

```diff
-           type: "Item",
-           textureInfo: "splash_regen_potion",
-           weight: 1,
-           heldItemScale: 1,
-           heldItemGlb: "Splash Regeneration Potion",
-           stackable: !1,
+           ttb: 400,
+           textureInfo: "cotton_plant_stage0",
+           model: "CentreCross",
+           solid: !1,
+           harvestType: "cuttable",
+           itemTexture: "cotton_seeds",
```

#### 919. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L4764` → after: `L6698`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR6698) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L6698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L6698) · [Before (L4764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L4764)

```diff
-             translationKey: "item:splashRegenerationPotionDescription"
+             translationKey: "item:cottonSeedsDescription"
```

#### 920. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L4767` → after: `L6701`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR6701) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L6701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L6701) · [Before (L4767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L4767)

```diff
-         "Arrow of Regeneration": {
+         ...(0, bU.ub)("Cotton", {
```

#### 921. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L4769` → after: `L6703`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR6703) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L6703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L6703) · [Before (L4769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L4769)

```diff
-             translationKey: "item:arrowOfRegeneration"
+             translationKey: "item:cotton"
```

#### 922. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L4771-L4778` → after: `L6705-L6715`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR6705) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L6705-L6715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L6705-L6715) · [Before (L4771-L4778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L4771-L4778)

```diff
-           type: "Item",
-           textureInfo: "regen_arrow",
-           weight: 1,
-           heldItemScale: 1,
-           stackable: !0,
-           secondaryDamage: 1
-         },
-         "Instant Healing Potion": {
+           ttb: 400,
+           model: "CentreCross",
+           solid: !1,
+           harvestType: "cuttable",
+           drops: "Cotton Seeds"
+         }, ["cotton_plant_stage1", "cotton_plant_stage2", "cotton_plant_stage3"], {
+           3: {
+             onMinedAura: 5
+           }
+         }),
+         "Tribe Protector": {
```

#### 923. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L4780` → after: `L6717`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR6717) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L6717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L6717) · [Before (L4780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L4780)

```diff
-             translationKey: "item:instantHealingPotion"
+             translationKey: "item:tribeProtector"
```

#### 924. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L4782-L4789` → after: `L6719-L6721`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR6719) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L6719-L6721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L6719-L6721) · [Before (L4782-L4789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L4782-L4789)

```diff
-           type: "Chargeable",
-           textureInfo: "heal_potion",
-           weight: 1,
-           heldItemScale: 1,
-           eatable: !0,
-           chargeSound: "drink",
-           afterEatenItem: "Empty Bottle",
-           stackable: !1,
+           ttb: 5e3,
+           textureInfo: "protector_tribe",
+           harvestType: "rock",
```

#### 925. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L4791-L4795` → after: `L6723-L6724`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR6723) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L6723-L6724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L6723-L6724) · [Before (L4791-L4795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L4791-L4795)

```diff
-             translationKey: "item:instantHealingPotionDescription"
-           },
-           chargeStages: 1,
-           chargeTime: 1600,
-           rootMetaDesc: "Instant Healing Potion|meta|charging1"
+             translationKey: "item:tribeProtectorDescription"
+           }
```

#### 926. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L4797` → after: `L6726`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR6726) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L6726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L6726) · [Before (L4797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L4797)

```diff
-         "Instant Healing Potion II": {
+         "Tall Grass": {
```

#### 927. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L4799` → after: `L6728`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR6728) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L6728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L6728) · [Before (L4799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L4799)

```diff
-             translationKey: "item:instantHealingPotionII"
+             translationKey: "item:tallGrass"
```

#### 928. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L4801-L4811` → after: `L6730-L6754`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR6730) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L6730-L6754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L6730-L6754) · [Before (L4801-L4811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L4801-L4811)

```diff
-           type: "Chargeable",
-           textureInfo: "heal_potion",
-           weight: 1,
-           heldItemScale: 1,
-           heldItemGlb: "Instant Healing Potion",
-           eatable: !0,
-           chargeSound: "drink",
-           afterEatenItem: "Empty Bottle",
-           stackable: !1,
-           description: {
-             translationKey: "item:instantHealingPotionDescription"
+           ttb: 1,
+           textureInfo: "tall_grass_bottom",
+           model: "CentreCross",
+           heldItemScale: .5,
+           solid: !1,
+           harvestType: "cuttable",
+           drops: null,
+           specialToolDrop: {
+             tool: "Shears",
+             drops: "Tall Grass"
+           },
+           itemTexture: "tall_grass_bottom",
+           canBePlacedOver: !0
+         },
+         "Tall Grass|Top": {
+           ttb: 1,
+ ... (9 more added lines; see GitHub link above)
```

#### 929. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L4813-L4815` → after: `L6756-L6757`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR6756) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L6756-L6757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L6756-L6757) · [Before (L4813-L4815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L4813-L4815)

```diff
-           chargeStages: 1,
-           chargeTime: 1600,
-           rootMetaDesc: "Instant Healing Potion II|meta|charging1"
+           itemTexture: "tall_grass_top",
+           canBePlacedOver: !0
```

#### 930. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L4817-L4828` → after: `L6759-L6763`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR6759) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L6759-L6763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L6759-L6763) · [Before (L4817-L4828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L4817-L4828)

```diff
-         "Splash Instant Healing Potion": {
-           displayName: {
-             translationKey: "item:splashInstantHealingPotion"
-           },
-           type: "Item",
-           textureInfo: "splash_heal_potion",
-           weight: 1,
-           heldItemScale: 1,
-           stackable: !1,
-           description: {
-             translationKey: "item:splashInstantHealingPotionDescription"
-           }
+         "Faction Protector": {
+           ttb: 5e3,
+           textureInfo: "protector_faction",
+           harvestType: "rock",
+           description: "Prevents other factions from changing blocks and\nopening chests in the placed chunk"
```

#### 931. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L4830` → after: `L6765`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR6765) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L6765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L6765) · [Before (L4830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L4830)

```diff
-         "Splash Instant Healing Potion II": {
+         "Barkless Palm Log": {
```

#### 932. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L4832` → after: `L6767`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR6767) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L6767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L6767) · [Before (L4832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L4832)

```diff
-             translationKey: "item:splashInstantHealingPotionII"
+             translationKey: "item:barklessPalmLog"
```

#### 933. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L4834-L4842` → after: `L6769-L6771`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR6769) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L6769-L6771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L6769-L6771) · [Before (L4834-L4842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L4834-L4842)

```diff
-           type: "Item",
-           textureInfo: "splash_heal_potion",
-           weight: 1,
-           heldItemScale: 1,
-           heldItemGlb: "Splash Instant Healing Potion",
-           stackable: !1,
-           description: {
-             translationKey: "item:splashInstantHealingPotionDescription"
-           }
+           ttb: 2e3,
+           textureInfo: "stripped_palm_log",
+           harvestType: "wood"
```

#### 934. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L4844` → after: `L6773`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR6773) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L6773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L6773) · [Before (L4844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L4844)

```diff
-         "Arrow of Instant Healing": {
+         "Barkless Pear Log": {
```

#### 935. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L4846` → after: `L6775`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR6775) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L6775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L6775) · [Before (L4846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L4846)

```diff
-             translationKey: "item:arrowOfInstantHealing"
+             translationKey: "item:barklessPearLog"
```

#### 936. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L4848-L4853` → after: `L6777-L6779`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR6777) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L6777-L6779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L6777-L6779) · [Before (L4848-L4853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L4848-L4853)

```diff
-           type: "Item",
-           textureInfo: "heal_arrow",
-           weight: 1,
-           heldItemScale: 1,
-           stackable: !0,
-           secondaryDamage: 1
+           ttb: 2e3,
+           textureInfo: "stripped_pear_log",
+           harvestType: "wood"
```

#### 937. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L4855-L4872` → after: `L6781-L6785`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR6781) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L6781-L6785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L6781-L6785) · [Before (L4855-L4872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L4855-L4872)

```diff
-         "Haste Potion": {
-           displayName: {
-             translationKey: "item:hastePotion"
-           },
-           type: "Chargeable",
-           textureInfo: "haste_potion",
-           weight: 1,
-           heldItemScale: 1,
-           eatable: !0,
-           chargeSound: "drink",
-           afterEatenItem: "Empty Bottle",
-           stackable: !1,
-           description: {
-             translationKey: "item:hastePotionDescription"
-           },
-           chargeStages: 1,
- ... (2 more removed lines; see GitHub link above)
+         "Barkless Maple Log|TreeBase|Maple": {
+           ttb: 2e3,
+           textureInfo: "stripped_maple_log",
+           harvestType: "wood",
+           drops: "Barkless Maple Log"
```

#### 938. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L4874-L4892` → after: `L6787-L6791`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR6787) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L6787-L6791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L6787-L6791) · [Before (L4874-L4892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L4874-L4892)

```diff
-         "Haste Potion II": {
-           displayName: {
-             translationKey: "item:hastePotionII"
-           },
-           type: "Chargeable",
-           textureInfo: "haste_potion",
-           weight: 1,
-           heldItemScale: 1,
-           heldItemGlb: "Haste Potion",
-           eatable: !0,
-           chargeSound: "drink",
-           afterEatenItem: "Empty Bottle",
-           stackable: !1,
-           description: {
-             translationKey: "item:hastePotionDescription"
-           },
- ... (3 more removed lines; see GitHub link above)
+         "Barkless Plum Log|TreeBase|Plum": {
+           ttb: 2e3,
+           textureInfo: "stripped_plum_log",
+           harvestType: "wood",
+           drops: "Barkless Plum Log"
```

#### 939. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L4894-L4905` → after: `L6793-L6797`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR6793) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L6793-L6797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L6793-L6797) · [Before (L4894-L4905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L4894-L4905)

```diff
-         "Splash Haste Potion": {
-           displayName: {
-             translationKey: "item:splashHastePotion"
-           },
-           type: "Item",
-           textureInfo: "splash_haste_potion",
-           weight: 1,
-           heldItemScale: 1,
-           stackable: !1,
-           description: {
-             translationKey: "item:splashHastePotionDescription"
-           }
+         "Barkless Cedar Log|TreeBase|Cedar": {
+           ttb: 2e3,
+           textureInfo: "stripped_cedar_log",
+           harvestType: "wood",
+           drops: "Barkless Cedar Log"
```

#### 940. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L4907-L4919` → after: `L6799-L6803`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR6799) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L6799-L6803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L6799-L6803) · [Before (L4907-L4919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L4907-L4919)

```diff
-         "Splash Haste Potion II": {
-           displayName: {
-             translationKey: "item:splashHastePotionII"
-           },
-           type: "Item",
-           textureInfo: "splash_haste_potion",
-           weight: 1,
-           heldItemScale: 1,
-           heldItemGlb: "Splash Haste Potion",
-           stackable: !1,
-           description: {
-             translationKey: "item:splashHastePotionDescription"
-           }
+         "Barkless Aspen Log|TreeBase|Aspen": {
+           ttb: 2e3,
+           textureInfo: "stripped_aspen_log",
+           harvestType: "wood",
+           drops: "Barkless Aspen Log"
```

#### 941. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L4921` → after: `L6805-L6829`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR6805) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L6805-L6829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L6805-L6829) · [Before (L4921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L4921)

```diff
-         "Arrow of Haste": {
+         "Barkless Jungle Log|TreeBase|Jungle": {
+           ttb: 2e3,
+           textureInfo: "stripped_jungle_log",
+           harvestType: "wood",
+           drops: "Barkless Jungle Log"
+         },
+         "Barkless Pine Log|TreeBase|Pine": {
+           ttb: 2e3,
+           textureInfo: "stripped_pine_log",
+           harvestType: "wood",
+           drops: "Barkless Pine Log"
+         },
+         "Barkless Palm Log|TreeBase|Palm": {
+           ttb: 2e3,
+           textureInfo: "stripped_palm_log",
+           harvestType: "wood",
+ ... (9 more added lines; see GitHub link above)
```

#### 942. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L4923` → after: `L6831`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR6831) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L6831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L6831) · [Before (L4923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L4923)

```diff
-             translationKey: "item:arrowOfHaste"
+             translationKey: "item:mysteryBlock"
```

#### 943. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L4925-L4930` → after: `L6833-L6835`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR6833) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L6833-L6835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L6833-L6835) · [Before (L4925-L4930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L4925-L4930)

```diff
-           type: "Item",
-           textureInfo: "haste_arrow",
-           weight: 1,
-           heldItemScale: 1,
-           stackable: !0,
-           secondaryDamage: 1
+           ttb: 1200,
+           textureInfo: "mystery_block",
+           harvestType: "rock"
```

#### 944. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L4932` → after: `L6837`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR6837) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L6837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L6837) · [Before (L4932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L4932)

```diff
-         "Shield Potion": {
+         Rocket: {
```

#### 945. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L4934-L4945` → after: `L6839`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR6839) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L6839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L6839) · [Before (L4934-L4945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L4934-L4945)

```diff
-             translationKey: "item:shieldPotion"
-           },
-           type: "Chargeable",
-           textureInfo: "shield_potion",
-           weight: 1,
-           heldItemScale: 1,
-           eatable: !0,
-           chargeSound: "drink",
-           afterEatenItem: "Empty Bottle",
-           stackable: !1,
-           description: {
-             translationKey: "item:shieldPotionDescription"
+             translationKey: "item:rocket"
```

#### 946. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L4947-L4949` → after: `L6841-L6844`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR6841) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L6841-L6844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L6841-L6844) · [Before (L4947-L4949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L4947-L4949)

```diff
-           chargeStages: 1,
-           chargeTime: 1600,
-           rootMetaDesc: "Shield Potion|meta|charging1"
+           ttb: 1,
+           textureInfo: "rocket_block",
+           harvestType: "rock",
+           unlitStandaloneMesh: !0
```

#### 947. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L4951` → after: `L6846`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR6846) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L6846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L6846) · [Before (L4951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L4951)

```diff
-         "Shield Potion II": {
+         "Super Rocket": {
```

#### 948. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L4953` → after: `L6848`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR6848) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L6848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L6848) · [Before (L4953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L4953)

```diff
-             translationKey: "item:shieldPotionII"
+             translationKey: "item:superRocket"
```

#### 949. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L4955-L4969` → after: `L6850-L6853`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR6850) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L6850-L6853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L6850-L6853) · [Before (L4955-L4969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L4955-L4969)

```diff
-           type: "Chargeable",
-           textureInfo: "shield_potion",
-           weight: 1,
-           heldItemScale: 1,
-           heldItemGlb: "Shield Potion",
-           eatable: !0,
-           chargeSound: "drink",
-           afterEatenItem: "Empty Bottle",
-           stackable: !1,
-           description: {
-             translationKey: "item:shieldPotionDescription"
-           },
-           chargeStages: 1,
-           chargeTime: 1600,
-           rootMetaDesc: "Shield Potion II|meta|charging1"
+           ttb: 1,
+           textureInfo: "super_rocket_block",
+           harvestType: "rock",
+           unlitStandaloneMesh: !0
```

#### 950. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L4971` → after: `L6855-L6856`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR6855) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L6855-L6856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L6855-L6856) · [Before (L4971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L4971)

```diff
-         "Splash Shield Potion": {
+         ...(0, bU.P)(),
+         Grenade: {
```

#### 951. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L4973` → after: `L6858`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR6858) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L6858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L6858) · [Before (L4973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L4973)

```diff
-             translationKey: "item:splashShieldPotion"
+             translationKey: "item:grenade"
```

#### 952. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L4975-L4982` → after: `L6860-L6863`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR6860) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L6860-L6863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L6860-L6863) · [Before (L4975-L4982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L4975-L4982)

```diff
-           type: "Item",
-           textureInfo: "splash_shield_potion",
-           weight: 1,
-           heldItemScale: 1,
-           stackable: !1,
-           description: {
-             translationKey: "item:splashShieldPotionDescription"
-           }
+           ttb: 1,
+           textureInfo: "grenade_block",
+           harvestType: "rock",
+           unlitStandaloneMesh: !0
```

#### 953. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L4984` → after: `L6865`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR6865) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L6865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L6865) · [Before (L4984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L4984)

```diff
-         "Splash Shield Potion II": {
+         "Cherry Log": {
```

#### 954. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L4986` → after: `L6867`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR6867) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L6867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L6867) · [Before (L4986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L4986)

```diff
-             translationKey: "item:splashShieldPotionII"
+             translationKey: "item:cherryLog"
```

#### 955. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L4988-L4996` → after: `L6869-L6871`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR6869) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L6869-L6871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L6869-L6871) · [Before (L4988-L4996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L4988-L4996)

```diff
-           type: "Item",
-           textureInfo: "splash_shield_potion",
-           weight: 1,
-           heldItemScale: 1,
-           heldItemGlb: "Splash Shield Potion",
-           stackable: !1,
-           description: {
-             translationKey: "item:splashShieldPotionDescription"
-           }
+           ttb: 2400,
+           textureInfo: "log_cherry",
+           harvestType: "wood"
```

#### 956. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L4998` → after: `L6873`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR6873) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L6873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L6873) · [Before (L4998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L4998)

```diff
-         "Arrow of Shield": {
+         "Barkless Cherry Log": {
```

#### 957. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L5000` → after: `L6875`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR6875) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L6875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L6875) · [Before (L5000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L5000)

```diff
-             translationKey: "item:arrowOfShield"
+             translationKey: "item:barklessCherryLog"
```

#### 958. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L5002-L5007` → after: `L6877-L6879`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR6877) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L6877-L6879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L6877-L6879) · [Before (L5002-L5007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L5002-L5007)

```diff
-           type: "Item",
-           textureInfo: "shield_arrow",
-           weight: 1,
-           heldItemScale: 1,
-           stackable: !0,
-           secondaryDamage: 1
+           ttb: 2e3,
+           textureInfo: "stripped_cherry_log",
+           harvestType: "wood"
```

#### 959. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L5009` → after: `L6881-L6887`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR6881) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L6881-L6887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L6881-L6887) · [Before (L5009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L5009)

```diff
-         "Double Jump Potion": {
+         "Barkless Cherry Log|TreeBase|Cherry": {
+           ttb: 2e3,
+           textureInfo: "stripped_cherry_log",
+           harvestType: "wood",
+           drops: "Barkless Cherry Log"
+         },
+         "Cherry Wood Planks": {
```

#### 960. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L5011-L5022` → after: `L6889`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR6889) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L6889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L6889) · [Before (L5011-L5022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L5011-L5022)

```diff
-             translationKey: "item:doubleJumpPotion"
-           },
-           type: "Chargeable",
-           textureInfo: "double_jump_potion",
-           weight: 1,
-           heldItemScale: 1,
-           eatable: !0,
-           chargeSound: "drink",
-           afterEatenItem: "Empty Bottle",
-           stackable: !1,
-           description: {
-             translationKey: "item:doubleJumpPotionDescription"
+             translationKey: "item:cherryWoodPlanks"
```

#### 961. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L5024-L5026` → after: `L6891-L6893`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR6891) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L6891-L6893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L6891-L6893) · [Before (L5024-L5026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L5024-L5026)

```diff
-           chargeStages: 1,
-           chargeTime: 1600,
-           rootMetaDesc: "Double Jump Potion|meta|charging1"
+           ttb: 1800,
+           textureInfo: "planks_cherry",
+           harvestType: "wood"
```

#### 962. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L5028` → after: `L6895`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR6895) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L6895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L6895) · [Before (L5028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L5028)

```diff
-         "Splash Double Jump Potion": {
+         "Cherry Leaves": {
```

#### 963. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L5030` → after: `L6897`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR6897) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L6897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L6897) · [Before (L5030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L5030)

```diff
-             translationKey: "item:splashDoubleJumpPotion"
+             translationKey: "item:cherryLeaves"
```

#### 964. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L5032-L5039` → after: `L6899-L6901`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR6899) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L6899-L6901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L6899-L6901) · [Before (L5032-L5039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L5032-L5039)

```diff
-           type: "Item",
-           textureInfo: "splash_double_jump_potion",
-           weight: 1,
-           heldItemScale: 1,
-           stackable: !1,
-           description: {
-             translationKey: "item:splashDoubleJumpPotionDescription"
-           }
+           ttb: 350,
+           textureInfo: "leaves_cherry",
+           harvestType: "cuttable"
```

#### 965. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L5041` → after: `L6903`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR6903) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L6903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L6903) · [Before (L5041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L5041)

```diff
-         "Arrow of Double Jump": {
+         ...(0, bU.Nb)("Fallen Cherry Leaves", {
```

#### 966. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L5043` → after: `L6905`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR6905) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L6905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L6905) · [Before (L5043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L5043)

```diff
-             translationKey: "item:arrowOfDoubleJump"
+             translationKey: "item:fallenCherryLeaves"
```

#### 967. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L5045-L5052` → after: `L6907-L7080`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR6907) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L6907-L7080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L6907-L7080) · [Before (L5045-L5052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L5045-L5052)

```diff
-           type: "Item",
-           textureInfo: "double_jump_arrow",
-           weight: 1,
-           heldItemScale: 1,
-           stackable: !0,
-           secondaryDamage: 1
-         },
-         "Heat Resistance Potion": {
+           ttb: 350,
+           textureInfo: ["fallen_cherry_leaves_side", "leaves_cherry"],
+           texturePerSide: [0, 0, 1, 1, 0, 0],
+           model: "Slab",
+           solid: !1,
+           harvestType: "cuttable",
+           rootMetaDesc: "Fallen Cherry Leaves|meta|rot1|bot"
+         }),
+         "Cherry Door": {
+           displayName: {
+             translationKey: "item:cherryDoor"
+           },
+           ttb: 3600,
+           itemTexture: "cherry_door",
+           model: "door",
+           harvestType: "wood",
+ ... (158 more added lines; see GitHub link above)
```

#### 968. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L5054` → after: `L7082`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR7082) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L7082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L7082) · [Before (L5054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L5054)

```diff
-             translationKey: "item:heatResistancePotion"
+             translationKey: "item:cherryLadder"
```

#### 969. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L5056-L5058` → after: `L7084-L7091`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR7084) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L7084-L7091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L7084-L7091) · [Before (L5056-L5058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L5056-L5058)

```diff
-           type: "Chargeable",
-           textureInfo: "heat_resistance_potion",
-           weight: 1,
+           ttb: 1e3,
+           itemTexture: "ladder_cherry",
+           model: "rotatableOffset",
+           harvestType: "wood",
+           rootMetaDesc: "Cherry Ladder|meta|rot1",
+           modelScale: 1,
+           solid: !1,
+           blockModel: "Cherry Ladder",
```

#### 970. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L5060-L5071` → after: `L7093-L7095`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR7093) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L7093-L7095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L7093-L7095) · [Before (L5060-L5071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L5060-L5071)

```diff
-           eatable: !0,
-           chargeSound: "drink",
-           afterEatenItem: "Empty Bottle",
-           stackable: !1,
-           description: {
-             translationKey: "item:heatResistancePotionDescription"
-           },
-           chargeStages: 1,
-           chargeTime: 1600,
-           rootMetaDesc: "Heat Resistance Potion|meta|charging1"
-         },
-         "Splash Heat Resistance Potion": {
+           blockModelItem: !0
+         }),
+         "Cherry Block": {
```

#### 971. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L5073` → after: `L7097`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR7097) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L7097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L7097) · [Before (L5073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L5073)

```diff
-             translationKey: "item:splashHeatResistancePotion"
+             translationKey: "item:cherryBlock"
```

#### 972. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L5075-L5082` → after: `L7099-L7102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR7099) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L7099-L7102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L7099-L7102) · [Before (L5075-L5082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L5075-L5082)

```diff
-           type: "Item",
-           textureInfo: "splash_heat_resistance_potion",
-           weight: 1,
-           heldItemScale: 1,
-           stackable: !1,
-           description: {
-             translationKey: "item:splashHeatResistancePotionDescription"
-           }
+           ttb: 600,
+           textureInfo: ["cherry_block_side", "cherry_block_top", "cherry_block_bottom"],
+           texturePerSide: [0, 0, 1, 2, 0, 0],
+           harvestType: "wood"
```

#### 973. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L5084` → after: `L7104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR7104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L7104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L7104) · [Before (L5084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L5084)

```diff
-         "Arrow of Heat Resistance": {
+         "Bouncy Bomb Block": {
```

#### 974. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L5086` → after: `L7106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR7106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L7106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L7106) · [Before (L5086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L5086)

```diff
-             translationKey: "item:arrowOfHeatResistance"
+             translationKey: "item:bouncyBombBlock"
```

#### 975. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L5088-L5093` → after: `L7108-L7111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR7108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L7108-L7111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L7108-L7111) · [Before (L5088-L5093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L5088-L5093)

```diff
-           type: "Item",
-           textureInfo: "heat_resistance_arrow",
-           weight: 1,
-           heldItemScale: 1,
-           stackable: !0,
-           secondaryDamage: 1
+           ttb: 1,
+           textureInfo: "bouncy_bomb_block",
+           harvestType: "rock",
+           unlitStandaloneMesh: !0
```

#### 976. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L5095` → after: `L7113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR7113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L7113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L7113) · [Before (L5095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L5095)

```diff
-         "X-Ray Vision Potion": {
+         "Obby Rocket": {
```

#### 977. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L5097-L5108` → after: `L7115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR7115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L7115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L7115) · [Before (L5097-L5108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L5097-L5108)

```diff
-             translationKey: "item:xRayVisionPotion"
-           },
-           type: "Chargeable",
-           textureInfo: "x_ray_vision_potion",
-           weight: 1,
-           heldItemScale: 1,
-           eatable: !0,
-           chargeSound: "drink",
-           afterEatenItem: "Empty Bottle",
-           stackable: !1,
-           description: {
-             translationKey: "item:xRayVisionPotionDescription"
+             translationKey: "item:rocket"
```

#### 978. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L5110-L5112` → after: `L7117-L7120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR7117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L7117-L7120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L7117-L7120) · [Before (L5110-L5112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L5110-L5112)

```diff
-           chargeStages: 1,
-           chargeTime: 1600,
-           rootMetaDesc: "X-Ray Vision Potion|meta|charging1"
+           ttb: 1,
+           textureInfo: "rocket_block",
+           harvestType: "rock",
+           unlitStandaloneMesh: !0
```

#### 979. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L5114` → after: `L7122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR7122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L7122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L7122) · [Before (L5114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L5114)

```diff
-         "Splash X-Ray Vision Potion": {
+         "Wood Spikes": {
```

#### 980. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L5116` → after: `L7124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR7124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L7124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L7124) · [Before (L5116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L5116)

```diff
-             translationKey: "item:splashXRayVisionPotion"
+             translationKey: "item:woodSpikes"
```

#### 981. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L5118-L5122` → after: `L7126-L7135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR7126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L7126-L7135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L7126-L7135) · [Before (L5118-L5122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L5118-L5122)

```diff
-           type: "Item",
-           textureInfo: "splash_x_ray_vision_potion",
-           weight: 1,
-           heldItemScale: 1,
-           stackable: !1,
+           ttb: 1200,
+           harvestType: "wood",
+           model: "CustomModel",
+           customModelInfo: {
+             yOffset: -2 / 16
+           },
+           itemTexture: "spikes_wood",
+           solid: !1,
+           modelScale: 10,
+           blockModel: "Spikes_Wood",
```

#### 982. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L5124` → after: `L7137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR7137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L7137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L7137) · [Before (L5124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L5124)

```diff
-             translationKey: "item:splashXRayVisionPotionDescription"
+             translationKey: "item:spikesDescription"
```

#### 983. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L5127` → after: `L7140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR7140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L7140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L7140) · [Before (L5127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L5127)

```diff
-         "Arrow of X-Ray Vision": {
+         "Stone Spikes": {
```

#### 984. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L5129` → after: `L7142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR7142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L7142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L7142) · [Before (L5129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L5129)

```diff
-             translationKey: "item:arrowOfXRayVision"
+             translationKey: "item:stoneSpikes"
```

#### 985. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L5131-L5140` → after: `L7144-L7148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR7144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L7144-L7148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L7144-L7148) · [Before (L5131-L5140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L5131-L5140)

```diff
-           type: "Item",
-           textureInfo: "x_ray_vision_arrow",
-           weight: 1,
-           heldItemScale: 1,
-           stackable: !0,
-           secondaryDamage: 1
-         },
-         "Mining Yield Potion": {
-           displayName: {
-             translationKey: "item:miningYieldPotion"
+           ttb: 1200,
+           harvestType: "rock",
+           model: "CustomModel",
+           customModelInfo: {
+             yOffset: -2 / 16
```

#### 986. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L5142-L5149` → after: `L7150-L7153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR7150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L7150-L7153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L7150-L7153) · [Before (L5142-L5149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L5142-L5149)

```diff
-           type: "Chargeable",
-           textureInfo: "mining_yield_potion",
-           weight: 1,
-           heldItemScale: 1,
-           eatable: !0,
-           chargeSound: "drink",
-           afterEatenItem: "Empty Bottle",
-           stackable: !1,
+           itemTexture: "spikes_stone",
+           solid: !1,
+           modelScale: 10,
+           blockModel: "Spikes_Stone",
```

#### 987. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L5151-L5155` → after: `L7155-L7156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR7155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L7155-L7156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L7155-L7156) · [Before (L5151-L5155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L5151-L5155)

```diff
-             translationKey: "item:miningYieldPotionDescription"
-           },
-           chargeStages: 1,
-           chargeTime: 1600,
-           rootMetaDesc: "Mining Yield Potion|meta|charging1"
+             translationKey: "item:spikesDescription"
+           }
```

#### 988. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L5157` → after: `L7158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR7158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L7158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L7158) · [Before (L5157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L5157)

```diff
-         "Mining Yield Potion II": {
+         "Iron Spikes": {
```

#### 989. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L5159-L5171` → after: `L7160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR7160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L7160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L7160) · [Before (L5159-L5171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L5159-L5171)

```diff
-             translationKey: "item:miningYieldPotionII"
-           },
-           type: "Chargeable",
-           textureInfo: "mining_yield_potion",
-           weight: 1,
-           heldItemScale: 1,
-           heldItemGlb: "Mining Yield Potion",
-           eatable: !0,
-           chargeSound: "drink",
-           afterEatenItem: "Empty Bottle",
-           stackable: !1,
-           description: {
-             translationKey: "item:miningYieldPotionDescription"
+             translationKey: "item:ironSpikes"
```

#### 990. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L5173-L5179` → after: `L7162-L7166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR7162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L7162-L7166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L7162-L7166) · [Before (L5173-L5179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L5173-L5179)

```diff
-           chargeStages: 1,
-           chargeTime: 1600,
-           rootMetaDesc: "Mining Yield Potion II|meta|charging1"
-         },
-         "Splash Mining Yield Potion": {
-           displayName: {
-             translationKey: "item:splashMiningYieldPotion"
+           ttb: 1200,
+           harvestType: "rock",
+           model: "CustomModel",
+           customModelInfo: {
+             yOffset: -2 / 16
```

#### 991. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L5181-L5185` → after: `L7168-L7171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR7168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L7168-L7171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L7168-L7171) · [Before (L5181-L5185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L5181-L5185)

```diff
-           type: "Item",
-           textureInfo: "splash_mining_yield_potion",
-           weight: 1,
-           heldItemScale: 1,
-           stackable: !1,
+           itemTexture: "spikes_iron",
+           solid: !1,
+           modelScale: 10,
+           blockModel: "Spikes_Iron",
```

#### 992. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L5187` → after: `L7173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR7173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L7173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L7173) · [Before (L5187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L5187)

```diff
-             translationKey: "item:splashMiningYieldPotionDescription"
+             translationKey: "item:spikesDescription"
```

#### 993. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L5190` → after: `L7176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR7176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L7176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L7176) · [Before (L5190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L5190)

```diff
-         "Splash Mining Yield Potion II": {
+         "Gold Spikes": {
```

#### 994. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L5192` → after: `L7178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR7178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L7178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L7178) · [Before (L5192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L5192)

```diff
-             translationKey: "item:splashMiningYieldPotionII"
+             translationKey: "item:goldSpikes"
```

#### 995. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L5194-L5199` → after: `L7180-L7189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR7180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L7180-L7189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L7180-L7189) · [Before (L5194-L5199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L5194-L5199)

```diff
-           type: "Item",
-           textureInfo: "splash_mining_yield_potion",
-           weight: 1,
-           heldItemScale: 1,
-           heldItemGlb: "Splash Mining Yield Potion",
-           stackable: !1,
+           ttb: 1200,
+           harvestType: "rock",
+           model: "CustomModel",
+           customModelInfo: {
+             yOffset: -2 / 16
+           },
+           itemTexture: "spikes_gold",
+           solid: !1,
+           modelScale: 10,
+           blockModel: "Spikes_Gold",
```

#### 996. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L5201` → after: `L7191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR7191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L7191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L7191) · [Before (L5201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L5201)

```diff
-             translationKey: "item:splashMiningYieldPotionDescription"
+             translationKey: "item:spikesDescription"
```

#### 997. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L5204` → after: `L7194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR7194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L7194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L7194) · [Before (L5204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L5204)

```diff
-         "Arrow of Mining Yield": {
+         "Diamond Spikes": {
```

#### 998. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L5206` → after: `L7196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR7196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L7196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L7196) · [Before (L5206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L5206)

```diff
-             translationKey: "item:arrowOfMiningYield"
+             translationKey: "item:diamondSpikes"
```

#### 999. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L5208-L5217` → after: `L7198-L7202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR7198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L7198-L7202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L7198-L7202) · [Before (L5208-L5217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L5208-L5217)

```diff
-           type: "Item",
-           textureInfo: "mining_yield_arrow",
-           weight: 1,
-           heldItemScale: 1,
-           stackable: !0,
-           secondaryDamage: 1
-         },
-         "Brain Rot Potion": {
-           displayName: {
-             translationKey: "item:brainRotPotion"
+           ttb: 1200,
+           harvestType: "rock",
+           model: "CustomModel",
+           customModelInfo: {
+             yOffset: -2 / 16
```

#### 1000. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L5219-L5226` → after: `L7204-L7207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR7204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L7204-L7207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L7204-L7207) · [Before (L5219-L5226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L5219-L5226)

```diff
-           type: "Chargeable",
-           textureInfo: "brain_rot_potion",
-           weight: 1,
-           heldItemScale: 1,
-           eatable: !0,
-           chargeSound: "drink",
-           afterEatenItem: "Empty Bottle",
-           stackable: !1,
+           itemTexture: "spikes_diamond",
+           solid: !1,
+           modelScale: 10,
+           blockModel: "Spikes_Diamond",
```

#### 1001. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L5228-L5232` → after: `L7209-L7210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR7209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L7209-L7210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L7209-L7210) · [Before (L5228-L5232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L5228-L5232)

```diff
-             translationKey: "item:brainRotPotionDescription"
-           },
-           chargeStages: 1,
-           chargeTime: 1600,
-           rootMetaDesc: "Brain Rot Potion|meta|charging1"
+             translationKey: "item:spikesDescription"
+           }
```

#### 1002. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L5234` → after: `L7212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR7212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L7212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L7212) · [Before (L5234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L5234)

```diff
-         "Splash Brain Rot Potion": {
+         "Kill Spikes": {
```

#### 1003. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L5236` → after: `L7214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR7214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L7214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L7214) · [Before (L5236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L5236)

```diff
-             translationKey: "item:splashBrainRotPotion"
+             translationKey: "item:killSpikes"
```

#### 1004. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L5238-L5242` → after: `L7216-L7225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR7216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L7216-L7225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L7216-L7225) · [Before (L5238-L5242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L5238-L5242)

```diff
-           type: "Item",
-           textureInfo: "splash_brain_rot_potion",
-           weight: 1,
-           heldItemScale: 1,
-           stackable: !1,
+           ttb: 1200,
+           harvestType: "rock",
+           model: "CustomModel",
+           customModelInfo: {
+             yOffset: -2 / 16
+           },
+           itemTexture: "spikes_kill",
+           solid: !1,
+           modelScale: 10,
+           blockModel: "Spikes_Kill",
```

#### 1005. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L5244` → after: `L7227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR7227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L7227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L7227) · [Before (L5244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L5244)

```diff
-             translationKey: "item:splashBrainRotPotionDescription"
+             translationKey: "item:killSpikesDescription"
```

#### 1006. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L5247` → after: `L7230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR7230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L7230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L7230) · [Before (L5247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L5247)

```diff
-         "Arrow of Brain Rot": {
+         "Corn Block": {
```

#### 1007. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L5249` → after: `L7232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR7232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L7232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L7232) · [Before (L5249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L5249)

```diff
-             translationKey: "item:arrowOfBrainRot"
+             translationKey: "item:cornBlock"
```

#### 1008. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L5251-L5256` → after: `L7234-L7237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR7234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L7234-L7237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L7234-L7237) · [Before (L5251-L5256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L5251-L5256)

```diff
-           type: "Item",
-           textureInfo: "brain_rot_arrow",
-           weight: 1,
-           heldItemScale: 1,
-           stackable: !0,
-           secondaryDamage: 1
+           ttb: 600,
+           textureInfo: ["corn_block_side", "corn_block_top", "corn_block_bottom"],
+           texturePerSide: [0, 0, 1, 2, 0, 0],
+           harvestType: "wood"
```

#### 1009. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L5258` → after: `L7239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR7239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L7239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L7239) · [Before (L5258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L5258)

```diff
-         "Chaos Potion": {
+         "Corn Seeds": {
```

#### 1010. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L5260` → after: `L7241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR7241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L7241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L7241) · [Before (L5260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L5260)

```diff
-             translationKey: "item:chaosPotion"
+             translationKey: "item:cornSeeds"
```

#### 1011. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L5262-L5269` → after: `L7243-L7248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR7243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L7243-L7248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L7243-L7248) · [Before (L5262-L5269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L5262-L5269)

```diff
-           type: "Chargeable",
-           textureInfo: "chaos_potion",
-           weight: 1,
-           heldItemScale: 1,
-           eatable: !0,
-           chargeSound: "drink",
-           afterEatenItem: "Empty Bottle",
-           stackable: !1,
+           ttb: 400,
+           textureInfo: "corn_stage0",
+           model: "SquareSided",
+           solid: !1,
+           harvestType: "cuttable",
+           itemTexture: "corn_seeds",
```

#### 1012. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L5271-L5275` → after: `L7250-L7251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR7250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L7250-L7251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L7250-L7251) · [Before (L5271-L5275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L5271-L5275)

```diff
-             translationKey: "item:chaosPotionDescription"
-           },
-           chargeStages: 1,
-           chargeTime: 600,
-           rootMetaDesc: "Chaos Potion|meta|charging1"
+             translationKey: "item:cornSeedsDescription"
+           }
```

#### 1013. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L5277` → after: `L7253-L7279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR7253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L7253-L7279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L7253-L7279) · [Before (L5277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L5277)

```diff
-         "Teleportation Potion": {
+         ...(0, bU.ub)("Corn Seeds", {
+           displayName: {
+             translationKey: "item:cornSeeds"
+           },
+           ttb: 400,
+           model: "SquareSided",
+           solid: !1,
+           harvestType: "cuttable",
+           drops: "Corn Seeds"
+         }, ["corn_stage1"]),
+         "Corn Seeds|FreshlyGrown": {
+           ttb: 400,
+           textureInfo: "corn_stage2",
+           model: "SquareSided",
+           solid: !1,
+           harvestType: "cuttable",
+ ... (11 more added lines; see GitHub link above)
```

#### 1014. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L5279-L5290` → after: `L7281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR7281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L7281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L7281) · [Before (L5279-L5290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L5279-L5290)

```diff
-             translationKey: "item:teleportationPotion"
-           },
-           type: "Chargeable",
-           textureInfo: "teleportation_potion",
-           weight: 1,
-           heldItemScale: 1,
-           eatable: !0,
-           chargeSound: "drink",
-           afterEatenItem: "Empty Bottle",
-           stackable: !1,
-           description: {
-             translationKey: "item:teleportationPotionDescription"
+             translationKey: "item:corn"
```

#### 1015. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L5292-L5296` → after: `L7283-L7289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR7283) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L7283-L7289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L7283-L7289) · [Before (L5292-L5296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L5292-L5296)

```diff
-           chargeStages: 1,
-           chargeTime: 600,
-           rootMetaDesc: "Teleportation Potion|meta|charging1"
-         },
-         Ammo: {
+           ttb: 400,
+           model: "SquareSided",
+           solid: !1,
+           harvestType: "cuttable",
+           drops: "Corn Seeds"
+         }, ["corn_stage0", "corn_stage1", "corn_stage2", "corn_stage3", "corn_stage4"]),
+         "Corn Plant": {
```

#### 1016. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L5298` → after: `L7291`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR7291) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L7291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L7291) · [Before (L5298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L5298)

```diff
-             translationKey: "item:ammo"
+             translationKey: "item:corn"
```

#### 1017. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L5300-L5307` → after: `L7293-L7347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR7293) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L7293-L7347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L7293-L7347) · [Before (L5300-L5307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L5300-L5307)

```diff
-           type: "Item",
-           textureInfo: "ammo",
-           weight: 1,
-           heldItemScale: 1,
-           stackable: !0
-         },
-         ...(0, MU.s)("AK-47", {
-           heldItemScale: 2
+           ttb: 400,
+           textureInfo: "corn_stage5",
+           model: "SquareSided",
+           solid: !1,
+           harvestType: "cuttable",
+           drops: "Corn Seeds"
+         },
+         "Corn Plant|FreshlyGrown": {
+           ttb: 400,
+           textureInfo: "corn_stage5",
+           model: "SquareSided",
+           solid: !1,
+           harvestType: "cuttable",
+           drops: "Corn Seeds",
+           onMinedAura: 10
+         },
+ ... (39 more added lines; see GitHub link above)
```

#### 1018. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L5309-L5310` → after: `L7349-L7352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR7349) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L7349-L7352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L7349-L7352) · [Before (L5309-L5310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L5309-L5310)

```diff
-         ...(0, MU.s)("M16", {
-           heldItemScale: 2
+         ...(0, bU.I)((UU => `${UU} Quick Paintball Explosive`), {
+           textureInfo: UU => `explosive_paint_quick_${(0,WU.Fe)(UU)}`,
+           harvestType: "cuttable",
+           ttb: 50
```

#### 1019. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L5312-L5313` → after: `L7354-L7357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR7354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L7354-L7357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L7354-L7357) · [Before (L5312-L5313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L5312-L5313)

```diff
-         ...(0, MU.s)("MP40", {
-           heldItemScale: 2.5
+         ...(0, bU.I)((UU => `${UU} Seeking Paintball Explosive`), {
+           textureInfo: UU => `explosive_paint_seeking_${(0,WU.Fe)(UU)}`,
+           harvestType: "cuttable",
+           ttb: 50
```

#### 1020. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L5315-L5316` → after: `L7359-L7362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR7359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L7359-L7362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L7359-L7362) · [Before (L5315-L5316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L5315-L5316)

```diff
-         ...(0, MU.s)("TAR-21", {
-           heldItemScale: 2.5
+         ...(0, bU.I)((UU => `${UU} Sticky Paintball Explosive`), {
+           textureInfo: UU => `explosive_paint_sticky_${(0,WU.Fe)(UU)}`,
+           harvestType: "cuttable",
+           ttb: 50
```

#### 1021. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L5318-L5319` → after: `L7364-L7375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR7364) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L7364-L7375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L7364-L7375) · [Before (L5318-L5319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L5318-L5319)

```diff
-         ...(0, MU.s)("M1911", {
-           heldItemScale: 2
+         ...(0, bU.Hb)("White Strongbed", {
+           displayName: {
+             translationKey: "item:whiteStrongbed"
+           },
+           ttb: 480,
+           itemTexture: "white_strongbed",
+           model: "rotatable",
+           harvestType: "rock",
+           rootMetaDesc: "White Strongbed|meta|rot1",
+           particlesIgnoreBlack: !0,
+           modelScale: 5,
+           blockModel: "White Strongbed"
```

#### 1022. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L5321-L5324` → after: `L7377-L7386`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR7377) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L7377-L7386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L7377-L7386) · [Before (L5321-L5324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L5321-L5324)

```diff
-         ...(0, MU.s)("One Shot Pistol", {
-           heldItemScale: 2,
-           heldItemGlb: "M1911",
-           textureInfo: "M1911"
+         ...(0, bU.Hb)("_White Strongbed Head", {
+           ttb: 480,
+           itemTexture: "white_strongbed",
+           model: "rotatable",
+           harvestType: "rock",
+           drops: "White Strongbed",
+           rootMetaDesc: "_White Strongbed Head|meta|rot1",
+           particlesIgnoreBlack: !0,
+           modelScale: 5,
+           blockModel: "_White Strongbed Head"
```

#### 1023. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L5326-L5328` → after: `L7388-L7399`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR7388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L7388-L7399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L7388-L7399) · [Before (L5326-L5328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L5326-L5328)

```diff
-         ...(0, MU.s)("Double Barrel", {
-           heldItemScale: 2.5,
-           textureInfo: "Double-barreled"
+         ...(0, bU.Hb)("Orange Strongbed", {
+           displayName: {
+             translationKey: "item:orangeStrongbed"
+           },
+           ttb: 480,
+           itemTexture: "orange_strongbed",
+           model: "rotatable",
+           harvestType: "rock",
+           rootMetaDesc: "Orange Strongbed|meta|rot1",
+           particlesIgnoreBlack: !0,
+           modelScale: 5,
+           blockModel: "Orange Strongbed"
```

#### 1024. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L5330-L5331` → after: `L7401-L7410`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR7401) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L7401-L7410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L7401-L7410) · [Before (L5330-L5331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L5330-L5331)

```diff
-         ...(0, MU.s)("AWP", {
-           heldItemScale: 3
+         ...(0, bU.Hb)("_Orange Strongbed Head", {
+           ttb: 480,
+           itemTexture: "orange_strongbed",
+           model: "rotatable",
+           harvestType: "rock",
+           drops: "Orange Strongbed",
+           rootMetaDesc: "_Orange Strongbed Head|meta|rot1",
+           particlesIgnoreBlack: !0,
+           modelScale: 5,
+           blockModel: "_Orange Strongbed Head"
```

#### 1025. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L5333-L5334` → after: `L7412-L7423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR7412) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L7412-L7423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L7412-L7423) · [Before (L5333-L5334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L5333-L5334)

```diff
-         ...(0, MU.s)("Deagle", {
-           heldItemScale: 2
+         ...(0, bU.Hb)("Magenta Strongbed", {
+           displayName: {
+             translationKey: "item:magentaStrongbed"
+           },
+           ttb: 480,
+           itemTexture: "magenta_strongbed",
+           model: "rotatable",
+           harvestType: "rock",
+           rootMetaDesc: "Magenta Strongbed|meta|rot1",
+           particlesIgnoreBlack: !0,
+           modelScale: 5,
+           blockModel: "Magenta Strongbed"
```

#### 1026. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L5336-L5337` → after: `L7425-L7434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR7425) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L7425-L7434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L7425-L7434) · [Before (L5336-L5337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L5336-L5337)

```diff
-         ...(0, MU.s)("Striker-12", {
-           heldItemScale: 2.5
+         ...(0, bU.Hb)("_Magenta Strongbed Head", {
+           ttb: 480,
+           itemTexture: "magenta_strongbed",
+           model: "rotatable",
+           harvestType: "rock",
+           drops: "Magenta Strongbed",
+           rootMetaDesc: "_Magenta Strongbed Head|meta|rot1",
+           particlesIgnoreBlack: !0,
+           modelScale: 5,
+           blockModel: "_Magenta Strongbed Head"
```

#### 1027. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L5339-L5340` → after: `L7436-L7447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR7436) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L7436-L7447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L7436-L7447) · [Before (L5339-L5340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L5339-L5340)

```diff
-         ...(0, MU.s)("VSR", {
-           heldItemScale: 2.5
+         ...(0, bU.Hb)("Light Blue Strongbed", {
+           displayName: {
+             translationKey: "item:lightBlueStrongbed"
+           },
+           ttb: 480,
+           itemTexture: "light_blue_strongbed",
+           model: "rotatable",
+           harvestType: "rock",
+           rootMetaDesc: "Light Blue Strongbed|meta|rot1",
+           particlesIgnoreBlack: !0,
+           modelScale: 5,
+           blockModel: "Light Blue Strongbed"
```

#### 1028. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L5342-L5343` → after: `L7449-L7458`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR7449) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L7449-L7458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L7449-L7458) · [Before (L5342-L5343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L5342-L5343)

```diff
-         ...(0, MU.s)("DMR", {
-           heldItemScale: 2.5
+         ...(0, bU.Hb)("_Light Blue Strongbed Head", {
+           ttb: 480,
+           itemTexture: "light_blue_strongbed",
+           model: "rotatable",
+           harvestType: "rock",
+           drops: "Light Blue Strongbed",
+           rootMetaDesc: "_Light Blue Strongbed Head|meta|rot1",
+           particlesIgnoreBlack: !0,
+           modelScale: 5,
+           blockModel: "_Light Blue Strongbed Head"
```

#### 1029. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L5345-L5346` → after: `L7460-L7471`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR7460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L7460-L7471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L7460-L7471) · [Before (L5345-L5346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L5345-L5346)

```diff
-         ...(0, MU.s)("Minigun", {
-           heldItemScale: 3
+         ...(0, bU.Hb)("Yellow Strongbed", {
+           displayName: {
+             translationKey: "item:yellowStrongbed"
+           },
+           ttb: 480,
+           itemTexture: "yellow_strongbed",
+           model: "rotatable",
+           harvestType: "rock",
+           rootMetaDesc: "Yellow Strongbed|meta|rot1",
+           particlesIgnoreBlack: !0,
+           modelScale: 5,
+           blockModel: "Yellow Strongbed"
```

#### 1030. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L5348-L5349` → after: `L7473-L7482`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR7473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L7473-L7482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L7473-L7482) · [Before (L5348-L5349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L5348-L5349)

```diff
-         ...(0, MU.s)("FMR", {
-           heldItemScale: 2
+         ...(0, bU.Hb)("_Yellow Strongbed Head", {
+           ttb: 480,
+           itemTexture: "yellow_strongbed",
+           model: "rotatable",
+           harvestType: "rock",
+           drops: "Yellow Strongbed",
+           rootMetaDesc: "_Yellow Strongbed Head|meta|rot1",
+           particlesIgnoreBlack: !0,
+           modelScale: 5,
+           blockModel: "_Yellow Strongbed Head"
```

#### 1031. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L5351-L5352` → after: `L7484-L7495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR7484) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L7484-L7495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L7484-L7495) · [Before (L5351-L5352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L5351-L5352)

```diff
-         ...(0, MU.s)("SKAR", {
-           heldItemScale: 2.5
+         ...(0, bU.Hb)("Lime Strongbed", {
+           displayName: {
+             translationKey: "item:limeStrongbed"
+           },
+           ttb: 480,
+           itemTexture: "lime_strongbed",
+           model: "rotatable",
+           harvestType: "rock",
+           rootMetaDesc: "Lime Strongbed|meta|rot1",
+           particlesIgnoreBlack: !0,
+           modelScale: 5,
+           blockModel: "Lime Strongbed"
```

#### 1032. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L5354-L5355` → after: `L7497-L7506`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR7497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L7497-L7506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L7497-L7506) · [Before (L5354-L5355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L5354-L5355)

```diff
-         ...(0, MU.s)("Block-19", {
-           heldItemScale: 2.5
+         ...(0, bU.Hb)("_Lime Strongbed Head", {
+           ttb: 480,
+           itemTexture: "lime_strongbed",
+           model: "rotatable",
+           harvestType: "rock",
+           drops: "Lime Strongbed",
+           rootMetaDesc: "_Lime Strongbed Head|meta|rot1",
+           particlesIgnoreBlack: !0,
+           modelScale: 5,
+           blockModel: "_Lime Strongbed Head"
```

#### 1033. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L5357-L5358` → after: `L7508-L7519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR7508) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L7508-L7519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L7508-L7519) · [Before (L5357-L5358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L5357-L5358)

```diff
-         ...(0, MU.s)("Mini Izu", {
-           heldItemScale: 2
+         ...(0, bU.Hb)("Pink Strongbed", {
+           displayName: {
+             translationKey: "item:pinkStrongbed"
+           },
+           ttb: 480,
+           itemTexture: "pink_strongbed",
+           model: "rotatable",
+           harvestType: "rock",
+           rootMetaDesc: "Pink Strongbed|meta|rot1",
+           particlesIgnoreBlack: !0,
+           modelScale: 5,
+           blockModel: "Pink Strongbed"
```

#### 1034. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L5360-L5361` → after: `L7521-L7530`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR7521) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L7521-L7530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L7521-L7530) · [Before (L5360-L5361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L5360-L5361)

```diff
-         ...(0, MU.s)("GPMG", {
-           heldItemScale: 2.8
+         ...(0, bU.Hb)("_Pink Strongbed Head", {
+           ttb: 480,
+           itemTexture: "pink_strongbed",
+           model: "rotatable",
+           harvestType: "rock",
+           drops: "Pink Strongbed",
+           rootMetaDesc: "_Pink Strongbed Head|meta|rot1",
+           particlesIgnoreBlack: !0,
+           modelScale: 5,
+           blockModel: "_Pink Strongbed Head"
```

#### 1035. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L5363-L5371` → after: `L7532-L7769`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR7532) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L7532-L7769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L7532-L7769) · [Before (L5363-L5371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L5363-L5371)

```diff
-         "Gold Coin": {
-           displayName: {
-             translationKey: "item:goldCoin"
-           },
-           type: "Item",
-           textureInfo: "gold_coin",
-           weight: 1,
-           heldItemScale: 1,
-           stackable: !0
+         ...(0, bU.Hb)("Gray Strongbed", {
+           displayName: {
+             translationKey: "item:grayStrongbed"
+           },
+           ttb: 480,
+           itemTexture: "gray_strongbed",
+           model: "rotatable",
+           harvestType: "rock",
+           rootMetaDesc: "Gray Strongbed|meta|rot1",
+           particlesIgnoreBlack: !0,
+           modelScale: 5,
+           blockModel: "Gray Strongbed"
+         }),
+         ...(0, bU.Hb)("_Gray Strongbed Head", {
+           ttb: 480,
+           itemTexture: "gray_strongbed",
+ ... (222 more added lines; see GitHub link above)
```

#### 1036. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L5373` → after: `L7771`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR7771) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L7771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L7771) · [Before (L5373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L5373)

```diff
-         Updraft: {
+         Lava: {
```

#### 1037. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L5375` → after: `L7773`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR7773) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L7773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L7773) · [Before (L5375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L5375)

```diff
-             translationKey: "item:updraft"
+             translationKey: "item:lava"
```

#### 1038. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L5377-L5383` → after: `L7775-L7778`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR7775) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L7775-L7778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L7775-L7778) · [Before (L5377-L5383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L5377-L5383)

```diff
-           type: "FullAuto",
-           textureInfo: "updraft",
-           weight: 1,
-           heldItemScale: 1,
-           stackable: !0,
-           description: {
-             translationKey: "item:updraftDescription"
+           textureInfo: {
+             colour: [.95, .4, .05, .95],
+             animTextures: ["lava0", "lava1", "lava2", "lava3", "lava4", "lava5", "lava6", "lava7"],
+             animationInterval: 800
```

#### 1039. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L5385` → after: `L7780-L7783`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR7780) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L7780-L7783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L7780-L7783) · [Before (L5385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L5385)

```diff
-           fireInterval: 515
+           ZK: !0,
+           drops: null,
+           harvestType: "rock",
+           mx: [14, 8, 2]
```

#### 1040. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L5387` → after: `L7785`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR7785) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L7785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L7785) · [Before (L5387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L5387)

```diff
-         Snowdash: {
+         "Fat Brown Mushroom": {
```

#### 1041. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L5389` → after: `L7787`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR7787) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L7787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L7787) · [Before (L5389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L5389)

```diff
-             translationKey: "item:snowdash"
+             translationKey: "item:fatBrownMushroom"
```

#### 1042. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L5391-L5395` → after: `L7789-L7796`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR7789) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L7789-L7796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L7789-L7796) · [Before (L5391-L5395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L5391-L5395)

```diff
-           type: "FullAuto",
-           textureInfo: "snowdash",
-           weight: 1,
-           heldItemScale: 1,
-           stackable: !0,
+           ttb: 1200,
+           itemTexture: "fatBrownMushroom",
+           harvestType: "cuttable",
+           blockModel: "Fat Brown Mushroom",
+           blockModelItem: !0,
+           model: "CustomModel",
+           modelScale: 10,
+           heldItemScale: 10,
```

#### 1043. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L5397-L5399` → after: `L7798-L7799`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR7798) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L7798-L7799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L7798-L7799) · [Before (L5397-L5399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L5397-L5399)

```diff
-             translationKey: "item:snowdashDescription"
-           },
-           fireInterval: 515
+             translationKey: "item:fatMushroomDescription"
+           }
```

#### 1044. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L5401` → after: `L7801`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR7801) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L7801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L7801) · [Before (L5401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L5401)

```diff
-         "Floor Creator": {
+         "Fat Red Mushroom": {
```

#### 1045. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L5403` → after: `L7803`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR7803) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L7803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L7803) · [Before (L5403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L5403)

```diff
-             translationKey: "item:floorCreator"
+             translationKey: "item:fatRedMushroom"
```

#### 1046. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L5405-L5409` → after: `L7805-L7812`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR7805) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L7805-L7812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L7805-L7812) · [Before (L5405-L5409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L5405-L5409)

```diff
-           type: "Item",
-           textureInfo: "floor_creator",
-           weight: 1,
-           heldItemScale: 1,
-           stackable: !0,
+           ttb: 1200,
+           itemTexture: "fatRedMushroom",
+           harvestType: "cuttable",
+           blockModel: "Fat Red Mushroom",
+           blockModelItem: !0,
+           model: "CustomModel",
+           modelScale: 10,
+           heldItemScale: 10,
```

#### 1047. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L5411` → after: `L7814`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR7814) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L7814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L7814) · [Before (L5411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L5411)

```diff
-             translationKey: "item:floorCreatorDescription"
+             translationKey: "item:fatMushroomDescription"
```

#### 1048. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L5414` → after: `L7817`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR7817) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L7817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L7817) · [Before (L5414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L5414)

```diff
-         "Moonstone Remote Explosive": {
+         "Chili Pepper Block": {
```

#### 1049. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L5416-L5424` → after: `L7819`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR7819) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L7819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L7819) · [Before (L5416-L5424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L5416-L5424)

```diff
-             translationKey: "item:moonstoneRemoteExplosive"
-           },
-           type: "Item",
-           textureInfo: "moonstone_remote_explosive",
-           weight: 1,
-           heldItemScale: 1,
-           stackable: !1,
-           description: {
-             translationKey: "item:moonstoneRemoteExplosiveDescription"
+             translationKey: "item:chiliPepperBlock"
```

#### 1050. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L5426` → after: `L7821-L7824`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR7821) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L7821-L7824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L7821-L7824) · [Before (L5426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L5426)

```diff
-           heldItemGlb: "Moonstone Remote"
+           ttb: 600,
+           textureInfo: ["chili_pepper_block_side", "chili_pepper_block_top", "chili_pepper_block_bottom"],
+           texturePerSide: [0, 0, 1, 2, 0, 0],
+           harvestType: "wood"
```

#### 1051. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L5428` → after: `L7826`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR7826) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L7826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L7826) · [Before (L5428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L5428)

```diff
-         "Moonstone Remote": {
+         "Chili Pepper Seeds": {
```

#### 1052. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L5430` → after: `L7828`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR7828) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L7828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L7828) · [Before (L5430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L5430)

```diff
-             translationKey: "item:moonstoneRemote"
+             translationKey: "item:chiliPepperSeeds"
```

#### 1053. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L5432-L5443` → after: `L7830-L7835`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR7830) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L7830-L7835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L7830-L7835) · [Before (L5432-L5443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L5432-L5443)

```diff
-           type: "Item",
-           textureInfo: "moonstone_remote",
-           weight: 1,
-           heldItemScale: 1,
-           stackable: !1,
-           description: {
-             translationKey: "item:moonstoneRemoteDescription"
-           }
-         },
-         "Ice Bridge": {
-           displayName: {
-             translationKey: "item:iceBridge"
+           ttb: 400,
+           itemTexture: "chili_pepper_seeds",
+           model: "CustomModel",
+           modelScale: 10,
+           customModelInfo: {
+             yOffset: -.4375
```

#### 1054. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L5445-L5449` → after: `L7837-L7839`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR7837) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L7837-L7839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L7837-L7839) · [Before (L5445-L5449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L5445-L5449)

```diff
-           type: "Item",
-           textureInfo: "ice_bridge",
-           weight: 1,
-           heldItemScale: 1,
-           stackable: !0,
+           harvestType: "cuttable",
+           solid: !1,
+           blockModel: "chili_pepper_stage0_model",
```

#### 1055. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L5451-L5453` → after: `L7841-L7842`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR7841) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L7841-L7842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L7841-L7842) · [Before (L5451-L5453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L5451-L5453)

```diff
-             translationKey: "item:iceBridgeDescription"
-           },
-           bridgeLength: PU
+             translationKey: "item:chiliPepperSeedsDescription"
+           }
```

#### 1056. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L5455-L5467` → after: `L7844-L8030`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR7844) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L7844-L8030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L7844-L8030) · [Before (L5455-L5467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L5455-L5467)

```diff
-         "Maple Planks Bridge": {
-           displayName: {
-             translationKey: "item:maplePlanksBridge"
-           },
-           type: "Item",
-           textureInfo: "maple_planks_bridge",
-           weight: 1,
-           heldItemScale: 1,
-           stackable: !0,
-           description: {
-             translationKey: "item:maplePlanksBridgeDescription"
-           },
-           bridgeLength: PU
+         "Chili Pepper Plant_stage1": {
+           ttb: 400,
+           model: "CustomModel",
+           modelScale: 10,
+           customModelInfo: {
+             yOffset: -.4375
+           },
+           harvestType: "cuttable",
+           solid: !1,
+           blockModel: "chili_pepper_stage1_model",
+           drops: "Chili Pepper Seeds"
+         },
+         "Chili Pepper Plant_stage2": {
+           ttb: 400,
+           model: "CustomModel",
+           modelScale: 10,
+ ... (171 more added lines; see GitHub link above)
```

#### 1057. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L5469` → after: `L8032`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR8032) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L8032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L8032) · [Before (L5469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L5469)

```diff
-         "Messy Stone Bridge": {
+         "Toxin Ball Block": {
```

#### 1058. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L5471-L5479` → after: `L8034`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR8034) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L8034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L8034) · [Before (L5471-L5479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L5471-L5479)

```diff
-             translationKey: "item:messyStoneBridge"
-           },
-           type: "Item",
-           textureInfo: "messy_stone_bridge",
-           weight: 1,
-           heldItemScale: 1,
-           stackable: !0,
-           description: {
-             translationKey: "item:messyStoneBridgeDescription"
+             translationKey: "item:toxinBallBlock"
```

#### 1059. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L5481` → after: `L8036-L8039`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR8036) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L8036-L8039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L8036-L8039) · [Before (L5481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L5481)

```diff
-           bridgeLength: PU
+           ttb: 1,
+           textureInfo: "toxin_ball_block",
+           harvestType: "rock",
+           unlitStandaloneMesh: !0
```

#### 1060. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L5483` → after: `L8041`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR8041) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L8041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L8041) · [Before (L5483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L5483)

```diff
-         ...(0, kU.D)((UU => `${UU} Balloon`), {
+         ...(0, bU.I)((UU => `Spawn Block (${UU})`), {
```

#### 1061. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L5485` → after: `L8043`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR8043) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L8043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L8043) · [Before (L5485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L5485)

```diff
-             translationKey: `item:${(0,qU.Pe)(UU)}Balloon`
+             translationKey: `item:${(0,WU.Ee)(UU)}SpawnBlock`
```

#### 1062. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L5487-L5492` → after: `L8045-L8049`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR8045) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L8045-L8049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L8045-L8049) · [Before (L5487-L5492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L5487-L5492)

```diff
-           textureInfo: UU => `${(0,qU.Te)(UU)}_balloon`,
-           heldItemGlb: UU => `${UU} Balloon Item`,
-           type: "Item",
-           weight: 1,
-           heldItemScale: 1,
-           stackable: !0,
+           ttb: 1500,
+           textureInfo: UU => [`${(0,WU.Fe)(UU)}_spawn_block_top[rot[1`, `${(0,WU.Fe)(UU)}_spawn_block_top[rot[2`, `${(0,WU.Fe)(UU)}_spawn_block_top[rot[3`, `${(0,WU.Fe)(UU)}_spawn_block_top[rot[4`, `${(0,WU.Fe)(UU)}_spawn_block_side`],
+           texturePerSide: [4, 4, 2, 4, 4, 4],
+           harvestType: "rock",
+           rootMetaDesc: UU => `Spawn Block (${UU})|meta|rot1`,
```

#### 1063. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L5494` → after: `L8051`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR8051) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L8051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L8051) · [Before (L5494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L5494)

```diff
-             translationKey: "item:balloonDescription"
+             translationKey: "item:spawnBlockDescription"
```

#### 1064. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L5497-L5503` → after: `L8054-L8058`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR8054) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L8054-L8058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L8054-L8058) · [Before (L5497-L5503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L5497-L5503)

```diff
-         ...(0, kU.D)((UU => `INTERNAL_MESH_${UU} Balloon`), {
-           textureInfo: UU => `${(0,qU.Te)(UU)}_balloon`,
-           heldItemGlb: UU => `${UU} Balloon`,
-           type: "Item",
-           weight: 1,
-           heldItemScale: 4,
-           stackable: !1
+         ...(0, bU.I)((UU => `Spawn Block (${UU})|meta|rot2`), {
+           ttb: 1500,
+           textureInfo: UU => [`${(0,WU.Fe)(UU)}_spawn_block_top[rot[1`, `${(0,WU.Fe)(UU)}_spawn_block_top[rot[2`, `${(0,WU.Fe)(UU)}_spawn_block_top[rot[3`, `${(0,WU.Fe)(UU)}_spawn_block_top[rot[4`, `${(0,WU.Fe)(UU)}_spawn_block_side`],
+           texturePerSide: [4, 4, 3, 4, 4, 4],
+           harvestType: "rock"
```

#### 1065. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L5505-L5516` → after: `L8060-L8064`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR8060) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L8060-L8064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L8060-L8064) · [Before (L5505-L5516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L5505-L5516)

```diff
-         ...(0, kU.D)((UU => `${UU} Popup Tower`), {
-           displayName: UU => ({
-             translationKey: `item:${(0,qU.Pe)(UU)}PopupTower`
-           }),
-           textureInfo: UU => `${(0,qU.Te)(UU)}_popup_tower`,
-           type: "Item",
-           weight: 1,
-           heldItemScale: 1,
-           stackable: !0,
-           description: {
-             translationKey: "item:popupTowerDescription"
-           }
+         ...(0, bU.I)((UU => `Spawn Block (${UU})|meta|rot3`), {
+           ttb: 1500,
+           textureInfo: UU => [`${(0,WU.Fe)(UU)}_spawn_block_top[rot[1`, `${(0,WU.Fe)(UU)}_spawn_block_top[rot[2`, `${(0,WU.Fe)(UU)}_spawn_block_top[rot[3`, `${(0,WU.Fe)(UU)}_spawn_block_top[rot[4`, `${(0,WU.Fe)(UU)}_spawn_block_side`],
+           texturePerSide: [4, 4, 0, 4, 4, 4],
+           harvestType: "rock"
```

#### 1066. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L5518-L5533` → after: `L8066-L8070`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR8066) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L8066-L8070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L8066-L8070) · [Before (L5518-L5533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L5518-L5533)

```diff
-         ...(0, kU.D)((UU => `${UU} Paintball Gun`), {
-           displayName: UU => ({
-             translationKey: `item:${(0,qU.Pe)(UU)}PaintballGun`
-           }),
-           textureInfo: UU => `${(0,qU.Te)(UU)}_paintball_gun`,
-           type: "FullAuto",
-           weight: 1,
-           heldItemScale: .5,
-           stackable: !1,
-           description: {
-             translationKey: "item:paintballGunDescription"
-           },
-           fireInterval: 167,
-           secondaryDamage: 100,
-           holdAsAiming: !0,
-           hideAimingUI: !0
+         ...(0, bU.I)((UU => `Spawn Block (${UU})|meta|rot4`), {
+           ttb: 1500,
+           textureInfo: UU => [`${(0,WU.Fe)(UU)}_spawn_block_top[rot[1`, `${(0,WU.Fe)(UU)}_spawn_block_top[rot[2`, `${(0,WU.Fe)(UU)}_spawn_block_top[rot[3`, `${(0,WU.Fe)(UU)}_spawn_block_top[rot[4`, `${(0,WU.Fe)(UU)}_spawn_block_side`],
+           texturePerSide: [4, 4, 1, 4, 4, 4],
+           harvestType: "rock"
```

#### 1067. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L5535-L5543` → after: `L8072-L8079`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR8072) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L8072-L8079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L8072-L8079) · [Before (L5535-L5543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L5535-L5543)

```diff
-         ...(0, kU.D)((UU => `${UU} Paintball`), {
-           displayName: UU => ({
-             translationKey: `item:${(0,qU.Pe)(UU)}Paintball`
-           }),
-           textureInfo: UU => `${(0,qU.Te)(UU)}_paintball`,
-           type: "Item",
-           weight: 1,
-           heldItemScale: 1,
-           stackable: !1,
+         ...(0, bU.Jb)("Checkpoint Block", {
+           displayName: {
+             translationKey: "item:checkpointBlock"
+           },
+           ttb: 1500,
+           textureInfo: ["checkpoint_block[rot[1", "checkpoint_block[rot[2", "checkpoint_block[rot[3", "checkpoint_block[rot[4"],
+           harvestType: "rock",
+           rootMetaDesc: "Checkpoint Block|meta|rot1",
```

#### 1068. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L5545` → after: `L8081`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR8081) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L8081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L8081) · [Before (L5545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L5545)

```diff
-             translationKey: "item:paintballDescription"
+             translationKey: "item:checkpointBlockDescription"
```

#### 1069. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L5547-L5548` → after: `L8083-L8106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR8083) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L8083-L8106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L8083-L8106) · [Before (L5547-L5548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L5547-L5548)

```diff
-         }),
-         ...(0, kU.D)((UU => `${UU} Heavy Paintball Gun`), {
+         }, [
+           [0, 0, 2, 0, 0, 0],
+           [0, 0, 3, 0, 0, 0],
+           [0, 0, 0, 0, 0, 0],
+           [0, 0, 1, 0, 0, 0]
+         ]),
+         ...(0, bU.Jb)("Custom Lobby Block", {
+           displayName: {
+             translationKey: "item:customLobbyBlock"
+           },
+           ttb: 1500,
+           textureInfo: ["custom_lobby_block_top[rot[1", "custom_lobby_block_top[rot[2", "custom_lobby_block_top[rot[3", "custom_lobby_block_top[rot[4", "custom_lobby_block_side"],
+           harvestType: "rock",
+           rootMetaDesc: "Custom Lobby Block|meta|rot1",
+           description: {
+             translationKey: "item:customLobbyBlockDescription"
+ ... (8 more added lines; see GitHub link above)
```

#### 1070. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L5550` → after: `L8108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR8108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L8108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L8108) · [Before (L5550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L5550)

```diff
-             translationKey: `item:${(0,qU.Pe)(UU)}HeavyPaintballGun`
+             translationKey: `item:${(0,WU.Ee)(UU)}GeneratorSpawnBlock`
```

#### 1071. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L5552-L5556` → after: `L8110-L8113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR8110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L8110-L8113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L8110-L8113) · [Before (L5552-L5556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L5552-L5556)

```diff
-           textureInfo: UU => `${(0,qU.Te)(UU)}_heavy_paintball_gun`,
-           type: "FullAuto",
-           weight: 1,
-           heldItemScale: 1,
-           stackable: !1,
+           ttb: 1500,
+           textureInfo: UU => [`${(0,WU.Fe)(UU)}_gen_spawn_top`, `${(0,WU.Fe)(UU)}_gen_spawn_coal`, `${(0,WU.Fe)(UU)}_gen_spawn_iron`],
+           texturePerSide: [2, 2, 0, 0, 1, 1],
+           harvestType: "rock",
```

#### 1072. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L5558` → after: `L8115-L8120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR8115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L8115-L8120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L8115-L8120) · [Before (L5558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L5558)

```diff
-             translationKey: "item:paintballGunDescription"
+             translationKey: "item:teamGeneratorSpawnBlockDescription"
+           }
+         }, ["Red", "Blue", "Lime", "Yellow", "Cyan", "White", "Pink", "Gray"]),
+         ...(0, bU.Jb)("Trader Shop Spawn Block", {
+           displayName: {
+             translationKey: "item:traderShopSpawnBlock"
```

#### 1073. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L5560-L5573` → after: `L8122-L8125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR8122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L8122-L8125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L8122-L8125) · [Before (L5560-L5573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L5560-L5573)

```diff
-           fireInterval: 1015,
-           secondaryDamage: 250,
-           holdAsAiming: !0,
-           hideAimingUI: !0
-         }),
-         ...(0, kU.D)((UU => `${UU} Paintball Explosive Item`), {
-           displayName: UU => ({
-             translationKey: `item:${(0,qU.Pe)(UU)}PaintballExplosive`
-           }),
-           textureInfo: UU => `explosive_paint_${(0,qU.Te)(UU)}`,
-           type: "Item",
-           weight: 1,
-           heldItemScale: 1,
-           stackable: !0,
+           ttb: 1500,
+           textureInfo: ["shop_trader_spawn_top[rot[1", "shop_trader_spawn_top[rot[2", "shop_trader_spawn_top[rot[3", "shop_trader_spawn_top[rot[4", "shop_trader_spawn_side", "shop_trader_spawn_face"],
+           harvestType: "rock",
+           rootMetaDesc: "Trader Shop Spawn Block|meta|rot1",
```

#### 1074. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L5575` → after: `L8127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR8127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L8127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L8127) · [Before (L5575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L5575)

```diff
-             translationKey: "item:paintballExplosiveDescription"
+             translationKey: "item:traderShopSpawnBlockDescription"
```

#### 1075. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L5577-L5588` → after: `L8129-L8144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR8129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L8129-L8144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L8129-L8144) · [Before (L5577-L5588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L5577-L5588)

```diff
-         }),
-         ...(0, kU.D)((UU => `${UU} Sticky Paintball Explosive Item`), {
-           displayName: UU => ({
-             translationKey: `item:${(0,qU.Pe)(UU)}StickyPaintballExplosive`
-           }),
-           textureInfo: UU => `explosive_paint_sticky_${(0,qU.Te)(UU)}`,
-           type: "Item",
-           weight: 1,
-           heldItemScale: 1,
-           stackable: !0,
-           description: {
-             translationKey: "item:stickyPaintballExplosiveDescription"
+         }, [
+           [5, 5, 2, 4, 4, 4],
+           [5, 5, 3, 4, 4, 4],
+           [5, 5, 0, 4, 4, 4],
+           [5, 5, 1, 4, 4, 4]
+         ]),
+         ...(0, bU.Jb)("Wizard Shop Spawn Block", {
+           displayName: {
+             translationKey: "item:wizardShopSpawnBlock"
+           },
+           ttb: 1500,
+           textureInfo: ["shop_wizard_spawn_top[rot[1", "shop_wizard_spawn_top[rot[2", "shop_wizard_spawn_top[rot[3", "shop_wizard_spawn_top[rot[4", "shop_wizard_spawn_side", "shop_wizard_spawn_face"],
+           harvestType: "rock",
+           rootMetaDesc: "Wizard Shop Spawn Block|meta|rot1",
+           description: {
+             translationKey: "item:wizardShopSpawnBlockDescription"
```

#### 1076. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L5590-L5601` → after: `L8146-L8161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR8146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L8146-L8161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L8146-L8161) · [Before (L5590-L5601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L5590-L5601)

```diff
-         }),
-         ...(0, kU.D)((UU => `${UU} Seeking Paintball Explosive Item`), {
-           displayName: UU => ({
-             translationKey: `item:${(0,qU.Pe)(UU)}SeekingPaintballExplosive`
-           }),
-           textureInfo: UU => `explosive_paint_seeking_${(0,qU.Te)(UU)}`,
-           type: "Item",
-           weight: 1,
-           heldItemScale: 1,
-           stackable: !0,
-           description: {
-             translationKey: "item:seekingPaintballExplosiveDescription"
+         }, [
+           [5, 5, 2, 4, 4, 4],
+           [5, 5, 3, 4, 4, 4],
+           [5, 5, 0, 4, 4, 4],
+           [5, 5, 1, 4, 4, 4]
+         ]),
+         "Generator Spawn Block (Diamond)": {
+           displayName: {
+             translationKey: "item:diamondGeneratorSpawnBlock"
+           },
+           ttb: 1500,
+           textureInfo: ["diamond_gen_spawn_top", "diamond_gen_spawn_side"],
+           texturePerSide: [1, 1, 0, 0, 1, 1],
+           harvestType: "rock",
+           description: {
+             translationKey: "item:diamondGeneratorSpawnBlockDescription"
```

#### 1077. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L5603-L5612` → after: `L8163-L8171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR8163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L8163-L8171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L8163-L8171) · [Before (L5603-L5612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L5603-L5612)

```diff
-         }),
-         ...(0, kU.D)((UU => `${UU} Quick Paintball Explosive Item`), {
-           displayName: UU => ({
-             translationKey: `item:${(0,qU.Pe)(UU)}QuickPaintballExplosive`
-           }),
-           textureInfo: UU => `explosive_paint_quick_${(0,qU.Te)(UU)}`,
-           type: "Item",
-           weight: 1,
-           heldItemScale: 1,
-           stackable: !0,
+         },
+         "Generator Spawn Block (Moonstone)": {
+           displayName: {
+             translationKey: "item:moonstoneGeneratorSpawnBlock"
+           },
+           ttb: 1500,
+           textureInfo: ["moonstone_gen_spawn_top", "moonstone_gen_spawn_side"],
+           texturePerSide: [1, 1, 0, 0, 1, 1],
+           harvestType: "rock",
```

#### 1078. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L5614` → after: `L8173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR8173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L8173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L8173) · [Before (L5614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L5614)

```diff
-             translationKey: "item:quickPaintballExplosiveDescription"
+             translationKey: "item:moonstoneGeneratorSpawnBlockDescription"
```

#### 1079. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L5616-L5636` → after: `L8175-L8176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR8175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L8175-L8176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L8175-L8176) · [Before (L5616-L5636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L5616-L5636)

```diff
-         }),
-         ...(0, MU.k)((UU => `${UU} Paint Bow`), {
-           displayName: UU => ({
-             translationKey: `item:${(0,qU.Pe)(UU)}PaintBow`
-           }),
-           textureName: UU => `${(0,qU.Te)(UU)}_paint_bow`,
-           rootMetaDesc: UU => `${UU} Paint Bow|meta|charging1`,
-           type: "Chargeable",
-           weight: 1,
-           heldItemScale: 1.25,
-           stackable: !1,
-           chargeStages: 4,
-           chargeTime: 1500,
-           holdAsAiming: !0,
-           description: {
-             translationKey: "item:paintBowDescription"
- ... (5 more removed lines; see GitHub link above)
+         },
+         "Generator Spawn Block (Ore)": {
```

#### 1080. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L5638` → after: `L8178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR8178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L8178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L8178) · [Before (L5638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L5638)

```diff
-             translationKey: "item:mobCatcher"
+             translationKey: "item:oreGeneratorSpawnBlock"
```

#### 1081. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L5640-L5644` → after: `L8180-L8183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR8180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L8180-L8183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L8180-L8183) · [Before (L5640-L5644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L5640-L5644)

```diff
-           type: "Item",
-           textureInfo: "mob_catcher",
-           weight: 1,
-           heldItemScale: 1,
-           stackable: !1,
+           ttb: 1500,
+           textureInfo: ["ore_gen_spawn_top", "ore_gen_spawn_side"],
+           texturePerSide: [1, 1, 0, 0, 1, 1],
+           harvestType: "rock",
```

#### 1082. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L5646` → after: `L8185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR8185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L8185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L8185) · [Before (L5646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L5646)

```diff
-             translationKey: "item:mobCatcherDescription"
+             translationKey: "item:oreGeneratorSpawnBlockDescription"
```

#### 1083. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L5649-L5650` → after: `L8188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR8188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L8188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L8188) · [Before (L5649-L5650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L5649-L5650)

```diff
-         ...(0, MU.e)(),
-         ...(0, MU.h)("Timed Spike Bomb", {
+         "Goal Block (Red)": {
```

#### 1084. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L5652` → after: `L8190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR8190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L8190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L8190) · [Before (L5652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L5652)

```diff
-             translationKey: "item:timedSpikeBomb"
+             translationKey: "item:redGoalBlock"
```

#### 1085. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L5654-L5658` → after: `L8192-L8195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR8192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L8192-L8195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L8192-L8195) · [Before (L5654-L5658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L5654-L5658)

```diff
-           type: "Chargeable",
-           textureName: "timed_spike_bomb",
-           weight: 1,
-           heldItemScale: 1,
-           stackable: !1,
+           ttb: 1500,
+           textureInfo: ["explosive_paint_red_top", "red_spawn_block_top[rot[3"],
+           texturePerSide: [1, 1, 0, 0, 1, 1],
+           harvestType: "rock",
```

#### 1086. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L5660-L5667` → after: `L8197-L8200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR8197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L8197-L8200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L8197-L8200) · [Before (L5660-L5667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L5660-L5667)

```diff
-             translationKey: "item:timedSpikeBombDescription"
-           },
-           chargeStages: 4,
-           chargeTime: 2e3,
-           chargeSound: "fallsmall",
-           rootMetaDesc: "Timed Spike Bomb|meta|charging1"
-         }),
-         "Toxin Ball": {
+             translationKey: "item:goalBlockDescription"
+           }
+         },
+         "Goal Block (Blue)": {
```

#### 1087. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L5669` → after: `L8202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR8202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L8202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L8202) · [Before (L5669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L5669)

```diff
-             translationKey: "item:toxinBall"
+             translationKey: "item:blueGoalBlock"
```

#### 1088. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L5671-L5675` → after: `L8204-L8207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR8204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L8204-L8207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L8204-L8207) · [Before (L5671-L5675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L5671-L5675)

```diff
-           type: "Item",
-           textureInfo: "toxin_ball",
-           weight: 1,
-           heldItemScale: 1,
-           stackable: !0,
+           ttb: 1500,
+           textureInfo: ["explosive_paint_blue_top", "blue_spawn_block_top[rot[3"],
+           texturePerSide: [1, 1, 0, 0, 1, 1],
+           harvestType: "rock",
```

#### 1089. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L5677-L5679` → after: `L8209-L8210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR8209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L8209-L8210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L8209-L8210) · [Before (L5677-L5679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L5677-L5679)

```diff
-             translationKey: "item:toxinBallDescription"
-           },
-           secondaryDamage: 13
+             translationKey: "item:goalBlockDescription"
+           }
```

#### 1090. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L5681` → after: `L8212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR8212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L8212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L8212) · [Before (L5681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L5681)

```diff
-         "Aura XP Fragment": {
+         "Finish Block": {
```

#### 1091. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L5683` → after: `L8214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR8214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L8214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L8214) · [Before (L5683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L5683)

```diff
-             translationKey: "item:auraXpFragment"
+             translationKey: "item:finishBlock"
```

#### 1092. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L5685-L5691` → after: `L8216-L8218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR8216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L8216-L8218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L8216-L8218) · [Before (L5685-L5691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L5685-L5691)

```diff
-           type: "Chargeable",
-           textureInfo: "aura_xp_fragment",
-           weight: 1,
-           heldItemScale: 1,
-           stackable: !0,
-           eatable: !0,
-           chargeSound: "eat1",
+           ttb: 1500,
+           textureInfo: "finish_block",
+           harvestType: "rock",
```

#### 1093. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L5693-L5715` → after: `L8220-L8221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR8220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L8220-L8221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L8220-L8221) · [Before (L5693-L5715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L5693-L5715)

```diff
-             translationKey: "item:auraXpFragmentDescription"
-           },
-           chargeStages: 1,
-           chargeTime: 500,
-           rootMetaDesc: "Aura XP Fragment|meta|charging1"
-         },
-         "Aura XP Orb": {
-           displayName: {
-             translationKey: "item:auraXpOrb"
-           },
-           type: "Chargeable",
-           textureInfo: "aura_xp_orb",
-           weight: 1,
-           heldItemScale: 1,
-           stackable: !0,
-           eatable: !0,
- ... (7 more removed lines; see GitHub link above)
+             translationKey: "item:finishBlockDescription"
+           }
```

#### 1094. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L5717` → after: `L8223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR8223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L8223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L8223) · [Before (L5717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L5717)

```diff
-         "Aura XP Potion": {
+         "Drop Location Block": {
```

#### 1095. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L5719` → after: `L8225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR8225) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L8225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L8225) · [Before (L5719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L5719)

```diff
-             translationKey: "item:auraXpPotion"
+             translationKey: "item:dropLocationBlock"
```

#### 1096. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L5721-L5728` → after: `L8227-L8230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR8227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L8227-L8230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L8227-L8230) · [Before (L5721-L5728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L5721-L5728)

```diff
-           type: "Chargeable",
-           textureInfo: "aura_xp_potion",
-           weight: 1,
-           heldItemScale: 1,
-           eatable: !0,
-           chargeSound: "drink",
-           stackable: !1,
-           afterEatenItem: "Empty Bottle",
+           ttb: 1500,
+           textureInfo: ["drop_location_block_top", "drop_location_block_side"],
+           texturePerSide: [1, 1, 0, 0, 1, 1],
+           harvestType: "rock",
```

#### 1097. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L5730-L5734` → after: `L8232-L8233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR8232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L8232-L8233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L8232-L8233) · [Before (L5730-L5734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L5730-L5734)

```diff
-             translationKey: "item:auraXpPotionDescription"
-           },
-           chargeStages: 1,
-           chargeTime: 1600,
-           rootMetaDesc: "Aura XP Potion|meta|charging1"
+             translationKey: "item:dropLocationBlockDescription"
+           }
```

#### 1098. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L5736` → after: `L8235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR8235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L8235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L8235) · [Before (L5736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L5736)

```diff
-         "Aura XP Potion II": {
+         "Obby Death Block": {
```

#### 1099. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L5738` → after: `L8237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR8237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L8237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L8237) · [Before (L5738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L5738)

```diff
-             translationKey: "item:auraXpPotionII"
+             translationKey: "item:obbyDeathBlock"
```

#### 1100. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L5740-L5747` → after: `L8239-L8241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR8239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L8239-L8241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L8239-L8241) · [Before (L5740-L5747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L5740-L5747)

```diff
-           type: "Chargeable",
-           textureInfo: "aura_xp_potion",
-           weight: 1,
-           heldItemScale: 1,
-           eatable: !0,
-           chargeSound: "drink",
-           stackable: !1,
-           afterEatenItem: "Empty Bottle",
+           ttb: 1500,
+           textureInfo: "obby_death_block",
+           harvestType: "rock",
```

#### 1101. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L5749-L5753` → after: `L8243-L8244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR8243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L8243-L8244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L8243-L8244) · [Before (L5749-L5753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L5749-L5753)

```diff
-             translationKey: "item:auraXpPotionDescription"
-           },
-           chargeStages: 1,
-           chargeTime: 1600,
-           rootMetaDesc: "Aura XP Potion II|meta|charging1"
+             translationKey: "item:obbyDeathBlockDescription"
+           }
```

#### 1102. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L5755` → after: `L8246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR8246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L8246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L8246) · [Before (L5755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L5755)

```diff
-         "Splash Aura XP Potion": {
+         "Obby Absorb Block": {
```

#### 1103. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L5757` → after: `L8248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR8248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L8248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L8248) · [Before (L5757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L5757)

```diff
-             translationKey: "item:splashAuraXpPotion"
+             translationKey: "item:obbyAbsorbBlock"
```

#### 1104. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L5759-L5763` → after: `L8250-L8252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR8250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L8250-L8252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L8250-L8252) · [Before (L5759-L5763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L5759-L5763)

```diff
-           type: "Item",
-           textureInfo: "splash_aura_xp_potion",
-           weight: 1,
-           heldItemScale: 1,
-           stackable: !1,
+           ttb: 1500,
+           textureInfo: "obby_absorb_block",
+           harvestType: "rock",
```

#### 1105. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L5765` → after: `L8254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR8254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L8254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L8254) · [Before (L5765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L5765)

```diff
-             translationKey: "item:splashAuraXpPotionDescription"
+             translationKey: "item:obbyAbsorbBlockDescription"
```

#### 1106. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L5768` → after: `L8257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR8257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L8257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L8257) · [Before (L5768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L5768)

```diff
-         "Splash Aura XP Potion II": {
+         "Obby Absorb Death Block": {
```

#### 1107. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L5770` → after: `L8259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR8259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L8259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L8259) · [Before (L5770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L5770)

```diff
-             translationKey: "item:splashAuraXpPotionII"
+             translationKey: "item:obbyAbsorbDeathBlock"
```

#### 1108. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L5772-L5776` → after: `L8261-L8263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR8261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L8261-L8263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L8261-L8263) · [Before (L5772-L5776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L5772-L5776)

```diff
-           type: "Item",
-           textureInfo: "splash_aura_xp_potion",
-           weight: 1,
-           heldItemScale: 1,
-           stackable: !1,
+           ttb: 1500,
+           textureInfo: "obby_absorb_death_block",
+           harvestType: "rock",
```

#### 1109. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L5778` → after: `L8265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR8265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L8265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L8265) · [Before (L5778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L5778)

```diff
-             translationKey: "item:splashAuraXpPotionDescription"
+             translationKey: "item:obbyAbsorbDeathBlockDescription"
```

#### 1110. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L5781` → after: `L8268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR8268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L8268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L8268) · [Before (L5781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L5781)

```diff
-         "Arrow of Aura XP": {
+         "Bone Block": {
```

#### 1111. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L5783` → after: `L8270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR8270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L8270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L8270) · [Before (L5783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L5783)

```diff
-             translationKey: "item:arrowOfAuraXp"
+             translationKey: "item:boneBlock"
```

#### 1112. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L5785-L5790` → after: `L8272-L8275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR8272) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L8272-L8275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L8272-L8275) · [Before (L5785-L5790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L5785-L5790)

```diff
-           type: "Item",
-           textureInfo: "aura_xp_arrow",
-           weight: 1,
-           heldItemScale: 1,
-           stackable: !0,
-           secondaryDamage: 1
+           ttb: 960,
+           textureInfo: ["bone_block_side", "bone_block_top"],
+           texturePerSide: [0, 0, 1, 1, 0, 0],
+           harvestType: "rock"
```

#### 1113. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L5792` → after: `L8277-L8283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR8277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L8277-L8283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L8277-L8283) · [Before (L5792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L5792)

```diff
-         Firecracker: {
+         ...(0, bU.kb)("Pig"),
+         ...(0, bU.kb)("Cow"),
+         ...(0, bU.kb)("Sheep"),
+         ...(0, bU.kb)("Cave Golem"),
+         ...(0, bU.kb)("Draugr Zombie"),
+         ...(0, bU.kb)("Draugr Skeleton"),
+         "Empty Spawner Block": {
```

#### 1114. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L5794` → after: `L8285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR8285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L8285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L8285) · [Before (L5794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L5794)

```diff
-             translationKey: "item:firecracker"
+             translationKey: "item:emptyMobSpawnerBlock"
```

#### 1115. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L5802-L5808` → after: `L8288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR8288) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L8288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L8288) · [Before (L5802-L5808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L5802-L5808)

```diff
-             translationKey: "item:firecrackerDescription"
-           },
-           secondaryDamage: 15
-         },
-         "Rainbow Firecracker": {
-           displayName: {
-             translationKey: "item:rainbowFirecracker"
+             translationKey: "item:emptyMobSpawnerBlockDescription"
```

#### 1116. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L5810-L5816` → after: `L8290-L8299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR8290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L8290-L8299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L8290-L8299) · [Before (L5810-L5816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L5810-L5816)

```diff
-           type: "Item",
-           textureInfo: "firecracker_rainbow",
-           weight: 1,
-           heldItemScale: 1,
-           stackable: !0,
-           description: {
-             translationKey: "item:firecrackerDescription"
+           itemTexture: "empty_spawner_block_icon",
+           ttb: 5e3,
+           textureInfo: ["mob_spawner_block_empty_side", "mob_spawner_block_top"],
+           texturePerSide: [0, 0, 1, 1, 0, 0],
+           transTex: !0,
+           harvestType: "rock",
+           drops: null,
+           specialToolDrop: {
+             tool: "Moonstone Pickaxe",
+             drops: "Empty Spawner Block"
```

#### 1117. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L5818` → after: `L8301-L8302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR8301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L8301-L8302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L8301-L8302) · [Before (L5818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L5818)

```diff
-           secondaryDamage: 15
+           particlesIgnoreBlack: !0,
+           twoDBlockItem: !0
```

#### 1118. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L5820-L5834` → after: `L8304-L8307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR8304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L8304-L8307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L8304-L8307) · [Before (L5820-L5834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L5820-L5834)

```diff
-         ...(0, kU.D)((UU => `${UU} Firecracker`), {
-           displayName: UU => ({
-             translationKey: `item:${(0,qU.Pe)(UU)}Firecracker`
-           }),
-           textureInfo: UU => `firecracker_${(0,qU.Te)(UU)}`,
-           type: "Item",
-           weight: 1,
-           heldItemScale: 1,
-           stackable: !0,
-           description: {
-             translationKey: "item:firecrackerDescription"
-           },
-           secondaryDamage: 15
-         }),
-         "Firecracker Pebble": {
+         ...(0, bU.kb)("Frost Golem"),
+         ...(0, bU.kb)("Frost Zombie"),
+         ...(0, bU.kb)("Frost Skeleton"),
+         "Snowy Messy Stone": {
```

#### 1119. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L5836-L5844` → after: `L8309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR8309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L8309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L8309) · [Before (L5836-L5844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L5836-L5844)

```diff
-             translationKey: "item:firecrackerPebble"
-           },
-           type: "Item",
-           textureInfo: "firecracker_pebble",
-           weight: 1,
-           heldItemScale: 1,
-           stackable: !0,
-           description: {
-             translationKey: "item:firecrackerPebbleDescription"
+             translationKey: "item:snowyMessyStone"
```

#### 1120. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L5846` → after: `L8311-L8313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR8311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L8311-L8313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L8311-L8313) · [Before (L5846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L5846)

```diff
-           secondaryDamage: 15
+           ttb: 1800,
+           textureInfo: "snowy_messy_stone",
+           harvestType: "rock"
```

#### 1121. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L5848` → after: `L8315`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR8315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L8315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L8315) · [Before (L5848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L5848)

```diff
-         "Rainbow Firecracker Pebble": {
+         ...(0, bU.Nb)("Snowy Stone Slab", {
```

#### 1122. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L5850` → after: `L8317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR8317) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L8317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L8317) · [Before (L5850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L5850)

```diff
-             translationKey: "item:rainbowFirecrackerPebble"
+             translationKey: "item:snowyStoneSlab"
```

#### 1123. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L5852-L5874` → after: `L8319-L8325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR8319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L8319-L8325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L8319-L8325) · [Before (L5852-L5874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L5852-L5874)

```diff
-           type: "Item",
-           textureInfo: "firecracker_pebble_rainbow",
-           weight: 1,
-           heldItemScale: 1,
-           stackable: !0,
-           description: {
-             translationKey: "item:firecrackerPebbleDescription"
-           },
-           secondaryDamage: 15
-         },
-         ...(0, kU.D)((UU => `${UU} Firecracker Pebble`), {
-           displayName: UU => ({
-             translationKey: `item:${(0,qU.Pe)(UU)}FirecrackerPebble`
-           }),
-           textureInfo: UU => `firecracker_pebble_${(0,qU.Te)(UU)}`,
-           type: "Item",
- ... (7 more removed lines; see GitHub link above)
+           ttb: 1200,
+           textureInfo: ["snowy_messy_stone_side", "snowy_messy_stone"],
+           texturePerSide: [0, 0, 1, 1, 0, 0],
+           model: "Slab",
+           harvestType: "rock",
+           slabFullBlock: "Snowy Messy Stone",
+           rootMetaDesc: "Snowy Stone Slab|meta|rot1|bot"
```

#### 1124. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L5876` → after: `L8327-L8328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR8327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L8327-L8328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L8327-L8328) · [Before (L5876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L5876)

```diff
-         "WorldBuilder Wand": {
+         ...(0, bU.kb)("Draugr Knight"),
+         "Packed Snow": {
```

#### 1125. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L5878` → after: `L8330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR8330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L8330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L8330) · [Before (L5878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L5878)

```diff
-             translationKey: "item:worldBuilderWand"
+             translationKey: "item:packedSnow"
```

#### 1126. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L5880-L5886` → after: `L8332-L8337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR8332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L8332-L8337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L8332-L8337) · [Before (L5880-L5886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L5880-L5886)

```diff
-           type: "Item",
-           textureInfo: "worldbuilder_wand",
-           weight: 1,
-           heldItemScale: 1,
-           stackable: !0,
-           description: {
-             translationKey: "item:worldBuilderWandDescription"
+           ttb: 1800,
+           textureInfo: "packed_snow",
+           harvestType: "granule",
+           soundType: {
+             break: "snow",
+             place: "snow"
```

#### 1127. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L5889` → after: `L8340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR8340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L8340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L8340) · [Before (L5889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L5889)

```diff
-         "Red Strongfish": {
+         "Carved Messy Stone": {
```

#### 1128. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L5891` → after: `L8342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR8342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L8342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L8342) · [Before (L5891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L5891)

```diff
-             translationKey: "item:redStrongfish"
+             translationKey: "item:carvedMessyStone"
```

#### 1129. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L5893-L5897` → after: `L8344-L8346`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR8344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L8344-L8346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L8344-L8346) · [Before (L5893-L5897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L5893-L5897)

```diff
-           type: "Item",
-           textureInfo: "strongfish_red",
-           weight: 1,
-           heldItemScale: 1,
-           stackable: !0
+           ttb: 1800,
+           textureInfo: "carved_messy_stone",
+           harvestType: "rock"
```

#### 1130. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L5899` → after: `L8348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR8348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L8348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L8348) · [Before (L5899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L5899)

```diff
-         "Green Strongfish": {
+         "Spectral Grass": {
```

#### 1131. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L5901` → after: `L8350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR8350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L8350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L8350) · [Before (L5901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L5901)

```diff
-             translationKey: "item:greenStrongfish"
+             translationKey: "item:spectralGrass"
```

#### 1132. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L5903-L5907` → after: `L8352-L8362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR8352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L8352-L8362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L8352-L8362) · [Before (L5903-L5907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L5903-L5907)

```diff
-           type: "Item",
-           textureInfo: "strongfish_green",
-           weight: 1,
-           heldItemScale: 1,
-           stackable: !0
+           ttb: 1,
+           textureInfo: "spectral_grass",
+           model: "CentreCross",
+           solid: !1,
+           drops: null,
+           harvestType: "cuttable",
+           specialToolDrop: {
+             tool: "Shears",
+             drops: "Spectral Grass"
+           },
+           canBePlacedOver: !0
```

#### 1133. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L5909` → after: `L8364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR8364) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L8364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L8364) · [Before (L5909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L5909)

```diff
-         "Moon Strongfish": {
+         "Spectral Log": {
```

#### 1134. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L5911` → after: `L8366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR8366) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L8366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L8366) · [Before (L5911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L5911)

```diff
-             translationKey: "item:moonStrongfish"
+             translationKey: "item:spectralLog"
```

#### 1135. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L5913-L5917` → after: `L8368-L8370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR8368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L8368-L8370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L8368-L8370) · [Before (L5913-L5917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L5913-L5917)

```diff
-           type: "Item",
-           textureInfo: "strongfish_moon",
-           weight: 1,
-           heldItemScale: 1,
-           stackable: !0
+           ttb: 2400,
+           textureInfo: "log_spectral",
+           harvestType: "wood"
```

#### 1136. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L5919` → after: `L8372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR8372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L8372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L8372) · [Before (L5919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L5919)

```diff
-         Wheatfish: {
+         "Barkless Spectral Log": {
```

#### 1137. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L5921-L5929` → after: `L8374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR8374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L8374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L8374) · [Before (L5921-L5929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L5921-L5929)

```diff
-             translationKey: "item:wheatfish"
-           },
-           type: "Chargeable",
-           textureInfo: "wheatfish",
-           weight: 1,
-           heldItemScale: .5,
-           stackable: !0,
-           description: {
-             translationKey: "item:wheatfishDescription"
+             translationKey: "item:barklessSpectralLog"
```

#### 1138. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L5931-L5936` → after: `L8376-L8378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR8376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L8376-L8378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L8376-L8378) · [Before (L5931-L5936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L5931-L5936)

```diff
-           chargeStages: 1,
-           eatable: !0,
-           chargeSound: "eat1",
-           chargeTime: 750,
-           eatHealAmt: 15,
-           rootMetaDesc: "Wheatfish|meta|charging1"
+           ttb: 2e3,
+           textureInfo: "stripped_spectral_log",
+           harvestType: "wood"
```

#### 1139. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L5938` → after: `L8380-L8386`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR8380) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L8380-L8386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L8380-L8386) · [Before (L5938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L5938)

```diff
-         Moonfish: {
+         "Barkless Spectral Log|TreeBase|Spectral": {
+           ttb: 2e3,
+           textureInfo: "stripped_spectral_log",
+           harvestType: "wood",
+           drops: "Barkless Spectral Log"
+         },
+         "Spectral Wood Planks": {
```

#### 1140. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L5940` → after: `L8388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR8388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L8388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L8388) · [Before (L5940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L5940)

```diff
-             translationKey: "item:moonfish"
+             translationKey: "item:spectralWoodPlanks"
```

#### 1141. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L5942-L5946` → after: `L8390-L8392`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR8390) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L8390-L8392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L8390-L8392) · [Before (L5942-L5946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L5942-L5946)

```diff
-           type: "Item",
-           textureInfo: "moonfish",
-           weight: 1,
-           heldItemScale: .5,
-           stackable: !0
+           ttb: 1800,
+           textureInfo: "planks_spectral",
+           harvestType: "wood"
```

#### 1142. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L5948` → after: `L8394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR8394) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L8394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L8394) · [Before (L5948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L5948)

```diff
-         Bombfish: {
+         "Spectral Leaves": {
```

#### 1143. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L5950` → after: `L8396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR8396) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L8396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L8396) · [Before (L5950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L5950)

```diff
-             translationKey: "item:bombfish"
+             translationKey: "item:spectralLeaves"
```

#### 1144. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L5952-L5956` → after: `L8398-L8400`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR8398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L8398-L8400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L8398-L8400) · [Before (L5952-L5956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L5952-L5956)

```diff
-           type: "Item",
-           textureInfo: "bombfish",
-           weight: 1,
-           heldItemScale: 1,
-           stackable: !0
+           ttb: 350,
+           textureInfo: "leaves_spectral",
+           harvestType: "cuttable"
```

#### 1145. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L5958` → after: `L8402`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR8402) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L8402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L8402) · [Before (L5958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L5958)

```diff
-         "Boomerang Fish": {
+         "Spectral Door": {
```

#### 1146. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L5960` → after: `L8404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR8404) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L8404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L8404) · [Before (L5960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L5960)

```diff
-             translationKey: "item:boomerangFish"
+             translationKey: "item:spectralDoor"
```

#### 1147. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L5962-L5966` → after: `L8406-L8465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR8406) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L8406-L8465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L8406-L8465) · [Before (L5962-L5966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L5962-L5966)

```diff
-           type: "Item",
-           textureInfo: "boomerang_fish",
-           weight: 1,
-           heldItemScale: 1.25,
-           stackable: !0
+           ttb: 3600,
+           itemTexture: "spectral_door",
+           model: "door",
+           harvestType: "wood",
+           rootMetaDesc: "Spectral Door|meta|rot1|closed",
+           particlesIgnoreBlack: !0,
+           blockModel: "Spectral Door"
+         },
+         "Spectral Door|meta|rot1|open": {
+           ttb: 3600,
+           harvestType: "wood"
+         },
+         "Spectral Door|meta|rot2|closed": {
+           ttb: 3600,
+           harvestType: "wood"
+         },
+ ... (44 more added lines; see GitHub link above)
```

#### 1148. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L5968` → after: `L8467-L8567`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR8467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L8467-L8567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L8467-L8567) · [Before (L5968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L5968)

```diff
-         "Root Flounder": {
+         "_Spectral Door Top|meta|rot3|closed": {
+           ttb: 3600,
+           harvestType: "wood",
+           drops: "Spectral Door"
+         },
+         "_Spectral Door Top|meta|rot3|open": {
+           ttb: 3600,
+           harvestType: "wood",
+           drops: "Spectral Door"
+         },
+         "_Spectral Door Top|meta|rot4|closed": {
+           ttb: 3600,
+           harvestType: "wood",
+           drops: "Spectral Door"
+         },
+         "_Spectral Door Top|meta|rot4|open": {
+ ... (85 more added lines; see GitHub link above)
```

#### 1149. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L5970` → after: `L8569`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR8569) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L8569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/92.js#L8569) · [Before (L5970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/92.js#L5970)

```diff
-             translationKey: "item:rootFlounder"
+             translationKey: "item:spectralLadder"
```
