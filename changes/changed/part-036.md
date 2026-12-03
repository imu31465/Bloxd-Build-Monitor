# Changed — Bundle Modifications Report (Part 036 / 090)

- **Updated at**: `2026-12-04T01:06 JST`
- **Part**: `36 / 90` (**377** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 035](part-035.md) · [Part 037 →](part-037.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/92.js` (rnibpp.06cc369f → gn1nl.b9ab5dee · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/92.js` (1679 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc)

#### 678. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L3410` → after: `L3996`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR3996) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L3996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L3996) · [Before (L3410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L3410)

```diff
-             translationKey: "item:mango"
+             translationKey: "item:palmLeaves"
```

#### 679. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L3412-L3419` → after: `L3998-L4872`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR3998) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L3998-L4872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L3998-L4872) · [Before (L3412-L3419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L3412-L3419)

```diff
-           type: "Item",
-           textureInfo: "mango",
-           weight: 1,
-           heldItemScale: 1,
-           stackable: !0,
-           secondaryDamage: 5,
-           description: {
-             translationKey: "item:mangoDescription"
+           ttb: 350,
+           textureInfo: "leaves_palm",
+           harvestType: "cuttable"
+         },
+         "Plum Leaves|TreeCanopy": {
+           ttb: 350,
+           textureInfo: "leaves_plum",
+           harvestType: "cuttable",
+           drops: "Plum Leaves"
+         },
+         "Cedar Leaves|TreeCanopy": {
+           ttb: 350,
+           textureInfo: "leaves_cedar",
+           harvestType: "cuttable",
+           drops: "Cedar Leaves"
+         },
+ ... (859 more added lines; see GitHub link above)
```

#### 680. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L3422` → after: `L4875`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR4875) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L4875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L4875) · [Before (L3422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L3422)

```diff
-         Carrot: {
+         "Red Sandstone Bricks": {
```

#### 681. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L3424` → after: `L4877`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR4877) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L4877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L4877) · [Before (L3424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L3424)

```diff
-             translationKey: "item:carrot"
+             translationKey: "item:redSandstoneBricks"
```

#### 682. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L3426-L3438` → after: `L4879-L4881`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR4879) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L4879-L4881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L4879-L4881) · [Before (L3426-L3438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L3426-L3438)

```diff
-           type: "Chargeable",
-           textureInfo: "carrot",
-           weight: 1,
-           heldItemScale: 1,
-           eatable: !0,
-           chargeSound: "eat1",
-           stackable: !0,
-           description: {
-             translationKey: "item:carrotDescription"
-           },
-           chargeStages: 1,
-           chargeTime: 750,
-           rootMetaDesc: "Carrot|meta|charging1"
+           ttb: 960,
+           textureInfo: "red_sandstone_brick",
+           harvestType: "rock"
```

#### 683. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L3440` → after: `L4883`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR4883) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L4883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L4883) · [Before (L3440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L3440)

```diff
-         "Gold Carrot": {
+         "Rocky Dirt": {
```

#### 684. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L3442-L3452` → after: `L4885`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR4885) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L4885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L4885) · [Before (L3442-L3452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L3442-L3452)

```diff
-             translationKey: "item:goldCarrot"
-           },
-           type: "Chargeable",
-           textureInfo: "gold_carrot",
-           weight: 1,
-           heldItemScale: 1,
-           eatable: !0,
-           chargeSound: "eat1",
-           stackable: !0,
-           description: {
-             translationKey: "item:goldCarrotDescription"
+             translationKey: "item:rockyDirt"
```

#### 685. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L3454-L3456` → after: `L4887-L4889`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR4887) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L4887-L4889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L4887-L4889) · [Before (L3454-L3456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L3454-L3456)

```diff
-           chargeStages: 1,
-           chargeTime: 750,
-           rootMetaDesc: "Gold Carrot|meta|charging1"
+           ttb: 600,
+           textureInfo: "rocky_dirt",
+           harvestType: "granule"
```

#### 686. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L3458` → after: `L4891`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR4891) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L4891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L4891) · [Before (L3458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L3458)

```diff
-         "Raw Potato": {
+         "Autumn Maple Leaves": {
```

#### 687. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L3460-L3471` → after: `L4893`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR4893) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L4893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L4893) · [Before (L3460-L3471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L3460-L3471)

```diff
-             translationKey: "item:rawPotato"
-           },
-           type: "Chargeable",
-           textureInfo: "raw_potato",
-           weight: 1,
-           heldItemScale: 1,
-           stackable: !0,
-           eatable: !0,
-           chargeSound: "eat1",
-           eatHealAmt: 20,
-           description: {
-             translationKey: "item:rawFoodDescription"
+             translationKey: "item:autumnMapleLeaves"
```

#### 688. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L3473-L3475` → after: `L4895-L4897`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR4895) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L4895-L4897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L4895-L4897) · [Before (L3473-L3475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L3473-L3475)

```diff
-           chargeStages: 1,
-           chargeTime: 1050,
-           rootMetaDesc: "Raw Potato|meta|charging1"
+           ttb: 350,
+           textureInfo: "leaves_maple_autumn",
+           harvestType: "cuttable"
```

#### 689. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L3477-L3494` → after: `L4899-L4903`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR4899) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L4899-L4903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L4899-L4903) · [Before (L3477-L3494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L3477-L3494)

```diff
-         "Baked Potato": {
-           displayName: {
-             translationKey: "item:bakedPotato"
-           },
-           type: "Chargeable",
-           textureInfo: "baked_potato",
-           weight: 1,
-           heldItemScale: 1,
-           stackable: !0,
-           eatable: !0,
-           chargeSound: "eat1",
-           eatHealAmt: 20,
-           description: {
-             translationKey: "item:bakedPotatoDescription"
-           },
-           chargeStages: 1,
- ... (2 more removed lines; see GitHub link above)
+         "Autumn Maple Leaves|TreeCanopy": {
+           ttb: 350,
+           textureInfo: "leaves_maple_autumn",
+           harvestType: "cuttable",
+           drops: "Autumn Maple Leaves"
```

#### 690. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L3496` → after: `L4905`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR4905) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L4905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L4905) · [Before (L3496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L3496)

```diff
-         Beetroot: {
+         ...(0, bU.Nb)("Fallen Maple Leaves", {
```

#### 691. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L3498` → after: `L4907`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR4907) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L4907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L4907) · [Before (L3498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L3498)

```diff
-             translationKey: "item:beetroot"
+             translationKey: "item:fallenMapleLeaves"
```

#### 692. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L3500-L3508` → after: `L4909-L4919`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR4909) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L4909-L4919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L4909-L4919) · [Before (L3500-L3508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L3500-L3508)

```diff
-           type: "Chargeable",
-           textureInfo: "beetroot",
-           weight: 1,
-           heldItemScale: 1,
-           eatable: !0,
-           chargeSound: "eat1",
-           stackable: !0,
-           description: {
-             translationKey: "item:beetrootDescription"
+           ttb: 350,
+           textureInfo: ["fallen_maple_leaves_side", "leaves_maple_autumn"],
+           texturePerSide: [0, 0, 1, 1, 0, 0],
+           model: "Slab",
+           solid: !1,
+           harvestType: "cuttable",
+           rootMetaDesc: "Fallen Maple Leaves|meta|rot1|bot"
+         }),
+         ...(0, bU.Nb)("Maple Slab", {
+           displayName: {
+             translationKey: "item:mapleSlab"
```

#### 693. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L3510-L3514` → after: `L4921-L4929`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR4921) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L4921-L4929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L4921-L4929) · [Before (L3510-L3514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L3510-L3514)

```diff
-           chargeStages: 1,
-           chargeTime: 1250,
-           rootMetaDesc: "Beetroot|meta|charging1"
-         },
-         "Raw Porkchop": {
+           ttb: 1200,
+           textureInfo: ["slab_maple_side", "planks_maple"],
+           texturePerSide: [0, 0, 1, 1, 0, 0],
+           model: "Slab",
+           harvestType: "wood",
+           slabFullBlock: "Maple Wood Planks",
+           rootMetaDesc: "Maple Slab|meta|rot1|bot"
+         }),
+         ...(0, bU.Nb)("Pine Slab", {
```

#### 694. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L3516` → after: `L4931`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR4931) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L4931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L4931) · [Before (L3516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L3516)

```diff
-             translationKey: "item:rawPorkchop"
+             translationKey: "item:pineSlab"
```

#### 695. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L3518-L3527` → after: `L4933-L4943`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR4933) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L4933-L4943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L4933-L4943) · [Before (L3518-L3527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L3518-L3527)

```diff
-           type: "Chargeable",
-           textureInfo: "raw_porkchop",
-           weight: 1,
-           heldItemScale: 1,
-           stackable: !0,
-           eatable: !0,
-           chargeSound: "eat1",
-           eatHealAmt: 25,
-           description: {
-             translationKey: "item:rawFoodDescription"
+           ttb: 1200,
+           textureInfo: ["slab_pine_side", "planks_pine"],
+           texturePerSide: [0, 0, 1, 1, 0, 0],
+           model: "Slab",
+           harvestType: "wood",
+           slabFullBlock: "Pine Wood Planks",
+           rootMetaDesc: "Pine Slab|meta|rot1|bot"
+         }),
+         ...(0, bU.Nb)("Plum Slab", {
+           displayName: {
+             translationKey: "item:plumSlab"
```

#### 696. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L3529-L3533` → after: `L4945-L4953`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR4945) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L4945-L4953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L4945-L4953) · [Before (L3529-L3533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L3529-L3533)

```diff
-           chargeStages: 1,
-           chargeTime: 950,
-           rootMetaDesc: "Raw Porkchop|meta|charging1"
-         },
-         "Cooked Porkchop": {
+           ttb: 1200,
+           textureInfo: ["slab_plum_side", "planks_plum"],
+           texturePerSide: [0, 0, 1, 1, 0, 0],
+           model: "Slab",
+           harvestType: "wood",
+           slabFullBlock: "Plum Wood Planks",
+           rootMetaDesc: "Plum Slab|meta|rot1|bot"
+         }),
+         ...(0, bU.Nb)("Cedar Slab", {
```

#### 697. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L3535` → after: `L4955`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR4955) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L4955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L4955) · [Before (L3535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L3535)

```diff
-             translationKey: "item:cookedPorkchop"
+             translationKey: "item:cedarSlab"
```

#### 698. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L3537-L3546` → after: `L4957-L4967`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR4957) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L4957-L4967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L4957-L4967) · [Before (L3537-L3546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L3537-L3546)

```diff
-           type: "Chargeable",
-           textureInfo: "cooked_porkchop",
-           weight: 1,
-           heldItemScale: 1,
-           stackable: !0,
-           eatable: !0,
-           chargeSound: "eat1",
-           eatHealAmt: 25,
-           description: {
-             translationKey: "item:foodDescription"
+           ttb: 1200,
+           textureInfo: ["slab_cedar_side", "planks_cedar"],
+           texturePerSide: [0, 0, 1, 1, 0, 0],
+           model: "Slab",
+           harvestType: "wood",
+           slabFullBlock: "Cedar Wood Planks",
+           rootMetaDesc: "Cedar Slab|meta|rot1|bot"
+         }),
+         ...(0, bU.Nb)("Aspen Slab", {
+           displayName: {
+             translationKey: "item:aspenSlab"
```

#### 699. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L3548-L3552` → after: `L4969-L4977`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR4969) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L4969-L4977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L4969-L4977) · [Before (L3548-L3552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L3548-L3552)

```diff
-           chargeStages: 1,
-           chargeTime: 950,
-           rootMetaDesc: "Cooked Porkchop|meta|charging1"
-         },
-         "Raw Beef": {
+           ttb: 1200,
+           textureInfo: ["slab_aspen_side", "planks_aspen"],
+           texturePerSide: [0, 0, 1, 1, 0, 0],
+           model: "Slab",
+           harvestType: "wood",
+           slabFullBlock: "Aspen Wood Planks",
+           rootMetaDesc: "Aspen Slab|meta|rot1|bot"
+         }),
+         ...(0, bU.Nb)("Jungle Slab", {
```

#### 700. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L3554` → after: `L4979`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR4979) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L4979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L4979) · [Before (L3554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L3554)

```diff
-             translationKey: "item:rawBeef"
+             translationKey: "item:jungleSlab"
```

#### 701. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L3556-L3565` → after: `L4981-L4991`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR4981) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L4981-L4991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L4981-L4991) · [Before (L3556-L3565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L3556-L3565)

```diff
-           type: "Chargeable",
-           textureInfo: "raw_beef",
-           weight: 1,
-           heldItemScale: 1,
-           stackable: !0,
-           eatable: !0,
-           chargeSound: "eat1",
-           eatHealAmt: 28,
-           description: {
-             translationKey: "item:rawFoodDescription"
+           ttb: 1200,
+           textureInfo: ["slab_jungle_side", "planks_jungle"],
+           texturePerSide: [0, 0, 1, 1, 0, 0],
+           model: "Slab",
+           harvestType: "wood",
+           slabFullBlock: "Jungle Wood Planks",
+           rootMetaDesc: "Jungle Slab|meta|rot1|bot"
+         }),
+         ...(0, bU.Nb)("Palm Slab", {
+           displayName: {
+             translationKey: "item:palmSlab"
```

#### 702. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L3567-L3571` → after: `L4993-L5001`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR4993) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L4993-L5001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L4993-L5001) · [Before (L3567-L3571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L3567-L3571)

```diff
-           chargeStages: 1,
-           chargeTime: 1200,
-           rootMetaDesc: "Raw Beef|meta|charging1"
-         },
-         Steak: {
+           ttb: 1200,
+           textureInfo: ["slab_palm_side", "planks_palm"],
+           texturePerSide: [0, 0, 1, 1, 0, 0],
+           model: "Slab",
+           harvestType: "wood",
+           slabFullBlock: "Palm Wood Planks",
+           rootMetaDesc: "Palm Slab|meta|rot1|bot"
+         }),
+         ...(0, bU.Nb)("Dirt Slab", {
```

#### 703. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L3573` → after: `L5003`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR5003) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L5003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L5003) · [Before (L3573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L3573)

```diff
-             translationKey: "item:steak"
+             translationKey: "item:dirtSlab"
```

#### 704. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L3575-L3584` → after: `L5005-L5015`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR5005) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L5005-L5015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L5005-L5015) · [Before (L3575-L3584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L3575-L3584)

```diff
-           type: "Chargeable",
-           textureInfo: "steak",
-           weight: 1,
-           heldItemScale: 1,
-           stackable: !0,
-           eatable: !0,
-           chargeSound: "eat1",
-           eatHealAmt: 28,
-           description: {
-             translationKey: "item:foodDescription"
+           ttb: 1200,
+           textureInfo: ["slab_dirt_side", "dirt"],
+           texturePerSide: [0, 0, 1, 1, 0, 0],
+           model: "Slab",
+           harvestType: "granule",
+           slabFullBlock: "Dirt",
+           rootMetaDesc: "Dirt Slab|meta|rot1|bot"
+         }),
+         ...(0, bU.Nb)("Grass Slab", {
+           displayName: {
+             translationKey: "item:grassSlab"
```

#### 705. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L3586-L3590` → after: `L5017-L5025`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR5017) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L5017-L5025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L5017-L5025) · [Before (L3586-L3590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L3586-L3590)

```diff
-           chargeStages: 1,
-           chargeTime: 1200,
-           rootMetaDesc: "Steak|meta|charging1"
-         },
-         "Raw Mutton": {
+           ttb: 1200,
+           textureInfo: ["slab_grass_top_side", "grass_top"],
+           texturePerSide: [0, 0, 1, 1, 0, 0],
+           model: "Slab",
+           harvestType: "granule",
+           slabFullBlock: "Grass Block",
+           rootMetaDesc: "Grass Slab|meta|rot1|bot"
+         }),
+         ...(0, bU.Nb)("Messy Stone Slab", {
```

#### 706. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L3592` → after: `L5027`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR5027) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L5027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L5027) · [Before (L3592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L3592)

```diff
-             translationKey: "item:rawMutton"
+             translationKey: "item:messyStoneSlab"
```

#### 707. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L3594-L3609` → after: `L5029-L5037`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR5029) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L5029-L5037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L5029-L5037) · [Before (L3594-L3609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L3594-L3609)

```diff
-           type: "Chargeable",
-           textureInfo: "raw_mutton",
-           weight: 1,
-           heldItemScale: 1,
-           stackable: !0,
-           eatable: !0,
-           chargeSound: "eat1",
-           eatHealAmt: 20,
-           description: {
-             translationKey: "item:rawFoodDescription"
-           },
-           chargeStages: 1,
-           chargeTime: 800,
-           rootMetaDesc: "Raw Mutton|meta|charging1"
-         },
-         "Cooked Mutton": {
+           ttb: 1200,
+           textureInfo: ["slab_cobblestone_side", "messy_stone"],
+           texturePerSide: [0, 0, 1, 1, 0, 0],
+           model: "Slab",
+           harvestType: "rock",
+           slabFullBlock: "Messy Stone",
+           rootMetaDesc: "Messy Stone Slab|meta|rot1|bot"
+         }),
+         ...(0, bU.Nb)("Stone Slab", {
```

#### 708. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L3611` → after: `L5039`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR5039) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L5039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L5039) · [Before (L3611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L3611)

```diff
-             translationKey: "item:cookedMutton"
+             translationKey: "item:stoneSlab"
```

#### 709. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L3613-L3622` → after: `L5041-L5051`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR5041) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L5041-L5051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L5041-L5051) · [Before (L3613-L3622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L3613-L3622)

```diff
-           type: "Chargeable",
-           textureInfo: "cooked_mutton",
-           weight: 1,
-           heldItemScale: 1,
-           stackable: !0,
-           eatable: !0,
-           chargeSound: "eat1",
-           eatHealAmt: 20,
-           description: {
-             translationKey: "item:foodDescription"
+           ttb: 800,
+           textureInfo: ["slab_stone_side", "stone"],
+           texturePerSide: [0, 0, 1, 1, 0, 0],
+           model: "Slab",
+           harvestType: "rock",
+           slabFullBlock: "Stone",
+           rootMetaDesc: "Stone Slab|meta|rot1|bot"
+         }),
+         ...(0, bU.Nb)("Smooth Stone Slab", {
+           displayName: {
+             translationKey: "item:smoothStoneSlab"
```

#### 710. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L3624-L3628` → after: `L5053-L5061`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR5053) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L5053-L5061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L5053-L5061) · [Before (L3624-L3628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L3624-L3628)

```diff
-           chargeStages: 1,
-           chargeTime: 800,
-           rootMetaDesc: "Cooked Mutton|meta|charging1"
-         },
-         "Raw Venison": {
+           ttb: 1200,
+           textureInfo: ["slab_smooth_stone_side", "smooth_stone"],
+           texturePerSide: [0, 0, 1, 1, 0, 0],
+           model: "Slab",
+           harvestType: "rock",
+           slabFullBlock: "Smooth Stone",
+           rootMetaDesc: "Smooth Stone Slab|meta|rot1|bot"
+         }),
+         ...(0, bU.Nb)("Engraved Stone Slab", {
```

#### 711. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L3630` → after: `L5063`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR5063) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L5063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L5063) · [Before (L3630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L3630)

```diff
-             translationKey: "item:rawVenison"
+             translationKey: "item:engravedStoneSlab"
```

#### 712. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L3632-L3641` → after: `L5065-L5075`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR5065) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L5065-L5075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L5065-L5075) · [Before (L3632-L3641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L3632-L3641)

```diff
-           type: "Chargeable",
-           textureInfo: "raw_venison",
-           weight: 1,
-           heldItemScale: 1,
-           stackable: !0,
-           eatable: !0,
-           chargeSound: "eat1",
-           eatHealAmt: 16,
-           description: {
-             translationKey: "item:rawFoodDescription"
+           ttb: 1200,
+           textureInfo: ["slab_stonebrick_carved_side", "stonebrick_carved"],
+           texturePerSide: [0, 0, 1, 1, 0, 0],
+           model: "Slab",
+           harvestType: "rock",
+           slabFullBlock: "Engraved Stone",
+           rootMetaDesc: "Engraved Stone Slab|meta|rot1|bot"
+         }),
+         ...(0, bU.Nb)("Stone Bricks Slab", {
+           displayName: {
+             translationKey: "item:stoneBricksSlab"
```

#### 713. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L3643-L3647` → after: `L5077-L5085`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR5077) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L5077-L5085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L5077-L5085) · [Before (L3643-L3647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L3643-L3647)

```diff
-           chargeStages: 1,
-           chargeTime: 600,
-           rootMetaDesc: "Raw Venison|meta|charging1"
-         },
-         "Cooked Venison": {
+           ttb: 1200,
+           textureInfo: ["slab_stonebrick_side", "stonebrick"],
+           texturePerSide: [0, 0, 1, 1, 0, 0],
+           model: "Slab",
+           harvestType: "rock",
+           slabFullBlock: "Stone Bricks",
+           rootMetaDesc: "Stone Bricks Slab|meta|rot1|bot"
+         }),
+         ...(0, bU.Nb)("Mossy Stone Slab", {
```

#### 714. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L3649` → after: `L5087`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR5087) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L5087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L5087) · [Before (L3649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L3649)

```diff
-             translationKey: "item:cookedVenison"
+             translationKey: "item:mossyStoneSlab"
```

#### 715. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L3651-L3660` → after: `L5089-L5099`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR5089) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L5089-L5099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L5089-L5099) · [Before (L3651-L3660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L3651-L3660)

```diff
-           type: "Chargeable",
-           textureInfo: "cooked_venison",
-           weight: 1,
-           heldItemScale: 1,
-           stackable: !0,
-           eatable: !0,
-           chargeSound: "eat1",
-           eatHealAmt: 16,
-           description: {
-             translationKey: "item:foodDescription"
+           ttb: 1200,
+           textureInfo: ["slab_mossy_cobblestone_side", "mossy_cobblestone"],
+           texturePerSide: [0, 0, 1, 1, 0, 0],
+           model: "Slab",
+           harvestType: "rock",
+           slabFullBlock: "Mossy Messy Stone",
+           rootMetaDesc: "Mossy Stone Slab|meta|rot1|bot"
+         }),
+         ...(0, bU.Nb)("Mossy Stone Bricks Slab", {
+           displayName: {
+             translationKey: "item:mossyStoneBricksSlab"
```

#### 716. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L3662-L3666` → after: `L5101-L5109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR5101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L5101-L5109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L5101-L5109) · [Before (L3662-L3666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L3662-L3666)

```diff
-           chargeStages: 1,
-           chargeTime: 600,
-           rootMetaDesc: "Cooked Venison|meta|charging1"
-         },
-         "Rotten Flesh": {
+           ttb: 1200,
+           textureInfo: ["slab_stonebrick_mossy_side", "stonebrick_mossy"],
+           texturePerSide: [0, 0, 1, 1, 0, 0],
+           model: "Slab",
+           harvestType: "rock",
+           slabFullBlock: "Mossy Stone Bricks",
+           rootMetaDesc: "Mossy Stone Bricks Slab|meta|rot1|bot"
+         }),
+         ...(0, bU.Nb)("Andesite Slab", {
```

#### 717. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L3668` → after: `L5111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR5111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L5111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L5111) · [Before (L3668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L3668)

```diff
-             translationKey: "item:rottenFlesh"
+             translationKey: "item:andesiteSlab"
```

#### 718. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L3670-L3679` → after: `L5113-L5123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR5113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L5113-L5123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L5113-L5123) · [Before (L3670-L3679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L3670-L3679)

```diff
-           type: "Chargeable",
-           textureInfo: "rotten_flesh",
-           weight: 1,
-           heldItemScale: 1,
-           stackable: !0,
-           eatable: !0,
-           chargeSound: "eat1",
-           eatHealAmt: 15,
-           description: {
-             translationKey: "item:rottenFleshDescription"
+           ttb: 1200,
+           textureInfo: ["slab_stone_andesite_side", "stone_andesite"],
+           texturePerSide: [0, 0, 1, 1, 0, 0],
+           model: "Slab",
+           harvestType: "rock",
+           slabFullBlock: "Andesite",
+           rootMetaDesc: "Andesite Slab|meta|rot1|bot"
+         }),
+         ...(0, bU.Nb)("Smooth Andesite Slab", {
+           displayName: {
+             translationKey: "item:smoothAndesiteSlab"
```

#### 719. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L3681-L3685` → after: `L5125-L5133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR5125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L5125-L5133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L5125-L5133) · [Before (L3681-L3685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L3681-L3685)

```diff
-           chargeStages: 1,
-           chargeTime: 850,
-           rootMetaDesc: "Rotten Flesh|meta|charging1"
-         },
-         "Rotten Brain": {
+           ttb: 1200,
+           textureInfo: ["slab_stone_andesite_smooth_side", "stone_andesite_smooth"],
+           texturePerSide: [0, 0, 1, 1, 0, 0],
+           model: "Slab",
+           harvestType: "rock",
+           slabFullBlock: "Smooth Andesite",
+           rootMetaDesc: "Smooth Andesite Slab|meta|rot1|bot"
+         }),
+         ...(0, bU.Nb)("Engraved Andesite Slab", {
```

#### 720. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L3687` → after: `L5135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR5135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L5135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L5135) · [Before (L3687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L3687)

```diff
-             translationKey: "item:rottenBrain"
+             translationKey: "item:engravedAndesiteSlab"
```

#### 721. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L3689-L3697` → after: `L5137-L5147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR5137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L5137-L5147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L5137-L5147) · [Before (L3689-L3697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L3689-L3697)

```diff
-           type: "Chargeable",
-           textureInfo: "rotten_brain",
-           weight: 1,
-           heldItemScale: 1,
-           stackable: !0,
-           eatable: !0,
-           chargeSound: "eat1",
-           description: {
-             translationKey: "item:rottenBrainDescription"
+           ttb: 1200,
+           textureInfo: ["slab_engraved_andesite_side", "engraved_andesite"],
+           texturePerSide: [0, 0, 1, 1, 0, 0],
+           model: "Slab",
+           harvestType: "rock",
+           slabFullBlock: "Engraved Andesite",
+           rootMetaDesc: "Engraved Andesite Slab|meta|rot1|bot"
+         }),
+         ...(0, bU.Nb)("Andesite Bricks Slab", {
+           displayName: {
+             translationKey: "item:andesiteBricksSlab"
```

#### 722. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L3699-L3703` → after: `L5149-L5157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR5149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L5149-L5157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L5149-L5157) · [Before (L3699-L3703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L3699-L3703)

```diff
-           chargeStages: 1,
-           chargeTime: 650,
-           rootMetaDesc: "Rotten Brain|meta|charging1"
-         },
-         Bone: {
+           ttb: 1200,
+           textureInfo: ["slab_andesite_brick_side", "andesite_brick"],
+           texturePerSide: [0, 0, 1, 1, 0, 0],
+           model: "Slab",
+           harvestType: "rock",
+           slabFullBlock: "Andesite Bricks",
+           rootMetaDesc: "Andesite Bricks Slab|meta|rot1|bot"
+         }),
+         ...(0, bU.Nb)("Diorite Slab", {
```

#### 723. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L3705` → after: `L5159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR5159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L5159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L5159) · [Before (L3705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L3705)

```diff
-             translationKey: "item:bone"
+             translationKey: "item:dioriteSlab"
```

#### 724. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L3707-L3713` → after: `L5161-L5169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR5161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L5161-L5169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L5161-L5169) · [Before (L3707-L3713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L3707-L3713)

```diff
-           type: "Item",
-           textureInfo: "bone",
-           weight: 1,
-           heldItemScale: 1,
-           stackable: !0
-         },
-         "Bone Meal": {
+           ttb: 1200,
+           textureInfo: ["slab_stone_diorite_side", "stone_diorite"],
+           texturePerSide: [0, 0, 1, 1, 0, 0],
+           model: "Slab",
+           harvestType: "rock",
+           slabFullBlock: "Diorite",
+           rootMetaDesc: "Diorite Slab|meta|rot1|bot"
+         }),
+         ...(0, bU.Nb)("Smooth Diorite Slab", {
```

#### 725. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L3715` → after: `L5171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR5171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L5171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L5171) · [Before (L3715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L3715)

```diff
-             translationKey: "item:boneMeal"
+             translationKey: "item:smoothDioriteSlab"
```

#### 726. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L3717-L3726` → after: `L5173-L5181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR5173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L5173-L5181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L5173-L5181) · [Before (L3717-L3726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L3717-L3726)

```diff
-           type: "Item",
-           textureInfo: "bone_meal",
-           weight: 1,
-           heldItemScale: 1,
-           stackable: !0,
-           description: {
-             translationKey: "item:boneMealDescription"
-           }
-         },
-         Leather: {
+           ttb: 1200,
+           textureInfo: ["slab_stone_diorite_smooth_side", "stone_diorite_smooth"],
+           texturePerSide: [0, 0, 1, 1, 0, 0],
+           model: "Slab",
+           harvestType: "rock",
+           slabFullBlock: "Smooth Diorite",
+           rootMetaDesc: "Smooth Diorite Slab|meta|rot1|bot"
+         }),
+         ...(0, bU.Nb)("Engraved Diorite Slab", {
```

#### 727. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L3728` → after: `L5183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR5183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L5183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L5183) · [Before (L3728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L3728)

```diff
-             translationKey: "item:leather"
+             translationKey: "item:engravedDioriteSlab"
```

#### 728. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L3730-L3736` → after: `L5185-L5193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR5185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L5185-L5193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L5185-L5193) · [Before (L3730-L3736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L3730-L3736)

```diff
-           type: "Item",
-           textureInfo: "leather",
-           weight: 1,
-           heldItemScale: 1,
-           stackable: !0
-         },
-         Saddle: {
+           ttb: 1200,
+           textureInfo: ["slab_engraved_diorite_side", "engraved_diorite"],
+           texturePerSide: [0, 0, 1, 1, 0, 0],
+           model: "Slab",
+           harvestType: "rock",
+           slabFullBlock: "Engraved Diorite",
+           rootMetaDesc: "Engraved Diorite Slab|meta|rot1|bot"
+         }),
+         ...(0, bU.Nb)("Diorite Bricks Slab", {
```

#### 729. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L3738` → after: `L5195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR5195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L5195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L5195) · [Before (L3738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L3738)

```diff
-             translationKey: "item:saddle"
+             translationKey: "item:dioriteBricksSlab"
```

#### 730. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L3740-L3746` → after: `L5197-L5205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR5197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L5197-L5205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L5197-L5205) · [Before (L3740-L3746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L3740-L3746)

```diff
-           type: "Item",
-           textureInfo: "saddle",
-           weight: 1,
-           heldItemScale: 1,
-           stackable: !1
-         },
-         "Spirit Saddle": {
+           ttb: 1200,
+           textureInfo: ["slab_diorite_brick_side", "diorite_brick"],
+           texturePerSide: [0, 0, 1, 1, 0, 0],
+           model: "Slab",
+           harvestType: "rock",
+           slabFullBlock: "Diorite Bricks",
+           rootMetaDesc: "Diorite Bricks Slab|meta|rot1|bot"
+         }),
+         ...(0, bU.Nb)("Granite Slab", {
```

#### 731. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L3748` → after: `L5207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR5207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L5207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L5207) · [Before (L3748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L3748)

```diff
-             translationKey: "item:spiritSaddle"
+             translationKey: "item:graniteSlab"
```

#### 732. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L3750-L3759` → after: `L5209-L5217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR5209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L5209-L5217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L5209-L5217) · [Before (L3750-L3759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L3750-L3759)

```diff
-           type: "Item",
-           textureInfo: "spirit_saddle",
-           weight: 1,
-           heldItemScale: 1,
-           stackable: !1,
-           description: {
-             translationKey: "item:spiritSaddleDescription"
-           }
-         },
-         Fur: {
+           ttb: 1200,
+           textureInfo: ["slab_stone_granite_side", "stone_granite"],
+           texturePerSide: [0, 0, 1, 1, 0, 0],
+           model: "Slab",
+           harvestType: "rock",
+           slabFullBlock: "Granite",
+           rootMetaDesc: "Granite Slab|meta|rot1|bot"
+         }),
+         ...(0, bU.Nb)("Smooth Granite Slab", {
```

#### 733. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L3761` → after: `L5219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR5219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L5219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L5219) · [Before (L3761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L3761)

```diff
-             translationKey: "item:fur"
+             translationKey: "item:smoothGraniteSlab"
```

#### 734. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L3763-L3772` → after: `L5221-L5229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR5221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L5221-L5229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L5221-L5229) · [Before (L3763-L3772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L3763-L3772)

```diff
-           type: "Item",
-           textureInfo: "fur",
-           weight: 1,
-           heldItemScale: 1,
-           stackable: !0,
-           description: {
-             translationKey: "item:furDescription"
-           }
-         },
-         "Golem Eye": {
+           ttb: 1200,
+           textureInfo: ["slab_stone_granite_smooth_side", "stone_granite_smooth"],
+           texturePerSide: [0, 0, 1, 1, 0, 0],
+           model: "Slab",
+           harvestType: "rock",
+           slabFullBlock: "Smooth Granite",
+           rootMetaDesc: "Smooth Granite Slab|meta|rot1|bot"
+         }),
+         ...(0, bU.Nb)("Engraved Granite Slab", {
```

#### 735. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L3774` → after: `L5231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR5231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L5231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L5231) · [Before (L3774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L3774)

```diff
-             translationKey: "item:golemEye"
+             translationKey: "item:engravedGraniteSlab"
```

#### 736. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L3776-L3785` → after: `L5233-L5241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR5233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L5233-L5241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L5233-L5241) · [Before (L3776-L3785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L3776-L3785)

```diff
-           type: "Item",
-           textureInfo: "golem_eye",
-           weight: 1,
-           heldItemScale: 1,
-           stackable: !0,
-           description: {
-             translationKey: "item:golemEyeDescription"
-           }
-         },
-         "Knight Heart": {
+           ttb: 1200,
+           textureInfo: ["slab_engraved_granite_side", "engraved_granite"],
+           texturePerSide: [0, 0, 1, 1, 0, 0],
+           model: "Slab",
+           harvestType: "rock",
+           slabFullBlock: "Engraved Granite",
+           rootMetaDesc: "Engraved Granite Slab|meta|rot1|bot"
+         }),
+         ...(0, bU.Nb)("Granite Bricks Slab", {
```

#### 737. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L3787` → after: `L5243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR5243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L5243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L5243) · [Before (L3787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L3787)

```diff
-             translationKey: "item:knightHeart"
+             translationKey: "item:graniteBricksSlab"
```

#### 738. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L3789-L3879` → after: `L5245-L5253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR5245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L5245-L5253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L5245-L5253) · [Before (L3789-L3879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L3789-L3879)

```diff
-           type: "Item",
-           textureInfo: "knight_heart",
-           weight: 1,
-           heldItemScale: 1,
-           stackable: !0,
-           description: {
-             translationKey: "item:knightHeartDescription"
-           }
-         },
-         "Teleport Heart": {
-           displayName: "Teleport Heart",
-           type: "Item",
-           textureInfo: "teleport_heart",
-           weight: 1,
-           heldItemScale: 1,
-           stackable: !0,
- ... (75 more removed lines; see GitHub link above)
+           ttb: 1200,
+           textureInfo: ["slab_granite_brick_side", "granite_brick"],
+           texturePerSide: [0, 0, 1, 1, 0, 0],
+           model: "Slab",
+           harvestType: "rock",
+           slabFullBlock: "Granite Bricks",
+           rootMetaDesc: "Granite Bricks Slab|meta|rot1|bot"
+         }),
+         ...(0, bU.Nb)("Sandstone Slab", {
```

#### 739. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L3881` → after: `L5255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR5255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L5255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L5255) · [Before (L3881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L3881)

```diff
-             translationKey: "item:nameTag"
+             translationKey: "item:sandstoneSlab"
```

#### 740. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L3883-L3892` → after: `L5257-L5265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR5257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L5257-L5265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L5257-L5265) · [Before (L3883-L3892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L3883-L3892)

```diff
-           type: "Item",
-           textureInfo: "name_tag",
-           weight: 1,
-           heldItemScale: 1,
-           stackable: !1,
-           description: {
-             translationKey: "item:nameTagDescription"
-           }
-         },
-         Book: {
+           ttb: 640,
+           textureInfo: ["slab_sandstone_normal_side", "sandstone_normal"],
+           texturePerSide: [0, 0, 1, 1, 0, 0],
+           model: "Slab",
+           harvestType: "rock",
+           slabFullBlock: "Sandstone",
+           rootMetaDesc: "Sandstone Slab|meta|rot1|bot"
+         }),
+         ...(0, bU.Nb)("Smooth Sandstone Slab", {
```

#### 741. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L3894` → after: `L5267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR5267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L5267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L5267) · [Before (L3894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L3894)

```diff
-             translationKey: "item:book"
+             translationKey: "item:smoothSandstoneSlab"
```

#### 742. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L3896-L3905` → after: `L5269-L5276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR5269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L5269-L5276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L5269-L5276) · [Before (L3896-L3905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L3896-L3905)

```diff
-           type: "Item",
-           textureInfo: "book",
-           weight: 1,
-           heldItemScale: 1,
-           stackable: !1,
-           description: {
-             translationKey: "item:bookDescription"
-           }
-         },
-         "Empty Bottle": {
+           ttb: 640,
+           textureInfo: "sandstone_top",
+           model: "Slab",
+           harvestType: "rock",
+           slabFullBlock: "Smooth Sandstone",
+           rootMetaDesc: "Smooth Sandstone Slab|meta|rot1|bot"
+         }),
+         ...(0, bU.Nb)("Engraved Sandstone Slab", {
```

#### 743. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L3907` → after: `L5278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR5278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L5278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L5278) · [Before (L3907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L3907)

```diff
-             translationKey: "item:emptyBottle"
+             translationKey: "item:engravedSandstoneSlab"
```

#### 744. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L3909-L3918` → after: `L5280-L5288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR5280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L5280-L5288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L5280-L5288) · [Before (L3909-L3918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L3909-L3918)

```diff
-           type: "Item",
-           textureInfo: "empty_bottle",
-           weight: 1,
-           heldItemScale: 1,
-           stackable: !0,
-           description: {
-             translationKey: "item:emptyBottleDescription"
-           }
-         },
-         "Water Bottle": {
+           ttb: 640,
+           textureInfo: ["slab_chiseled_sandstone_side", "chiseled_sandstone"],
+           texturePerSide: [0, 0, 1, 1, 0, 0],
+           model: "Slab",
+           harvestType: "rock",
+           slabFullBlock: "Engraved Sandstone",
+           rootMetaDesc: "Engraved Sandstone Slab|meta|rot1|bot"
+         }),
+         ...(0, bU.Nb)("Marked Sandstone Slab", {
```

#### 745. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L3920` → after: `L5290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR5290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L5290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L5290) · [Before (L3920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L3920)

```diff
-             translationKey: "item:waterBottle"
+             translationKey: "item:markedSandstoneSlab"
```

#### 746. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L3922-L3931` → after: `L5292-L5302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR5292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L5292-L5302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L5292-L5302) · [Before (L3922-L3931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L3922-L3931)

```diff
-           type: "Chargeable",
-           textureInfo: "water_bottle",
-           weight: 1,
-           heldItemScale: 1,
-           eatable: !0,
-           chargeSound: "drink",
-           afterEatenItem: "Empty Bottle",
-           stackable: !1,
-           description: {
-             translationKey: "item:waterBottleDescription"
+           ttb: 640,
+           textureInfo: ["slab_cut_sandstone_side", "cut_sandstone"],
+           texturePerSide: [0, 0, 1, 1, 0, 0],
+           model: "Slab",
+           harvestType: "rock",
+           slabFullBlock: "Marked Sandstone",
+           rootMetaDesc: "Marked Sandstone Slab|meta|rot1|bot"
+         }),
+         ...(0, bU.Nb)("Sandstone Bricks Slab", {
+           displayName: {
+             translationKey: "item:sandstoneBricksSlab"
```

#### 747. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L3933-L3937` → after: `L5304-L5312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR5304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L5304-L5312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L5304-L5312) · [Before (L3933-L3937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L3933-L3937)

```diff
-           chargeStages: 1,
-           chargeTime: 1600,
-           rootMetaDesc: "Water Bottle|meta|charging1"
-         },
-         "Slowness Potion": {
+           ttb: 640,
+           textureInfo: ["slab_sandstone_brick_side", "sandstone_brick"],
+           texturePerSide: [0, 0, 1, 1, 0, 0],
+           model: "Slab",
+           harvestType: "rock",
+           slabFullBlock: "Sandstone Bricks",
+           rootMetaDesc: "Sandstone Bricks Slab|meta|rot1|bot"
+         }),
+         ...(0, bU.Nb)("Red Sandstone Slab", {
```

#### 748. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L3939` → after: `L5314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR5314) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L5314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L5314) · [Before (L3939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L3939)

```diff
-             translationKey: "item:slownessPotion"
+             translationKey: "item:redSandstoneSlab"
```

#### 749. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L3941-L3950` → after: `L5316-L5326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR5316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L5316-L5326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L5316-L5326) · [Before (L3941-L3950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L3941-L3950)

```diff
-           type: "Chargeable",
-           textureInfo: "slowness_potion",
-           weight: 1,
-           heldItemScale: 1,
-           eatable: !0,
-           chargeSound: "drink",
-           stackable: !1,
-           afterEatenItem: "Empty Bottle",
-           description: {
-             translationKey: "item:slownessPotionDescription"
+           ttb: 640,
+           textureInfo: ["slab_red_sandstone_side", "red_sandstone"],
+           texturePerSide: [0, 0, 1, 1, 0, 0],
+           model: "Slab",
+           harvestType: "rock",
+           slabFullBlock: "Red Sandstone",
+           rootMetaDesc: "Red Sandstone Slab|meta|rot1|bot"
+         }),
+         ...(0, bU.Nb)("Smooth Red Sandstone Slab", {
+           displayName: {
+             translationKey: "item:smoothRedSandstoneSlab"
```

#### 750. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L3952-L3956` → after: `L5328-L5335`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR5328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L5328-L5335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L5328-L5335) · [Before (L3952-L3956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L3952-L3956)

```diff
-           chargeStages: 1,
-           chargeTime: 1600,
-           rootMetaDesc: "Slowness Potion|meta|charging1"
-         },
-         "Slowness Potion II": {
+           ttb: 640,
+           textureInfo: "red_sandstone_top",
+           model: "Slab",
+           harvestType: "rock",
+           slabFullBlock: "Smooth Red Sandstone",
+           rootMetaDesc: "Smooth Red Sandstone Slab|meta|rot1|bot"
+         }),
+         ...(0, bU.Nb)("Engraved Red Sandstone Slab", {
```

#### 751. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L3958` → after: `L5337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR5337) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L5337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L5337) · [Before (L3958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L3958)

```diff
-             translationKey: "item:slownessPotionII"
+             translationKey: "item:engravedRedSandstoneSlab"
```

#### 752. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L3960-L3970` → after: `L5339-L5349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR5339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L5339-L5349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L5339-L5349) · [Before (L3960-L3970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L3960-L3970)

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

#### 753. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L3972-L3976` → after: `L5351-L5359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR5351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L5351-L5359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L5351-L5359) · [Before (L3972-L3976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L3972-L3976)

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

#### 754. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L3978` → after: `L5361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR5361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L5361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L5361) · [Before (L3978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L3978)

```diff
-             translationKey: "item:splashSlownessPotion"
+             translationKey: "item:redSandstoneBricksSlab"
```

#### 755. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L3980-L3986` → after: `L5363-L5373`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR5363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L5363-L5373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L5363-L5373) · [Before (L3980-L3986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L3980-L3986)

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

#### 756. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L3988` → after: `L5375-L5449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR5375) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L5375-L5449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L5375-L5449) · [Before (L3988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L3988)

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

#### 757. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L3990` → after: `L5451`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR5451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L5451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L5451) · [Before (L3990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L3990)

```diff
-         "Splash Slowness Potion II": {
+         "Plum Block": {
```

#### 758. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L3992` → after: `L5453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR5453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L5453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L5453) · [Before (L3992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L3992)

```diff
-             translationKey: "item:splashSlownessPotionII"
+             translationKey: "item:plumBlock"
```

#### 759. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L3994-L4003` → after: `L5455-L5458`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR5455) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L5455-L5458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L5455-L5458) · [Before (L3994-L4003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L3994-L4003)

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

#### 760. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L4005` → after: `L5460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR5460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L5460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L5460) · [Before (L4005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L4005)

```diff
-         "Arrow of Slowness": {
+         "Coconut Block": {
```

#### 761. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L4007` → after: `L5462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR5462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L5462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L5462) · [Before (L4007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L4007)

```diff
-             translationKey: "item:arrowOfSlowness"
+             translationKey: "item:coconutBlock"
```

#### 762. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L4009-L4014` → after: `L5464-L5467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR5464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L5464-L5467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L5464-L5467) · [Before (L4009-L4014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L4009-L4014)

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

#### 763. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L4016` → after: `L5469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR5469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L5469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L5469) · [Before (L4016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L4016)

```diff
-         "Poison Potion": {
+         "Pear Log": {
```

#### 764. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L4018` → after: `L5471`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR5471) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L5471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L5471) · [Before (L4018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L4018)

```diff
-             translationKey: "item:poisonPotion"
+             translationKey: "item:pearLog"
```

#### 765. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L4020-L4033` → after: `L5473-L5475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR5473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L5473-L5475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L5473-L5475) · [Before (L4020-L4033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L4020-L4033)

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

#### 766. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L4035` → after: `L5477`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR5477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L5477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L5477) · [Before (L4035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L4035)

```diff
-         "Poison Potion II": {
+         "Pear Wood Planks": {
```

#### 767. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L4037-L4049` → after: `L5479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR5479) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L5479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L5479) · [Before (L4037-L4049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L4037-L4049)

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

#### 768. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L4051-L4053` → after: `L5481-L5483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR5481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L5481-L5483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L5481-L5483) · [Before (L4051-L4053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L4051-L4053)

```diff
-           chargeStages: 1,
-           chargeTime: 1600,
-           rootMetaDesc: "Poison Potion II|meta|charging1"
+           ttb: 1800,
+           textureInfo: "planks_pear",
+           harvestType: "wood"
```

#### 769. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L4055` → after: `L5485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR5485) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L5485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L5485) · [Before (L4055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L4055)

```diff
-         "Splash Poison Potion": {
+         "Pear Leaves": {
```

#### 770. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L4057-L4065` → after: `L5487`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR5487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L5487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L5487) · [Before (L4057-L4065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L4057-L4065)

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

#### 771. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L4067` → after: `L5489-L5491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR5489) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L5489-L5491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L5489-L5491) · [Before (L4067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L4067)

```diff
-           rootMetaDesc: "Splash Poison Potion|meta|charging1"
+           ttb: 350,
+           textureInfo: "leaves_pear",
+           harvestType: "cuttable"
```

#### 772. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L4069` → after: `L5493`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR5493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L5493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L5493) · [Before (L4069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L4069)

```diff
-         "Splash Poison Potion II": {
+         "Pear Door": {
```

#### 773. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L4071-L4080` → after: `L5495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR5495) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L5495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L5495) · [Before (L4071-L4080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L4071-L4080)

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

#### 774. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L4082` → after: `L5497-L5541`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR5497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L5497-L5541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L5497-L5541) · [Before (L4082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L4082)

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

#### 775. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L4084` → after: `L5543-L5658`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR5543) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L5543-L5658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L5543-L5658) · [Before (L4084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L4084)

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

#### 776. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L4086` → after: `L5660`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR5660) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L5660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L5660) · [Before (L4086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L4086)

```diff
-             translationKey: "item:arrowOfPoison"
+             translationKey: "item:pearBlock"
```

#### 777. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L4088-L4093` → after: `L5662-L5665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR5662) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L5662-L5665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L5662-L5665) · [Before (L4088-L4093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L4088-L4093)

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

#### 778. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L4095` → after: `L5667`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR5667) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L5667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L5667) · [Before (L4095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L4095)

```diff
-         "Weakness Potion": {
+         "Compressed Messy Stone": {
```

#### 779. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L4097` → after: `L5669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR5669) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L5669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L5669) · [Before (L4097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L4097)

```diff
-             translationKey: "item:weaknessPotion"
+             translationKey: "item:compressedMessyStone"
```

#### 780. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L4099-L4112` → after: `L5671-L5673`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR5671) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L5671-L5673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L5671-L5673) · [Before (L4099-L4112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L4099-L4112)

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

#### 781. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L4114` → after: `L5675`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR5675) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L5675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L5675) · [Before (L4114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L4114)

```diff
-         "Weakness Potion II": {
+         "Extra Compressed Messy Stone": {
```

#### 782. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L4116-L4128` → after: `L5677`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR5677) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L5677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L5677) · [Before (L4116-L4128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L4116-L4128)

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

#### 783. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L4130-L4132` → after: `L5679-L5681`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR5679) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L5679-L5681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L5679-L5681) · [Before (L4130-L4132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L4130-L4132)

```diff
-           chargeStages: 1,
-           chargeTime: 1600,
-           rootMetaDesc: "Weakness Potion II|meta|charging1"
+           ttb: 24e3,
+           textureInfo: "extra_compressed_messy_stone",
+           harvestType: "rock"
```

#### 784. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L4134` → after: `L5683`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR5683) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L5683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L5683) · [Before (L4134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L4134)

```diff
-         "Splash Weakness Potion": {
+         "Super Compressed Messy Stone": {
```

#### 785. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L4136` → after: `L5685`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR5685) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L5685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L5685) · [Before (L4136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L4136)

```diff
-             translationKey: "item:splashWeaknessPotion"
+             translationKey: "item:superCompressedMessyStone"
```

#### 786. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L4138-L4145` → after: `L5687-L5689`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR5687) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L5687-L5689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L5687-L5689) · [Before (L4138-L4145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L4138-L4145)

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

#### 787. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L4147` → after: `L5691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR5691) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L5691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L5691) · [Before (L4147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L4147)

```diff
-         "Splash Weakness Potion II": {
+         "Hyper Compressed Messy Stone": {
```

#### 788. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L4149` → after: `L5693`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR5693) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L5693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L5693) · [Before (L4149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L4149)

```diff
-             translationKey: "item:splashWeaknessPotionII"
+             translationKey: "item:hyperCompressedMessyStone"
```

#### 789. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L4151-L4159` → after: `L5695-L5697`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR5695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L5695-L5697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L5695-L5697) · [Before (L4151-L4159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L4151-L4159)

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

#### 790. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L4161` → after: `L5699`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR5699) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L5699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L5699) · [Before (L4161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L4161)

```diff
-         "Arrow of Weakness": {
+         "Ultra Compressed Messy Stone": {
```

#### 791. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L4163` → after: `L5701`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR5701) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L5701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L5701) · [Before (L4163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L4163)

```diff
-             translationKey: "item:arrowOfWeakness"
+             translationKey: "item:ultraCompressedMessyStone"
```

#### 792. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L4165-L4170` → after: `L5703-L5705`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR5703) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L5703-L5705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L5703-L5705) · [Before (L4165-L4170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L4165-L4170)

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

#### 793. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L4172` → after: `L5707`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR5707) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L5707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L5707) · [Before (L4172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L4172)

```diff
-         "Instant Damage Potion": {
+         "Mega Compressed Messy Stone": {
```

#### 794. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L4174-L4185` → after: `L5709`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR5709) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L5709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L5709) · [Before (L4174-L4185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L4174-L4185)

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

#### 795. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L4187-L4189` → after: `L5711-L5713`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR5711) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L5711-L5713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L5711-L5713) · [Before (L4187-L4189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L4187-L4189)

```diff
-           chargeStages: 1,
-           chargeTime: 1600,
-           rootMetaDesc: "Instant Damage Potion|meta|charging1"
+           ttb: 72e3,
+           textureInfo: "mega_compressed_messy_stone",
+           harvestType: "rock"
```

#### 796. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L4191` → after: `L5715`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR5715) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L5715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L5715) · [Before (L4191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L4191)

```diff
-         "Instant Damage Potion II": {
+         ...(0, bU.Hb)("Board", {
```

#### 797. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L4193` → after: `L5717`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR5717) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L5717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L5717) · [Before (L4193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L4193)

```diff
-             translationKey: "item:instantDamagePotionII"
+             translationKey: "item:board"
```

#### 798. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L4195-L4197` → after: `L5719-L5735`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR5719) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L5719-L5735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L5719-L5735) · [Before (L4195-L4197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L4195-L4197)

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

#### 799. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L4199-L4203` → after: `L5737-L5738`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR5737) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L5737-L5738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L5737-L5738) · [Before (L4199-L4203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L4199-L4203)

```diff
-           heldItemGlb: "Instant Damage Potion",
-           eatable: !0,
-           chargeSound: "drink",
-           stackable: !1,
-           afterEatenItem: "Empty Bottle",
+           solid: !1,
+           harvestType: "wood",
```

#### 800. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L4205` → after: `L5740`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR5740) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L5740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L5740) · [Before (L4205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L4205)

```diff
-             translationKey: "item:instantDamagePotionDescription"
+             translationKey: "item:netDescription"
```

#### 801. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L4207-L4209` → after: `L5742`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR5742) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L5742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L5742) · [Before (L4207-L4209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L4207-L4209)

```diff
-           chargeStages: 1,
-           chargeTime: 1600,
-           rootMetaDesc: "Instant Damage Potion II|meta|charging1"
+           itemTexture: "net"
```

#### 802. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L4211` → after: `L5744`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR5744) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L5744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L5744) · [Before (L4211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L4211)

```diff
-         "Splash Instant Damage Potion": {
+         Cobweb: {
```

#### 803. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L4213` → after: `L5746`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR5746) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L5746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L5746) · [Before (L4213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L4213)

```diff
-             translationKey: "item:splashInstantDamagePotion"
+             translationKey: "item:cobweb"
```

#### 804. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L4215-L4217` → after: `L5748-L5750`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR5748) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L5748-L5750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L5748-L5750) · [Before (L4215-L4217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L4215-L4217)

```diff
-           type: "Item",
-           textureInfo: "splash_instant_damage_potion",
-           weight: 1,
+           ttb: 300,
+           textureInfo: "cobweb",
+           model: "CentreCross",
```

#### 805. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L4219` → after: `L5752-L5753`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR5752) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L5752-L5753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L5752-L5753) · [Before (L4219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L4219)

```diff
-           stackable: !1,
+           solid: !1,
+           harvestType: "cuttable",
```

#### 806. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L4221-L4222` → after: `L5755-L5757`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR5755) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L5755-L5757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L5755-L5757) · [Before (L4221-L4222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L4221-L4222)

```diff
-             translationKey: "item:splashInstantDamagePotionDescription"
-           }
+             translationKey: "item:cobwebDescription"
+           },
+           itemTexture: "cobweb"
```

#### 807. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L4224` → after: `L5759`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR5759) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L5759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L5759) · [Before (L4224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L4224)

```diff
-         "Splash Instant Damage Potion II": {
+         "Brown Mushroom Block": {
```

#### 808. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L4226` → after: `L5761`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR5761) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L5761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L5761) · [Before (L4226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L4226)

```diff
-             translationKey: "item:splashInstantDamagePotionII"
+             translationKey: "item:brownMushroomBlock"
```

#### 809. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L4228-L4236` → after: `L5763-L5765`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR5763) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L5763-L5765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L5763-L5765) · [Before (L4228-L4236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L4228-L4236)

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

#### 810. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L4238` → after: `L5767`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR5767) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L5767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L5767) · [Before (L4238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L4238)

```diff
-         "Arrow of Instant Damage": {
+         "Red Mushroom Block": {
```

#### 811. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L4240` → after: `L5769`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR5769) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L5769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L5769) · [Before (L4240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L4240)

```diff
-             translationKey: "item:arrowOfInstantDamage"
+             translationKey: "item:redMushroomBlock"
```

#### 812. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L4242-L4247` → after: `L5771-L5773`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR5771) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L5771-L5773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L5771-L5773) · [Before (L4242-L4247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L4242-L4247)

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

#### 813. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L4249` → after: `L5775`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR5775) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L5775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L5775) · [Before (L4249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L4249)

```diff
-         "Milk Potion": {
+         "Mushroom Stem": {
```

#### 814. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L4251-L4262` → after: `L5777`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR5777) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L5777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L5777) · [Before (L4251-L4262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L4251-L4262)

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

#### 815. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L4264-L4266` → after: `L5779-L5781`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR5779) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L5779-L5781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L5779-L5781) · [Before (L4264-L4266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L4264-L4266)

```diff
-           chargeStages: 1,
-           chargeTime: 1600,
-           rootMetaDesc: "Milk Potion|meta|charging1"
+           ttb: 1200,
+           textureInfo: "mushroom_stem",
+           harvestType: "cuttable"
```

#### 816. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L4268` → after: `L5783`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR5783) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L5783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L5783) · [Before (L4268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L4268)

```diff
-         "Splash Milk Potion": {
+         "Fireball Block": {
```

#### 817. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L4270` → after: `L5785`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR5785) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L5785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L5785) · [Before (L4270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L4270)

```diff
-             translationKey: "item:splashMilkPotion"
+             translationKey: "item:fireballBlock"
```

#### 818. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L4272-L4279` → after: `L5787-L5790`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR5787) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L5787-L5790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L5787-L5790) · [Before (L4272-L4279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L4272-L4279)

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

#### 819. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L4281` → after: `L5792`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR5792) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L5792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L5792) · [Before (L4281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L4281)

```diff
-         "Arrow of Milk": {
+         "Iceball Block": {
```

#### 820. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L4283` → after: `L5794`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR5794) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L5794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L5794) · [Before (L4283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L4283)

```diff
-             translationKey: "item:arrowOfMilk"
+             translationKey: "item:iceballBlock"
```

#### 821. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L4285-L4290` → after: `L5796-L5799`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR5796) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L5796-L5799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L5796-L5799) · [Before (L4285-L4290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L4285-L4290)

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

#### 822. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L4292` → after: `L5801`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR5801) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L5801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L5801) · [Before (L4292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L4292)

```diff
-         "Speed Potion": {
+         "Watermelon Seeds": {
```

#### 823. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L4294` → after: `L5803`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR5803) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L5803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L5803) · [Before (L4294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L4294)

```diff
-             translationKey: "item:speedPotion"
+             translationKey: "item:watermelonSeeds"
```

#### 824. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L4296-L4303` → after: `L5805-L5810`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR5805) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L5805-L5810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L5805-L5810) · [Before (L4296-L4303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L4296-L4303)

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

#### 825. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L4305-L4309` → after: `L5812-L5813`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR5812) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L5812-L5813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L5812-L5813) · [Before (L4305-L4309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L4305-L4309)

```diff
-             translationKey: "item:speedPotionDescription"
-           },
-           chargeStages: 1,
-           chargeTime: 1600,
-           rootMetaDesc: "Speed Potion|meta|charging1"
+             translationKey: "item:watermelonSeedsDescription"
+           }
```

#### 826. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L4311` → after: `L5815-L5845`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR5815) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L5815-L5845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L5815-L5845) · [Before (L4311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L4311)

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

#### 827. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L4313` → after: `L5847`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR5847) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L5847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L5847) · [Before (L4313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L4313)

```diff
-             translationKey: "item:speedPotionII"
+             translationKey: "item:pumpkinSeeds"
```

#### 828. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L4315-L4323` → after: `L5849-L5854`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR5849) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L5849-L5854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L5849-L5854) · [Before (L4315-L4323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L4315-L4323)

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

#### 829. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L4325` → after: `L5856-L5891`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR5856) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L5856-L5891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L5856-L5891) · [Before (L4325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L4325)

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

#### 830. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L4327-L4329` → after: `L5893-L5896`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR5893) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L5893-L5896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L5893-L5896) · [Before (L4327-L4329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L4327-L4329)

```diff
-           chargeStages: 1,
-           chargeTime: 1600,
-           rootMetaDesc: "Speed Potion II|meta|charging1"
+           ttb: 1200,
+           textureInfo: ["pumpkin_side", "pumpkin_top"],
+           texturePerSide: [0, 0, 1, 1, 0, 0],
+           harvestType: "wood"
```

#### 831. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L4331` → after: `L5898`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR5898) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L5898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L5898) · [Before (L4331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L4331)

```diff
-         "Splash Speed Potion": {
+         ...(0, bU.Jb)("Carved Pumpkin", {
```

#### 832. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L4333` → after: `L5900`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR5900) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L5900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L5900) · [Before (L4333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L4333)

```diff
-             translationKey: "item:splashSpeedPotion"
+             translationKey: "item:carvedPumpkin"
```

#### 833. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L4335-L4341` → after: `L5902-L5909`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR5902) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L5902-L5909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L5902-L5909) · [Before (L4335-L4341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L4335-L4341)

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

#### 834. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L4343-L4345` → after: `L5911-L5917`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR5911) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L5911-L5917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L5911-L5917) · [Before (L4343-L4345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L4343-L4345)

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

#### 835. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L4347` → after: `L5919`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR5919) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L5919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L5919) · [Before (L4347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L4347)

```diff
-             translationKey: "item:splashSpeedPotionII"
+             translationKey: "item:melonSeeds"
```

#### 836. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L4349-L4354` → after: `L5921-L5926`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR5921) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L5921-L5926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L5921-L5926) · [Before (L4349-L4354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L4349-L4354)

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

#### 837. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L4356` → after: `L5928`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR5928) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L5928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L5928) · [Before (L4356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L4356)

```diff
-             translationKey: "item:splashSpeedPotionDescription"
+             translationKey: "item:melonSeedsDescription"
```

#### 838. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L4359` → after: `L5931-L5961`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR5931) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L5931-L5961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L5931-L5961) · [Before (L4359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L4359)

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

#### 839. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L4361` → after: `L5963`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR5963) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L5963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L5963) · [Before (L4361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L4361)

```diff
-             translationKey: "item:arrowOfSpeed"
+             translationKey: "item:melon"
```

#### 840. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L4363-L4368` → after: `L5965-L5968`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR5965) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L5965-L5968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L5965-L5968) · [Before (L4363-L4368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L4363-L4368)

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

#### 841. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L4370` → after: `L5970`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR5970) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L5970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L5970) · [Before (L4370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L4370)

```diff
-         "Defense Potion": {
+         "Iron Watermelon": {
```

#### 842. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L4372-L4383` → after: `L5972`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR5972) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L5972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L5972) · [Before (L4372-L4383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L4372-L4383)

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

#### 843. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L4385-L4387` → after: `L5974-L5977`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR5974) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L5974-L5977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L5974-L5977) · [Before (L4385-L4387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L4385-L4387)

```diff
-           chargeStages: 1,
-           chargeTime: 1600,
-           rootMetaDesc: "Defense Potion|meta|charging1"
+           ttb: 1200,
+           textureInfo: ["iron_watermelon_side", "iron_watermelon_top"],
+           texturePerSide: [0, 0, 1, 1, 0, 0],
+           harvestType: "rock"
```

#### 844. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L4389` → after: `L5979`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR5979) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L5979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L5979) · [Before (L4389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L4389)

```diff
-         "Defense Potion II": {
+         "Patterned Black Glass": {
```

#### 845. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L4391` → after: `L5981`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR5981) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L5981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L5981) · [Before (L4391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L4391)

```diff
-             translationKey: "item:defensePotionII"
+             translationKey: "item:patternedBlackGlass"
```

#### 846. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L4393-L4407` → after: `L5983-L5990`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR5983) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L5983-L5990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L5983-L5990) · [Before (L4393-L4407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L4393-L4407)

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

#### 847. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L4409` → after: `L5992`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR5992) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L5992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L5992) · [Before (L4409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L4409)

```diff
-         "Splash Defense Potion": {
+         "Patterned Blue Glass": {
```

#### 848. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L4411` → after: `L5994`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR5994) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L5994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L5994) · [Before (L4411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L4411)

```diff
-             translationKey: "item:splashDefensePotion"
+             translationKey: "item:patternedBlueGlass"
```

#### 849. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L4413-L4419` → after: `L5996-L6002`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR5996) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L5996-L6002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L5996-L6002) · [Before (L4413-L4419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L4413-L4419)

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

#### 850. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L4422` → after: `L6005`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR6005) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L6005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L6005) · [Before (L4422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L4422)

```diff
-         "Splash Defense Potion II": {
+         "Patterned Brown Glass": {
```

#### 851. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L4424` → after: `L6007`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR6007) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L6007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L6007) · [Before (L4424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L4424)

```diff
-             translationKey: "item:splashDefensePotionII"
+             translationKey: "item:patternedBrownGlass"
```

#### 852. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L4426-L4433` → after: `L6009-L6015`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR6009) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L6009-L6015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L6009-L6015) · [Before (L4426-L4433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L4426-L4433)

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

#### 853. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L4436` → after: `L6018`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR6018) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L6018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L6018) · [Before (L4436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L4436)

```diff
-         "Arrow of Defense": {
+         "Patterned Cyan Glass": {
```

#### 854. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L4438` → after: `L6020`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR6020) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L6020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L6020) · [Before (L4438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L4438)

```diff
-             translationKey: "item:arrowOfDefense"
+             translationKey: "item:patternedCyanGlass"
```

#### 855. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L4440-L4445` → after: `L6022-L6029`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR6022) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L6022-L6029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L6022-L6029) · [Before (L4440-L4445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L4440-L4445)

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

#### 856. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L4447` → after: `L6031`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR6031) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L6031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L6031) · [Before (L4447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L4447)

```diff
-         "Strength Potion": {
+         "Patterned Gray Glass": {
```

#### 857. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L4449-L4460` → after: `L6033`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR6033) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L6033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L6033) · [Before (L4449-L4460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L4449-L4460)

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

#### 858. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L4462-L4464` → after: `L6035-L6042`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR6035) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L6035-L6042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L6035-L6042) · [Before (L4462-L4464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L4462-L4464)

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

#### 859. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L4466` → after: `L6044`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR6044) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L6044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L6044) · [Before (L4466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L4466)

```diff
-         "Strength Potion II": {
+         "Patterned Light Gray Glass": {
```

#### 860. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L4468-L4480` → after: `L6046`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR6046) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L6046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L6046) · [Before (L4468-L4480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L4468-L4480)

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

#### 861. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L4482-L4484` → after: `L6048-L6055`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR6048) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L6048-L6055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L6048-L6055) · [Before (L4482-L4484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L4482-L4484)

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

#### 862. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L4486` → after: `L6057`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR6057) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L6057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L6057) · [Before (L4486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L4486)

```diff
-         "Splash Strength Potion": {
+         "Patterned Green Glass": {
```

#### 863. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L4488` → after: `L6059`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR6059) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L6059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L6059) · [Before (L4488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L4488)

```diff
-             translationKey: "item:splashStrengthPotion"
+             translationKey: "item:patternedGreenGlass"
```

#### 864. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L4490-L4496` → after: `L6061-L6067`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR6061) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L6061-L6067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L6061-L6067) · [Before (L4490-L4496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L4490-L4496)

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

#### 865. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L4499` → after: `L6070`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR6070) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L6070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L6070) · [Before (L4499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L4499)

```diff
-         "Splash Strength Potion II": {
+         "Patterned Light Blue Glass": {
```

#### 866. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L4501` → after: `L6072`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR6072) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L6072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L6072) · [Before (L4501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L4501)

```diff
-             translationKey: "item:splashStrengthPotionII"
+             translationKey: "item:patternedLightBlueGlass"
```

#### 867. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L4503-L4510` → after: `L6074-L6080`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR6074) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L6074-L6080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L6074-L6080) · [Before (L4503-L4510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L4503-L4510)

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

#### 868. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L4513` → after: `L6083`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR6083) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L6083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L6083) · [Before (L4513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L4513)

```diff
-         "Arrow of Strength": {
+         "Patterned Lime Glass": {
```

#### 869. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L4515` → after: `L6085`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR6085) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L6085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L6085) · [Before (L4515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L4515)

```diff
-             translationKey: "item:arrowOfStrength"
+             translationKey: "item:patternedLimeGlass"
```

#### 870. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L4517-L4522` → after: `L6087-L6094`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR6087) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L6087-L6094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L6087-L6094) · [Before (L4517-L4522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L4517-L4522)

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

#### 871. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L4524` → after: `L6096`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR6096) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L6096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L6096) · [Before (L4524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L4524)

```diff
-         "Invisibility Potion": {
+         "Patterned Magenta Glass": {
```

#### 872. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L4526` → after: `L6098`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR6098) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L6098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L6098) · [Before (L4526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L4526)

```diff
-             translationKey: "item:invisibilityPotion"
+             translationKey: "item:patternedMagentaGlass"
```

#### 873. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L4528-L4541` → after: `L6100-L6107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR6100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L6100-L6107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L6100-L6107) · [Before (L4528-L4541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L4528-L4541)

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

#### 874. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L4543` → after: `L6109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR6109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L6109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L6109) · [Before (L4543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L4543)

```diff
-         "Splash Invisibility Potion": {
+         "Patterned Orange Glass": {
```

#### 875. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L4545` → after: `L6111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR6111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L6111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L6111) · [Before (L4545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L4545)

```diff
-             translationKey: "item:splashInvisibilityPotion"
+             translationKey: "item:patternedOrangeGlass"
```

#### 876. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L4547-L4553` → after: `L6113-L6119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR6113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L6113-L6119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L6113-L6119) · [Before (L4547-L4553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L4547-L4553)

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

#### 877. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L4556` → after: `L6122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR6122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L6122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L6122) · [Before (L4556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L4556)

```diff
-         "Arrow of Invisibility": {
+         "Patterned Pink Glass": {
```

#### 878. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L4558` → after: `L6124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR6124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L6124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L6124) · [Before (L4558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L4558)

```diff
-             translationKey: "item:arrowOfInvisibility"
+             translationKey: "item:patternedPinkGlass"
```

#### 879. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L4560-L4565` → after: `L6126-L6133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR6126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L6126-L6133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L6126-L6133) · [Before (L4560-L4565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L4560-L4565)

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

#### 880. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L4567` → after: `L6135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR6135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L6135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L6135) · [Before (L4567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L4567)

```diff
-         "Jump Potion": {
+         "Patterned Purple Glass": {
```

#### 881. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L4569` → after: `L6137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR6137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L6137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L6137) · [Before (L4569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L4569)

```diff
-             translationKey: "item:jumpPotion"
+             translationKey: "item:patternedPurpleGlass"
```

#### 882. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L4571-L4584` → after: `L6139-L6146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR6139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L6139-L6146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L6139-L6146) · [Before (L4571-L4584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L4571-L4584)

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

#### 883. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L4586` → after: `L6148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR6148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L6148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L6148) · [Before (L4586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L4586)

```diff
-         "Jump Potion II": {
+         "Patterned Red Glass": {
```

#### 884. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L4588` → after: `L6150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR6150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L6150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L6150) · [Before (L4588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L4588)

```diff
-             translationKey: "item:jumpPotionII"
+             translationKey: "item:patternedRedGlass"
```

#### 885. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L4590-L4604` → after: `L6152-L6159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR6152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L6152-L6159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L6152-L6159) · [Before (L4590-L4604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L4590-L4604)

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

#### 886. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L4606` → after: `L6161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR6161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L6161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L6161) · [Before (L4606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L4606)

```diff
-         "Splash Jump Potion": {
+         "Patterned White Glass": {
```

#### 887. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L4608` → after: `L6163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR6163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L6163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L6163) · [Before (L4608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L4608)

```diff
-             translationKey: "item:splashJumpPotion"
+             translationKey: "item:patternedWhiteGlass"
```

#### 888. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L4610-L4616` → after: `L6165-L6171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR6165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L6165-L6171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L6165-L6171) · [Before (L4610-L4616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L4610-L4616)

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

#### 889. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L4619` → after: `L6174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR6174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L6174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L6174) · [Before (L4619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L4619)

```diff
-         "Splash Jump Potion II": {
+         "Patterned Yellow Glass": {
```

#### 890. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L4621` → after: `L6176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR6176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L6176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L6176) · [Before (L4621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L4621)

```diff
-             translationKey: "item:splashJumpPotionII"
+             translationKey: "item:patternedYellowGlass"
```

#### 891. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L4623-L4630` → after: `L6178-L6184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR6178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L6178-L6184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L6178-L6184) · [Before (L4623-L4630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L4623-L4630)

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

#### 892. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L4633` → after: `L6187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR6187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L6187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L6187) · [Before (L4633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L4633)

```diff
-         "Arrow of Jumping": {
+         ...(0, bU.Hb)("Potion Table", {
```

#### 893. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L4635` → after: `L6189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR6189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L6189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L6189) · [Before (L4635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L4635)

```diff
-             translationKey: "item:arrowOfJumping"
+             translationKey: "item:potionTable"
```

#### 894. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L4637-L4646` → after: `L6191-L6195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR6191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L6191-L6195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L6191-L6195) · [Before (L4637-L4646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L4637-L4646)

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

#### 895. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L4648-L4663` → after: `L6197-L6595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR6197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L6197-L6595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L6197-L6595) · [Before (L4648-L4663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L4648-L4663)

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

#### 896. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L4665` → after: `L6597`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR6597) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L6597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L6597) · [Before (L4665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L4665)

```diff
-             translationKey: "item:splashKnockbackPotion"
+             translationKey: "item:mailbox"
```

#### 897. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L4667-L4671` → after: `L6599-L6603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR6599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L6599-L6603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L6599-L6603) · [Before (L4667-L4671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L4667-L4671)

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

#### 898. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L4673` → after: `L6605`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR6605) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L6605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L6605) · [Before (L4673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L4673)

```diff
-             translationKey: "item:splashKnockbackPotionDescription"
+             translationKey: "item:mailboxDescription"
```

#### 899. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L4675-L4676` → after: `L6607-L6608`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR6607) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L6607-L6608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L6607-L6608) · [Before (L4675-L4676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L4675-L4676)

```diff
-         },
-         "Splash Knockback Potion II": {
+         }),
+         Rice: {
```

#### 900. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L4678` → after: `L6610`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR6610) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L6610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L6610) · [Before (L4678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L4678)

```diff
-             translationKey: "item:splashKnockbackPotionII"
+             translationKey: "item:rice"
```

#### 901. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L4680-L4685` → after: `L6612-L6617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR6612) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L6612-L6617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L6612-L6617) · [Before (L4680-L4685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L4680-L4685)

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

#### 902. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L4687` → after: `L6619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR6619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L6619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L6619) · [Before (L4687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L4687)

```diff
-             translationKey: "item:splashKnockbackPotionDescription"
+             translationKey: "item:riceDescription"
```

#### 903. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L4690` → after: `L6622`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR6622) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L6622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L6622) · [Before (L4690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L4690)

```diff
-         "Arrow of Knockback": {
+         ...(0, bU.ub)("Rice", {
```

#### 904. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L4692` → after: `L6624`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR6624) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L6624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L6624) · [Before (L4692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L4692)

```diff
-             translationKey: "item:arrowOfKnockback"
+             translationKey: "item:rice"
```

#### 905. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L4694-L4699` → after: `L6626-L6638`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR6626) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L6626-L6638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L6626-L6638) · [Before (L4694-L4699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L4694-L4699)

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

#### 906. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L4701` → after: `L6640`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR6640) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L6640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L6640) · [Before (L4701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L4701)

```diff
-         "Regeneration Potion": {
+         Cranberries: {
```

#### 907. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L4703` → after: `L6642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR6642) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L6642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L6642) · [Before (L4703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L4703)

```diff
-             translationKey: "item:regenerationPotion"
+             translationKey: "item:cranberries"
```

#### 908. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L4705-L4712` → after: `L6644-L6649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR6644) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L6644-L6649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L6644-L6649) · [Before (L4705-L4712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L4705-L4712)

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

#### 909. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L4714-L4718` → after: `L6651-L6652`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR6651) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L6651-L6652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L6651-L6652) · [Before (L4714-L4718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L4714-L4718)

```diff
-             translationKey: "item:regenerationPotionDescription"
-           },
-           chargeStages: 1,
-           chargeTime: 1600,
-           rootMetaDesc: "Regeneration Potion|meta|charging1"
+             translationKey: "item:cranberriesDescription"
+           }
```

#### 910. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L4720` → after: `L6654-L6665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR6654) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L6654-L6665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L6654-L6665) · [Before (L4720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L4720)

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

#### 911. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L4722` → after: `L6667`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR6667) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L6667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L6667) · [Before (L4722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L4722)

```diff
-             translationKey: "item:regenerationPotionII"
+             translationKey: "item:redMushroom"
```

#### 912. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L4724-L4738` → after: `L6669-L6674`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR6669) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L6669-L6674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L6669-L6674) · [Before (L4724-L4738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L4724-L4738)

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

#### 913. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L4740` → after: `L6676`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR6676) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L6676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L6676) · [Before (L4740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L4740)

```diff
-         "Splash Regeneration Potion": {
+         "Brown Mushroom": {
```

#### 914. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L4742` → after: `L6678`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR6678) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L6678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L6678) · [Before (L4742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L4742)

```diff
-             translationKey: "item:splashRegenerationPotion"
+             translationKey: "item:brownMushroom"
```

#### 915. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L4744-L4751` → after: `L6680-L6685`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR6680) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L6680-L6685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L6680-L6685) · [Before (L4744-L4751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L4744-L4751)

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

#### 916. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L4753` → after: `L6687`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR6687) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L6687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L6687) · [Before (L4753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L4753)

```diff
-         "Splash Regeneration Potion II": {
+         "Cotton Seeds": {
```

#### 917. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L4755` → after: `L6689`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR6689) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L6689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L6689) · [Before (L4755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L4755)

```diff
-             translationKey: "item:splashRegenerationPotionII"
+             translationKey: "item:cottonSeeds"
```

#### 918. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L4757-L4762` → after: `L6691-L6696`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR6691) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L6691-L6696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L6691-L6696) · [Before (L4757-L4762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L4757-L4762)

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

#### 919. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L4764` → after: `L6698`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR6698) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L6698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L6698) · [Before (L4764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L4764)

```diff
-             translationKey: "item:splashRegenerationPotionDescription"
+             translationKey: "item:cottonSeedsDescription"
```

#### 920. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L4767` → after: `L6701`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR6701) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L6701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L6701) · [Before (L4767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L4767)

```diff
-         "Arrow of Regeneration": {
+         ...(0, bU.ub)("Cotton", {
```

#### 921. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L4769` → after: `L6703`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR6703) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L6703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L6703) · [Before (L4769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L4769)

```diff
-             translationKey: "item:arrowOfRegeneration"
+             translationKey: "item:cotton"
```

#### 922. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L4771-L4778` → after: `L6705-L6715`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR6705) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L6705-L6715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L6705-L6715) · [Before (L4771-L4778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L4771-L4778)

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

#### 923. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L4780` → after: `L6717`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR6717) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L6717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L6717) · [Before (L4780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L4780)

```diff
-             translationKey: "item:instantHealingPotion"
+             translationKey: "item:tribeProtector"
```

#### 924. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L4782-L4789` → after: `L6719-L6721`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR6719) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L6719-L6721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L6719-L6721) · [Before (L4782-L4789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L4782-L4789)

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

#### 925. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L4791-L4795` → after: `L6723-L6724`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR6723) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L6723-L6724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L6723-L6724) · [Before (L4791-L4795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L4791-L4795)

```diff
-             translationKey: "item:instantHealingPotionDescription"
-           },
-           chargeStages: 1,
-           chargeTime: 1600,
-           rootMetaDesc: "Instant Healing Potion|meta|charging1"
+             translationKey: "item:tribeProtectorDescription"
+           }
```

#### 926. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L4797` → after: `L6726`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR6726) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L6726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L6726) · [Before (L4797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L4797)

```diff
-         "Instant Healing Potion II": {
+         "Tall Grass": {
```

#### 927. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L4799` → after: `L6728`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR6728) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L6728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L6728) · [Before (L4799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L4799)

```diff
-             translationKey: "item:instantHealingPotionII"
+             translationKey: "item:tallGrass"
```

#### 928. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L4801-L4811` → after: `L6730-L6754`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR6730) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L6730-L6754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L6730-L6754) · [Before (L4801-L4811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L4801-L4811)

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

#### 929. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L4813-L4815` → after: `L6756-L6757`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR6756) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L6756-L6757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L6756-L6757) · [Before (L4813-L4815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L4813-L4815)

```diff
-           chargeStages: 1,
-           chargeTime: 1600,
-           rootMetaDesc: "Instant Healing Potion II|meta|charging1"
+           itemTexture: "tall_grass_top",
+           canBePlacedOver: !0
```

#### 930. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L4817-L4828` → after: `L6759-L6763`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR6759) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L6759-L6763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L6759-L6763) · [Before (L4817-L4828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L4817-L4828)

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

#### 931. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L4830` → after: `L6765`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR6765) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L6765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L6765) · [Before (L4830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L4830)

```diff
-         "Splash Instant Healing Potion II": {
+         "Barkless Palm Log": {
```

#### 932. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L4832` → after: `L6767`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR6767) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L6767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L6767) · [Before (L4832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L4832)

```diff
-             translationKey: "item:splashInstantHealingPotionII"
+             translationKey: "item:barklessPalmLog"
```

#### 933. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L4834-L4842` → after: `L6769-L6771`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR6769) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L6769-L6771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L6769-L6771) · [Before (L4834-L4842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L4834-L4842)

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

#### 934. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L4844` → after: `L6773`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR6773) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L6773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L6773) · [Before (L4844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L4844)

```diff
-         "Arrow of Instant Healing": {
+         "Barkless Pear Log": {
```

#### 935. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L4846` → after: `L6775`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR6775) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L6775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L6775) · [Before (L4846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L4846)

```diff
-             translationKey: "item:arrowOfInstantHealing"
+             translationKey: "item:barklessPearLog"
```

#### 936. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L4848-L4853` → after: `L6777-L6779`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR6777) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L6777-L6779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L6777-L6779) · [Before (L4848-L4853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L4848-L4853)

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

#### 937. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L4855-L4872` → after: `L6781-L6785`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR6781) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L6781-L6785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L6781-L6785) · [Before (L4855-L4872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L4855-L4872)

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

#### 938. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L4874-L4892` → after: `L6787-L6791`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR6787) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L6787-L6791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L6787-L6791) · [Before (L4874-L4892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L4874-L4892)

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

#### 939. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L4894-L4905` → after: `L6793-L6797`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR6793) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L6793-L6797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L6793-L6797) · [Before (L4894-L4905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L4894-L4905)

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

#### 940. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L4907-L4919` → after: `L6799-L6803`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR6799) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L6799-L6803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L6799-L6803) · [Before (L4907-L4919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L4907-L4919)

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

#### 941. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L4921` → after: `L6805-L6829`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR6805) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L6805-L6829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L6805-L6829) · [Before (L4921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L4921)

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

#### 942. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L4923` → after: `L6831`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR6831) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L6831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L6831) · [Before (L4923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L4923)

```diff
-             translationKey: "item:arrowOfHaste"
+             translationKey: "item:mysteryBlock"
```

#### 943. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L4925-L4930` → after: `L6833-L6835`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR6833) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L6833-L6835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L6833-L6835) · [Before (L4925-L4930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L4925-L4930)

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

#### 944. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L4932` → after: `L6837`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR6837) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L6837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L6837) · [Before (L4932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L4932)

```diff
-         "Shield Potion": {
+         Rocket: {
```

#### 945. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L4934-L4945` → after: `L6839`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR6839) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L6839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L6839) · [Before (L4934-L4945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L4934-L4945)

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

#### 946. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L4947-L4949` → after: `L6841-L6844`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR6841) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L6841-L6844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L6841-L6844) · [Before (L4947-L4949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L4947-L4949)

```diff
-           chargeStages: 1,
-           chargeTime: 1600,
-           rootMetaDesc: "Shield Potion|meta|charging1"
+           ttb: 1,
+           textureInfo: "rocket_block",
+           harvestType: "rock",
+           unlitStandaloneMesh: !0
```

#### 947. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L4951` → after: `L6846`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR6846) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L6846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L6846) · [Before (L4951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L4951)

```diff
-         "Shield Potion II": {
+         "Super Rocket": {
```

#### 948. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L4953` → after: `L6848`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR6848) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L6848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L6848) · [Before (L4953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L4953)

```diff
-             translationKey: "item:shieldPotionII"
+             translationKey: "item:superRocket"
```

#### 949. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L4955-L4969` → after: `L6850-L6853`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR6850) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L6850-L6853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L6850-L6853) · [Before (L4955-L4969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L4955-L4969)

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

#### 950. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L4971` → after: `L6855-L6856`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR6855) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L6855-L6856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L6855-L6856) · [Before (L4971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L4971)

```diff
-         "Splash Shield Potion": {
+         ...(0, bU.P)(),
+         Grenade: {
```

#### 951. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L4973` → after: `L6858`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR6858) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L6858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L6858) · [Before (L4973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L4973)

```diff
-             translationKey: "item:splashShieldPotion"
+             translationKey: "item:grenade"
```

#### 952. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L4975-L4982` → after: `L6860-L6863`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR6860) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L6860-L6863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L6860-L6863) · [Before (L4975-L4982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L4975-L4982)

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

#### 953. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L4984` → after: `L6865`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR6865) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L6865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L6865) · [Before (L4984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L4984)

```diff
-         "Splash Shield Potion II": {
+         "Cherry Log": {
```

#### 954. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L4986` → after: `L6867`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR6867) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L6867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L6867) · [Before (L4986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L4986)

```diff
-             translationKey: "item:splashShieldPotionII"
+             translationKey: "item:cherryLog"
```

#### 955. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L4988-L4996` → after: `L6869-L6871`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR6869) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L6869-L6871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L6869-L6871) · [Before (L4988-L4996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L4988-L4996)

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

#### 956. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L4998` → after: `L6873`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR6873) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L6873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L6873) · [Before (L4998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L4998)

```diff
-         "Arrow of Shield": {
+         "Barkless Cherry Log": {
```

#### 957. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L5000` → after: `L6875`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR6875) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L6875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L6875) · [Before (L5000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L5000)

```diff
-             translationKey: "item:arrowOfShield"
+             translationKey: "item:barklessCherryLog"
```

#### 958. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L5002-L5007` → after: `L6877-L6879`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR6877) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L6877-L6879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L6877-L6879) · [Before (L5002-L5007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L5002-L5007)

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

#### 959. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L5009` → after: `L6881-L6887`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR6881) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L6881-L6887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L6881-L6887) · [Before (L5009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L5009)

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

#### 960. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L5011-L5022` → after: `L6889`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR6889) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L6889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L6889) · [Before (L5011-L5022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L5011-L5022)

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

#### 961. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L5024-L5026` → after: `L6891-L6893`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR6891) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L6891-L6893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L6891-L6893) · [Before (L5024-L5026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L5024-L5026)

```diff
-           chargeStages: 1,
-           chargeTime: 1600,
-           rootMetaDesc: "Double Jump Potion|meta|charging1"
+           ttb: 1800,
+           textureInfo: "planks_cherry",
+           harvestType: "wood"
```

#### 962. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L5028` → after: `L6895`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR6895) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L6895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L6895) · [Before (L5028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L5028)

```diff
-         "Splash Double Jump Potion": {
+         "Cherry Leaves": {
```

#### 963. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L5030` → after: `L6897`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR6897) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L6897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L6897) · [Before (L5030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L5030)

```diff
-             translationKey: "item:splashDoubleJumpPotion"
+             translationKey: "item:cherryLeaves"
```

#### 964. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L5032-L5039` → after: `L6899-L6901`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR6899) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L6899-L6901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L6899-L6901) · [Before (L5032-L5039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L5032-L5039)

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

#### 965. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L5041` → after: `L6903`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR6903) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L6903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L6903) · [Before (L5041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L5041)

```diff
-         "Arrow of Double Jump": {
+         ...(0, bU.Nb)("Fallen Cherry Leaves", {
```

#### 966. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L5043` → after: `L6905`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR6905) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L6905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L6905) · [Before (L5043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L5043)

```diff
-             translationKey: "item:arrowOfDoubleJump"
+             translationKey: "item:fallenCherryLeaves"
```

#### 967. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L5045-L5052` → after: `L6907-L7080`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR6907) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L6907-L7080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L6907-L7080) · [Before (L5045-L5052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L5045-L5052)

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

#### 968. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L5054` → after: `L7082`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR7082) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L7082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L7082) · [Before (L5054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L5054)

```diff
-             translationKey: "item:heatResistancePotion"
+             translationKey: "item:cherryLadder"
```

#### 969. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L5056-L5058` → after: `L7084-L7091`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR7084) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L7084-L7091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L7084-L7091) · [Before (L5056-L5058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L5056-L5058)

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

#### 970. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L5060-L5071` → after: `L7093-L7095`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR7093) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L7093-L7095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L7093-L7095) · [Before (L5060-L5071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L5060-L5071)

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

#### 971. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L5073` → after: `L7097`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR7097) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L7097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L7097) · [Before (L5073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L5073)

```diff
-             translationKey: "item:splashHeatResistancePotion"
+             translationKey: "item:cherryBlock"
```

#### 972. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L5075-L5082` → after: `L7099-L7102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR7099) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L7099-L7102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L7099-L7102) · [Before (L5075-L5082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L5075-L5082)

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

#### 973. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L5084` → after: `L7104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR7104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L7104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L7104) · [Before (L5084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L5084)

```diff
-         "Arrow of Heat Resistance": {
+         "Bouncy Bomb Block": {
```

#### 974. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L5086` → after: `L7106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR7106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L7106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L7106) · [Before (L5086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L5086)

```diff
-             translationKey: "item:arrowOfHeatResistance"
+             translationKey: "item:bouncyBombBlock"
```

#### 975. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L5088-L5093` → after: `L7108-L7111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR7108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L7108-L7111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L7108-L7111) · [Before (L5088-L5093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L5088-L5093)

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

#### 976. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L5095` → after: `L7113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR7113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L7113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L7113) · [Before (L5095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L5095)

```diff
-         "X-Ray Vision Potion": {
+         "Obby Rocket": {
```

#### 977. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L5097-L5108` → after: `L7115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR7115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L7115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L7115) · [Before (L5097-L5108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L5097-L5108)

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

#### 978. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L5110-L5112` → after: `L7117-L7120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR7117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L7117-L7120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L7117-L7120) · [Before (L5110-L5112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L5110-L5112)

```diff
-           chargeStages: 1,
-           chargeTime: 1600,
-           rootMetaDesc: "X-Ray Vision Potion|meta|charging1"
+           ttb: 1,
+           textureInfo: "rocket_block",
+           harvestType: "rock",
+           unlitStandaloneMesh: !0
```

#### 979. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L5114` → after: `L7122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR7122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L7122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L7122) · [Before (L5114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L5114)

```diff
-         "Splash X-Ray Vision Potion": {
+         "Wood Spikes": {
```

#### 980. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L5116` → after: `L7124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR7124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L7124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L7124) · [Before (L5116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L5116)

```diff
-             translationKey: "item:splashXRayVisionPotion"
+             translationKey: "item:woodSpikes"
```

#### 981. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L5118-L5122` → after: `L7126-L7135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR7126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L7126-L7135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L7126-L7135) · [Before (L5118-L5122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L5118-L5122)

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

#### 982. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L5124` → after: `L7137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR7137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L7137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L7137) · [Before (L5124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L5124)

```diff
-             translationKey: "item:splashXRayVisionPotionDescription"
+             translationKey: "item:spikesDescription"
```

#### 983. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L5127` → after: `L7140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR7140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L7140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L7140) · [Before (L5127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L5127)

```diff
-         "Arrow of X-Ray Vision": {
+         "Stone Spikes": {
```

#### 984. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L5129` → after: `L7142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR7142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L7142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L7142) · [Before (L5129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L5129)

```diff
-             translationKey: "item:arrowOfXRayVision"
+             translationKey: "item:stoneSpikes"
```

#### 985. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L5131-L5140` → after: `L7144-L7148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR7144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L7144-L7148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L7144-L7148) · [Before (L5131-L5140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L5131-L5140)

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

#### 986. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L5142-L5149` → after: `L7150-L7153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR7150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L7150-L7153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L7150-L7153) · [Before (L5142-L5149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L5142-L5149)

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

#### 987. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L5151-L5155` → after: `L7155-L7156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR7155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L7155-L7156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L7155-L7156) · [Before (L5151-L5155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L5151-L5155)

```diff
-             translationKey: "item:miningYieldPotionDescription"
-           },
-           chargeStages: 1,
-           chargeTime: 1600,
-           rootMetaDesc: "Mining Yield Potion|meta|charging1"
+             translationKey: "item:spikesDescription"
+           }
```

#### 988. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L5157` → after: `L7158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR7158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L7158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L7158) · [Before (L5157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L5157)

```diff
-         "Mining Yield Potion II": {
+         "Iron Spikes": {
```

#### 989. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L5159-L5171` → after: `L7160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR7160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L7160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L7160) · [Before (L5159-L5171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L5159-L5171)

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

#### 990. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L5173-L5179` → after: `L7162-L7166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR7162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L7162-L7166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L7162-L7166) · [Before (L5173-L5179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L5173-L5179)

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

#### 991. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L5181-L5185` → after: `L7168-L7171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR7168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L7168-L7171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L7168-L7171) · [Before (L5181-L5185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L5181-L5185)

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

#### 992. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L5187` → after: `L7173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR7173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L7173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L7173) · [Before (L5187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L5187)

```diff
-             translationKey: "item:splashMiningYieldPotionDescription"
+             translationKey: "item:spikesDescription"
```

#### 993. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L5190` → after: `L7176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR7176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L7176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L7176) · [Before (L5190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L5190)

```diff
-         "Splash Mining Yield Potion II": {
+         "Gold Spikes": {
```

#### 994. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L5192` → after: `L7178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR7178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L7178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L7178) · [Before (L5192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L5192)

```diff
-             translationKey: "item:splashMiningYieldPotionII"
+             translationKey: "item:goldSpikes"
```

#### 995. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L5194-L5199` → after: `L7180-L7189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR7180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L7180-L7189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L7180-L7189) · [Before (L5194-L5199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L5194-L5199)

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

#### 996. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L5201` → after: `L7191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR7191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L7191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L7191) · [Before (L5201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L5201)

```diff
-             translationKey: "item:splashMiningYieldPotionDescription"
+             translationKey: "item:spikesDescription"
```

#### 997. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L5204` → after: `L7194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR7194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L7194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L7194) · [Before (L5204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L5204)

```diff
-         "Arrow of Mining Yield": {
+         "Diamond Spikes": {
```

#### 998. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L5206` → after: `L7196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR7196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L7196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L7196) · [Before (L5206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L5206)

```diff
-             translationKey: "item:arrowOfMiningYield"
+             translationKey: "item:diamondSpikes"
```

#### 999. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L5208-L5217` → after: `L7198-L7202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR7198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L7198-L7202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L7198-L7202) · [Before (L5208-L5217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L5208-L5217)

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

#### 1000. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L5219-L5226` → after: `L7204-L7207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR7204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L7204-L7207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L7204-L7207) · [Before (L5219-L5226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L5219-L5226)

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

#### 1001. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L5228-L5232` → after: `L7209-L7210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR7209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L7209-L7210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L7209-L7210) · [Before (L5228-L5232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L5228-L5232)

```diff
-             translationKey: "item:brainRotPotionDescription"
-           },
-           chargeStages: 1,
-           chargeTime: 1600,
-           rootMetaDesc: "Brain Rot Potion|meta|charging1"
+             translationKey: "item:spikesDescription"
+           }
```

#### 1002. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L5234` → after: `L7212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR7212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L7212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L7212) · [Before (L5234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L5234)

```diff
-         "Splash Brain Rot Potion": {
+         "Kill Spikes": {
```

#### 1003. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L5236` → after: `L7214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR7214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L7214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L7214) · [Before (L5236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L5236)

```diff
-             translationKey: "item:splashBrainRotPotion"
+             translationKey: "item:killSpikes"
```

#### 1004. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L5238-L5242` → after: `L7216-L7225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR7216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L7216-L7225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L7216-L7225) · [Before (L5238-L5242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L5238-L5242)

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

#### 1005. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L5244` → after: `L7227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR7227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L7227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L7227) · [Before (L5244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L5244)

```diff
-             translationKey: "item:splashBrainRotPotionDescription"
+             translationKey: "item:killSpikesDescription"
```

#### 1006. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L5247` → after: `L7230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR7230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L7230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L7230) · [Before (L5247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L5247)

```diff
-         "Arrow of Brain Rot": {
+         "Corn Block": {
```

#### 1007. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L5249` → after: `L7232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR7232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L7232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L7232) · [Before (L5249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L5249)

```diff
-             translationKey: "item:arrowOfBrainRot"
+             translationKey: "item:cornBlock"
```

#### 1008. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L5251-L5256` → after: `L7234-L7237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR7234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L7234-L7237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L7234-L7237) · [Before (L5251-L5256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L5251-L5256)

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

#### 1009. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L5258` → after: `L7239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR7239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L7239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L7239) · [Before (L5258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L5258)

```diff
-         "Chaos Potion": {
+         "Corn Seeds": {
```

#### 1010. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L5260` → after: `L7241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR7241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L7241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L7241) · [Before (L5260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L5260)

```diff
-             translationKey: "item:chaosPotion"
+             translationKey: "item:cornSeeds"
```

#### 1011. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L5262-L5269` → after: `L7243-L7248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR7243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L7243-L7248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L7243-L7248) · [Before (L5262-L5269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L5262-L5269)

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

#### 1012. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L5271-L5275` → after: `L7250-L7251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR7250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L7250-L7251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L7250-L7251) · [Before (L5271-L5275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L5271-L5275)

```diff
-             translationKey: "item:chaosPotionDescription"
-           },
-           chargeStages: 1,
-           chargeTime: 600,
-           rootMetaDesc: "Chaos Potion|meta|charging1"
+             translationKey: "item:cornSeedsDescription"
+           }
```

#### 1013. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L5277` → after: `L7253-L7279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR7253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L7253-L7279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L7253-L7279) · [Before (L5277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L5277)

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

#### 1014. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L5279-L5290` → after: `L7281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR7281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L7281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L7281) · [Before (L5279-L5290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L5279-L5290)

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

#### 1015. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L5292-L5296` → after: `L7283-L7289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR7283) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L7283-L7289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L7283-L7289) · [Before (L5292-L5296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L5292-L5296)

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

#### 1016. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L5298` → after: `L7291`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR7291) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L7291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L7291) · [Before (L5298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L5298)

```diff
-             translationKey: "item:ammo"
+             translationKey: "item:corn"
```

#### 1017. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L5300-L5307` → after: `L7293-L7347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR7293) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L7293-L7347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L7293-L7347) · [Before (L5300-L5307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L5300-L5307)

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

#### 1018. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L5309-L5310` → after: `L7349-L7352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR7349) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L7349-L7352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L7349-L7352) · [Before (L5309-L5310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L5309-L5310)

```diff
-         ...(0, MU.s)("M16", {
-           heldItemScale: 2
+         ...(0, bU.I)((UU => `${UU} Quick Paintball Explosive`), {
+           textureInfo: UU => `explosive_paint_quick_${(0,WU.Fe)(UU)}`,
+           harvestType: "cuttable",
+           ttb: 50
```

#### 1019. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L5312-L5313` → after: `L7354-L7357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR7354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L7354-L7357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L7354-L7357) · [Before (L5312-L5313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L5312-L5313)

```diff
-         ...(0, MU.s)("MP40", {
-           heldItemScale: 2.5
+         ...(0, bU.I)((UU => `${UU} Seeking Paintball Explosive`), {
+           textureInfo: UU => `explosive_paint_seeking_${(0,WU.Fe)(UU)}`,
+           harvestType: "cuttable",
+           ttb: 50
```

#### 1020. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L5315-L5316` → after: `L7359-L7362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR7359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L7359-L7362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L7359-L7362) · [Before (L5315-L5316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L5315-L5316)

```diff
-         ...(0, MU.s)("TAR-21", {
-           heldItemScale: 2.5
+         ...(0, bU.I)((UU => `${UU} Sticky Paintball Explosive`), {
+           textureInfo: UU => `explosive_paint_sticky_${(0,WU.Fe)(UU)}`,
+           harvestType: "cuttable",
+           ttb: 50
```

#### 1021. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L5318-L5319` → after: `L7364-L7375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR7364) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L7364-L7375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L7364-L7375) · [Before (L5318-L5319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L5318-L5319)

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

#### 1022. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L5321-L5324` → after: `L7377-L7386`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR7377) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L7377-L7386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L7377-L7386) · [Before (L5321-L5324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L5321-L5324)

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

#### 1023. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L5326-L5328` → after: `L7388-L7399`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR7388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L7388-L7399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L7388-L7399) · [Before (L5326-L5328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L5326-L5328)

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

#### 1024. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L5330-L5331` → after: `L7401-L7410`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR7401) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L7401-L7410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L7401-L7410) · [Before (L5330-L5331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L5330-L5331)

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

#### 1025. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L5333-L5334` → after: `L7412-L7423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR7412) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L7412-L7423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L7412-L7423) · [Before (L5333-L5334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L5333-L5334)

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

#### 1026. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L5336-L5337` → after: `L7425-L7434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR7425) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L7425-L7434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L7425-L7434) · [Before (L5336-L5337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L5336-L5337)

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

#### 1027. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L5339-L5340` → after: `L7436-L7447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR7436) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L7436-L7447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L7436-L7447) · [Before (L5339-L5340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L5339-L5340)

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

#### 1028. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L5342-L5343` → after: `L7449-L7458`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR7449) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L7449-L7458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L7449-L7458) · [Before (L5342-L5343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L5342-L5343)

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

#### 1029. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L5345-L5346` → after: `L7460-L7471`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR7460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L7460-L7471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L7460-L7471) · [Before (L5345-L5346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L5345-L5346)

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

#### 1030. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L5348-L5349` → after: `L7473-L7482`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR7473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L7473-L7482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L7473-L7482) · [Before (L5348-L5349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L5348-L5349)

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

#### 1031. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L5351-L5352` → after: `L7484-L7495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR7484) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L7484-L7495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L7484-L7495) · [Before (L5351-L5352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L5351-L5352)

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

#### 1032. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L5354-L5355` → after: `L7497-L7506`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR7497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L7497-L7506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L7497-L7506) · [Before (L5354-L5355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L5354-L5355)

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

#### 1033. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L5357-L5358` → after: `L7508-L7519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR7508) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L7508-L7519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L7508-L7519) · [Before (L5357-L5358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L5357-L5358)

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

#### 1034. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L5360-L5361` → after: `L7521-L7530`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR7521) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L7521-L7530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L7521-L7530) · [Before (L5360-L5361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L5360-L5361)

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

#### 1035. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L5363-L5371` → after: `L7532-L7769`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR7532) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L7532-L7769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L7532-L7769) · [Before (L5363-L5371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L5363-L5371)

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

#### 1036. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L5373` → after: `L7771`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR7771) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L7771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L7771) · [Before (L5373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L5373)

```diff
-         Updraft: {
+         Lava: {
```

#### 1037. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L5375` → after: `L7773`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR7773) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L7773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L7773) · [Before (L5375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L5375)

```diff
-             translationKey: "item:updraft"
+             translationKey: "item:lava"
```

#### 1038. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L5377-L5383` → after: `L7775-L7778`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR7775) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L7775-L7778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L7775-L7778) · [Before (L5377-L5383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L5377-L5383)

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

#### 1039. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L5385` → after: `L7780-L7783`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR7780) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L7780-L7783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L7780-L7783) · [Before (L5385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L5385)

```diff
-           fireInterval: 515
+           ZK: !0,
+           drops: null,
+           harvestType: "rock",
+           mx: [14, 8, 2]
```

#### 1040. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L5387` → after: `L7785`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR7785) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L7785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L7785) · [Before (L5387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L5387)

```diff
-         Snowdash: {
+         "Fat Brown Mushroom": {
```

#### 1041. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L5389` → after: `L7787`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR7787) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L7787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L7787) · [Before (L5389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L5389)

```diff
-             translationKey: "item:snowdash"
+             translationKey: "item:fatBrownMushroom"
```

#### 1042. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L5391-L5395` → after: `L7789-L7796`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR7789) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L7789-L7796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L7789-L7796) · [Before (L5391-L5395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L5391-L5395)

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

#### 1043. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L5397-L5399` → after: `L7798-L7799`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR7798) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L7798-L7799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L7798-L7799) · [Before (L5397-L5399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L5397-L5399)

```diff
-             translationKey: "item:snowdashDescription"
-           },
-           fireInterval: 515
+             translationKey: "item:fatMushroomDescription"
+           }
```

#### 1044. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L5401` → after: `L7801`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR7801) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L7801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L7801) · [Before (L5401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L5401)

```diff
-         "Floor Creator": {
+         "Fat Red Mushroom": {
```

#### 1045. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L5403` → after: `L7803`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR7803) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L7803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L7803) · [Before (L5403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L5403)

```diff
-             translationKey: "item:floorCreator"
+             translationKey: "item:fatRedMushroom"
```

#### 1046. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L5405-L5409` → after: `L7805-L7812`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR7805) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L7805-L7812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L7805-L7812) · [Before (L5405-L5409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L5405-L5409)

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

#### 1047. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L5411` → after: `L7814`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR7814) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L7814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L7814) · [Before (L5411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L5411)

```diff
-             translationKey: "item:floorCreatorDescription"
+             translationKey: "item:fatMushroomDescription"
```

#### 1048. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L5414` → after: `L7817`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR7817) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L7817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L7817) · [Before (L5414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L5414)

```diff
-         "Moonstone Remote Explosive": {
+         "Chili Pepper Block": {
```

#### 1049. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L5416-L5424` → after: `L7819`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR7819) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L7819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L7819) · [Before (L5416-L5424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L5416-L5424)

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

#### 1050. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L5426` → after: `L7821-L7824`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR7821) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L7821-L7824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L7821-L7824) · [Before (L5426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L5426)

```diff
-           heldItemGlb: "Moonstone Remote"
+           ttb: 600,
+           textureInfo: ["chili_pepper_block_side", "chili_pepper_block_top", "chili_pepper_block_bottom"],
+           texturePerSide: [0, 0, 1, 2, 0, 0],
+           harvestType: "wood"
```

#### 1051. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L5428` → after: `L7826`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR7826) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L7826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L7826) · [Before (L5428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L5428)

```diff
-         "Moonstone Remote": {
+         "Chili Pepper Seeds": {
```

#### 1052. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L5430` → after: `L7828`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR7828) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L7828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L7828) · [Before (L5430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L5430)

```diff
-             translationKey: "item:moonstoneRemote"
+             translationKey: "item:chiliPepperSeeds"
```

#### 1053. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L5432-L5443` → after: `L7830-L7835`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR7830) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L7830-L7835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L7830-L7835) · [Before (L5432-L5443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L5432-L5443)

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

#### 1054. `bundles/preprod.bloxd.io/chunks/js/92.js` (Changed code · before: `L5445-L5449` → after: `L7837-L7839`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dcR7837) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-70dde13e47e6aa81fd87b2ddeb48db998c8f841db1356365603ffd6db12e15dc) · [After (L7837-L7839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/92.js#L7837-L7839) · [Before (L5445-L5449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/92.js#L5445-L5449)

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
