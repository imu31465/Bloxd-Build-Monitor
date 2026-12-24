# Changed — Bundle Modifications Report (Part 006 / 084)

- **Updated at**: `2026-12-24T23:35 JST`
- **Part**: `6 / 84` (**359** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 005](part-005.md) · [Part 007 →](part-007.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/100.js` (teh2lt.de3f7299 → 4rici8.5a649d89 · continued)

- **File**: `bundles/bloxd.io/chunks/js/100.js` (1633 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13)

#### 1335. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L10044-L10054` → after: `L7193-L7199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7193-L7199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/100.js#L7193-L7199) · [Before (L10044-L10054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/100.js#L10044-L10054)

```diff
-           ttb: 400,
-           model: "CentreCross",
-           solid: !1,
-           harvestType: "cuttable",
-           drops: null
-         }, ["red_cabbage_stage1"], {
-           1: {
-             itemTexture: "red_cabbage_stage1"
-           }
-         }),
-         "Red Cabbage Plant|FreshlyGrown": {
+           type: "Item",
+           textureInfo: "root_perch",
+           weight: 1,
+           heldItemScale: 1,
+           stackable: !0
+         },
+         "Rust Scad": {
```

#### 1336. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L10056` → after: `L7201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/100.js#L7201) · [Before (L10056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/100.js#L10056)

```diff
-             translationKey: "item:redCabbage"
+             translationKey: "item:rustScad"
```

#### 1337. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L10058-L10064` → after: `L7203-L7207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7203-L7207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/100.js#L7203-L7207) · [Before (L10058-L10064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/100.js#L10058-L10064)

```diff
-           ttb: 400,
-           textureInfo: "red_cabbage_stage2",
-           itemTexture: "red_cabbage_stage2",
-           model: "CentreCross",
-           solid: !1,
-           harvestType: "cuttable",
-           onMinedAura: 5
+           type: "Item",
+           textureInfo: "rust_scad",
+           weight: 1,
+           heldItemScale: 1,
+           stackable: !0
```

#### 1338. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L10066` → after: `L7209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/100.js#L7209) · [Before (L10066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/100.js#L10066)

```diff
-         "Beetroot Plant": {
+         Seahorse: {
```

#### 1339. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L10068` → after: `L7211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/100.js#L7211) · [Before (L10068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/100.js#L10068)

```diff
-             translationKey: "item:beetrootSeeds"
+             translationKey: "item:seahorse"
```

#### 1340. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L10070-L10079` → after: `L7213-L7217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7213-L7217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/100.js#L7213-L7217) · [Before (L10070-L10079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/100.js#L10070-L10079)

```diff
-           ttb: 400,
-           textureInfo: "beetroot_plant_stage0",
-           itemTexture: "beetroot_seeds",
-           model: "CentreCross",
-           solid: !1,
-           harvestType: "cuttable",
-           drops: "Beetroot Seeds",
-           description: {
-             translationKey: "item:beetrootSeedsDescription"
-           }
+           type: "Item",
+           textureInfo: "seahorse",
+           weight: 1,
+           heldItemScale: 1,
+           stackable: !0
```

#### 1341. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L10081` → after: `L7219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/100.js#L7219) · [Before (L10081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/100.js#L10081)

```diff
-         ...(0, BV.xb)("Beetroot Plant", {
+         Snakehead: {
```

#### 1342. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L10083` → after: `L7221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/100.js#L7221) · [Before (L10083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/100.js#L10083)

```diff
-             translationKey: "item:beetrootSeeds"
+             translationKey: "item:snakehead"
```

#### 1343. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L10085-L10095` → after: `L7223-L7229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7223-L7229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/100.js#L7223-L7229) · [Before (L10085-L10095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/100.js#L10085-L10095)

```diff
-           ttb: 400,
-           model: "CentreCross",
-           solid: !1,
-           harvestType: "cuttable",
-           itemTexture: "beetroot_seeds",
-           drops: "Beetroot Seeds",
-           description: {
-             translationKey: "item:beetrootSeedsDescription"
-           }
-         }, ["beetroot_plant_stage1"]),
-         "Beetroot Plant|FreshlyGrown": {
+           type: "Item",
+           textureInfo: "snakehead",
+           weight: 1,
+           heldItemScale: 1,
+           stackable: !0
+         },
+         "Spined Stickleback": {
```

#### 1344. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L10097` → after: `L7231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/100.js#L7231) · [Before (L10097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/100.js#L10097)

```diff
-             translationKey: "item:beetrootSeeds"
+             translationKey: "item:spinedStickleback"
```

#### 1345. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L10099-L10108` → after: `L7233-L7237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7233-L7237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/100.js#L7233-L7237) · [Before (L10099-L10108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/100.js#L10099-L10108)

```diff
-           ttb: 400,
-           textureInfo: "beetroot_plant_stage2",
-           itemTexture: "beetroot_seeds",
-           model: "CentreCross",
-           solid: !1,
-           harvestType: "cuttable",
-           onMinedAura: 5,
-           description: {
-             translationKey: "item:beetrootSeedsDescription"
-           }
+           type: "Item",
+           textureInfo: "spined_stickleback",
+           weight: 1,
+           heldItemScale: 1,
+           stackable: !0
```

#### 1346. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L10110` → after: `L7239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/100.js#L7239) · [Before (L10110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/100.js#L10110)

```diff
-         "Autumn Aspen Leaves": {
+         "Stone Grouper": {
```

#### 1347. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L10112` → after: `L7241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/100.js#L7241) · [Before (L10112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/100.js#L10112)

```diff
-             translationKey: "item:autumnAspenLeaves"
+             translationKey: "item:stoneGrouper"
```

#### 1348. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L10114-L10116` → after: `L7243-L7247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7243-L7247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/100.js#L7243-L7247) · [Before (L10114-L10116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/100.js#L10114-L10116)

```diff
-           ttb: 350,
-           textureInfo: "leaves_aspen_autumn",
-           harvestType: "cuttable"
+           type: "Item",
+           textureInfo: "stone_grouper",
+           weight: 1,
+           heldItemScale: 1,
+           stackable: !0
```

#### 1349. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L10118-L10122` → after: `L7249-L7257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7249-L7257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/100.js#L7249-L7257) · [Before (L10118-L10122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/100.js#L10118-L10122)

```diff
-         "Autumn Aspen Leaves|TreeCanopy": {
-           ttb: 350,
-           textureInfo: "leaves_aspen_autumn",
-           harvestType: "cuttable",
-           drops: "Autumn Aspen Leaves"
+         "Sumpback Carp": {
+           displayName: {
+             translationKey: "item:sumpbackCarp"
+           },
+           type: "Item",
+           textureInfo: "sumpback_carp",
+           weight: 1,
+           heldItemScale: 1,
+           stackable: !0
```

#### 1350. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L10124` → after: `L7259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/100.js#L7259) · [Before (L10124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/100.js#L10124)

```diff
-         "Autumn Fern": {
+         "Sunset Minnow": {
```

#### 1351. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L10126` → after: `L7261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/100.js#L7261) · [Before (L10126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/100.js#L10126)

```diff
-             translationKey: "item:autumnFern"
+             translationKey: "item:sunsetMinnow"
```

#### 1352. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L10128-L10130` → after: `L7263-L7265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7263-L7265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/100.js#L7263-L7265) · [Before (L10128-L10130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/100.js#L10128-L10130)

```diff
-           ttb: 1,
-           textureInfo: "autumn_fern",
-           model: "CentreCross",
+           type: "Item",
+           textureInfo: "sunset_minnow",
+           weight: 1,
```

#### 1353. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L10132-L10137` → after: `L7267-L7271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7267-L7271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/100.js#L7267-L7271) · [Before (L10132-L10137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/100.js#L10132-L10137)

```diff
-           solid: !1,
-           drops: null,
-           harvestType: "cuttable",
-           specialToolDrop: {
-             tool: "Shears",
-             drops: "Autumn Fern"
+           stackable: !0
+         },
+         Tarpon: {
+           displayName: {
+             translationKey: "item:tarpon"
```

#### 1354. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L10139` → after: `L7273-L7277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7273-L7277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/100.js#L7273-L7277) · [Before (L10139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/100.js#L10139)

```diff
-           canBePlacedOver: !0
+           type: "Item",
+           textureInfo: "tarpon",
+           weight: 1,
+           heldItemScale: 1,
+           stackable: !0
```

#### 1355. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L10141` → after: `L7279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/100.js#L7279) · [Before (L10141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/100.js#L10141)

```diff
-         ...(0, BV.Mb)("Iron Chest", {
+         "Threadfin Bream": {
```

#### 1356. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L10143` → after: `L7281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/100.js#L7281) · [Before (L10143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/100.js#L10143)

```diff
-             translationKey: "item:ironChest"
+             translationKey: "item:threadfinBream"
```

#### 1357. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L10145-L10158` → after: `L7283-L7289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7283) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7283-L7289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/100.js#L7283-L7289) · [Before (L10145-L10158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/100.js#L10145-L10158)

```diff
-           ttb: 7200,
-           textureInfo: ["iron_chest_front", "iron_chest_side", "iron_chest_top[rot[1", "iron_chest_top[rot[2", "iron_chest_top[rot[3", "iron_chest_top[rot[4", "iron_chest_back"],
-           harvestType: "rock",
-           rootMetaDesc: "Iron Chest|meta|rot1",
-           description: {
-             translationKey: "item:ironChestDescription"
-           }
-         }, [
-           [1, 1, 2, 2, 0, 6],
-           [0, 6, 3, 3, 1, 1],
-           [1, 1, 4, 4, 6, 0],
-           [6, 0, 5, 5, 1, 1]
-         ]),
-         Crate: {
+           type: "Item",
+           textureInfo: "threadfin_bream",
+           weight: 1,
+           heldItemScale: 1,
+           stackable: !0
+         },
+         "Tri-Pointed Needlefish": {
```

#### 1358. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L10160` → after: `L7291`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7291) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/100.js#L7291) · [Before (L10160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/100.js#L10160)

```diff
-             translationKey: "item:crate"
+             translationKey: "item:triPointedNeedlefish"
```

#### 1359. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L10162-L10164` → after: `L7293-L7297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7293) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7293-L7297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/100.js#L7293-L7297) · [Before (L10162-L10164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/100.js#L10162-L10164)

```diff
-           ttb: 600,
-           textureInfo: "crate",
-           harvestType: "wood"
+           type: "Item",
+           textureInfo: "tri_pointed_needlefish",
+           weight: 1,
+           heldItemScale: 1,
+           stackable: !0
```

#### 1360. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L10166` → after: `L7299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/100.js#L7299) · [Before (L10166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/100.js#L10166)

```diff
-         "Carrot Block": {
+         "Game Dev Fish": {
```

#### 1361. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L10168` → after: `L7301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/100.js#L7301) · [Before (L10168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/100.js#L10168)

```diff
-             translationKey: "item:carrotBlock"
+             translationKey: "item:gameDevFish"
```

#### 1362. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L10170-L10173` → after: `L7303-L7307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7303-L7307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/100.js#L7303-L7307) · [Before (L10170-L10173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/100.js#L10170-L10173)

```diff
-           ttb: 600,
-           textureInfo: ["carrot_block_side", "carrot_block_top", "carrot_block_bottom"],
-           texturePerSide: [0, 0, 1, 2, 0, 0],
-           harvestType: "wood"
+           type: "Item",
+           textureInfo: "ellie_fish",
+           weight: 1,
+           heldItemScale: 1.75,
+           stackable: !0
```

#### 1363. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L10175` → after: `L7309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/100.js#L7309) · [Before (L10175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/100.js#L10175)

```diff
-         "Carrot Seeds": {
+         "Armoured Searobin": {
```

#### 1364. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L10177` → after: `L7311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/100.js#L7311) · [Before (L10177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/100.js#L10177)

```diff
-             translationKey: "item:carrotSeeds"
+             translationKey: "item:armouredSearobin"
```

#### 1365. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L10179-L10187` → after: `L7313-L7317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7313-L7317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/100.js#L7313-L7317) · [Before (L10179-L10187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/100.js#L10179-L10187)

```diff
-           ttb: 400,
-           textureInfo: "carrot_plant_stage0",
-           itemTexture: "carrot_seeds",
-           model: "CentreCross",
-           solid: !1,
-           harvestType: "cuttable",
-           description: {
-             translationKey: "item:carrotSeedsDescription"
-           }
+           type: "Item",
+           textureInfo: "armoured_searobin",
+           weight: 1,
+           heldItemScale: 1,
+           stackable: !0
```

#### 1366. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L10189` → after: `L7319`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/100.js#L7319) · [Before (L10189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/100.js#L10189)

```diff
-         "Potato Block": {
+         "Ash Lionfish": {
```

#### 1367. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L10191` → after: `L7321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7321) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/100.js#L7321) · [Before (L10191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/100.js#L10191)

```diff
-             translationKey: "item:potatoBlock"
+             translationKey: "item:ashLionfish"
```

#### 1368. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L10193-L10195` → after: `L7323-L7327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7323-L7327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/100.js#L7323-L7327) · [Before (L10193-L10195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/100.js#L10193-L10195)

```diff
-           ttb: 600,
-           textureInfo: "potato_block",
-           harvestType: "wood"
+           type: "Item",
+           textureInfo: "ash_lionfish",
+           weight: 1,
+           heldItemScale: 1,
+           stackable: !0
```

#### 1369. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L10197` → after: `L7329`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7329) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/100.js#L7329) · [Before (L10197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/100.js#L10197)

```diff
-         "Potato Seeds": {
+         "Barefrost Toothfish": {
```

#### 1370. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L10199` → after: `L7331`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7331) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/100.js#L7331) · [Before (L10199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/100.js#L10199)

```diff
-             translationKey: "item:potatoSeeds"
+             translationKey: "item:barefrostToothfish"
```

#### 1371. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L10201-L10209` → after: `L7333-L7337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7333-L7337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/100.js#L7333-L7337) · [Before (L10201-L10209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/100.js#L10201-L10209)

```diff
-           ttb: 400,
-           textureInfo: "potato_plant_stage0",
-           itemTexture: "potato_seeds",
-           model: "CentreCross",
-           solid: !1,
-           harvestType: "cuttable",
-           description: {
-             translationKey: "item:potatoSeedsDescription"
-           }
+           type: "Item",
+           textureInfo: "barefrost_toothfish",
+           weight: 1,
+           heldItemScale: 1.25,
+           stackable: !0
```

#### 1372. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L10211` → after: `L7339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/100.js#L7339) · [Before (L10211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/100.js#L10211)

```diff
-         "Beetroot Block": {
+         "Blackfin Icefish": {
```

#### 1373. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L10213` → after: `L7341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/100.js#L7341) · [Before (L10213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/100.js#L10213)

```diff
-             translationKey: "item:beetrootBlock"
+             translationKey: "item:blackfinIcefish"
```

#### 1374. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L10215-L10218` → after: `L7343-L7347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7343-L7347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/100.js#L7343-L7347) · [Before (L10215-L10218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/100.js#L10215-L10218)

```diff
-           ttb: 600,
-           textureInfo: ["beetroot_block_side", "beetroot_block_top", "beetroot_block_bottom"],
-           texturePerSide: [0, 0, 1, 2, 0, 0],
-           harvestType: "wood"
+           type: "Item",
+           textureInfo: "blackfin_icefish",
+           weight: 1,
+           heldItemScale: 1,
+           stackable: !0
```

#### 1375. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L10220` → after: `L7349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7349) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/100.js#L7349) · [Before (L10220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/100.js#L10220)

```diff
-         "Beetroot Seeds": {
+         "Basalt Pipefish": {
```

#### 1376. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L10222` → after: `L7351`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/100.js#L7351) · [Before (L10222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/100.js#L10222)

```diff
-             translationKey: "item:beetrootSeeds"
+             translationKey: "item:basaltPipefish"
```

#### 1377. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L10224-L10232` → after: `L7353-L7357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7353) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7353-L7357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/100.js#L7353-L7357) · [Before (L10224-L10232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/100.js#L10224-L10232)

```diff
-           ttb: 400,
-           textureInfo: "beetroot_plant_stage0",
-           itemTexture: "beetroot_seeds",
-           model: "CentreCross",
-           solid: !1,
-           harvestType: "cuttable",
-           description: {
-             translationKey: "item:beetrootSeedsDescription"
-           }
+           type: "Item",
+           textureInfo: "basalt_pipefish",
+           weight: 1,
+           heldItemScale: .5,
+           stackable: !0
```

#### 1378. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L10234-L10645` → after: `L7359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/100.js#L7359) · [Before (L10234-L10645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/100.js#L10234-L10645)

```diff
-         ...(0, BV.C)("White Banner", {
-           displayName: {
-             translationKey: "item:whiteBanner"
-           },
-           ttb: 240,
-           itemTexture: "banner_white",
-           model: "rotatable",
-           harvestType: "cuttable",
-           rootMetaDesc: "White Banner|meta|rot1|bot",
-           particlesIgnoreBlack: !0,
-           modelScale: 8,
-           customModelInfo: {
-             yOffset: -.5
-           },
-           solid: !1,
-           blockModel: "White Banner",
- ... (396 more removed lines; see GitHub link above)
+         "Brimstone Spikefish": {
```

#### 1379. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L10647` → after: `L7361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/100.js#L7361) · [Before (L10647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/100.js#L10647)

```diff
-             translationKey: "item:luckyBlock"
+             translationKey: "item:brimstoneSpikefish"
```

#### 1380. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L10649-L10651` → after: `L7363-L7367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7363-L7367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/100.js#L7363-L7367) · [Before (L10649-L10651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/100.js#L10649-L10651)

```diff
-           ttb: 1200,
-           textureInfo: "yellow_lucky_block",
-           harvestType: "rock"
+           type: "Item",
+           textureInfo: "brimstone_spikefish",
+           weight: 1,
+           heldItemScale: 1,
+           stackable: !0
```

#### 1381. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L10653` → after: `L7369`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/100.js#L7369) · [Before (L10653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/100.js#L10653)

```diff
-         "Ultra Lucky Block": {
+         "Cinder Leviathan": {
```

#### 1382. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L10655` → after: `L7371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/100.js#L7371) · [Before (L10655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/100.js#L10655)

```diff
-             translationKey: "item:ultraLuckyBlock"
+             translationKey: "item:cinderLeviathan"
```

#### 1383. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L10657-L10659` → after: `L7373-L7377`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7373) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7373-L7377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/100.js#L7373-L7377) · [Before (L10657-L10659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/100.js#L10657-L10659)

```diff
-           ttb: 1200,
-           textureInfo: "light_blue_lucky_block",
-           harvestType: "rock"
+           type: "Item",
+           textureInfo: "cinder_leviathan",
+           weight: 1,
+           heldItemScale: 3,
+           stackable: !0
```

#### 1384. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L10661` → after: `L7379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7379) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/100.js#L7379) · [Before (L10661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/100.js#L10661)

```diff
-         ...(0, BV.Jb)("Gold Trophy", {
+         "Crowned Flame Angelfish": {
```

#### 1385. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L10663` → after: `L7381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/100.js#L7381) · [Before (L10663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/100.js#L10663)

```diff
-             translationKey: "item:goldTrophy"
+             translationKey: "item:crownedFlameAngelfish"
```

#### 1386. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L10665-L10672` → after: `L7383-L7391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7383) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7383-L7391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/100.js#L7383-L7391) · [Before (L10665-L10672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/100.js#L10665-L10672)

```diff
-           ttb: 2e3,
-           harvestType: "rock",
-           model: "rotatable",
-           itemTexture: "gold_trophy",
-           rootMetaDesc: "Gold Trophy|meta|rot1",
-           modelScale: 8,
-           customModelInfo: {
-             yOffset: -.5
+           type: "Item",
+           textureInfo: "crowned_flame_angelfish",
+           weight: 1,
+           heldItemScale: 1,
+           stackable: !0
+         },
+         "Deepwater Lanternfish": {
+           displayName: {
+             translationKey: "item:deepwaterLanternfish"
```

#### 1387. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L10674-L10755` → after: `L7393-L7397`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7393-L7397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/100.js#L7393-L7397) · [Before (L10674-L10755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/100.js#L10674-L10755)

```diff
-           blockModel: "Gold Trophy"
-         }),
-         ...(0, BV.Rb)("Magenta"),
-         ...(0, BV.Rb)("Light Gray"),
-         ...(0, BV.Rb)("Red"),
-         "INTERNAL_MESH_Gold Trophy": {
-           ttb: 2e3,
-           harvestType: "rock",
-           blockModel: "Gold Trophy",
-           blockModelItem: !0,
-           twoDBlockItem: !0,
-           modelScale: 1
-         },
-         ...(0, BV.lb)("Frost Wraith"),
-         ...(0, BV.lb)("Draugr Reaver"),
-         ...(0, BV.Rb)("White"),
- ... (66 more removed lines; see GitHub link above)
+           type: "Item",
+           textureInfo: "deepwater_lanternfish",
+           weight: 1,
+           heldItemScale: .5,
+           stackable: !0
```

#### 1388. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L10757-L10768` → after: `L7399-L7407`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7399) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7399-L7407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/100.js#L7399-L7407) · [Before (L10757-L10768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/100.js#L10757-L10768)

```diff
-         "Bebek Bebek Bebek Statue": {
-           ttb: 2e3,
-           harvestType: "rock",
-           model: "CustomModel",
-           itemTexture: "bebek_bebek_bebek",
-           blockModel: "bebek_bebek_bebek",
-           blockModelItem: !0,
-           twoDBlockItem: !0,
-           modelScale: 3,
-           customModelInfo: {
-             yOffset: -.5
-           }
+         "Driftice Capelin": {
+           displayName: {
+             translationKey: "item:drifticeCapelin"
+           },
+           type: "Item",
+           textureInfo: "driftice_capelin",
+           weight: 1,
+           heldItemScale: .5,
+           stackable: !0
```

#### 1389. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L10770-L10781` → after: `L7409-L7417`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7409) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7409-L7417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/100.js#L7409-L7417) · [Before (L10770-L10781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/100.js#L10770-L10781)

```diff
-         "Bobino Musculino Statue": {
-           ttb: 2e3,
-           harvestType: "rock",
-           model: "CustomModel",
-           itemTexture: "bobino_musculino",
-           blockModel: "bobino_musculino",
-           blockModelItem: !0,
-           twoDBlockItem: !0,
-           modelScale: 3,
-           customModelInfo: {
-             yOffset: -.5
-           }
+         "Ember Chub": {
+           displayName: {
+             translationKey: "item:emberChub"
+           },
+           type: "Item",
+           textureInfo: "ember_chub",
+           weight: 1,
+           heldItemScale: .5,
+           stackable: !0
```

#### 1390. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L10783-L10794` → after: `L7419-L7427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7419) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7419-L7427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/100.js#L7419-L7427) · [Before (L10783-L10794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/100.js#L10783-L10794)

```diff
-         "Bobzilla Statue": {
-           ttb: 2e3,
-           harvestType: "rock",
-           model: "CustomModel",
-           itemTexture: "bobzilla",
-           blockModel: "bobzilla",
-           blockModelItem: !0,
-           twoDBlockItem: !0,
-           modelScale: 3,
-           customModelInfo: {
-             yOffset: -.5
-           }
+         "Embermark Wrasse": {
+           displayName: {
+             translationKey: "item:embermarkWrasse"
+           },
+           type: "Item",
+           textureInfo: "embermark_wrasse",
+           weight: 1,
+           heldItemScale: 1,
+           stackable: !0
```

#### 1391. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L10796-L10807` → after: `L7429-L7437`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7429-L7437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/100.js#L7429-L7437) · [Before (L10796-L10807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/100.js#L10796-L10807)

```diff
-         "Brra Brra Pachim Statue": {
-           ttb: 2e3,
-           harvestType: "rock",
-           model: "CustomModel",
-           itemTexture: "brra_brra_pachim",
-           blockModel: "brra_brra_pachim",
-           blockModelItem: !0,
-           twoDBlockItem: !0,
-           modelScale: 2.5,
-           customModelInfo: {
-             yOffset: -.5
-           }
+         "Eviota Vader": {
+           displayName: {
+             translationKey: "item:eviotaVader"
+           },
+           type: "Item",
+           textureInfo: "eviota_vader",
+           weight: 1,
+           heldItemScale: .5,
+           stackable: !0
```

#### 1392. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L10809-L10820` → after: `L7439-L7447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7439-L7447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/100.js#L7439-L7447) · [Before (L10809-L10820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/100.js#L10809-L10820)

```diff
-         "Capitano Explovissimo Statue": {
-           ttb: 2e3,
-           harvestType: "rock",
-           model: "CustomModel",
-           itemTexture: "capitano_explovissimo",
-           blockModel: "capitano_explovissimo",
-           blockModelItem: !0,
-           twoDBlockItem: !0,
-           modelScale: 3,
-           customModelInfo: {
-             yOffset: -.5
-           }
+         "Frost Herring": {
+           displayName: {
+             translationKey: "item:frostHerring"
+           },
+           type: "Item",
+           textureInfo: "frost_herring",
+           weight: 1,
+           heldItemScale: .5,
+           stackable: !0
```

#### 1393. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L10822-L10833` → after: `L7449-L7457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7449) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7449-L7457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/100.js#L7449-L7457) · [Before (L10822-L10833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/100.js#L10822-L10833)

```diff
-         "Cappuccino Ninjino Statue": {
-           ttb: 2e3,
-           harvestType: "rock",
-           model: "CustomModel",
-           itemTexture: "cappuccino_ninjino",
-           blockModel: "cappuccino_ninjino",
-           blockModelItem: !0,
-           twoDBlockItem: !0,
-           modelScale: 3,
-           customModelInfo: {
-             yOffset: -.5
-           }
+         "Frost Wolf Eel": {
+           displayName: {
+             translationKey: "item:frostWolfEel"
+           },
+           type: "Item",
+           textureInfo: "frost_wolf_eel",
+           weight: 1,
+           heldItemScale: 1.25,
+           stackable: !0
```

#### 1394. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L10835-L10846` → after: `L7459-L7467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7459) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7459-L7467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/100.js#L7459-L7467) · [Before (L10835-L10846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/100.js#L10835-L10846)

```diff
-         "Chimpanzano Bananano Statue": {
-           ttb: 2e3,
-           harvestType: "rock",
-           model: "CustomModel",
-           itemTexture: "chimpanzano_bananano",
-           blockModel: "chimpanzano_bananano",
-           blockModelItem: !0,
-           twoDBlockItem: !0,
-           modelScale: 3,
-           customModelInfo: {
-             yOffset: -.5
-           }
+         "Frostpaint Notie": {
+           displayName: {
+             translationKey: "item:frostpaintNotie"
+           },
+           type: "Item",
+           textureInfo: "frostpaint_notie",
+           weight: 1,
+           heldItemScale: 1,
+           stackable: !0
```

#### 1395. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L10848-L10859` → after: `L7469-L7477`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7469-L7477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/100.js#L7469-L7477) · [Before (L10848-L10859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/100.js#L10848-L10859)

```diff
-         "Il Wizardini Del Porko Statue": {
-           ttb: 2e3,
-           harvestType: "rock",
-           model: "CustomModel",
-           itemTexture: "il_wizardini_del_porko",
-           blockModel: "il_wizardini_del_porko",
-           blockModelItem: !0,
-           twoDBlockItem: !0,
-           modelScale: 3,
-           customModelInfo: {
-             yOffset: -.5
-           }
+         "Frozen Grenadier": {
+           displayName: {
+             translationKey: "item:frozenGrenadier"
+           },
+           type: "Item",
+           textureInfo: "frozen_grenadier",
+           weight: 1,
+           heldItemScale: 1,
+           stackable: !0
```

#### 1396. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L10861-L10872` → after: `L7479-L7487`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7479) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7479-L7487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/100.js#L7479-L7487) · [Before (L10861-L10872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/100.js#L10861-L10872)

```diff
-         "Lucchia Blocchi Statue": {
-           ttb: 2e3,
-           harvestType: "rock",
-           model: "CustomModel",
-           itemTexture: "lucchia_blocchi",
-           blockModel: "lucchia_blocchi",
-           blockModelItem: !0,
-           twoDBlockItem: !0,
-           modelScale: 3,
-           customModelInfo: {
-             yOffset: -.5
-           }
+         "Giant Trevally": {
+           displayName: {
+             translationKey: "item:giantTrevally"
+           },
+           type: "Item",
+           textureInfo: "giant_trevally",
+           weight: 1,
+           heldItemScale: 1.25,
+           stackable: !0
```

#### 1397. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L10874-L10885` → after: `L7489-L7497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7489) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7489-L7497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/100.js#L7489-L7497) · [Before (L10874-L10885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/100.js#L10874-L10885)

```diff
-         "Monsieur Bedwar Statue": {
-           ttb: 2e3,
-           harvestType: "rock",
-           model: "CustomModel",
-           itemTexture: "monsieur_bedwar",
-           blockModel: "monsieur_bedwar",
-           blockModelItem: !0,
-           twoDBlockItem: !0,
-           modelScale: 3,
-           customModelInfo: {
-             yOffset: -.5
-           }
+         "Glacial Lanternfish": {
+           displayName: {
+             translationKey: "item:glacialLanternfish"
+           },
+           type: "Item",
+           textureInfo: "glacial_lanternfish",
+           weight: 1,
+           heldItemScale: .5,
+           stackable: !0
```

#### 1398. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L10887-L10898` → after: `L7499-L7507`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7499) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7499-L7507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/100.js#L7499-L7507) · [Before (L10887-L10898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/100.js#L10887-L10898)

```diff
-         "Twirlina Cappucina Statue": {
-           ttb: 2e3,
-           harvestType: "rock",
-           model: "CustomModel",
-           itemTexture: "twirlina_cappucina",
-           blockModel: "twirlina_cappucina",
-           blockModelItem: !0,
-           twoDBlockItem: !0,
-           modelScale: 3,
-           customModelInfo: {
-             yOffset: -.5
-           }
+         "Glacial Silverfish": {
+           displayName: {
+             translationKey: "item:glacialSilverfish"
+           },
+           type: "Item",
+           textureInfo: "glacial_silverfish",
+           weight: 1,
+           heldItemScale: .5,
+           stackable: !0
```

#### 1399. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L10900-L10920` → after: `L7509-L7517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7509) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7509-L7517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/100.js#L7509-L7517) · [Before (L10900-L10920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/100.js#L10900-L10920)

```diff
-         "Weapon Lucky Block": {
-           displayName: {
-             translationKey: "item:weaponLuckyBlock"
-           },
-           ttb: 1200,
-           textureInfo: ["red_lucky_block", "weapon_lucky_block"],
-           texturePerSide: [1, 1, 0, 0, 0, 0],
-           harvestType: "rock"
-         },
-         "Boiling Pot": {
-           ttb: 2e3,
-           harvestType: "rock",
-           model: "CustomModel",
-           itemTexture: "boiling_pot",
-           blockModel: "boiling_pot",
-           blockModelItem: !0,
- ... (5 more removed lines; see GitHub link above)
+         "Heatwarp Flounder": {
+           displayName: {
+             translationKey: "item:heatwarpFlounder"
+           },
+           type: "Item",
+           textureInfo: "heatwarp_flounder",
+           weight: 1,
+           heldItemScale: 1,
+           stackable: !0
```

#### 1400. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L10922-L10933` → after: `L7519-L7527`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7519) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7519-L7527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/100.js#L7519-L7527) · [Before (L10922-L10933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/100.js#L10922-L10933)

```diff
-         "Chopping Board": {
-           ttb: 2e3,
-           harvestType: "rock",
-           model: "CustomModel",
-           itemTexture: "chopping_board",
-           blockModel: "chopping_board",
-           blockModelItem: !0,
-           twoDBlockItem: !0,
-           modelScale: 8,
-           customModelInfo: {
-             yOffset: -.5
-           }
+         Hatchetfish: {
+           displayName: {
+             translationKey: "item:hatchetfish"
+           },
+           type: "Item",
+           textureInfo: "hatchetfish",
+           weight: 1,
+           heldItemScale: .5,
+           stackable: !0
```

#### 1401. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L10935-L10946` → after: `L7529-L7537`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7529) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7529-L7537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/100.js#L7529-L7537) · [Before (L10935-L10946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/100.js#L10935-L10946)

```diff
-         "Frying Pan": {
-           ttb: 2e3,
-           harvestType: "rock",
-           model: "CustomModel",
-           itemTexture: "frying_pan",
-           blockModel: "frying_pan",
-           blockModelItem: !0,
-           twoDBlockItem: !0,
-           modelScale: 8,
-           customModelInfo: {
-             yOffset: -.5
-           }
+         "Ice Spined Notothenia": {
+           displayName: {
+             translationKey: "item:iceSpinedNotothenia"
+           },
+           type: "Item",
+           textureInfo: "ice_spined_notothenia",
+           weight: 1,
+           heldItemScale: 1,
+           stackable: !0
```

#### 1402. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L10948-L10959` → after: `L7539-L7547`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7539) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7539-L7547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/100.js#L7539-L7547) · [Before (L10948-L10959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/100.js#L10948-L10959)

```diff
-         "Hob Boiling": {
-           ttb: 2e3,
-           harvestType: "rock",
-           model: "CustomModel",
-           itemTexture: "hob_boiling",
-           blockModel: "hob_boiling",
-           blockModelItem: !0,
-           twoDBlockItem: !0,
-           modelScale: 8,
-           customModelInfo: {
-             yOffset: -.5
-           }
+         "Iceshelf Skate": {
+           displayName: {
+             translationKey: "item:iceshelfSkate"
+           },
+           type: "Item",
+           textureInfo: "iceshelf_skate",
+           weight: 1,
+           heldItemScale: 1.25,
+           stackable: !0
```

#### 1403. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L10961-L10972` → after: `L7549-L7557`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7549) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7549-L7557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/100.js#L7549-L7557) · [Before (L10961-L10972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/100.js#L10961-L10972)

```diff
-         "Hob Frying": {
-           ttb: 2e3,
-           harvestType: "rock",
-           model: "CustomModel",
-           itemTexture: "hob_frying",
-           blockModel: "hob_frying",
-           blockModelItem: !0,
-           twoDBlockItem: !0,
-           modelScale: 8,
-           customModelInfo: {
-             yOffset: -.5
-           }
+         "Icy Sculpin": {
+           displayName: {
+             translationKey: "item:icySculpin"
+           },
+           type: "Item",
+           textureInfo: "icy_sculpin",
+           weight: 1,
+           heldItemScale: .5,
+           stackable: !0
```

#### 1404. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L10974-L10985` → after: `L7559-L7567`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7559) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7559-L7567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/100.js#L7559-L7567) · [Before (L10974-L10985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/100.js#L10974-L10985)

```diff
-         "Kitchen Worktop": {
-           ttb: 2e3,
-           harvestType: "rock",
-           model: "CustomModel",
-           itemTexture: "kitchen_worktop",
-           blockModel: "kitchen_worktop",
-           blockModelItem: !0,
-           twoDBlockItem: !0,
-           modelScale: 8,
-           customModelInfo: {
-             yOffset: -.5
-           }
+         "Lavaflow Trout": {
+           displayName: {
+             translationKey: "item:lavaflowTrout"
+           },
+           type: "Item",
+           textureInfo: "lavaflow_trout",
+           weight: 1,
+           heldItemScale: 1,
+           stackable: !0
```

#### 1405. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L10987-L10998` → after: `L7569-L7577`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7569) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7569-L7577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/100.js#L7569-L7577) · [Before (L10987-L10998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/100.js#L10987-L10998)

```diff
-         "Slicing Board": {
-           ttb: 2e3,
-           harvestType: "rock",
-           model: "CustomModel",
-           itemTexture: "slicing_board",
-           blockModel: "slicing_board",
-           blockModelItem: !0,
-           twoDBlockItem: !0,
-           modelScale: 8,
-           customModelInfo: {
-             yOffset: -.5
-           }
+         "Lavawake Slopefish": {
+           displayName: {
+             translationKey: "item:lavawakeSlopefish"
+           },
+           type: "Item",
+           textureInfo: "lavawake_slopefish",
+           weight: 1,
+           heldItemScale: 1,
+           stackable: !0
```

#### 1406. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L11000` → after: `L7579`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7579) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/100.js#L7579) · [Before (L11000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/100.js#L11000)

```diff
-         ...(0, BV.Jb)("Wood Trophy", {
+         "Magma Sardinella": {
```

#### 1407. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L11002` → after: `L7581`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7581) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/100.js#L7581) · [Before (L11002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/100.js#L11002)

```diff
-             translationKey: "item:woodTrophy"
+             translationKey: "item:magmaSardinella"
```

#### 1408. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L11004-L11011` → after: `L7583-L7591`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7583) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7583-L7591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/100.js#L7583-L7591) · [Before (L11004-L11011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/100.js#L11004-L11011)

```diff
-           ttb: 2e3,
-           harvestType: "rock",
-           model: "rotatable",
-           itemTexture: "wood_trophy",
-           rootMetaDesc: "Wood Trophy|meta|rot1",
-           modelScale: 8,
-           customModelInfo: {
-             yOffset: -.5
+           type: "Item",
+           textureInfo: "magma_sardinella",
+           weight: 1,
+           heldItemScale: .5,
+           stackable: !0
+         },
+         "Magma Trout": {
+           displayName: {
+             translationKey: "item:magmaTrout"
```

#### 1409. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L11013-L11126` → after: `L7593-L7597`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7593) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7593-L7597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/100.js#L7593-L7597) · [Before (L11013-L11126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/100.js#L11013-L11126)

```diff
-           blockModel: "Wood Trophy"
-         }),
-         "INTERNAL_MESH_Wood Trophy": {
-           ttb: 2e3,
-           harvestType: "wood",
-           blockModel: "Wood Trophy",
-           blockModelItem: !0,
-           twoDBlockItem: !0,
-           modelScale: 1
-         },
-         ...(0, BV.Jb)("Stone Trophy", {
-           displayName: {
-             translationKey: "item:stoneTrophy"
-           },
-           ttb: 2e3,
-           harvestType: "rock",
- ... (98 more removed lines; see GitHub link above)
+           type: "Item",
+           textureInfo: "magma_trout",
+           weight: 1,
+           heldItemScale: 1,
+           stackable: !0
```

#### 1410. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L11128-L11138` → after: `L7599-L7607`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7599-L7607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/100.js#L7599-L7607) · [Before (L11128-L11138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/100.js#L11128-L11138)

```diff
-         "Blue Wave": {
-           ttb: 2e3,
-           harvestType: "rock",
-           model: "CustomModel",
-           blockModel: "wave_blue",
-           blockModelItem: !0,
-           twoDBlockItem: !0,
-           modelScale: 1,
-           customModelInfo: {
-             yOffset: -.5
-           }
+         "Marbled Moray Cod": {
+           displayName: {
+             translationKey: "item:marbledMorayCod"
+           },
+           type: "Item",
+           textureInfo: "marbled_moray_cod",
+           weight: 1,
+           heldItemScale: 1.25,
+           stackable: !0
```

#### 1411. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L11140-L11150` → after: `L7609-L7617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7609) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7609-L7617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/100.js#L7609-L7617) · [Before (L11140-L11150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/100.js#L11140-L11150)

```diff
-         "Brown Wave": {
-           ttb: 2e3,
-           harvestType: "rock",
-           model: "CustomModel",
-           blockModel: "wave_brown",
-           blockModelItem: !0,
-           twoDBlockItem: !0,
-           modelScale: 1,
-           customModelInfo: {
-             yOffset: -.5
-           }
+         "Molten Lotella Cod": {
+           displayName: {
+             translationKey: "item:moltenLotellaCod"
+           },
+           type: "Item",
+           textureInfo: "molten_lotella_cod",
+           weight: 1,
+           heldItemScale: 1,
+           stackable: !0
```

#### 1412. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L11152-L11162` → after: `L7619-L7627`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7619-L7627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/100.js#L7619-L7627) · [Before (L11152-L11162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/100.js#L11152-L11162)

```diff
-         "Cyan Wave": {
-           ttb: 2e3,
-           harvestType: "rock",
-           model: "CustomModel",
-           blockModel: "wave_cyan",
-           blockModelItem: !0,
-           twoDBlockItem: !0,
-           modelScale: 1,
-           customModelInfo: {
-             yOffset: -.5
-           }
+         "Northern Wolffish": {
+           displayName: {
+             translationKey: "item:northernWolffish"
+           },
+           type: "Item",
+           textureInfo: "northern_wolffish",
+           weight: 1,
+           heldItemScale: 1.25,
+           stackable: !0
```

#### 1413. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L11164-L11174` → after: `L7629-L7637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7629) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7629-L7637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/100.js#L7629-L7637) · [Before (L11164-L11174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/100.js#L11164-L11174)

```diff
-         "Green Wave": {
-           ttb: 2e3,
-           harvestType: "rock",
-           model: "CustomModel",
-           blockModel: "wave_green",
-           blockModelItem: !0,
-           twoDBlockItem: !0,
-           modelScale: 1,
-           customModelInfo: {
-             yOffset: -.5
-           }
+         "Paleice Rockcod": {
+           displayName: {
+             translationKey: "item:paleiceRockcod"
+           },
+           type: "Item",
+           textureInfo: "paleice_rockcod",
+           weight: 1,
+           heldItemScale: 1,
+           stackable: !0
```

#### 1414. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L11176-L11186` → after: `L7639-L7647`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7639-L7647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/100.js#L7639-L7647) · [Before (L11176-L11186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/100.js#L11176-L11186)

```diff
-         "Grey Wave": {
-           ttb: 2e3,
-           harvestType: "rock",
-           model: "CustomModel",
-           blockModel: "wave_grey",
-           blockModelItem: !0,
-           twoDBlockItem: !0,
-           modelScale: 1,
-           customModelInfo: {
-             yOffset: -.5
-           }
+         "Permafrost Halibut": {
+           displayName: {
+             translationKey: "item:permafrostHalibut"
+           },
+           type: "Item",
+           textureInfo: "permafrost_halibut",
+           weight: 1,
+           heldItemScale: 1.25,
+           stackable: !0
```

#### 1415. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L11188-L11258` → after: `L7649-L7657`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7649) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7649-L7657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/100.js#L7649-L7657) · [Before (L11188-L11258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/100.js#L11188-L11258)

```diff
-         "Light Blue Wave": {
-           ttb: 2e3,
-           harvestType: "rock",
-           model: "CustomModel",
-           blockModel: "wave_light_blue",
-           blockModelItem: !0,
-           twoDBlockItem: !0,
-           modelScale: 1,
-           customModelInfo: {
-             yOffset: -.5
-           }
-         },
-         "Light Grey Wave": {
-           ttb: 2e3,
-           harvestType: "rock",
-           model: "CustomModel",
- ... (55 more removed lines; see GitHub link above)
+         Pithead: {
+           displayName: {
+             translationKey: "item:pithead"
+           },
+           type: "Item",
+           textureInfo: "pithead",
+           weight: 1,
+           heldItemScale: 1,
+           stackable: !0
```

#### 1416. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L11260-L11270` → after: `L7659-L7667`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7659) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7659-L7667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/100.js#L7659-L7667) · [Before (L11260-L11270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/100.js#L11260-L11270)

```diff
-         "Purple Wave": {
-           ttb: 2e3,
-           harvestType: "rock",
-           model: "CustomModel",
-           blockModel: "wave_purple",
-           blockModelItem: !0,
-           twoDBlockItem: !0,
-           modelScale: 1,
-           customModelInfo: {
-             yOffset: -.5
-           }
+         "Polarflash Electron": {
+           displayName: {
+             translationKey: "item:polarflashElectron"
+           },
+           type: "Item",
+           textureInfo: "polarflash_electron",
+           weight: 1,
+           heldItemScale: .5,
+           stackable: !0
```

#### 1417. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L11272-L11282` → after: `L7669-L7677`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7669) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7669-L7677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/100.js#L7669-L7677) · [Before (L11272-L11282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/100.js#L11272-L11282)

```diff
-         "Red Wave": {
-           ttb: 2e3,
-           harvestType: "rock",
-           model: "CustomModel",
-           blockModel: "wave_red",
-           blockModelItem: !0,
-           twoDBlockItem: !0,
-           modelScale: 1,
-           customModelInfo: {
-             yOffset: -.5
-           }
+         "Pyroclast Eel": {
+           displayName: {
+             translationKey: "item:pyroclastEel"
+           },
+           type: "Item",
+           textureInfo: "pyroclast_eel",
+           weight: 1,
+           heldItemScale: 1.25,
+           stackable: !0
```

#### 1418. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L11284-L11294` → after: `L7679-L7687`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7679) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7679-L7687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/100.js#L7679-L7687) · [Before (L11284-L11294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/100.js#L11284-L11294)

```diff
-         "White Wave": {
-           ttb: 2e3,
-           harvestType: "rock",
-           model: "CustomModel",
-           blockModel: "wave_white",
-           blockModelItem: !0,
-           twoDBlockItem: !0,
-           modelScale: 1,
-           customModelInfo: {
-             yOffset: -.5
-           }
+         "Pyroscale Grouper": {
+           displayName: {
+             translationKey: "item:pyroscaleGrouper"
+           },
+           type: "Item",
+           textureInfo: "pyroscale_grouper",
+           weight: 1,
+           heldItemScale: 1.25,
+           stackable: !0
```

#### 1419. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L11296-L11306` → after: `L7689-L7697`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7689) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7689-L7697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/100.js#L7689-L7697) · [Before (L11296-L11306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/100.js#L11296-L11306)

```diff
-         "Yellow Wave": {
-           ttb: 2e3,
-           harvestType: "rock",
-           model: "CustomModel",
-           blockModel: "wave_yellow",
-           blockModelItem: !0,
-           twoDBlockItem: !0,
-           modelScale: 1,
-           customModelInfo: {
-             yOffset: -.5
-           }
+         "Red Pyreside": {
+           displayName: {
+             translationKey: "item:redPyreside"
+           },
+           type: "Item",
+           textureInfo: "red_pyreside",
+           weight: 1,
+           heldItemScale: 1,
+           stackable: !0
```

#### 1420. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L11308` → after: `L7699`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7699) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/100.js#L7699) · [Before (L11308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/100.js#L11308)

```diff
-         ...(0, BV.Jb)("White Directional Arrow", {
+         "Rimesnouted Lancetfish": {
```

#### 1421. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L11310-L11313` → after: `L7701`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7701) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/100.js#L7701) · [Before (L11310-L11313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/100.js#L11310-L11313)

```diff
-             translationKey: "item:directionalArrow",
-             params: {
-               colour: "$t(colour:white)"
-             }
+             translationKey: "item:rimesnoutedLancetfish"
```

#### 1422. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L11315-L11327` → after: `L7703-L7709`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7703) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7703-L7709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/100.js#L7703-L7709) · [Before (L11315-L11327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/100.js#L11315-L11327)

```diff
-           ttb: 400,
-           itemTexture: "white_directional_arrow",
-           model: "rotatable",
-           harvestType: "cuttable",
-           rootMetaDesc: "White Directional Arrow|meta|rot1",
-           solid: !1,
-           blockModel: "White Directional Arrow",
-           modelScale: 8,
-           customModelInfo: {
-             yOffset: -.5
-           }
-         }),
-         ...(0, BV.Jb)("Orange Directional Arrow", {
+           type: "Item",
+           textureInfo: "rimesnouted_lancetfish",
+           weight: 1,
+           heldItemScale: 1,
+           stackable: !0
+         },
+         "Scorched Sunfish": {
```

#### 1423. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L11329-L11332` → after: `L7711`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7711) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/100.js#L7711) · [Before (L11329-L11332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/100.js#L11329-L11332)

```diff
-             translationKey: "item:directionalArrow",
-             params: {
-               colour: "$t(colour:orange)"
-             }
+             translationKey: "item:scorchedSunfish"
```

#### 1424. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L11334-L11346` → after: `L7713-L7719`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7713) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7713-L7719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/100.js#L7713-L7719) · [Before (L11334-L11346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/100.js#L11334-L11346)

```diff
-           ttb: 400,
-           itemTexture: "orange_directional_arrow",
-           model: "rotatable",
-           harvestType: "cuttable",
-           rootMetaDesc: "Orange Directional Arrow|meta|rot1",
-           solid: !1,
-           blockModel: "Orange Directional Arrow",
-           modelScale: 8,
-           customModelInfo: {
-             yOffset: -.5
-           }
-         }),
-         ...(0, BV.Jb)("Magenta Directional Arrow", {
+           type: "Item",
+           textureInfo: "scorched_sunfish",
+           weight: 1,
+           heldItemScale: 1.25,
+           stackable: !0
+         },
+         "Scored Dace": {
```

#### 1425. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L11348-L11351` → after: `L7721`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7721) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/100.js#L7721) · [Before (L11348-L11351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/100.js#L11348-L11351)

```diff
-             translationKey: "item:directionalArrow",
-             params: {
-               colour: "$t(colour:magenta)"
-             }
+             translationKey: "item:scoredDace"
```

#### 1426. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L11353-L11365` → after: `L7723-L7729`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7723) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7723-L7729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/100.js#L7723-L7729) · [Before (L11353-L11365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/100.js#L11353-L11365)

```diff
-           ttb: 400,
-           itemTexture: "magenta_directional_arrow",
-           model: "rotatable",
-           harvestType: "cuttable",
-           rootMetaDesc: "Magenta Directional Arrow|meta|rot1",
-           solid: !1,
-           blockModel: "Magenta Directional Arrow",
-           modelScale: 8,
-           customModelInfo: {
-             yOffset: -.5
-           }
-         }),
-         ...(0, BV.Jb)("Light Blue Directional Arrow", {
+           type: "Item",
+           textureInfo: "scored_dace",
+           weight: 1,
+           heldItemScale: .5,
+           stackable: !0
+         },
+         "Silver Dragonfish": {
```

#### 1427. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L11367-L11370` → after: `L7731`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7731) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/100.js#L7731) · [Before (L11367-L11370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/100.js#L11367-L11370)

```diff
-             translationKey: "item:directionalArrow",
-             params: {
-               colour: "$t(colour:light_blue)"
-             }
+             translationKey: "item:silverDragonfish"
```

#### 1428. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L11372-L11384` → after: `L7733-L7739`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7733) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7733-L7739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/100.js#L7733-L7739) · [Before (L11372-L11384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/100.js#L11372-L11384)

```diff
-           ttb: 400,
-           itemTexture: "light_blue_directional_arrow",
-           model: "rotatable",
-           harvestType: "cuttable",
-           rootMetaDesc: "Light Blue Directional Arrow|meta|rot1",
-           solid: !1,
-           blockModel: "Light Blue Directional Arrow",
-           modelScale: 8,
-           customModelInfo: {
-             yOffset: -.5
-           }
-         }),
-         ...(0, BV.Jb)("Yellow Directional Arrow", {
+           type: "Item",
+           textureInfo: "silver_dragonfish",
+           weight: 1,
+           heldItemScale: 1,
+           stackable: !0
+         },
+         "Snow Haddock": {
```

#### 1429. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L11386-L11389` → after: `L7741`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7741) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/100.js#L7741) · [Before (L11386-L11389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/100.js#L11386-L11389)

```diff
-             translationKey: "item:directionalArrow",
-             params: {
-               colour: "$t(colour:yellow)"
-             }
+             translationKey: "item:snowHaddock"
```

#### 1430. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L11391-L11403` → after: `L7743-L7749`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7743) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7743-L7749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/100.js#L7743-L7749) · [Before (L11391-L11403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/100.js#L11391-L11403)

```diff
-           ttb: 400,
-           itemTexture: "yellow_directional_arrow",
-           model: "rotatable",
-           harvestType: "cuttable",
-           rootMetaDesc: "Yellow Directional Arrow|meta|rot1",
-           solid: !1,
-           blockModel: "Yellow Directional Arrow",
-           modelScale: 8,
-           customModelInfo: {
-             yOffset: -.5
-           }
-         }),
-         ...(0, BV.Jb)("Lime Directional Arrow", {
+           type: "Item",
+           textureInfo: "snow_haddock",
+           weight: 1,
+           heldItemScale: 1,
+           stackable: !0
+         },
+         "Volcanic Catfish": {
```

#### 1431. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L11405-L11408` → after: `L7751`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7751) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/100.js#L7751) · [Before (L11405-L11408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/100.js#L11405-L11408)

```diff
-             translationKey: "item:directionalArrow",
-             params: {
-               colour: "$t(colour:lime)"
-             }
+             translationKey: "item:volcanicCatfish"
```

#### 1432. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L11410-L11422` → after: `L7753-L7759`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7753) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7753-L7759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/100.js#L7753-L7759) · [Before (L11410-L11422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/100.js#L11410-L11422)

```diff
-           ttb: 400,
-           itemTexture: "lime_directional_arrow",
-           model: "rotatable",
-           harvestType: "cuttable",
-           rootMetaDesc: "Lime Directional Arrow|meta|rot1",
-           solid: !1,
-           blockModel: "Lime Directional Arrow",
-           modelScale: 8,
-           customModelInfo: {
-             yOffset: -.5
-           }
-         }),
-         ...(0, BV.Jb)("Pink Directional Arrow", {
+           type: "Item",
+           textureInfo: "volcanic_catfish",
+           weight: 1,
+           heldItemScale: 1,
+           stackable: !0
+         },
+         "Volcanic Semperi": {
```

#### 1433. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L11424-L11427` → after: `L7761-L7771`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7761) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7761-L7771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/100.js#L7761-L7771) · [Before (L11424-L11427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/100.js#L11424-L11427)

```diff
-             translationKey: "item:directionalArrow",
-             params: {
-               colour: "$t(colour:pink)"
-             }
+             translationKey: "item:volcanicSemperi"
+           },
+           type: "Item",
+           textureInfo: "volcanic_semperi",
+           weight: 1,
+           heldItemScale: 1,
+           stackable: !0
+         },
+         "Rusty Rod": {
+           description: {
+             translationKey: "item:rustyRodDescription"
```

#### 1434. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L11443-L11446` → after: `L7774-L7787`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7774) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7774-L7787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/100.js#L7774-L7787) · [Before (L11443-L11446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/100.js#L11443-L11446)

```diff
-             translationKey: "item:directionalArrow",
-             params: {
-               colour: "$t(colour:gray)"
-             }
+             translationKey: "item:rustyRod"
+           },
+           type: "Item",
+           fishingRodInfo: {
+             biteDelayMs: [7e3, 9e3]
+           },
+           textureInfo: "rusty_rod",
+           weight: 1,
+           heldItemScale: 1.25,
+           stackable: !1
+         },
+         "Lucky Rod": {
+           description: {
+             translationKey: "item:luckyRodDescription"
```

#### 1435. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L11462-L11465` → after: `L7790-L7803`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7790) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7790-L7803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/100.js#L7790-L7803) · [Before (L11462-L11465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/100.js#L11462-L11465)

```diff
-             translationKey: "item:directionalArrow",
-             params: {
-               colour: "$t(colour:light_gray)"
-             }
+             translationKey: "item:luckyRod"
+           },
+           type: "Item",
+           fishingRodInfo: {
+             biteDelayMs: [2e3, 4e3]
+           },
+           textureInfo: "lucky_rod",
+           weight: 1,
+           heldItemScale: 1.25,
+           stackable: !1
+         },
+         "Sturdy Rod": {
+           description: {
+             translationKey: "item:sturdyRodDescription"
```

#### 1436. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L11481-L11484` → after: `L7806`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7806) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/100.js#L7806) · [Before (L11481-L11484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/100.js#L11481-L11484)

```diff
-             translationKey: "item:directionalArrow",
-             params: {
-               colour: "$t(colour:cyan)"
-             }
+             translationKey: "item:sturdyRod"
```

#### 1437. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L11486-L11498` → after: `L7808-L7817`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7808) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7808-L7817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/100.js#L7808-L7817) · [Before (L11486-L11498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/100.js#L11486-L11498)

```diff
-           ttb: 400,
-           itemTexture: "cyan_directional_arrow",
-           model: "rotatable",
-           harvestType: "cuttable",
-           rootMetaDesc: "Cyan Directional Arrow|meta|rot1",
-           solid: !1,
-           blockModel: "Cyan Directional Arrow",
-           modelScale: 8,
-           customModelInfo: {
-             yOffset: -.5
-           }
-         }),
-         ...(0, BV.Jb)("Purple Directional Arrow", {
+           type: "Item",
+           fishingRodInfo: {
+             biteDelayMs: [5e3, 7e3]
+           },
+           textureInfo: "sturdy_rod",
+           weight: 1,
+           heldItemScale: 1.25,
+           stackable: !1
+         },
+         "Jungle Rod": {
```

#### 1438. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L11500-L11503` → after: `L7819`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7819) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/100.js#L7819) · [Before (L11500-L11503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/100.js#L11500-L11503)

```diff
-             translationKey: "item:directionalArrow",
-             params: {
-               colour: "$t(colour:purple)"
-             }
+             translationKey: "item:jungleRod"
```

#### 1439. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L11505-L11517` → after: `L7821-L7830`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7821) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7821-L7830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/100.js#L7821-L7830) · [Before (L11505-L11517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/100.js#L11505-L11517)

```diff
-           ttb: 400,
-           itemTexture: "purple_directional_arrow",
-           model: "rotatable",
-           harvestType: "cuttable",
-           rootMetaDesc: "Purple Directional Arrow|meta|rot1",
-           solid: !1,
-           blockModel: "Purple Directional Arrow",
-           modelScale: 8,
-           customModelInfo: {
-             yOffset: -.5
-           }
-         }),
-         ...(0, BV.Jb)("Blue Directional Arrow", {
+           type: "Item",
+           fishingRodInfo: {
+             biteDelayMs: [2e3, 4e3]
+           },
+           textureInfo: "jungle_rod",
+           weight: 1,
+           heldItemScale: 1.25,
+           stackable: !1
+         },
+         "Draugr Rod": {
```

#### 1440. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L11519-L11522` → after: `L7832`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7832) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/100.js#L7832) · [Before (L11519-L11522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/100.js#L11519-L11522)

```diff
-             translationKey: "item:directionalArrow",
-             params: {
-               colour: "$t(colour:blue)"
-             }
+             translationKey: "item:draugrRod"
```

#### 1441. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L11524-L11536` → after: `L7834-L7843`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7834) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7834-L7843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/100.js#L7834-L7843) · [Before (L11524-L11536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/100.js#L11524-L11536)

```diff
-           ttb: 400,
-           itemTexture: "blue_directional_arrow",
-           model: "rotatable",
-           harvestType: "cuttable",
-           rootMetaDesc: "Blue Directional Arrow|meta|rot1",
-           solid: !1,
-           blockModel: "Blue Directional Arrow",
-           modelScale: 8,
-           customModelInfo: {
-             yOffset: -.5
-           }
-         }),
-         ...(0, BV.Jb)("Brown Directional Arrow", {
+           type: "Item",
+           fishingRodInfo: {
+             biteDelayMs: [2e3, 4e3]
+           },
+           textureInfo: "draugr_rod",
+           weight: 1,
+           heldItemScale: 1.25,
+           stackable: !1
+         },
+         "Cursed Rod": {
```

#### 1442. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L11538-L11541` → after: `L7845`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7845) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/100.js#L7845) · [Before (L11538-L11541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/100.js#L11538-L11541)

```diff
-             translationKey: "item:directionalArrow",
-             params: {
-               colour: "$t(colour:brown)"
-             }
+             translationKey: "item:cursedRod"
```

#### 1443. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L11543-L11555` → after: `L7847-L7856`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7847) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7847-L7856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/100.js#L7847-L7856) · [Before (L11543-L11555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/100.js#L11543-L11555)

```diff
-           ttb: 400,
-           itemTexture: "brown_directional_arrow",
-           model: "rotatable",
-           harvestType: "cuttable",
-           rootMetaDesc: "Brown Directional Arrow|meta|rot1",
-           solid: !1,
-           blockModel: "Brown Directional Arrow",
-           modelScale: 8,
-           customModelInfo: {
-             yOffset: -.5
-           }
-         }),
-         ...(0, BV.Jb)("Green Directional Arrow", {
+           type: "Item",
+           fishingRodInfo: {
+             biteDelayMs: [2e3, 4e3]
+           },
+           textureInfo: "cursed_rod",
+           weight: 1,
+           heldItemScale: 1.25,
+           stackable: !1
+         },
+         "Tangle Resistant Rod": {
```

#### 1444. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L11557-L11560` → after: `L7858-L7871`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7858) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7858-L7871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/100.js#L7858-L7871) · [Before (L11557-L11560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/100.js#L11557-L11560)

```diff
-             translationKey: "item:directionalArrow",
-             params: {
-               colour: "$t(colour:green)"
-             }
+             translationKey: "item:tangleResistantRod"
+           },
+           type: "Item",
+           fishingRodInfo: {
+             biteDelayMs: [2e3, 4e3]
+           },
+           textureInfo: "tangle_resistant_rod",
+           weight: 1,
+           heldItemScale: 1.25,
+           stackable: !1
+         },
+         "Speed Rod": {
+           description: {
+             translationKey: "item:speedRodDescription"
```

#### 1445. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L11576-L11579` → after: `L7874`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7874) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/100.js#L7874) · [Before (L11576-L11579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/100.js#L11576-L11579)

```diff
-             translationKey: "item:directionalArrow",
-             params: {
-               colour: "$t(colour:red)"
-             }
+             translationKey: "item:speedRod"
```

#### 1446. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L11581-L11593` → after: `L7876-L7885`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7876) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7876-L7885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/100.js#L7876-L7885) · [Before (L11581-L11593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/100.js#L11581-L11593)

```diff
-           ttb: 400,
-           itemTexture: "red_directional_arrow",
-           model: "rotatable",
-           harvestType: "cuttable",
-           rootMetaDesc: "Red Directional Arrow|meta|rot1",
-           solid: !1,
-           blockModel: "Red Directional Arrow",
-           modelScale: 8,
-           customModelInfo: {
-             yOffset: -.5
-           }
-         }),
-         ...(0, BV.Jb)("Black Directional Arrow", {
+           type: "Item",
+           fishingRodInfo: {
+             biteDelayMs: [2e3, 4e3]
+           },
+           textureInfo: "speed_rod",
+           weight: 1,
+           heldItemScale: 1.25,
+           stackable: !1
+         },
+         "Carbon Rod": {
```

#### 1447. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L11595-L11598` → after: `L7887`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7887) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/100.js#L7887) · [Before (L11595-L11598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/100.js#L11595-L11598)

```diff
-             translationKey: "item:directionalArrow",
-             params: {
-               colour: "$t(colour:black)"
-             }
+             translationKey: "item:carbonRod"
```

#### 1448. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L11600-L11660` → after: `L7889-L7896`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7889) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7889-L7896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/100.js#L7889-L7896) · [Before (L11600-L11660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/100.js#L11600-L11660)

```diff
-           ttb: 400,
-           itemTexture: "black_directional_arrow",
-           model: "rotatable",
-           harvestType: "cuttable",
-           rootMetaDesc: "Black Directional Arrow|meta|rot1",
-           solid: !1,
-           blockModel: "Black Directional Arrow",
-           modelScale: 8,
-           customModelInfo: {
-             yOffset: -.5
-           }
-         }),
-         Bin: {
-           ttb: 2e3,
-           harvestType: "rock",
-           model: "CustomModel",
- ... (45 more removed lines; see GitHub link above)
+           type: "Item",
+           fishingRodInfo: {
+             biteDelayMs: [2e3, 4e3]
+           },
+           textureInfo: "carbon_rod",
+           weight: 1,
+           heldItemScale: 1.25,
+           stackable: !1
```

#### 1449. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L11662-L11673` → after: `L7898-L7909`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7898) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7898-L7909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/100.js#L7898-L7909) · [Before (L11662-L11673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/100.js#L11662-L11673)

```diff
-         "John Beef Statue": {
-           ttb: 2e3,
-           harvestType: "rock",
-           model: "CustomModel",
-           itemTexture: "john_beef",
-           blockModel: "john_beef",
-           blockModelItem: !0,
-           twoDBlockItem: !0,
-           modelScale: 3,
-           customModelInfo: {
-             yOffset: -.5
-           }
+         "Deep Sea Rod": {
+           displayName: {
+             translationKey: "item:deepSeaRod"
+           },
+           type: "Item",
+           fishingRodInfo: {
+             biteDelayMs: [2e3, 4e3]
+           },
+           textureInfo: "deep_sea_rod",
+           weight: 1,
+           heldItemScale: 1.25,
+           stackable: !1
```

#### 1450. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L11675-L11686` → after: `L7911-L7922`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7911) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7911-L7922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/100.js#L7911-L7922) · [Before (L11675-L11686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/100.js#L11675-L11686)

```diff
-         "67 Statue": {
-           ttb: 2e3,
-           harvestType: "rock",
-           model: "CustomModel",
-           itemTexture: "67",
-           blockModel: "67",
-           blockModelItem: !0,
-           twoDBlockItem: !0,
-           modelScale: 3,
-           customModelInfo: {
-             yOffset: -.5
-           }
+         "Master Rod": {
+           displayName: {
+             translationKey: "item:masterRod"
+           },
+           type: "Item",
+           fishingRodInfo: {
+             biteDelayMs: [2e3, 4e3]
+           },
+           textureInfo: "master_rod",
+           weight: 1,
+           heldItemScale: 1.25,
+           stackable: !1
```

#### 1451. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L11688-L11699` → after: `L7924-L7935`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7924) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7924-L7935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/100.js#L7924-L7935) · [Before (L11688-L11699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/100.js#L11688-L11699)

```diff
-         "Coloured Wheel": {
-           ttb: 2e3,
-           harvestType: "rock",
-           model: "CustomModel",
-           itemTexture: "wheel",
-           blockModel: "wheel",
-           blockModelItem: !0,
-           twoDBlockItem: !0,
-           modelScale: 4,
-           customModelInfo: {
-             yOffset: 0
-           }
+         "Obsidian Rod": {
+           displayName: {
+             translationKey: "item:obsidianRod"
+           },
+           type: "Item",
+           fishingRodInfo: {
+             biteDelayMs: [2e3, 4e3]
+           },
+           textureInfo: "obsidian_rod",
+           weight: 1,
+           heldItemScale: 1.25,
+           stackable: !1
```

#### 1452. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L11701-L11910` → after: `L7937`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7937) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/100.js#L7937) · [Before (L11701-L11910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/100.js#L11701-L11910)

```diff
-         UFO: {
-           ttb: 2e3,
-           harvestType: "rock",
-           model: "CustomModel",
-           blockModel: "ufo",
-           blockModelItem: !0,
-           twoDBlockItem: !0,
-           modelScale: 1
-         },
-         ...(0, BV.pb)("Torch", {
-           ttb: 300,
-           harvestType: "cuttable",
-           itemTexture: "torch",
-           solid: !1,
-           model: "CustomModel",
-           modelScale: 8,
- ... (194 more removed lines; see GitHub link above)
+         "Molten Magma Rod": {
```

#### 1453. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L11912` → after: `L7939`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7939) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/100.js#L7939) · [Before (L11912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/100.js#L11912)

```diff
-             translationKey: "item:overgrownGrassBlock"
+             translationKey: "item:moltenMagmaRod"
```

#### 1454. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L11914-L11920` → after: `L7941-L7948`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7941) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7941-L7948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/100.js#L7941-L7948) · [Before (L11914-L11920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/100.js#L11914-L11920)

```diff
-           ttb: 720,
-           textureInfo: "grass_top",
-           harvestType: "granule",
-           soundType: {
-             break: "grass",
-             place: "grass"
-           }
+           type: "Item",
+           fishingRodInfo: {
+             biteDelayMs: [2e3, 4e3]
+           },
+           textureInfo: "molten_magma_rod",
+           weight: 1,
+           heldItemScale: 1.25,
+           stackable: !1
```

#### 1455. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L11922` → after: `L7950`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7950) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/100.js#L7950) · [Before (L11922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/100.js#L11922)

```diff
-         "Overgrown Pine Grass Block": {
+         "Frost Rod": {
```

#### 1456. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L11924` → after: `L7952`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7952) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/100.js#L7952) · [Before (L11924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/100.js#L11924)

```diff
-             translationKey: "item:overgrownPineGrassBlock"
+             translationKey: "item:frostRod"
```

#### 1457. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L11926-L11932` → after: `L7954-L7961`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7954) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7954-L7961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/100.js#L7954-L7961) · [Before (L11926-L11932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/100.js#L11926-L11932)

```diff
-           ttb: 720,
-           textureInfo: "pine_grass_block",
-           harvestType: "granule",
-           soundType: {
-             break: "grass",
-             place: "grass"
-           }
+           type: "Item",
+           fishingRodInfo: {
+             biteDelayMs: [2e3, 4e3]
+           },
+           textureInfo: "frost_rod",
+           weight: 1,
+           heldItemScale: 1.25,
+           stackable: !1
```

#### 1458. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L11934` → after: `L7963`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7963) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/100.js#L7963) · [Before (L11934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/100.js#L11934)

```diff
-         "Overgrown Jungle Grass Block": {
+         "Black Ice Rod": {
```

#### 1459. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L11936` → after: `L7965`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7965) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/100.js#L7965) · [Before (L11936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/100.js#L11936)

```diff
-             translationKey: "item:overgrownJungleGrassBlock"
+             translationKey: "item:blackIceRod"
```

#### 1460. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L11938-L11944` → after: `L7967-L7974`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7967) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7967-L7974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/100.js#L7967-L7974) · [Before (L11938-L11944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/100.js#L11938-L11944)

```diff
-           ttb: 720,
-           textureInfo: "jungle_grass_block",
-           harvestType: "granule",
-           soundType: {
-             break: "grass",
-             place: "grass"
-           }
+           type: "Item",
+           fishingRodInfo: {
+             biteDelayMs: [2e3, 4e3]
+           },
+           textureInfo: "black_ice_rod",
+           weight: 1,
+           heldItemScale: 1.25,
+           stackable: !1
```

#### 1461. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L11946-L11951` → after: `L7976-L7978`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7976) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7976-L7978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/100.js#L7976-L7978) · [Before (L11946-L11951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/100.js#L11946-L11951)

```diff
-         "Smoke Block": {
-           displayName: "Smoke Block",
-           ttb: 100,
-           textureInfo: {
-             animTextures: ["smoke0", "smoke1", "smoke2", "smoke3"],
-             animationInterval: 400
+         "Mythic Rod": {
+           displayName: {
+             translationKey: "item:mythicRod"
```

#### 1462. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L11953-L11956` → after: `L7980-L7987`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7980) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7980-L7987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/100.js#L7980-L7987) · [Before (L11953-L11956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/100.js#L11953-L11956)

```diff
-           transTex: !0,
-           solid: !1,
-           drops: null,
-           harvestType: "cuttable"
+           type: "Item",
+           fishingRodInfo: {
+             biteDelayMs: [2e3, 4e3]
+           },
+           textureInfo: "mythic_rod",
+           weight: 1,
+           heldItemScale: 1.25,
+           stackable: !1
```

#### 1463. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L11958` → after: `L7989`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7989) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/100.js#L7989) · [Before (L11958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/100.js#L11958)

```diff
-         ...(0, BV.vb)("Pipe", "pipe", {
+         Acorn: {
```

#### 1464. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L11960` → after: `L7991`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7991) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/100.js#L7991) · [Before (L11960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/100.js#L11960)

```diff
-             translationKey: "item:pipe"
+             translationKey: "item:acorn"
```

#### 1465. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L11963` → after: `L7999`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7999) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/100.js#L7999) · [Before (L11963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/100.js#L11963)

```diff
-             translationKey: "item:pipeDescription"
+             translationKey: "item:acornDescription"
```

#### 1466. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L11965-L11977` → after: `L8001-L8008`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R8001) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L8001-L8008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/100.js#L8001-L8008) · [Before (L11965-L11977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/100.js#L11965-L11977)

```diff
-           ttb: 600,
-           itemTexture: "pipe",
-           model: "CustomModel",
-           harvestType: "rock",
-           solid: !1,
-           blockModelItem: !0,
-           modelScale: 8,
-           heldItemScale: 6,
-           particlesIgnoreBlack: !0,
-           rootMetaDesc: "Pipe|meta|conn|none"
-         }),
-         ...(0, BV.y)(),
-         "Auto Crafter": {
+           chargeStages: 1,
+           eatable: !0,
+           chargeSound: "eat1",
+           chargeTime: 500,
+           eatHealAmt: 3,
+           rootMetaDesc: "Acorn|meta|charging1"
+         },
+         "Acorn Jelly": {
```

#### 1467. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L11979` → after: `L8010`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R8010) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L8010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/100.js#L8010) · [Before (L11979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/100.js#L11979)

```diff
-             translationKey: "item:autoCrafter"
+             translationKey: "item:acornJelly"
```

#### 1468. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L11982` → after: `L8018`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R8018) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L8018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/100.js#L8018) · [Before (L11982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/100.js#L11982)

```diff
-             translationKey: "item:autoCrafterDescription"
+             translationKey: "item:acornJellyDescription"
```

#### 1469. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L11984-L11989` → after: `L8020-L8024`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R8020) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L8020-L8024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/100.js#L8020-L8024) · [Before (L11984-L11989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/100.js#L11984-L11989)

```diff
-           ttb: 3600,
-           textureInfo: ["autocrafter_side", "crafting_table_top", "autocrafter_bottom"],
-           texturePerSide: [0, 0, 1, 2, 0, 0],
-           harvestType: "rock",
-           particlesIgnoreBlack: !0,
-           altActionable: !0
+           chargeStages: 1,
+           eatable: !0,
+           chargeSound: "eat1",
+           chargeTime: 750,
+           rootMetaDesc: "Acorn Jelly|meta|charging1"
```

#### 1470. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L11991-L11992` → after: `L8026`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R8026) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L8026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/100.js#L8026) · [Before (L11991-L11992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/100.js#L11991-L11992)

```diff
-         ...(0, BV.Hb)(),
-         ...(0, BV.vb)("Extractor Pipe", "extractor_pipe", {
+         "Cow's Milk": {
```

#### 1471. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L11994` → after: `L8028`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R8028) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L8028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/100.js#L8028) · [Before (L11994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/100.js#L11994)

```diff
-             translationKey: "item:extractorPipe"
+             translationKey: "item:cowsMilk"
```

#### 1472. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L11997` → after: `L8036`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R8036) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L8036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/100.js#L8036) · [Before (L11997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/100.js#L11997)

```diff
-             translationKey: "item:extractorPipeDescription"
+             translationKey: "item:cowsMilkDescription"
```

#### 1473. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L11999-L12010` → after: `L8038-L8045`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R8038) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L8038-L8045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/100.js#L8038-L8045) · [Before (L11999-L12010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/100.js#L11999-L12010)

```diff
-           ttb: 600,
-           itemTexture: "extractor_pipe",
-           model: "CustomModel",
-           harvestType: "rock",
-           solid: !1,
-           modelScale: 8,
-           heldItemScale: 6,
-           blockModelItem: !0,
-           particlesIgnoreBlack: !0,
-           rootMetaDesc: "Extractor Pipe|meta|conn|none"
-         }),
-         "Splitter Pipe": {
+           chargeStages: 1,
+           eatable: !0,
+           chargeSound: "drink",
+           chargeTime: 500,
+           eatHealAmt: 3,
+           rootMetaDesc: "Cow's Milk|meta|charging1"
+         },
+         Cheese: {
```

#### 1474. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L12012` → after: `L8047`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R8047) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L8047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/100.js#L8047) · [Before (L12012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/100.js#L12012)

```diff
-             translationKey: "item:splitterPipe"
+             translationKey: "item:cheese"
```

#### 1475. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L12015` → after: `L8055`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R8055) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L8055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/100.js#L8055) · [Before (L12015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/100.js#L12015)

```diff
-             translationKey: "item:splitterPipeDescription"
+             translationKey: "item:cheeseDescription"
```

#### 1476. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L12017-L12026` → after: `L8057-L8061`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R8057) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L8057-L8061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/100.js#L8057-L8061) · [Before (L12017-L12026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/100.js#L12017-L12026)

```diff
-           ttb: 600,
-           itemTexture: "splitter_pipe",
-           model: "CustomModel",
-           blockModel: "splitter_pipe",
-           blockModelItem: !0,
-           harvestType: "rock",
-           solid: !1,
-           modelScale: 8,
-           heldItemScale: 6,
-           particlesIgnoreBlack: !0
+           chargeStages: 1,
+           eatable: !0,
+           chargeSound: "eat1",
+           chargeTime: 750,
+           rootMetaDesc: "Cheese|meta|charging1"
```

#### 1477. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L12028-L12029` → after: `L8063`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R8063) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L8063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/100.js#L8063) · [Before (L12028-L12029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/100.js#L12028-L12029)

```diff
-         ...(0, BV.Vb)(),
-         ...(0, BV.vb)("Wire", "wire", {
+         "Caught Fish": {
```

#### 1478. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L12031` → after: `L8065`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R8065) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L8065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/100.js#L8065) · [Before (L12031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/100.js#L12031)

```diff
-             translationKey: "item:wire"
+             translationKey: "item:caughtFish"
```

#### 1479. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L12034` → after: `L8073`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R8073) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L8073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/100.js#L8073) · [Before (L12034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/100.js#L12034)

```diff
-             translationKey: "item:wireDescription"
+             translationKey: "item:caughtFishDescription"
```

#### 1480. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L12036-L12047` → after: `L8075-L8082`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R8075) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L8075-L8082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/100.js#L8075-L8082) · [Before (L12036-L12047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/100.js#L12036-L12047)

```diff
-           ttb: 400,
-           itemTexture: "wire",
-           model: "CustomModel",
-           harvestType: "rock",
-           solid: !1,
-           modelScale: 8,
-           heldItemScale: 6,
-           blockModelItem: !0,
-           particlesIgnoreBlack: !0,
-           rootMetaDesc: "Wire|meta|conn|none"
-         }),
-         ...(0, BV.ab)("Filter Pipe", "filter_pipe", "pz", {
+           chargeStages: 1,
+           eatable: !0,
+           chargeSound: "eat1",
+           chargeTime: 500,
+           eatHealAmt: 3,
+           rootMetaDesc: "Caught Fish|meta|charging1"
+         },
+         "Fish Fillet": {
```

#### 1481. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L12049` → after: `L8084`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R8084) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L8084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/100.js#L8084) · [Before (L12049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/100.js#L12049)

```diff
-             translationKey: "item:filterPipe"
+             translationKey: "item:fishFillet"
```

#### 1482. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L12052` → after: `L8092`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R8092) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L8092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/100.js#L8092) · [Before (L12052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/100.js#L12052)

```diff
-             translationKey: "item:filterPipeDescription"
+             translationKey: "item:fishFilletDescription"
```

#### 1483. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L12054-L12066` → after: `L8094-L8100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R8094) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L8094-L8100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/100.js#L8094-L8100) · [Before (L12054-L12066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/100.js#L12054-L12066)

```diff
-           ttb: 600,
-           itemTexture: "filter_pipe",
-           model: "CustomModel",
-           harvestType: "rock",
-           solid: !1,
-           modelScale: 8,
-           heldItemScale: 6,
-           blockModelItem: !0,
-           particlesIgnoreBlack: !0,
-           altActionable: !0,
-           rootMetaDesc: "Filter Pipe|meta|input|none"
-         }),
-         ...(0, BV.hb)("Merger Pipe", "merger_pipe", "pz", {
+           chargeStages: 1,
+           eatable: !0,
+           chargeSound: "eat1",
+           chargeTime: 750,
+           rootMetaDesc: "Fish Fillet|meta|charging1"
+         },
+         "Meaty Bone": {
```

#### 1484. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L12068` → after: `L8102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R8102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L8102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/100.js#L8102) · [Before (L12068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/100.js#L12068)

```diff
-             translationKey: "item:mergerPipe"
+             translationKey: "item:meatyBone"
```

#### 1485. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L12071` → after: `L8110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R8110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L8110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/100.js#L8110) · [Before (L12071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/100.js#L12071)

```diff
-             translationKey: "item:mergerPipeDescription"
+             translationKey: "item:meatyBoneDescription"
```

#### 1486. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L12073-L12085` → after: `L8112-L8119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R8112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L8112-L8119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/100.js#L8112-L8119) · [Before (L12073-L12085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/100.js#L12073-L12085)

```diff
-           ttb: 600,
-           itemTexture: "merger_pipe",
-           model: "CustomModel",
-           harvestType: "rock",
-           solid: !1,
-           modelScale: 8,
-           heldItemScale: 6,
-           blockModelItem: !0,
-           particlesIgnoreBlack: !0,
-           altActionable: !0,
-           rootMetaDesc: "Merger Pipe|meta|output|none"
-         }),
-         "Auto Harvester": {
+           chargeStages: 1,
+           eatable: !0,
+           chargeSound: "eat1",
+           chargeTime: 500,
+           eatHealAmt: 3,
+           rootMetaDesc: "Meaty Bone|meta|charging1"
+         },
+         "Blinding Pebble": {
```

#### 1487. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L12087` → after: `L8121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R8121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L8121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/100.js#L8121) · [Before (L12087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/100.js#L12087)

```diff
-             translationKey: "item:autoHarvester"
+             translationKey: "item:blindingPebble"
```

#### 1488. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L12090` → after: `L8129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R8129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L8129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/100.js#L8129) · [Before (L12090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/100.js#L12090)

```diff
-             translationKey: "item:autoHarvesterDescription"
+             translationKey: "item:blindingPebbleDescription"
```

#### 1489. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L12092-L12097` → after: `L8131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R8131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L8131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/100.js#L8131) · [Before (L12092-L12097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/100.js#L12092-L12097)

```diff
-           ttb: 3600,
-           textureInfo: ["harvester_side0", "harvester_side1", "harvester_top", "harvester_bottom"],
-           texturePerSide: [0, 1, 2, 3, 0, 1],
-           harvestType: "rock",
-           particlesIgnoreBlack: !0,
-           altActionable: !0
+           secondaryDamage: 15
```

#### 1490. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L12099-L12100` → after: `L8133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R8133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L8133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/100.js#L8133) · [Before (L12099-L12100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/100.js#L12099-L12100)

```diff
-         ...(0, BV.lb)("Stalker"),
-         "Lunite Ore": {
+         "Sheep's Milk": {
```

#### 1491. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L12102` → after: `L8135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R8135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L8135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/100.js#L8135) · [Before (L12102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/100.js#L12102)

```diff
-             translationKey: "item:luniteOre"
+             translationKey: "item:sheepsMilk"
```

#### 1492. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L12104-L12111` → after: `L8137-L8143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R8137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L8137-L8143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/100.js#L8137-L8143) · [Before (L12104-L12111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/100.js#L12104-L12111)

```diff
-           ttb: 5e3,
-           textureInfo: "lunite_ore",
-           harvestType: "rock",
-           harvestLevel: 3,
-           drops: "Lunite",
-           specialToolDrop: {
-             tool: "Moonstone Pickaxe",
-             drops: "Lunite Ore"
+           type: "Chargeable",
+           textureInfo: "sheeps_milk",
+           weight: 1,
+           heldItemScale: 1,
+           stackable: !0,
+           description: {
+             translationKey: "item:sheepsMilkDescription"
```

#### 1493. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L12113-L12114` → after: `L8145-L8154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R8145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L8145-L8154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/100.js#L8145-L8154) · [Before (L12113-L12114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/100.js#L12113-L12114)

```diff
-           specialToolBonusDrops: {
-             "Golem Pickaxe": TV.p
+           chargeStages: 1,
+           eatable: !0,
+           chargeSound: "drink",
+           chargeTime: 500,
+           eatHealAmt: 3,
+           rootMetaDesc: "Sheep's Milk|meta|charging1"
+         },
+         "Yoghurt Pot": {
+           displayName: {
+             translationKey: "item:yoghurtPot"
```

#### 1494. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L12117` → after: `L8162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R8162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L8162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/100.js#L8162) · [Before (L12117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/100.js#L12117)

```diff
-             translationKey: "item:luniteOreDescription"
+             translationKey: "item:yoghurtPotDescription"
```

#### 1495. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L12119-L12120` → after: `L8164-L8168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R8164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L8164-L8168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/100.js#L8164-L8168) · [Before (L12119-L12120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/100.js#L12119-L12120)

```diff
-           onMinedAura: 40,
-           fC: [10, 3, 12]
+           chargeStages: 1,
+           eatable: !0,
+           chargeSound: "eat1",
+           chargeTime: 750,
+           rootMetaDesc: "Yoghurt Pot|meta|charging1"
```

#### 1496. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L12122` → after: `L8170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R8170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L8170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/100.js#L8170) · [Before (L12122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/100.js#L12122)

```diff
-         "Block of Lunite": {
+         Truffle: {
```

#### 1497. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L12124` → after: `L8172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R8172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L8172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/100.js#L8172) · [Before (L12124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/100.js#L12124)

```diff
-             translationKey: "item:blockOfLunite"
+             translationKey: "item:truffle"
```

#### 1498. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L12127` → after: `L8180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R8180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L8180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/100.js#L8180) · [Before (L12127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/100.js#L12127)

```diff
-             translationKey: "item:blockOfLuniteDescription"
+             translationKey: "item:truffleDescription"
```

#### 1499. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L12129-L12131` → after: `L8182-L8187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R8182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L8182-L8187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/100.js#L8182-L8187) · [Before (L12129-L12131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/100.js#L12129-L12131)

```diff
-           ttb: 6750,
-           textureInfo: "lunite_block",
-           harvestType: "rock"
+           chargeStages: 1,
+           eatable: !0,
+           chargeSound: "eat1",
+           chargeTime: 500,
+           eatHealAmt: 3,
+           rootMetaDesc: "Truffle|meta|charging1"
```

#### 1500. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L12133-L12134` → after: `L8189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R8189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L8189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/100.js#L8189) · [Before (L12133-L12134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/100.js#L12133-L12134)

```diff
-         ...(0, BV.cb)(),
-         "Lunite Auto Crafter": {
+         "Truffle Oil": {
```

#### 1501. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L12136` → after: `L8191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R8191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L8191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/100.js#L8191) · [Before (L12136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/100.js#L12136)

```diff
-             translationKey: "item:luniteAutoCrafter"
+             translationKey: "item:truffleOil"
```

#### 1502. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L12139` → after: `L8199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R8199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L8199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/100.js#L8199) · [Before (L12139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/100.js#L12139)

```diff
-             translationKey: "item:luniteAutoCrafterDescription"
+             translationKey: "item:truffleOilDescription"
```

#### 1503. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L12141-L12146` → after: `L8201-L8205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R8201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L8201-L8205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/100.js#L8201-L8205) · [Before (L12141-L12146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/100.js#L12141-L12146)

```diff
-           ttb: 3600,
-           textureInfo: ["autocrafter_lunite_side", "crafting_table_top", "autocrafter_lunite_bottom"],
-           texturePerSide: [0, 0, 1, 2, 0, 0],
-           harvestType: "rock",
-           particlesIgnoreBlack: !0,
-           altActionable: !0
+           chargeStages: 1,
+           eatable: !0,
+           chargeSound: "drink",
+           chargeTime: 750,
+           rootMetaDesc: "Truffle Oil|meta|charging1"
```

#### 1504. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L12148` → after: `L8207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R8207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L8207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/100.js#L8207) · [Before (L12148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/100.js#L12148)

```diff
-         "Lunite Auto Harvester": {
+         Oats: {
```

#### 1505. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L12150` → after: `L8209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R8209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L8209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/100.js#L8209) · [Before (L12150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/100.js#L12150)

```diff
-             translationKey: "item:luniteAutoHarvester"
+             translationKey: "item:oats"
```

#### 1506. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L12153` → after: `L8217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R8217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L8217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/100.js#L8217) · [Before (L12153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/100.js#L12153)

```diff
-             translationKey: "item:luniteAutoHarvesterDescription"
+             translationKey: "item:oatsDescription"
```

#### 1507. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L12155-L12160` → after: `L8219-L8224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R8219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L8219-L8224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/100.js#L8219-L8224) · [Before (L12155-L12160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/100.js#L12155-L12160)

```diff
-           ttb: 3600,
-           textureInfo: ["harvester_lunite_side_0", "harvester_lunite_side_1", "harvester_lunite_top", "harvester_lunite_bottom"],
-           texturePerSide: [0, 1, 2, 3, 0, 1],
-           harvestType: "rock",
-           particlesIgnoreBlack: !0,
-           altActionable: !0
+           chargeStages: 1,
+           eatable: !0,
+           chargeSound: "eat1",
+           chargeTime: 500,
+           eatHealAmt: 3,
+           rootMetaDesc: "Oats|meta|charging1"
```

#### 1508. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L12162` → after: `L8226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R8226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L8226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/100.js#L8226) · [Before (L12162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/100.js#L12162)

```diff
-         "Bowling Alley Floor": {
+         Porridge: {
```

#### 1509. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L12164` → after: `L8228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R8228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L8228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/100.js#L8228) · [Before (L12164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/100.js#L12164)

```diff
-             translationKey: "item:bowlingAlleyFloor"
+             translationKey: "item:porridge"
```

#### 1510. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L12166-L12177` → after: `L8230-L8242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R8230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L8230-L8242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/100.js#L8230-L8242) · [Before (L12166-L12177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/100.js#L12166-L12177)

```diff
-           ttb: 960,
-           textureInfo: "bowling_alley_floor",
-           harvestType: "cuttable",
-           soundType: {
-             break: "cloth",
-             place: "cloth"
-           }
-         },
-         ...(0, BV.lb)("Crone"),
-         ...(0, BV.lb)("Slime"),
-         "Slime Trail|meta|rot1|Decaying": {
-           ...uV
+           type: "Chargeable",
+           textureInfo: "porridge",
+           weight: 1,
+           heldItemScale: 1,
+           stackable: !0,
+           description: {
+             translationKey: "item:porridgeDescription"
+           },
+           chargeStages: 1,
+           eatable: !0,
+           chargeSound: "eat1",
+           chargeTime: 750,
+           rootMetaDesc: "Porridge|meta|charging1"
```

#### 1511. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L12179-L12180` → after: `L8244-L8261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R8244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L8244-L8261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/100.js#L8244-L8261) · [Before (L12179-L12180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/100.js#L12179-L12180)

```diff
-         "Slime Trail|meta|rot2|Decaying": {
-           ...uV
+         Dates: {
+           displayName: {
+             translationKey: "item:dates"
+           },
+           type: "Chargeable",
+           textureInfo: "dates",
+           weight: 1,
+           heldItemScale: 1,
+           stackable: !0,
+           description: {
+             translationKey: "item:datesDescription"
+           },
+           chargeStages: 1,
+           eatable: !0,
+           chargeSound: "eat1",
+           chargeTime: 500,
+ ... (2 more added lines; see GitHub link above)
```

#### 1512. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L12182-L12183` → after: `L8263-L8279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R8263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L8263-L8279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/100.js#L8263-L8279) · [Before (L12182-L12183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/100.js#L12182-L12183)

```diff
-         "Slime Trail|meta|rot3|Decaying": {
-           ...uV
+         "Date Pudding": {
+           displayName: {
+             translationKey: "item:datePudding"
+           },
+           type: "Chargeable",
+           textureInfo: "date_pudding",
+           weight: 1,
+           heldItemScale: 1,
+           stackable: !0,
+           description: {
+             translationKey: "item:datePuddingDescription"
+           },
+           chargeStages: 1,
+           eatable: !0,
+           chargeSound: "eat1",
+           chargeTime: 750,
+ ... (1 more added lines; see GitHub link above)
```

#### 1513. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L12185-L12186` → after: `L8281-L8293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R8281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L8281-L8293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/100.js#L8281-L8293) · [Before (L12185-L12186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/100.js#L12185-L12186)

```diff
-         "Slime Trail|meta|rot4|Decaying": {
-           ...uV
+         Poop: {
+           displayName: {
+             translationKey: "item:poop"
+           },
+           type: "Item",
+           textureInfo: "poop",
+           weight: 1,
+           heldItemScale: 1,
+           stackable: !0,
+           description: {
+             translationKey: "item:poopDescription"
+           },
+           secondaryDamage: 1
```

#### 1514. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L12188-L12192` → after: `L8295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R8295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L8295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/100.js#L8295) · [Before (L12188-L12192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/100.js#L12188-L12192)

```diff
-         ...(0, BV.lb)("Iron Guardian"),
-         ...(0, BV.lb)("Gold Guardian"),
-         ...(0, BV.lb)("Diamond Guardian"),
-         ...(0, BV.lb)("Moonstone Guardian"),
-         "Dry Grass Block": {
+         Fertiliser: {
```

#### 1515. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L12194` → after: `L8297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R8297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L8297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/100.js#L8297) · [Before (L12194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/100.js#L12194)

```diff
-             translationKey: "item:dryGrassBlock"
+             translationKey: "item:fertiliser"
```

#### 1516. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L12196-L12202` → after: `L8299-L8305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R8299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L8299-L8305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/100.js#L8299-L8305) · [Before (L12196-L12202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/100.js#L12196-L12202)

```diff
-           ttb: 720,
-           textureInfo: ["dry_grass_block_side", "dry_grass_block", "dirt"],
-           texturePerSide: [0, 0, 1, 2, 0, 0],
-           harvestType: "granule",
-           soundType: {
-             break: "grass",
-             place: "grass"
+           type: "Item",
+           textureInfo: "fertiliser",
+           weight: 1,
+           heldItemScale: 1,
+           stackable: !0,
+           description: {
+             translationKey: "item:fertiliserDescription"
```

#### 1517. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L12205` → after: `L8308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R8308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L8308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/100.js#L8308) · [Before (L12205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/100.js#L12205)

```diff
-         "Overgrown Dry Grass Block": {
+         Medkit: {
```

#### 1518. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L12207` → after: `L8310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R8310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L8310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/100.js#L8310) · [Before (L12207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/100.js#L12207)

```diff
-             translationKey: "item:overgrownDryGrassBlock"
+             translationKey: "item:medkit"
```

#### 1519. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L12209-L12215` → after: `L8312-L8316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R8312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L8312-L8316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/100.js#L8312-L8316) · [Before (L12209-L12215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/100.js#L12209-L12215)

```diff
-           ttb: 720,
-           textureInfo: "dry_grass_block",
-           harvestType: "granule",
-           soundType: {
-             break: "grass",
-             place: "grass"
-           }
+           type: "Item",
+           textureInfo: "medkit",
+           weight: 1,
+           heldItemScale: 1,
+           stackable: !0
```

#### 1520. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L12217` → after: `L8318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R8318) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L8318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/100.js#L8318) · [Before (L12217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/100.js#L12217)

```diff
-         "Dead Bush": {
+         "Wood Spear": {
```

#### 1521. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L12219` → after: `L8320`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R8320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L8320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/100.js#L8320) · [Before (L12219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/100.js#L12219)

```diff
-             translationKey: "item:deadBush"
+             translationKey: "item:woodSpear"
```

#### 1522. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L12221-L12455` → after: `L8322-L8586`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R8322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L8322-L8586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/100.js#L8322-L8586) · [Before (L12221-L12455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/100.js#L12221-L12455)

```diff
-           ttb: 1,
-           textureInfo: "dead_bush",
-           model: "CentreCross",
-           heldItemScale: .5,
-           solid: !1,
-           drops: null,
-           harvestType: "cuttable",
-           specialToolDrop: {
-             tool: "Shears",
-             drops: "Dead Bush"
-           },
-           canBePlacedOver: !0
-         },
-         "Dirt|DryGrassRoots": {
-           ttb: 600,
-           textureInfo: "dirt",
- ... (219 more removed lines; see GitHub link above)
+           type: "Tool",
+           textureInfo: "wood_spear",
+           weight: 1,
+           heldItemScale: 1.1,
+           damage: 12,
+           attackRange: 5,
+           knockbackHorizontalScalar: .2,
+           knockbackVerticalScalar: .2,
+           attackCooldownMs: 563,
+           description: {
+             translationKey: "item:spearDescription"
+           },
+           stackable: !1,
+           harvests: null,
+           multiplier: 2,
+           level: 1,
+ ... (249 more added lines; see GitHub link above)
```

#### 1523. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L12457` → after: `L8588`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R8588) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L8588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/100.js#L8588) · [Before (L12457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/100.js#L12457)

```diff
-         "Toxic Waste": {
+         "Wood Boomerang": {
```

#### 1524. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L12459` → after: `L8590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R8590) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L8590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/100.js#L8590) · [Before (L12459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/100.js#L12459)

```diff
-             translationKey: "item:toxicWaste"
+             translationKey: "item:woodBoomerang"
```

#### 1525. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L12461-L12464` → after: `L8592-L8599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R8592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L8592-L8599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/100.js#L8592-L8599) · [Before (L12461-L12464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/100.js#L12461-L12464)

```diff
-           textureInfo: {
-             colour: [.36, .93, .3, .95],
-             animTextures: ["toxic_waste0", "toxic_waste1", "toxic_waste2", "toxic_waste3", "toxic_waste4", "toxic_waste5", "toxic_waste6", "toxic_waste7"],
-             animationInterval: 800
+           type: "Tool",
+           textureInfo: "wood_boomerang",
+           weight: 1,
+           heldItemScale: 1.1,
+           damage: 11,
+           secondaryDamage: 11,
+           description: {
+             translationKey: "item:boomerangDescription"
```

#### 1526. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L12466-L12469` → after: `L8601-L8604`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R8601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L8601-L8604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/100.js#L8601-L8604) · [Before (L12466-L12469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/100.js#L12466-L12469)

```diff
-           gM: !0,
-           drops: null,
-           harvestType: "rock",
-           fC: [6, 14, 4]
+           stackable: !1,
+           harvests: null,
+           multiplier: 2,
+           level: 1
```

#### 1527. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L12471` → after: `L8606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R8606) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L8606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/100.js#L8606) · [Before (L12471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/100.js#L12471)

```diff
-         "Ancient Maple Log": {
+         "Stone Boomerang": {
```

#### 1528. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L12473` → after: `L8608`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R8608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L8608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/100.js#L8608) · [Before (L12473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/100.js#L12473)

```diff
-             translationKey: "item:ancientMapleLog"
+             translationKey: "item:stoneBoomerang"
```

#### 1529. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L12476` → after: `L8617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R8617) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L8617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/100.js#L8617) · [Before (L12476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/100.js#L12476)

```diff
-             translationKey: "item:ancientMapleLogDescription"
+             translationKey: "item:boomerangDescription"
```

#### 1530. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L12478-L12480` → after: `L8619-L8622`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R8619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L8619-L8622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/100.js#L8619-L8622) · [Before (L12478-L12480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/100.js#L12478-L12480)

```diff
-           ttb: 2400,
-           textureInfo: "log_ancient_maple",
-           harvestType: "wood"
+           stackable: !1,
+           harvests: null,
+           multiplier: 2,
+           level: 2
```

#### 1531. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L12482` → after: `L8624`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R8624) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L8624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/100.js#L8624) · [Before (L12482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/100.js#L12482)

```diff
-         "Evil Lucky Block": {
+         "Iron Boomerang": {
```

#### 1532. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L12484` → after: `L8626`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R8626) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L8626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/100.js#L8626) · [Before (L12484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/100.js#L12484)

```diff
-             translationKey: "item:evilLuckyBlock"
+             translationKey: "item:ironBoomerang"
```

#### 1533. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L12486-L12489` → after: `L8628-L8633`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R8628) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L8628-L8633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/100.js#L8628-L8633) · [Before (L12486-L12489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/100.js#L12486-L12489)

```diff
-           ttb: 1200,
-           textureInfo: ["evil_lucky_block", "evil_lucky_block_face"],
-           texturePerSide: [1, 1, 0, 0, 0, 0],
-           harvestType: "rock",
+           type: "Tool",
+           textureInfo: "iron_boomerang",
+           weight: 1,
+           heldItemScale: 1.1,
+           damage: 17,
+           secondaryDamage: 17,
```

#### 1534. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L12491-L12492` → after: `L8635-L8640`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R8635) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L8635-L8640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/100.js#L8635-L8640) · [Before (L12491-L12492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/100.js#L12491-L12492)

```diff
-             translationKey: "item:evilLuckyBlockDescription"
-           }
+             translationKey: "item:boomerangDescription"
+           },
+           stackable: !1,
+           harvests: null,
+           multiplier: 2,
+           level: 3
```

#### 1535. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L12494-L12649` → after: `L8642-L8653`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R8642) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L8642-L8653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/100.js#L8642-L8653) · [Before (L12494-L12649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/100.js#L12494-L12649)

```diff
-         ...(0, BV.Yb)(vV),
-         "INTERNAL_MESH_Small Twin Icicle": {
-           ttb: 2e3,
-           harvestType: "rock",
-           blockModel: "Small Twin Icicle",
-           blockModelItem: !0,
-           twoDBlockItem: !0,
-           modelScale: 1,
-           drops: null
-         },
-         "INTERNAL_MESH_Medium Icicle": {
-           ttb: 2e3,
-           harvestType: "rock",
-           blockModel: "Medium Icicle",
-           blockModelItem: !0,
-           twoDBlockItem: !0,
- ... (140 more removed lines; see GitHub link above)
+         "Gold Boomerang": {
+           displayName: {
+             translationKey: "item:goldBoomerang"
+           },
+           type: "Tool",
+           textureInfo: "gold_boomerang",
+           weight: 1,
+           heldItemScale: 1.1,
+           damage: 19,
+           secondaryDamage: 19,
+           description: {
+             translationKey: "item:boomerangDescription"
```

#### 1536. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L12651` → after: `L8655-L8658`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R8655) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L8655-L8658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/100.js#L8655-L8658) · [Before (L12651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/100.js#L12651)

```diff
-           fC: [9, 15, 5]
+           stackable: !1,
+           harvests: null,
+           multiplier: 2,
+           level: 4
```

#### 1537. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L12653-L12663` → after: `L8660-L8676`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R8660) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L8660-L8676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/100.js#L8660-L8676) · [Before (L12653-L12663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/100.js#L12653-L12663)

```diff
-         "Rope Block": {
-           displayName: {
-             translationKey: "item:ropeBlock"
-           },
-           ttb: 960,
-           textureInfo: "rope_block",
-           harvestType: "cuttable",
-           soundType: {
-             break: "cloth",
-             place: "cloth"
-           }
+         "Diamond Boomerang": {
+           displayName: {
+             translationKey: "item:diamondBoomerang"
+           },
+           type: "Tool",
+           textureInfo: "diamond_boomerang",
+           weight: 1,
+           heldItemScale: 1.1,
+           damage: 20,
+           secondaryDamage: 20,
+           description: {
+             translationKey: "item:boomerangDescription"
+           },
+           stackable: !1,
+           harvests: null,
+           multiplier: 2,
+ ... (1 more added lines; see GitHub link above)
```

#### 1538. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L12665` → after: `L8678`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R8678) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L8678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/100.js#L8678) · [Before (L12665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/100.js#L12665)

```diff
-         Ash: {
+         "Moonstone Boomerang": {
```

#### 1539. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L12667` → after: `L8680`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R8680) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L8680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/100.js#L8680) · [Before (L12667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/100.js#L12667)

```diff
-             translationKey: "item:ash"
+             translationKey: "item:moonstoneBoomerang"
```

#### 1540. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L12669-L12675` → after: `L8682-L8694`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R8682) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L8682-L8694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/100.js#L8682-L8694) · [Before (L12669-L12675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/100.js#L12669-L12675)

```diff
-           ttb: 600,
-           textureInfo: "ash",
-           harvestType: "granule",
-           soundType: {
-             break: "sand",
-             place: "sand"
-           }
+           type: "Tool",
+           textureInfo: "moonstone_boomerang",
+           weight: 1,
+           heldItemScale: 1.1,
+           damage: 20,
+           secondaryDamage: 20,
+           description: {
+             translationKey: "item:boomerangDescription"
+           },
+           stackable: !1,
+           harvests: null,
+           multiplier: 2,
+           level: 5
```

#### 1541. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L12677-L12678` → after: `L8696`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R8696) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L8696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/100.js#L8696) · [Before (L12677-L12678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/100.js#L12677-L12678)

```diff
-         ...(0, lV.h)(),
-         Darkstone: {
+         "Wood Club": {
```

#### 1542. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L12680` → after: `L8698-L8708`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R8698) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L8698-L8708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/100.js#L8698-L8708) · [Before (L12680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/100.js#L12680)

```diff
-             translationKey: "item:darkstone"
+             translationKey: "item:woodClub"
+           },
+           type: "Tool",
+           textureInfo: "wood_club",
+           weight: 1,
+           heldItemScale: 1.1,
+           damage: 22,
+           knockbackHorizontalScalar: 1.7,
+           knockbackVerticalScalar: 1.2,
+           description: {
+             translationKey: "item:clubDescription"
```

#### 1543. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L12682-L12684` → after: `L8710-L8713`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R8710) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L8710-L8713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/100.js#L8710-L8713) · [Before (L12682-L12684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/100.js#L12682-L12684)

```diff
-           ttb: 1800,
-           textureInfo: "darkstone",
-           harvestType: "rock"
+           stackable: !1,
+           harvests: null,
+           multiplier: 2,
+           level: 1
```

#### 1544. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L12686` → after: `L8715`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R8715) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L8715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/100.js#L8715) · [Before (L12686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/100.js#L12686)

```diff
-         "Darkstone Bricks": {
+         "Stone Club": {
```

#### 1545. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L12688` → after: `L8717-L8727`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R8717) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L8717-L8727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/100.js#L8717-L8727) · [Before (L12688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/100.js#L12688)

```diff
-             translationKey: "item:darkstoneBricks"
+             translationKey: "item:stoneClub"
+           },
+           type: "Tool",
+           textureInfo: "stone_club",
+           weight: 1,
+           heldItemScale: 1.1,
+           damage: 27,
+           knockbackHorizontalScalar: 1.9,
+           knockbackVerticalScalar: 1.2,
+           description: {
+             translationKey: "item:clubDescription"
```

#### 1546. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L12690-L12692` → after: `L8729-L8732`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R8729) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L8729-L8732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/100.js#L8729-L8732) · [Before (L12690-L12692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/100.js#L12690-L12692)

```diff
-           ttb: 1800,
-           textureInfo: "darkstone_bricks",
-           harvestType: "rock"
+           stackable: !1,
+           harvests: null,
+           multiplier: 2,
+           level: 2
```

#### 1547. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L12694` → after: `L8734`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R8734) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L8734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/100.js#L8734) · [Before (L12694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/100.js#L12694)

```diff
-         "Cracked Darkstone Bricks": {
+         "Iron Club": {
```

#### 1548. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L12696` → after: `L8736-L8746`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R8736) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L8736-L8746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/100.js#L8736-L8746) · [Before (L12696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/100.js#L12696)

```diff
-             translationKey: "item:crackedDarkstoneBricks"
+             translationKey: "item:ironClub"
+           },
+           type: "Tool",
+           textureInfo: "iron_club",
+           weight: 1,
+           heldItemScale: 1.1,
+           damage: 34,
+           knockbackHorizontalScalar: 2.1,
+           knockbackVerticalScalar: 1.2,
+           description: {
+             translationKey: "item:clubDescription"
```

#### 1549. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L12698-L12700` → after: `L8748-L8751`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R8748) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L8748-L8751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/100.js#L8748-L8751) · [Before (L12698-L12700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/100.js#L12698-L12700)

```diff
-           ttb: 1800,
-           textureInfo: "darkstone_bricks_cracked",
-           harvestType: "rock"
+           stackable: !1,
+           harvests: null,
+           multiplier: 2,
+           level: 3
```

#### 1550. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L12702` → after: `L8753`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R8753) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L8753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/100.js#L8753) · [Before (L12702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/100.js#L12702)

```diff
-         "Molten Darkstone Bricks": {
+         "Gold Club": {
```

#### 1551. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L12704` → after: `L8755-L8765`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R8755) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L8755-L8765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/100.js#L8755-L8765) · [Before (L12704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/100.js#L12704)

```diff
-             translationKey: "item:moltenDarkstoneBricks"
+             translationKey: "item:goldClub"
+           },
+           type: "Tool",
+           textureInfo: "gold_club",
+           weight: 1,
+           heldItemScale: 1.1,
+           damage: 37,
+           knockbackHorizontalScalar: 2.3,
+           knockbackVerticalScalar: 1.2,
+           description: {
+             translationKey: "item:clubDescription"
```

#### 1552. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L12706-L12709` → after: `L8767-L8770`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R8767) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L8767-L8770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/100.js#L8767-L8770) · [Before (L12706-L12709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/100.js#L12706-L12709)

```diff
-           ttb: 1800,
-           textureInfo: "darkstone_bricks_lava",
-           harvestType: "rock",
-           fC: [9, 3, 1]
+           stackable: !1,
+           harvests: null,
+           multiplier: 2,
+           level: 4
```

#### 1553. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L12711` → after: `L8772`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R8772) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L8772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/100.js#L8772) · [Before (L12711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/100.js#L12711)

```diff
-         "Engraved Darkstone": {
+         "Diamond Club": {
```

#### 1554. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L12713` → after: `L8774-L8784`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R8774) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L8774-L8784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/100.js#L8774-L8784) · [Before (L12713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/100.js#L12713)

```diff
-             translationKey: "item:engravedDarkstone"
+             translationKey: "item:diamondClub"
+           },
+           type: "Tool",
+           textureInfo: "diamond_club",
+           weight: 1,
+           heldItemScale: 1.1,
+           damage: 40,
+           knockbackHorizontalScalar: 2.5,
+           knockbackVerticalScalar: 1.2,
+           description: {
+             translationKey: "item:clubDescription"
```

#### 1555. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L12715-L12717` → after: `L8786-L8789`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R8786) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L8786-L8789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/100.js#L8786-L8789) · [Before (L12715-L12717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/100.js#L12715-L12717)

```diff
-           ttb: 1800,
-           textureInfo: "darkstone_engraved",
-           harvestType: "rock"
+           stackable: !1,
+           harvests: null,
+           multiplier: 2,
+           level: 5
```

#### 1556. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L12719` → after: `L8791`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R8791) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L8791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/100.js#L8791) · [Before (L12719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/100.js#L12719)

```diff
-         "Smooth Darkstone": {
+         "Moonstone Club": {
```

#### 1557. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L12721` → after: `L8793-L8803`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R8793) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L8793-L8803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/100.js#L8793-L8803) · [Before (L12721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/100.js#L12721)

```diff
-             translationKey: "item:smoothDarkstone"
+             translationKey: "item:moonstoneClub"
+           },
+           type: "Tool",
+           textureInfo: "moonstone_club",
+           weight: 1,
+           heldItemScale: 1.1,
+           damage: 40,
+           knockbackHorizontalScalar: 2.5,
+           knockbackVerticalScalar: 1.2,
+           description: {
+             translationKey: "item:clubDescription"
```

#### 1558. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L12723-L12725` → after: `L8805-L8808`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R8805) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L8805-L8808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/100.js#L8805-L8808) · [Before (L12723-L12725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/100.js#L12723-L12725)

```diff
-           ttb: 1800,
-           textureInfo: "darkstone_smooth",
-           harvestType: "rock"
+           stackable: !1,
+           harvests: null,
+           multiplier: 2,
+           level: 5
```

#### 1559. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L12727-L12736` → after: `L8810-L8826`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R8810) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L8810-L8826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/100.js#L8810-L8826) · [Before (L12727-L12736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/100.js#L12727-L12736)

```diff
-         ...(0, BV._)(mV.k, SV),
-         "INTERNAL_MESH_Floor Quarters": {
-           ttb: 2e3,
-           harvestType: "rock",
-           blockModel: "floor_quarters",
-           blockModelItem: !0,
-           twoDBlockItem: !0,
-           modelScale: 1,
-           unlitStandaloneMesh: !0,
-           drops: null
+         "Wood Mace": {
+           displayName: {
+             translationKey: "item:woodMace"
+           },
+           type: "Tool",
+           textureInfo: "wood_mace",
+           weight: 1,
+           heldItemScale: 1.1,
+           damage: 11,
+           velocityMultiplier: 2.2,
+           description: {
+             translationKey: "item:maceDescription"
+           },
+           stackable: !1,
+           harvests: null,
+           multiplier: 2,
+ ... (1 more added lines; see GitHub link above)
```

#### 1560. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L12738` → after: `L8828`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R8828) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L8828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/100.js#L8828) · [Before (L12738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/100.js#L12738)

```diff
-         "Scorpion Eggs Block": {
+         "Stone Mace": {
```

#### 1561. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L12740` → after: `L8830`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R8830) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L8830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/100.js#L8830) · [Before (L12740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/100.js#L12740)

```diff
-             translationKey: "item:scorpionEggsBlock"
+             translationKey: "item:stoneMace"
```

#### 1562. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L12742-L12748` → after: `L8832-L8844`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R8832) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L8832-L8844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/100.js#L8832-L8844) · [Before (L12742-L12748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/100.js#L12742-L12748)

```diff
-           ttb: 600,
-           textureInfo: "scorpion_eggs",
-           harvestType: "cuttable",
-           soundType: {
-             break: "cloth",
-             place: "cloth"
-           }
+           type: "Tool",
+           textureInfo: "stone_mace",
+           weight: 1,
+           heldItemScale: 1.1,
+           damage: 14,
+           velocityMultiplier: 2.4,
+           description: {
+             translationKey: "item:maceDescription"
+           },
+           stackable: !1,
+           harvests: null,
+           multiplier: 2,
+           level: 2
```

#### 1563. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L12750-L12828` → after: `L8846`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R8846) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L8846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/100.js#L8846) · [Before (L12750-L12828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/100.js#L12750-L12828)

```diff
-         "INTERNAL_MESH_Boss Target": {
-           ttb: 2e3,
-           harvestType: "rock",
-           blockModel: "boss_target",
-           blockModelItem: !0,
-           twoDBlockItem: !0,
-           modelScale: 1,
-           unlitStandaloneMesh: !0,
-           drops: null
-         },
-         "INTERNAL_MESH_Rune Sigil": {
-           ttb: 2e3,
-           harvestType: "rock",
-           blockModel: "rune_sigil",
-           blockModelItem: !0,
-           twoDBlockItem: !0,
- ... (63 more removed lines; see GitHub link above)
+         "Iron Mace": {
```

#### 1564. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L12830` → after: `L8848`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R8848) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L8848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/100.js#L8848) · [Before (L12830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/100.js#L12830)

```diff
-             translationKey: "item:stoneGenerator"
+             translationKey: "item:ironMace"
```

#### 1565. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L12833` → after: `L8857`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R8857) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L8857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/100.js#L8857) · [Before (L12833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/100.js#L12833)

```diff
-             translationKey: "item:stoneGeneratorDescription"
+             translationKey: "item:maceDescription"
```

#### 1566. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L12835-L12839` → after: `L8859-L8862`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R8859) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L8859-L8862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/100.js#L8859-L8862) · [Before (L12835-L12839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/100.js#L12835-L12839)

```diff
-           ttb: 3e3,
-           textureInfo: ["stone_generator_side", "stone_generator_top", "messy_stone"],
-           texturePerSide: [0, 0, 1, 2, 0, 0],
-           harvestType: "rock",
-           harvestLevel: 0
+           stackable: !1,
+           harvests: null,
+           multiplier: 2,
+           level: 3
```

#### 1567. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L12841` → after: `L8864`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R8864) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L8864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/100.js#L8864) · [Before (L12841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/100.js#L12841)

```diff
-         "Wheat Helper": {
+         "Gold Mace": {
```

#### 1568. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L12843` → after: `L8866`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R8866) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L8866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/100.js#L8866) · [Before (L12843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/100.js#L12843)

```diff
-             translationKey: "item:wheatHelper"
+             translationKey: "item:goldMace"
```

#### 1569. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L12846` → after: `L8875`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R8875) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L8875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/100.js#L8875) · [Before (L12846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/100.js#L12846)

```diff
-             translationKey: "item:wheatHelperDescription"
+             translationKey: "item:maceDescription"
```

#### 1570. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L12848-L12853` → after: `L8877-L8880`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R8877) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L8877-L8880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/100.js#L8877-L8880) · [Before (L12848-L12853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/100.js#L12848-L12853)

```diff
-           ttb: 1500,
-           textureInfo: ["crate", "hay_block_top"],
-           texturePerSide: [0, 0, 1, 0, 0, 0],
-           harvestType: "wood",
-           harvestLevel: 0,
-           altActionable: !0
+           stackable: !1,
+           harvests: null,
+           multiplier: 2,
+           level: 4
```

#### 1571. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L12855` → after: `L8882`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R8882) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L8882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/100.js#L8882) · [Before (L12855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/100.js#L12855)

```diff
-         "Carrot Helper": {
+         "Diamond Mace": {
```

#### 1572. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L12857` → after: `L8884`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R8884) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L8884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/100.js#L8884) · [Before (L12857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/100.js#L12857)

```diff
-             translationKey: "item:carrotHelper"
+             translationKey: "item:diamondMace"
```

#### 1573. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L12860` → after: `L8893`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R8893) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L8893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/100.js#L8893) · [Before (L12860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/100.js#L12860)

```diff
-             translationKey: "item:carrotHelperDescription"
+             translationKey: "item:maceDescription"
```

#### 1574. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L12862-L12867` → after: `L8895-L8898`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R8895) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L8895-L8898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/100.js#L8895-L8898) · [Before (L12862-L12867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/100.js#L12862-L12867)

```diff
-           ttb: 1500,
-           textureInfo: ["crate", "carrot_block_top"],
-           texturePerSide: [0, 0, 1, 0, 0, 0],
-           harvestType: "wood",
-           harvestLevel: 0,
-           altActionable: !0
+           stackable: !1,
+           harvests: null,
+           multiplier: 2,
+           level: 5
```

#### 1575. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L12869` → after: `L8900`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R8900) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L8900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/100.js#L8900) · [Before (L12869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/100.js#L12869)

```diff
-         "Melon Helper": {
+         "Moonstone Mace": {
```

#### 1576. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L12871` → after: `L8902`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R8902) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L8902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/100.js#L8902) · [Before (L12871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/100.js#L12871)

```diff
-             translationKey: "item:melonHelper"
+             translationKey: "item:moonstoneMace"
```

#### 1577. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L12874` → after: `L8911`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R8911) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L8911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/100.js#L8911) · [Before (L12874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/100.js#L12874)

```diff
-             translationKey: "item:melonHelperDescription"
+             translationKey: "item:maceDescription"
```

#### 1578. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L12876-L12881` → after: `L8913-L8916`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R8913) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L8913-L8916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/100.js#L8913-L8916) · [Before (L12876-L12881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/100.js#L12876-L12881)

```diff
-           ttb: 1500,
-           textureInfo: ["crate", "melon_top"],
-           texturePerSide: [0, 0, 1, 0, 0, 0],
-           harvestType: "wood",
-           harvestLevel: 0,
-           altActionable: !0
+           stackable: !1,
+           harvests: null,
+           multiplier: 2,
+           level: 5
```

#### 1579. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L12883-L12961` → after: `L8918-L9042`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R8918) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L8918-L9042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/100.js#L8918-L9042) · [Before (L12883-L12961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/100.js#L12883-L12961)

```diff
-         ... function() {
-           const VV = {};
-           for (const {
-               wood: GV,
-               block: FV
-             }
-             of JV) VV[FV] = {
-             displayName: {
-               translationKey: `item:${(0,AV.cd)(FV)}`
-             },
-             ttb: 960,
-             harvestType: "wood",
-             ..."Maple" === GV ? {
-               showInCreativeInven: !1
-             } : {},
-             ...rV(FV, (0, AV.gd)(FV), {
- ... (63 more removed lines; see GitHub link above)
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
+ ... (109 more added lines; see GitHub link above)
```

#### 1580. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L12963-L13010` → after: `L9044-L9056`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R9044) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L9044-L9056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/100.js#L9044-L9056) · [Before (L12963-L13010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/100.js#L12963-L13010)

```diff
-         })), VV
-       }(),
-       ...(0, gV.l)(PV),
-       ...(0, YV.w)(PV),
-       ...(0, YV.y)(HV),
-       ...(0, YV.t)(PV, HV),
-       ...(0, wV.n)(),
-       ...(0, wV.b)(),
-       ...(0, wV.j)(),
-       ...(0, wV.c)(),
-       ...(0, YV.x)(PV, HV)
-     };
-     Object.assign(nV, xV);
-     let sV = 1,
-       NV = 0;
-     const zV = [],
- ... (32 more removed lines; see GitHub link above)
+         },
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
```

#### 1581. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L13012-L13059` → after: `L9058-L9070`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R9058) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L9058-L9070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/100.js#L9058-L9070) · [Before (L13012-L13059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/100.js#L13012-L13059)

```diff
-           bV.push(VV)
-         } else bV.push(VV);
-         sV++
-       })), (0, qV.i)((() => zV), (VV => {
-         let {
-           blockName: GV,
-           animTextures: FV,
-           atlasIndices: kV
-         } = VV;
-         const iV = FV.length;
-         if (Math.log(iV) / Math.log(2) % 1 !== 0) throw new Error(`${GV} has ${iV} animation states, which is not a power of 2`);
-         hV[FV[0]] ??= NV++, kV.push(hV[FV[0]])
-       })), (0, qV.i)((() => zV), (VV => {
-         let {
-           animTextures: GV,
-           atlasIndices: FV,
- ... (32 more removed lines; see GitHub link above)
+         },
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
```

#### 1582. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L13061-L13427` → after: `L9072-L9084`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R9072) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L9072-L9084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/100.js#L9072-L9084) · [Before (L13061-L13427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/100.js#L13061-L13427)

```diff
-         }
-       }))],
-       GG = {},
-       FG = {},
-       kG = [(0, qV.i)((() => Object.values(nV)), (VV => {
-         for (const GV of Array.isArray(VV.textureInfo) ? VV.textureInfo : [VV.textureInfo]) "object" === typeof GV && null !== GV && "animTextures" in GV && (0, tV.d)(GV)
-       })), ...VG, (0, qV.i)((() => Object.keys(nV)), (VV => {
-         var GV;
-         const FV = nV[VV];
-         GG[VV] = null !== (GV = GG[FV.id]) && void 0 !== GV ? GV : new TV.c(FV)
-       })), (0, qV.i)((() => Object.keys(GG)), (VV => {
-         const GV = VV.split("|");
-         if ("meta" === GV[1]) {
-           var FV;
-           const kV = null !== (FV = FG[GV[0]]) && void 0 !== FV ? FV : [];
-           kV.push(VV), FG[GV[0]] = kV
- ... (351 more removed lines; see GitHub link above)
+         },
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
```

#### 1583. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L13560-L13600` → after: `L9087-L9098`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R9087) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L9087-L9098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/100.js#L9087-L9098) · [Before (L13560-L13600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/100.js#L13560-L13600)

```diff
-         lV = {};
-       for (let KV = 0; KV < FV.length; KV++) {
-         var fV;
-         Object.assign(lV, {
-           [`${VV}_stage${KV+1}`]: Object.assign({
-             ...iV
-           }, {
-             textureInfo: FV[KV]
-           }, null !== (fV = null === kV || void 0 === kV ? void 0 : kV[KV + 1]) && void 0 !== fV ? fV : {})
-         })
-       }
-       return lV
-     }
- 
-     function jV(VV, GV) {
-       console.assert("meta|rot1|empty" === GV.rootMetaDesc.split("|").slice(1).join("|"), "mailbox root block .rootMetaDesc must be |meta|rot1|empty");
- ... (25 more removed lines; see GitHub link above)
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

#### 1584. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L13602-L13603` → after: `L9100-L9111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R9100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L9100-L9111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/100.js#L9100-L9111) · [Before (L13602-L13603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/100.js#L13602-L13603)

```diff
-         [`${VV}|meta|rot3|empty`]: {
-           ...iV
+         "Fried Rice": {
+           displayName: {
+             translationKey: "item:friedRice"
+           },
+           type: "Item",
+           textureInfo: "fried_rice",
+           weight: 1,
+           heldItemScale: 1,
+           stackable: !1,
+           description: {
+             translationKey: "item:friedRiceDescription"
+           }
```

#### 1585. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L13605-L13606` → after: `L9113-L9125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R9113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L9113-L9125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/100.js#L9113-L9125) · [Before (L13605-L13606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/100.js#L13605-L13606)

```diff
-         [`${VV}|meta|rot4|empty`]: {
-           ...lV
+         Lettuce: {
+           displayName: {
+             translationKey: "item:lettuce"
+           },
+           type: "Item",
+           textureInfo: "lettuce",
+           heldItemGlb: "lettuce",
+           weight: 1,
+           heldItemScale: 1,
+           stackable: !1,
+           description: {
+             translationKey: "item:lettuceDescription"
+           }
```

#### 1586. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L13608-L13664` → after: `L9127-L9139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R9127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L9127-L9139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/100.js#L9127-L9139) · [Before (L13608-L13664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/100.js#L13608-L13664)

```diff
-         [`${VV}|meta|rot1|full`]: Object.assign({
-           ...FV
-         }, {
-           textureInfo: fV
-         }),
-         [`${VV}|meta|rot2|full`]: Object.assign({
-           ...kV
-         }, {
-           textureInfo: fV
-         }),
-         [`${VV}|meta|rot3|full`]: Object.assign({
-           ...iV
-         }, {
-           textureInfo: fV
-         }),
-         [`${VV}|meta|rot4|full`]: Object.assign({
- ... (41 more removed lines; see GitHub link above)
+         Omelette: {
+           displayName: {
+             translationKey: "item:omelette"
+           },
+           type: "Item",
+           textureInfo: "omelette",
+           heldItemGlb: "omelette",
+           weight: 1,
+           heldItemScale: 1,
+           stackable: !1,
+           description: {
+             translationKey: "item:omeletteDescription"
+           }
```

#### 1587. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L13666-L13667` → after: `L9141-L9153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R9141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L9141-L9153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/100.js#L9141-L9153) · [Before (L13666-L13667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/100.js#L13666-L13667)

```diff
-         [`${VV}|meta|rot3|books6`]: {
-           ...iV
+         Onion: {
+           displayName: {
+             translationKey: "item:onion"
+           },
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

#### 1588. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L13669-L13670` → after: `L9155-L9166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R9155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L9155-L9166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/100.js#L9155-L9166) · [Before (L13669-L13670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/100.js#L13669-L13670)

```diff
-         [`${VV}|meta|rot4|books6`]: {
-           ...lV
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

#### 1589. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L13672-L13675` → after: `L9168-L9176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R9168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L9168-L9176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/100.js#L9168-L9176) · [Before (L13672-L13675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/100.js#L13672-L13675)

```diff
-         [`Empty ${VV}`]: Object.assign({
-           ...FV
-         }, {
-           textureInfo: fV[0],
+         "Roast Dinner": {
+           displayName: {
+             translationKey: "item:roastDinner"
+           },
+           type: "Item",
+           textureInfo: "roast_dinner",
+           weight: 1,
+           heldItemScale: 1,
+           stackable: !1,
```

#### 1590. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L13677` → after: `L9178-L9183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R9178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L9178-L9183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/100.js#L9178-L9183) · [Before (L13677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/100.js#L13677)

```diff
-             translationKey: "item:emptyBookshelfDescription"
+             translationKey: "item:roastDinnerDescription"
+           }
+         },
+         Salad: {
+           displayName: {
+             translationKey: "item:salad"
```

#### 1591. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L13679-L13759` → after: `L9185-L9197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R9185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L9185-L9197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/100.js#L9185-L9197) · [Before (L13679-L13759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/100.js#L13679-L13759)

```diff
-           rootMetaDesc: `Empty ${VV}|meta|rot1|books0`
-         }),
-         [`Empty ${VV}|meta|rot2|books0`]: Object.assign({
-           ...kV
-         }, {
-           textureInfo: fV[0]
-         }),
-         [`Empty ${VV}|meta|rot3|books0`]: Object.assign({
-           ...iV
-         }, {
-           textureInfo: fV[0]
-         }),
-         [`Empty ${VV}|meta|rot4|books0`]: Object.assign({
-           ...lV
-         }, {
-           textureInfo: fV[0]
- ... (65 more removed lines; see GitHub link above)
+           type: "Item",
+           textureInfo: "salad",
+           heldItemGlb: "salad",
+           weight: 1,
+           heldItemScale: 1,
+           stackable: !1,
+           description: {
+             translationKey: "item:saladDescription"
+           }
+         },
+         "Stuffed Pepper": {
+           displayName: {
+             translationKey: "item:stuffedPepper"
```

#### 1592. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L13762-L13765` → after: `L9205-L9210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R9205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L9205-L9210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/100.js#L9205-L9210) · [Before (L13762-L13765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/100.js#L13762-L13765)

```diff
-             translationKey: iV,
-             params: {
-               colour: `$t(colour:${(0,dV.gd)(KV)})`
-             }
+             translationKey: "item:stuffedPepperDescription"
+           }
+         },
+         Sushi: {
+           displayName: {
+             translationKey: "item:sushi"
```

#### 1593. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L13767-L13859` → after: `L9212-L9220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R9212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L9212-L9220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/100.js#L9212-L9220) · [Before (L13767-L13859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/100.js#L13767-L13859)

```diff
-           model: "Slab",
-           slabFullBlock: GV.replace("$colour$", KV),
-           ...IV,
-           rootMetaDesc: `${yV}|meta|rot1|bot`,
-           ...lV
-         }))
-       }
-       return fV
-     }
-     const YV = {
-         bot: (0, kV.d)([
-           [
-             [0, 0, 0],
-             [8, 4, 8]
-           ]
-         ]),
- ... (77 more removed lines; see GitHub link above)
+           type: "Item",
+           textureInfo: "sushi",
+           heldItemGlb: "sushi",
+           weight: 1,
+           heldItemScale: 1,
+           stackable: !1,
+           description: {
+             translationKey: "item:sushiDescription"
+           }
```

#### 1594. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L13861-L13863` → after: `L9222-L9234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R9222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L9222-L9234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/100.js#L9222-L9234) · [Before (L13861-L13863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/100.js#L13861-L13863)

```diff
-         [`${VV}|meta|rot1|top`]: {
-           ...FV,
-           fW: YV.top
+         Tomato: {
+           displayName: {
+             translationKey: "item:tomato"
+           },
+           type: "Item",
+           textureInfo: "tomato",
+           heldItemGlb: "tomato",
+           weight: 1,
+           heldItemScale: 1,
+           stackable: !1,
+           description: {
+             translationKey: "item:tomatoDescription"
+           }
```

#### 1595. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L13865-L13867` → after: `L9236-L9247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R9236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L9236-L9247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/100.js#L9236-L9247) · [Before (L13865-L13867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/100.js#L13865-L13867)

```diff
-         [`${VV}|meta|rot1|side`]: {
-           ...FV,
-           fW: YV.side1
+         "Vegetable Soup": {
+           displayName: {
+             translationKey: "item:vegetableSoup"
+           },
+           type: "Item",
+           textureInfo: "veg_soup",
+           weight: 1,
+           heldItemScale: 1,
+           stackable: !1,
+           description: {
+             translationKey: "item:vegetableSoupDescription"
+           }
```

#### 1596. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L13869-L13871` → after: `L9249-L9262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R9249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L9249-L9262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/100.js#L9249-L9262) · [Before (L13869-L13871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/100.js#L13869-L13871)

```diff
-         [`${VV}|meta|rot2|side`]: {
-           ...FV,
-           fW: YV.side2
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

#### 1597. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L13873-L13875` → after: `L9264-L9277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R9264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L9264-L9277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/100.js#L9264-L9277) · [Before (L13873-L13875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/100.js#L13873-L13875)

```diff
-         [`${VV}|meta|rot3|side`]: {
-           ...FV,
-           fW: YV.side3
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

#### 1598. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L13877-L13941` → after: `L9279-L9283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R9279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L9279-L9283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/100.js#L9279-L9283) · [Before (L13877-L13941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/100.js#L13877-L13941)

```diff
-         [`${VV}|meta|rot4|side`]: {
-           ...FV,
-           fW: YV.side4
-         }
-       }
-     }
- 
-     function AV(VV, GV) {
-       const FV = {
-           ...GV,
-           model: "Stairs"
-         },
-         kV = {};
-       for (const lV of ["bot", "top"])
-         for (let GV = 1; GV <= 4; GV++) {
-           const fV = iV.i[lV][GV - 1];
- ... (49 more removed lines; see GitHub link above)
+         "Rare Lottery Ticket": {
+           displayName: [{
+             str: "Rare Lottery Ticket",
+             style: {
+               color: "#84E0FF"
```

#### 1599. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L13943-L14175` → after: `L9285-L9292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R9285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L9285-L9292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/100.js#L9285-L9292) · [Before (L13943-L14175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/100.js#L13943-L14175)

```diff
-       }
-       return GV
-     }
- 
-     function BV(VV, GV) {
-       const FV = `_${VV} Top`,
-         kV = {};
-       for (const iV of [0, fV.j])
-         for (const lV of fV.g) kV[(0, fV.k)(VV, lV | iV)] = {
-           ...GV,
-           model: "fence",
-           fW: fV.s[lV],
-           attachedTop: (0, fV.k)(FV, lV)
-         };
-       for (const iV of fV.g) kV[(0, fV.k)(FV, iV)] = {
-         ...GV,
- ... (217 more removed lines; see GitHub link above)
+           }],
+           description: "Take it to the Lottery stall in the spawn hub to redeem it for a reward.",
+           type: "Item",
+           textureInfo: "book",
+           heldItemGlb: "Book",
+           weight: 0,
+           heldItemScale: 1,
+           stackable: !0
```

#### 1600. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L14177-L14200` → after: `L9294-L9307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R9294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L9294-L9307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/100.js#L9294-L9307) · [Before (L14177-L14200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/100.js#L14177-L14200)

```diff
-         iV = {
-           [VV]: {
-             ...FV,
-             blockModel: `${GV}_isolated`
-           }
-         };
-       for (const lV of UV) iV[`${VV}|meta|conn|${lV}`] = kV(`${GV}_end_${lV}`);
-       for (let lV = 0; lV < UV.length; lV++)
-         for (let FV = lV + 1; FV < UV.length; FV++) {
-           const [fV, KV] = [UV[lV], UV[FV]];
-           iV[`${VV}|meta|conn|${JV(fV,KV)}`] = kV(uV(GV, fV, KV))
-         }
-       return iV
-     }
- 
-     function SV(VV, GV) {
- ... (8 more removed lines; see GitHub link above)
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

#### 1601. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L14202-L14203` → after: `L9309-L9322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R9309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L9309-L9322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/100.js#L9309-L9322) · [Before (L14202-L14203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/100.js#L14202-L14203)

```diff
-         [`${VV}|meta|rot3`]: {
-           ...FV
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

#### 1602. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L14205-L14250` → after: `L9324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R9324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L9324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/100.js#L9324) · [Before (L14205-L14250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/100.js#L14205-L14250)

```diff
-         [`${VV}|meta|rot4`]: {
-           ...FV
-         }
-       }
-     }
-     const PV = {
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
+         ...Zi("Wood Clock", "clock_wood", {
```

#### 1603. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L14252` → after: `L9326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R9326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L9326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/100.js#L9326) · [Before (L14252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/100.js#L14252)

```diff
-             translationKey: `item:${(0,dV.cd)(lV.o)}`
+             translationKey: "item:woodClock"
```

#### 1604. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L14254-L14272` → after: `L9328-L9333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R9328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L9328-L9333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/100.js#L9328-L9333) · [Before (L14254-L14272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/100.js#L14254-L14272)

```diff
-           drops: lV.o,
-           itemTexture: "noticeboard",
-           customModelInfo: {
-             yOffset: -.5,
-             yRotOffset: Math.PI
-           }
-         };
-         for (let iV = 1; iV <= 4; iV++)
-           for (const fV of lV.b) {
-             const KV = (0, lV.e)(GV, iV, fV),
-               yV = `${FV}${lV.t[fV]}`;
-             VV[KV] = KV === GV ? {
-               ...kV,
-               rootMetaDesc: `${GV}|meta|rot1`,
-               blockModel: yV
-             } : {
- ... (3 more removed lines; see GitHub link above)
+           type: "Item",
+           weight: 1,
+           heldItemScale: 1,
+           stackable: !1,
+           description: {
+             translationKey: "item:clockDescription"
```

#### 1605. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L14274-L14339` → after: `L9335-L9336`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R9335) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L9335-L9336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/100.js#L9335-L9336) · [Before (L14274-L14339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/100.js#L14274-L14339)

```diff
-       }
-       return VV
-     }
- 
-     function xV(VV, GV) {
-       let FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [
-         [1, 1, 2, 2, 0, 1],
-         [0, 1, 2, 2, 1, 1],
-         [1, 1, 2, 2, 1, 0],
-         [1, 0, 2, 2, 1, 1]
-       ];
-       console.assert("meta|rot1" === GV.rootMetaDesc.split("|").slice(1).join("|"), "threeTexRotBlock root block .rootMetaDesc must be |meta|rot1");
-       const kV = {
-         ...GV
-       };
-       return delete kV.rootMetaDesc, {
- ... (50 more removed lines; see GitHub link above)
+         }),
+         ...Zi("Gold Clock", "clock_gold", {
```

#### 1606. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L14341` → after: `L9338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R9338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L9338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/100.js#L9338) · [Before (L14341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/100.js#L14341)

```diff
-             translationKey: `item:${(0,dV.cd)(VV)}MobSpawnerBlock`
+             translationKey: "item:goldClock"
```

#### 1607. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L14344-L14455` → after: `L9345-L9346`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R9345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L9345-L9346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/100.js#L9345-L9346) · [Before (L14344-L14455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/100.js#L14344-L14455)

```diff
-             translationKey: `item:${(0,dV.cd)(VV)}MobSpawnerBlockDescription`
-           },
-           itemTexture: `${(0,dV.gd)(VV)}_spawner_block_icon`,
-           ttb: 5e3,
-           textureInfo: [`mob_spawner_${FV}_block_side`, "mob_spawner_block_top"],
-           texturePerSide: [0, 0, 1, 1, 0, 0],
-           transTex: !0,
-           harvestType: "rock",
-           drops: null,
-           specialToolDrop: {
-             tool: "Moonstone Pickaxe",
-             drops: GV
-           },
-           particlesIgnoreBlack: !0,
-           onMinedAura: 75,
-           twoDBlockItem: !0
- ... (96 more removed lines; see GitHub link above)
+             translationKey: "item:clockDescription"
+           }
```

#### 1608. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L14457-L14487` → after: `L9348-L9484`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R9348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L9348-L9484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/100.js#L9348-L9484) · [Before (L14457-L14487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/100.js#L14457-L14487)

```diff
-         ...SV(fV, {
-           ttb: KV,
-           model: "rotatable",
-           harvestType: yV,
-           drops: IV,
-           rootMetaDesc: `${fV}|meta|rot1`,
-           particlesIgnoreBlack: !0,
-           modelScale: 8,
-           customModelInfo: {
-             yOffset: -.5
-           },
-           solid: !1,
-           blockModel: GV
-         })
-       }
-     }
- ... (15 more removed lines; see GitHub link above)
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
+           textureInfo: "lucky_armour_upgrade",
+           weight: 0,
+           heldItemScale: 1,
+ ... (121 more added lines; see GitHub link above)
```

#### 1609. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L14490` → after: `L9487`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R9487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L9487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/100.js#L9487) · [Before (L14490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/100.js#L14490)

```diff
-             translationKey: "item:solarPanelDescription"
+             translationKey: "item:stillWaterBucketDescription"
```

#### 1610. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L14492-L14621` → after: `L9489-L9495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R9489) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L9489-L9495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/100.js#L9489-L9495) · [Before (L14492-L14621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/100.js#L14492-L14621)

```diff
-           itemTexture: "solar_panel"
-         } : {
-           drops: VV
-         };
-         Object.assign(kV, SV(iV, {
-           ...FV,
-           rootMetaDesc: `${iV}|meta|rot1`,
-           ...GV
-         }))
-       }
-       return kV
-     }
- 
-     function QV(VV) {
-       const {
-         root: GV,
- ... (114 more removed lines; see GitHub link above)
+           showInCreativeInven: !1,
+           type: "Item",
+           textureInfo: "still_water_bucket",
+           heldItemGlb: "Water Bucket",
+           weight: 1,
+           heldItemScale: 1,
+           stackable: !1
```

#### 1611. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L14623-L14629` → after: `L9497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R9497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L9497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/100.js#L9497) · [Before (L14623-L14629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/100.js#L14623-L14629)

```diff
-         GV = {};
-       for (const {
-           block: FV,
-           blockModel: kV
-         }
-         of kG) {
-         const iV = FV === FG ? {
+         "Still Lava Bucket": {
```

#### 1612. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L14631` → after: `L9499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R9499) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L9499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/100.js#L9499) · [Before (L14631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/100.js#L14631)

```diff
-             translationKey: "item:cannon"
+             translationKey: "item:stillLavaBucket"
```

#### 1613. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L14633-L14669` → after: `L9501-L9511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R9501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L9501-L9511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/100.js#L9501-L9511) · [Before (L14633-L14669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/100.js#L14633-L14669)

```diff
-           blockModelItem: !0,
-           heldItemScale: 4
-         } : {
-           drops: FG
-         };
-         Object.assign(GV, SV(FV, {
-           ...VV,
-           blockModel: kV,
-           rootMetaDesc: `${FV}|meta|rot1`,
-           ...iV
-         }))
-       }
-       return GV
-     }
-     const lG = "Rocket Ship",
-       fG = ["southwest", "southeast", "northwest", "northeast"],
- ... (21 more removed lines; see GitHub link above)
+           description: {
+             translationKey: "item:stillLavaBucketDescription"
+           },
+           showInCreativeInven: !1,
+           type: "Item",
+           textureInfo: "still_lava_bucket",
+           heldItemGlb: "Lava Bucket",
+           weight: 1,
+           heldItemScale: 1,
+           stackable: !1,
+           ZH: [12, 7, 2]
```

#### 1614. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L14672-L14805` → after: `L9514-L9548`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R9514) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L9514-L9548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/100.js#L9514-L9548) · [Before (L14672-L14805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/100.js#L14672-L14805)

```diff
- 
-     function XG(VV, GV) {
-       const FV = VV[0].toUpperCase() + VV.slice(1);
-       return `_${lG} ${FV} L${GV}`
-     }
- 
-     function MG(VV) {
-       return 1 === VV ? lG : `${lG} S${VV}`
-     }
- 
-     function LG() {
-       const VV = {
-           ttb: 3600,
-           model: "CustomModel",
-           modelScale: 8,
-           harvestType: "rock",
- ... (118 more removed lines; see GitHub link above)
+     for (const wi of ki)
+       for (const ii of wi.materials)
+         for (const ui of wi.kinds) {
+           var fi, Ni, yi, Ki;
+           const Ui = null === (fi = wi.inheritsFrom) || void 0 === fi ? void 0 : fi.call(wi, ui),
+             Ri = si(ii, ui);
+           if (Ei[Ri]) throw new Error(`Item family "${wi.name}" would overwrite the existing item "${Ri}"`);
+           const Wi = {
+               displayName: null !== (Ni = null === (yi = wi.displayName) || void 0 === yi ? void 0 : yi.call(wi, Ri)) && void 0 !== Ni ? Ni : Ri
+             },
+             mi = null === (Ki = wi.description) || void 0 === Ki ? void 0 : Ki.call(wi, ii, ui);
+           if (void 0 !== mi && (Wi.description = mi), !Ui) {
+             if (!wi.metadata) throw new Error(`Item family "${wi.name}" declares neither inheritsFrom nor metadata`);
+             const ii = (0, ei.Cd)(Ri);
+             Ei[Ri] = {
+               ...wi.metadata(ui),
+ ... (19 more added lines; see GitHub link above)
```

#### 1615. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L14901-L14971` → after: `L9551-L9834`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R9551) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L9551-L9834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/100.js#L9551-L9834) · [Before (L14901-L14971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/100.js#L14901-L14971)

```diff
-       }
-     }
- 
-     function oG(VV) {
-       const GV = "Grey" === VV ? "Gray" : VV;
-       return dV.t[GV].map((VV => Math.floor(VV / 2) + 2))
-     }
-   },
-   9818: (VV, GV, FV) => {
-     FV.d(GV, {
-       d: () => yV,
-       h: () => dV,
-       k: () => XV,
-       m: () => LV,
-       o: () => gV,
-       q: () => jV,
- ... (55 more removed lines; see GitHub link above)
+     Ei["Cracked Rubellite Pickaxe"] = {
+       ...Ei["Rubellite Pickaxe"],
+       displayName: "Cracked Rubellite Pickaxe",
+       description: "Ruby calls it cracked, not beaten. A sturdy pickaxe ready for the stubborn stone in her mine.",
+       multiplier: 4.75,
+       level: 3,
+       damage: 24
+     };
+     for (const [wi, Bi] of [
+         ["Goldheart Engine", "goldheartEngine"],
+         ["Deepbite Drill Tip", "deepbiteDrillTip"],
+         ["Empty Fuel Cell", "emptyFuelCell"],
+         ["Blackfire Fuel Cell", "blackfireFuelCell"]
+       ]) Ei[wi] = {
+       displayName: {
+         translationKey: `item:${Bi}`
+ ... (268 more added lines; see GitHub link above)
```

#### 1616. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L14973-L15179` → after: `L9836-L9837`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R9836) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L9836-L9837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/100.js#L9836-L9837) · [Before (L14973-L15179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/100.js#L14973-L15179)

```diff
-         const IV = `${FV}_${"turnLeft"===fV?"turn_left":"turn_right"}`;
-         for (let FV = 1; FV <= 4; FV++) lV[(0, KV.L)(VV, FV, fV)] = {
-           ...XV(GV, [IV, ...kV]),
-           texturePerSide: yV,
-           surfaceVelocity: MV(FV, iV)
-         }
-       }
-       return lV
-     }
-     const RV = lV.o,
-       eV = RV.map((VV => VV.map((VV => 0 === VV ? 7 : 7 === VV ? 0 : VV))));
- 
-     function gV(VV, GV) {
-       const FV = VV => ({
-           displayName: {
-             translationKey: `item:${GV}`
- ... (191 more removed lines; see GitHub link above)
+         const ui = (0, ni.o)(wi, ii);
+         Ei[ui] = {
```

#### 1617. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L15181` → after: `L9839`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R9839) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L9839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/100.js#L9839) · [Before (L15181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/100.js#L15181)

```diff
-             translationKey: "item:starframe"
+             translationKey: `item:${(0,ei.Bd)(ui)}`
```

#### 1618. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L15184-L15223` → after: `L9842`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R9842) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L9842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/100.js#L9842) · [Before (L15184-L15223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/100.js#L15184-L15223)

```diff
-             translationKey: "item:starframeDescription"
-           },
-           ttb: 5e11,
-           textureInfo: "starframe",
-           harvestType: "rock",
-           drops: null,
-           fC: [6, 6, 10],
-           showInCreativeInven: !1
-         },
-         ...(0, iV.q)("Conveyor Belt", "conveyorBelt", "conveyor_belt", ["conveyor_belt_slab_side", "conveyor_belt_bottom"]),
-         ...(0, iV.q)("Fast Belt", "fastBelt", "fast_belt", ["fast_belt_slab_side", "conveyor_belt_bottom"], 1e3 * fV.c * fV.o),
-         ...(0, lV.z)("Recycler", "recycler", "recycler"),
-         ...(0, lV.D)("Recycler", "recycler", "recycler", [3, 8, 4]),
-         ...yV("Belt Lift", "beltLift", "belt_lift"),
-         ...yV("Belt Drop", "beltDrop", "belt_drop"),
-         ...(0, lV.z)("Crop Harvester", "cropHarvester", "crop_harvester", lV.i),
- ... (24 more removed lines; see GitHub link above)
+             translationKey: `item:sword${ii}Description`
```

#### 1619. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L15225-L15238` → after: `L9844-L9848`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R9844) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L9844-L9848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/100.js#L9844-L9848) · [Before (L15225-L15238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/100.js#L15225-L15238)

```diff
-           ttb: 37800,
-           textureInfo: "pure_voltite_ore",
-           harvestType: "rock",
-           harvestLevel: 3,
-           drops: "Raw Voltite",
-           Jf: 9,
-           specialToolDrop: {
-             tool: "Moonstone Pickaxe",
-             drops: "Pure Voltite Ore"
-           },
-           specialToolBonusDrops: {
-             "Golem Pickaxe": kV.p
-           },
-           fC: [2, 6, 6],
+           type: "Item",
+           textureInfo: (0, ei.Cd)(ui),
+           weight: 1,
+           heldItemScale: 1,
+           stackable: !0,
```

#### 1620. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L15242-L15379` → after: `L9852-L9855`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R9852) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L9852-L9855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/100.js#L9852-L9855) · [Before (L15242-L15379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/100.js#L15242-L15379)

```diff
-     }
- 
-     function yV(VV, GV, FV) {
-       const kV = {
-         displayName: {
-           translationKey: `item:${GV}`
-         },
-         description: {
-           translationKey: `item:${GV}Description`
-         },
-         ttb: 600,
-         textureInfo: [`${FV}_top`, `${FV}_side`, "conveyor_belt_bottom"],
-         texturePerSide: [1, 1, 0, 2, 1, 1],
-         harvestType: "rock",
-         harvestLevel: 0,
-         showInCreativeInven: !1
- ... (122 more removed lines; see GitHub link above)
+     Ei["Moonstone Sword"] = {
+       ...Ei["Diamond Sword"],
+       displayName: {
+         translationKey: "item:moonstoneSword"
```

#### 1621. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L15381-L15382` → after: `L9857-L9861`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R9857) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L9857-L9861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/100.js#L9857-L9861) · [Before (L15381-L15382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/100.js#L15381-L15382)

```diff
-       dV = {
-         underside: "electric_drill_bottom"
+       textureInfo: "moonstone_sword",
+       showInCreativeInven: !1
+     }, Ei["Magmaward Fuel"] = {
+       displayName: {
+         translationKey: "item:magmawardFuel"
```

#### 1622. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L15384-L15385` → after: `L9863-L9864`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R9863) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L9863-L9864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/100.js#L9863-L9864) · [Before (L15384-L15385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/100.js#L15384-L15385)

```diff
-       XV = {
-         underside: "deep_drill_bottom"
+       description: {
+         translationKey: "item:magmawardFuelDescription"
```

#### 1623. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L15387-L15388` → after: `L9866-L9889`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R9866) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L9866-L9889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/100.js#L9866-L9889) · [Before (L15387-L15388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/100.js#L15387-L15388)

```diff
-       MV = {
-         backRuns: !0
+       type: "Item",
+       textureInfo: "magmaward_fuel",
+       weight: 1,
+       heldItemScale: 1,
+       stackable: !0,
+       showInCreativeInven: !1
+     };
+     for (const [wi, Bi, Li] of [
+         ["Raw Uranium", "rawUranium", "raw_uranium"],
+         ["Uranium Grit", "uraniumGrit", "uranium_grit"],
+         ["Uranium Pellet", "uraniumPellet", "uranium_pellet"],
+         ["Plutonium Pellet", "plutoniumPellet", "plutonium_pellet"],
+         ["Spent Pellet", "spentPellet", "spent_pellet"],
+         ["Glow Dust", "glowDust", "glow_dust"],
+         ["Biomass", "biomass", "biomass"],
+         ["Graphite", "graphite", "graphite"],
+ ... (8 more added lines; see GitHub link above)
```

#### 1624. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L15390-L15391` → after: `L9891-L9892`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R9891) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L9891-L9892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/100.js#L9891-L9892) · [Before (L15390-L15391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/100.js#L15390-L15391)

```diff
-       LV = {
-         backRuns: !0
+       description: {
+         translationKey: `item:${Bi}Description`
```

#### 1625. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L15393-L15394` → after: `L9894-L9908`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R9894) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L9894-L9908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/100.js#L9894-L9908) · [Before (L15393-L15394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/100.js#L15393-L15394)

```diff
-       jV = {
-         underside: "sky_tap_bottom"
+       type: "Item",
+       textureInfo: Li,
+       weight: 1,
+       heldItemScale: 1,
+       stackable: !0,
+       showInCreativeInven: !1
+     };
+     for (const [wi, Bi, Li] of [
+         ["Reactor Blueprint", "reactorBlueprint", "reactor_blueprint"],
+         ["Wrench", "wrench", "wrench"],
+         ["Advanced Coupler", "advancedCoupler", "advanced_coupler"],
+         ["Nova Coupler", "novaCoupler", "nova_upgrade"]
+       ]) Ei[wi] = {
+       displayName: {
+         translationKey: `item:${Bi}`
```

#### 1626. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L15396-L15397` → after: `L9910-L9911`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R9910) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L9910-L9911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/100.js#L9910-L9911) · [Before (L15396-L15397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/100.js#L15396-L15397)

```diff
-       RV = {
-         uniform: !0
+       description: {
+         translationKey: `item:${Bi}Description`
```

#### 1627. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L15399-L15551` → after: `L9913-L9918`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R9913) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L9913-L9918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/100.js#L9913-L9918) · [Before (L15399-L15551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/100.js#L15399-L15551)

```diff
-       eV = {
-         burner_drill_side: {
-           animationInterval: 200
-         },
-         crusher_side: {
-           animationInterval: 400,
-           interpolateFrames: !1
-         },
-         smelter_side: {
-           animationInterval: 650
-         },
-         press_side: {
-           animationInterval: 400,
-           interpolateFrames: !1
-         },
-         wire_mill_side: {
- ... (137 more removed lines; see GitHub link above)
+       type: "Item",
+       textureInfo: Li,
+       weight: 1,
+       heldItemScale: 1,
+       stackable: !1,
+       showInCreativeInven: !1
```

#### 1628. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L15553-L15670` → after: `L9920-L9923`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R9920) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L9920-L9923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/100.js#L9920-L9923) · [Before (L15553-L15670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/100.js#L15553-L15670)

```diff
- 
-     function IV(VV) {
-       return {
-         front: "output",
-         underside: `${VV}_bottom`,
-         mirroredSides: !0,
-         backRuns: !0
-       }
-     }
-     const dV = "Fluid Pipe",
-       XV = "Coolant Pipe";
- 
-     function MV(VV) {
-       return VV === dV || VV === XV
-     }
-     const LV = "Full",
- ... (102 more removed lines; see GitHub link above)
+     for (const wi of ["Arc Caster", "Power Coupler", "Advanced Coupler", "Nova Coupler"]) Ei[wi].firstPersonHeldRotationOffset = Ei.Flashlight.firstPersonHeldRotationOffset, Ei[wi].thirdPersonHeldRotationOffset = Ei.Flashlight.thirdPersonHeldRotationOffset;
+     for (const wi of [11, 12, 13, 14, 15]) Ei[`Core Tier ${wi}`] = {
+       displayName: {
+         translationKey: `item:coreTier${wi}`
```

#### 1629. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L15672-L15718` → after: `L9925-L9926`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R9925) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L9925-L9926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/100.js#L9925-L9926) · [Before (L15672-L15718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/100.js#L15672-L15718)

```diff
-       mV = "reactor_frame",
-       DV = 4,
-       CV = 4,
-       UV = 400;
- 
-     function JV(VV) {
-       let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 4,
-         FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "_running",
-         kV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 250;
-       return {
-         animTextures: Array.from({
-           length: GV
-         }, ((GV, kV) => `${VV}${FV}${kV}`)),
-         animationInterval: kV
-       }
-     }
- ... (31 more removed lines; see GitHub link above)
+       description: {
+         translationKey: `item:coreTier${wi}Description`
```

#### 1630. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L15720-L15722` → after: `L9928-L9940`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R9928) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L9928-L9940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/100.js#L9928-L9940) · [Before (L15720-L15722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/100.js#L15720-L15722)

```diff
-       WV = {
-         ...ZV,
-         altActionable: !0
+       type: "Item",
+       textureInfo: "core_tier_5",
+       weight: 1,
+       heldItemScale: 1,
+       stackable: !0,
+       showInCreativeInven: !1
+     };
+     for (const [wi, Bi, Li, Ci] of [
+         ["Jet Chestplate", "jetChestplate", "jetpack", 0],
+         ["Nova Jet Chestplate", "novaJetChestplate", "nova_jetpack", .27]
+       ]) Ei[wi] = {
+       displayName: {
+         translationKey: `item:${Bi}`
```

#### 1631. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L15724-L15850` → after: `L9942-L10145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R9942) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L9942-L10145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/100.js#L9942-L10145) · [Before (L15724-L15850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/100.js#L15724-L15850)

```diff
-       vV = {
-         ttb: 5e11,
-         drops: null
-       };
- 
-     function SV(VV, GV, FV, kV) {
-       return {
-         [VV]: GV,
-         [`${VV}|meta|rot1|${FV}`]: {
-           ...GV,
-           ...kV
-         }
-       }
-     }
- 
-     function PV(VV, GV, FV) {
- ... (111 more removed lines; see GitHub link above)
+       description: {
+         translationKey: `item:${Bi}Description`
+       },
+       type: "Armour",
+       textureInfo: Li,
+       weight: 1,
+       heldItemScale: 1,
+       stackable: !1,
+       armourReduction: Ci,
+       showInCreativeInven: !1
+     };
+     for (const [wi, Bi] of [
+         ["Helmet", .15],
+         ["Chestplate", .27],
+         ["Gauntlets", .13],
+         ["Leggings", .21],
+ ... (188 more added lines; see GitHub link above)
```

#### 1632. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L15852-L16715` → after: `L10147-L10153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R10147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L10147-L10153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/100.js#L10147-L10153) · [Before (L15852-L16715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/100.js#L15852-L16715)

```diff
-         textureInfo: VV,
-         texturePerSide: GV
-       } = kG(!0);
-       return HV("_Collider Focus", "Running", rV("collider", VV, {
-         altActionable: !0,
-         drops: null,
-         fC: [8, 3, 8]
-       }), [GV, GV, GV, GV])
-     }
- 
-     function KG() {
-       const VV = "wireless_terminal_top[rot[1";
-       return PV("Wireless Terminal", rV("wirelessTerminal", ["wireless_terminal_front", VV, ...uV("wireless_terminal_top"), "wireless_terminal_bottom", VV], {
-         altActionable: !0,
-         fC: [2, 6, 3]
-       }), fV.o)
- ... (848 more removed lines; see GitHub link above)
+         harvests: ui,
+         level: Ui
+       } = Ei[ii];
+       if ("rock" === ui && void 0 !== Ui)
+         for (let ei = 0; ei <= Ui; ei++) {
+           const ui = xi[ei];
+           (void 0 === ui || Ui < Ei[ui].level) && (xi[ei] = ii)
```

#### 1633. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L16717-L17160` → after: `L10155-L10163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R10155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L10155-L10163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/100.js#L10155-L10163) · [Before (L16717-L17160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/100.js#L16717-L17160)

```diff
-       }
-       return GV
-     }
- 
-     function ZV(VV, GV, FV) {
-       const kV = {};
-       for (const [iV, lV] of Object.entries(VV)) {
-         const VV = tV(iV),
-           fV = EV(VV, lV);
-         for (const lV of GV)
-           for (const GV of qV(iV) ? [0] : CV) {
-             kV[pV(VV, yV, lV | GV, null === FV || void 0 === FV ? void 0 : FV(lV))] = {
-               ...fV,
-               fW: DV.get(lV)
-             }
-           }
- ... (428 more removed lines; see GitHub link above)
+     }))], (() => {
+       Mi = oi, bi = Fi, Ji = xi
+     }), "itemDefinitions");
+     let Mi = (0, li.k)(oi, Ai),
+       bi = (0, li.k)(Fi, Ai),
+       Ji = (0, li.k)(xi, Ai);
+     (0, li.m)() ? (0, li.g)(Ai, {
+       after: mi.f
+     }) : Ai.finish()
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/101.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/101.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8)

#### 1. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/101.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/101.js#L4)

```diff
-   9939: (VV, GV, FV) => {
+   10077: (ii, ui, Ui) => {
```

#### 2. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L6` → after: `L6-L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L6-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/101.js#L6-L18) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/101.js#L6)

```diff
-       c: () => kV
+       C: () => Xi,
+       D: () => Zi,
+       H: () => Ii,
+       I: () => Pi,
+       e: () => ei,
+       g: () => Ri,
+       i: () => Qi,
+       m: () => Gi,
+       n: () => zi,
+       p: () => li,
+       t: () => mi,
+       x: () => Wi,
+       y: () => Di
```

#### 3. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L8` → after: `L20-L17160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L20-L17160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/101.js#L20-L17160) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/101.js#L8)

```diff
-     const kV = ["Boat", "Obsidian Boat", "Hovercraft", "Yellow Kart", "White Kart", "Red Kart", "Purple Kart", "Pink Kart", "Orange Kart", "Magenta Kart", "Lime Kart", "Light Gray Kart", "Light Blue Kart", "Green Kart", "Gray Kart", "Cyan Kart", "Brown Kart", "Blue Kart", "Black  … [truncated]
+     const ei = 55 == Ui.j ? ["Conveyor Belt", "Splitter", "Sorting Gate", "Belt Loader", "Fast Belt", "Belt Lift", "Belt Drop", "Belt Tunnel", "Express Belt", "Fast Loader"] : null,
+       Ri = .002,
+       Wi = 2,
+       mi = 3,
+       li = .5,
+       Gi = 200;
+ 
+     function Ii(ii, ui, Ui) {
+       let ei = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Ri;
+       return Math.max(0, Math.min((Ui - ii) * ei, ui))
+     }
+ 
+     function vi(ii, ui, Ui) {
+       let ei = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Ri;
+       const Wi = [];
+       let mi = ui;
+ ... (17125 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/102.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/102.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-43192cd6ec22bc7657b3715bbdbc15c35cd0833bef9279637318b762dd0507c4)

#### 1. `bundles/bloxd.io/chunks/js/102.js` (Changed code · before: `L4-L340` → after: `L4-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-43192cd6ec22bc7657b3715bbdbc15c35cd0833bef9279637318b762dd0507c4R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-43192cd6ec22bc7657b3715bbdbc15c35cd0833bef9279637318b762dd0507c4) · [After (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/102.js#L4-L8) · [Before (L4-L340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/102.js#L4-L340)

```diff
-   9946: (VV, GV, FV) => {
-     if (FV.d(GV, {
-         b: () => yV,
-         c: () => iV,
-         e: () => fV,
-         f: () => lV,
-         i: () => OV,
-         m: () => gV
-       }), 54 == FV.j) var kV = FV(9951);
-     const iV = ["Wood", "Stone", "Iron", "Gold", "Diamond", "Moonstone", "Magmasteel", "Sanguine", "Astral"],
-       lV = ["Blade", "Guard", "Handle"],
-       fV = {
-         Wood: {
-           material: "Wood",
-           baseSword: "Wood Sword",
-           value: 1,
- ... (321 more removed lines; see GitHub link above)
+   10146: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       d: () => ei
+     });
+     const ei = ["Boat", "Obsidian Boat", "Hovercraft", "Yellow Kart", "White Kart", "Red Kart", "Purple Kart", "Pink Kart", "Orange Kart", "Magenta Kart", "Lime Kart", "Light Gray Kart", "Light Blue Kart", "Green Kart", "Gray Kart", "Cyan Kart", "Brown Kart", "Blue Kart", "Black  … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/103.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/103.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-4be28ecaad83aac00c9bdb493b6f2ea515737b1089d0d91a0f97ceab6395ca4e)

#### 1. `bundles/bloxd.io/chunks/js/103.js` (Changed code · before: `L4-L35` → after: `L4-L339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-4be28ecaad83aac00c9bdb493b6f2ea515737b1089d0d91a0f97ceab6395ca4eR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-4be28ecaad83aac00c9bdb493b6f2ea515737b1089d0d91a0f97ceab6395ca4e) · [After (L4-L339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/103.js#L4-L339) · [Before (L4-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/103.js#L4-L35)

```diff
-   9958: (VV, GV, FV) => {
-     FV.d(GV, {
-       d: () => yV,
-       h: () => iV,
-       j: () => kV,
-       l: () => IV,
-       p: () => dV,
-       s: () => lV,
-       t: () => fV
-     });
-     const kV = 54 == FV.j ? [0, -.55, .15] : null,
-       iV = ["Off Roader", "Hovercraft", "Armored Car", "Motorcycle", "Muscle Car", "Truck", "Monster Truck", "F1 Racer", "Police Interceptor", "Amphibious Buggy", "City Mini"];
- 
-     function lV(VV) {
-       return `Car Dash ${VV} Silhouette`
-     }
- ... (16 more removed lines; see GitHub link above)
+   10152: (ii, ui, Ui) => {
+     if (Ui.d(ui, {
+         b: () => Gi,
+         e: () => Ri,
+         i: () => mi,
+         k: () => Wi,
+         n: () => Oi,
+         o: () => zi
+       }), 55 == Ui.j) var ei = Ui(10161);
+     const Ri = ["Wood", "Stone", "Iron", "Gold", "Diamond", "Moonstone", "Magmasteel", "Sanguine", "Astral"],
+       Wi = ["Blade", "Guard", "Handle"],
+       mi = {
+         Wood: {
+           material: "Wood",
+           baseSword: "Wood Sword",
+           value: 1,
+ ... (320 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/104.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/104.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9)

#### 1. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/104.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/104.js#L4)

```diff
-   7670: (VV, GV, FV) => {
+   10168: (ii, ui, Ui) => {
```

#### 2. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L6-L9` → after: `L6-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/104.js#L6-L8) · [Before (L6-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/104.js#L6-L9)

```diff
-       d: () => RF,
-       e: () => VF,
-       g: () => bG,
-       h: () => CG,
+       b: () => Gi,
+       f: () => Ri,
+       j: () => ei,
```

#### 3. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L11-L12` → after: `L10-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L10-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/104.js#L10-L12) · [Before (L11-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/104.js#L11-L12)

```diff
-       l: () => LF,
-       m: () => WG
+       o: () => vi,
+       s: () => Wi,
+       v: () => mi
```

#### 4. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L14-L50` → after: `L14-L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L14-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/104.js#L14-L15) · [Before (L14-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/104.js#L14-L50)

```diff
-     var kV = FV(3374);
-     const iV = Function.prototype.toString,
-       lV = RegExp.prototype.exec,
-       fV = Reflect.apply,
-       KV = Function.prototype.call,
-       yV = Function.prototype.apply,
-       IV = Function.prototype.bind,
-       dV = Object.defineProperty,
-       XV = Uint8Array;
-     let MV, LV;
-     try {
-       MV = globalThis.crypto, LV = void 0 === MV || null === MV ? void 0 : MV.getRandomValues
-     } catch {}
-     const jV = "bloxdBindApply";
-     let RV;
-     try {
- ... (21 more removed lines; see GitHub link above)
+     const ei = 55 == Ui.j ? [0, -.55, .15] : null,
+       Ri = ["Off Roader", "Hovercraft", "Armored Car", "Motorcycle", "Muscle Car", "Truck", "Monster Truck", "F1 Racer", "Police Interceptor", "Amphibious Buggy", "City Mini"];
```

#### 5. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L52-L103` → after: `L17-L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L17-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/104.js#L17-L18) · [Before (L52-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/104.js#L52-L103)

```diff
-     function cV(VV, GV) {
-       return VV === `function ${GV}() { [native code] }` || VV === `function ${GV}() {\n    [native code]\n}`
-     }
-     const pV = 0,
-       aV = 1,
-       BV = 2;
-     let mV = pV;
- 
-     function DV(VV, GV, FV) {
-       if (mV === BV && qV === wV && ! function() {
-           const VV = tV;
-           return TV >= gV && (AV(LV, MV, [VV]), TV = 0), VV[TV++] < 256 / eV
-         }()) return function(VV, GV, FV) {
-         return AV(VV, GV, FV ?? 0)
-       }(...arguments);
-       if (mV === pV || qV === oV) return fV(VV, GV, FV);
- ... (36 more removed lines; see GitHub link above)
+     function Wi(ii) {
+       return `Car Dash ${ii} Silhouette`
```

#### 6. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L107-L137` → after: `L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R22) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/104.js#L22) · [Before (L107-L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/104.js#L107-L137)

```diff
-       CV = VV >= 3 ? DV : fV, mV = VV % 3
-     }
-     const uV = Function.prototype.toString,
-       rV = Object.getOwnPropertyDescriptor,
-       ZV = Object.prototype.hasOwnProperty,
-       WV = RegExp.prototype.exec,
-       vV = TextEncoder.prototype.encodeInto,
-       SV = String.prototype.startsWith,
-       PV = Number.prototype.toString,
-       HV = WeakMap.prototype.get,
-       nV = WeakMap.prototype.set,
-       xV = /^function ([\w$ ]*)\(\) \{\s*\[native code\]\s*\}$/,
-       sV = new TextEncoder,
-       NV = new Uint8Array(1024),
-       zV = 9999999,
-       bV = /^(wh:[^#]+)#[abnps]\d{1,7}\.[0-9a-z]{1,7}$/,
- ... (15 more removed lines; see GitHub link above)
+       return li(Wi(ii))
```

#### 7. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L141-L146` → after: `L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/104.js#L26) · [Before (L141-L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/104.js#L141-L146)

```diff
-       if (VV.length < 2 || "w" !== VV[0] || "b" !== VV[1]) return null;
-       if (2 === VV.length) return "load";
-       if (3 === VV.length || ":" !== VV[2]) return null;
-       let GV = 3;
-       for (; GV < VV.length && ":" !== VV[GV];) GV++;
-       return GV === VV.length ? "load" : kG(VV, GV + 1, "ahead") ? "ahead" : kG(VV, GV + 1, "reload") ? "reload" : "optional"
+       return `INTERNAL_MESH_Dash ${ii.replace(/^Car Dash /,"")}`
```

#### 8. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L149-L153` → after: `L30-L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L30-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/104.js#L30-L31) · [Before (L149-L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/104.js#L149-L153)

```diff
-     function kG(VV, GV, FV) {
-       if (VV.length - GV !== FV.length) return !1;
-       for (let kV = 0; kV < FV.length; kV++)
-         if (VV[GV + kV] !== FV[kV]) return !1;
-       return !0
+     function Ii(ii) {
+       return `Car Dash Driver ${ii}`
```

#### 9. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L157-L498` → after: `L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/104.js#L35) · [Before (L157-L498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/104.js#L157-L498)

```diff
-       return "load" === FG(VV)
-     }
-     const lG = Function.prototype.toString,
-       fG = Object.getOwnPropertyDescriptor,
-       KG = RegExp.prototype.exec,
-       yG = Object.prototype.hasOwnProperty,
-       IG = Set.prototype.has,
-       dG = WeakMap.prototype.get,
-       XG = WeakMap.prototype.set,
-       MG = Reflect.get,
-       LG = Object.getPrototypeOf,
-       jG = Date.now,
-       RG = "undefined" === typeof WebAssembly ? void 0 : WebAssembly;
- 
-     function eG(VV, GV, FV) {
-       return {
- ... (326 more removed lines; see GitHub link above)
+       return li(Ii(ii))
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/105.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/105.js` (58 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8)

#### 1. `bundles/bloxd.io/chunks/js/105.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/105.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/105.js#L2)

```diff
- export const ids = [105, 281, 282];
+ export const ids = [105];
```

#### 2. `bundles/bloxd.io/chunks/js/105.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/105.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/105.js#L4)

```diff
-   39251: (VV, GV, FV) => {
+   7858: (ii, ui, Ui) => {
```

#### 3. `bundles/bloxd.io/chunks/js/105.js` (Changed code · before: `L9-L21` → after: `L11-L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8) · [After (L11-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/105.js#L11-L50) · [Before (L9-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/105.js#L9-L21)

```diff
-       o: () => lV
-     });
-     var kV = FV(169),
-       iV = FV(39253);
- 
-     function lV(VV) {
-       return Object.entries(VV).sort(((VV, GV) => GV[1] - VV[1]))
-     }
- 
-     function fV(VV, GV) {
-       var FV, kV;
-       return null !== (FV = null === GV || void 0 === GV || null === (kV = GV[VV]) || void 0 === kV ? void 0 : kV.icon) && void 0 !== FV ? FV : `${VV} Enchantment`
-     }
+       p: () => XU,
+       r: () => xu
+     });
+     var ei = Ui(3390);
+     const Ri = Function.prototype.toString,
+       Wi = RegExp.prototype.exec,
+       mi = Reflect.apply,
+       li = Function.prototype.call,
+       Gi = Function.prototype.apply,
+       Ii = Function.prototype.bind,
+       vi = Object.defineProperty,
+       Si = Uint8Array;
+     let Pi, Di;
+     try {
+       Pi = globalThis.crypto, Di = void 0 === Pi || null === Pi ? void 0 : Pi.getRandomValues
+     } catch {}
+ ... (24 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/105.js` (Changed code · before: `L24-L25` → after: `L53`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8R53) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8) · [After (L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/105.js#L53) · [Before (L24-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/105.js#L24-L25)

```diff
-       var FV;
-       return `${VV}\xa0${null!==(FV=(0,kV.A)(GV))&&void 0!==FV?FV:GV}`
+       return ii === `function ${ui}() { [native code] }` || ii === `function ${ui}() {\n    [native code]\n}`
```

#### 5. `bundles/bloxd.io/chunks/js/105.js` (Changed code · before: `L29-L58` → after: `L61-L86`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8R61) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8) · [After (L61-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/105.js#L61-L86) · [Before (L29-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/105.js#L29-L58)

```diff
-       const yV = lV(GV),
-         IV = (0, kV.lb)(VV);
-       IV.push(VV ? "\n\n" : "\n");
-       for (const [kV, iV] of yV) IV.push({
-         icon: fV(kV, FV),
-         style: {
-           fontSize: "1.5rem"
-         }
-       }), IV.push({
-         str: `${KV(kV,iV)}\n`
-       });
-       IV.push({
-         str: "\n"
-       });
-       for (const [kV, lV] of yV) {
-         var dV, XV;
- ... (14 more removed lines; see GitHub link above)
+       if (Vi === ni && Ti === di && ! function() {
+           const ii = ti;
+           return gi >= zi && (qi(Di, Pi, [ii]), gi = 0), ii[gi++] < 256 / Qi
+         }()) return function(ii, ui, Ui) {
+         return qi(ii, ui, Ui ?? 0)
+       }(...arguments);
+       if (Vi === ki || Ti === si) return mi(ii, ui, Ui);
+       let ei;
+       Vi = ki;
+       try {
+         Ti === Yi && (Ti = Oi, Ti = function() {
+           const ii = mi(Ri, mi, []);
+           if (ri(ii, "apply")) return si;
+           if (null === mi(Wi, /\(\.\.\.arguments\)/, [ii]) && null === mi(Wi, /^function\s*\(\.\.\.[\w$]+\)/, [ii])) return si;
+           if ("function" !== typeof Xi || "function" !== typeof li || "function" !== typeof Gi || "function" !== typeof Ii || "function" !== typeof vi || "function" !== typeof Di || "function" !== typeof Si || !ri(mi(Ri, li, []), "call") || !ri(mi(Ri, Gi, []), "apply") || !ri(mi( … [truncated]
+           const ui = Xi,
+ ... (10 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/105.js` (Changed code · before: `L60-L103` → after: `L88-L91`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8R88) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8) · [After (L88-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/105.js#L88-L91) · [Before (L60-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/105.js#L60-L103)

```diff
-         }), IV.push({
-           str: "\n"
-         })
-       }
-       return IV
-     }
-   },
-   39322: (VV, GV, FV) => {
-     FV.d(GV, {
-       c: () => RV,
-       e: () => XV,
-       i: () => MV,
-       l: () => dV,
-       n: () => gV,
-       q: () => jV,
-       s: () => LV,
- ... (28 more removed lines; see GitHub link above)
+           return qi = ui, di
+         }()), ei = mi(ii, ui, Ui)
+       } catch (Zi) {
+         throw Ti = si, Zi
```

#### 7. `bundles/bloxd.io/chunks/js/105.js` (Changed code · before: `L105` → after: `L93`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8R93) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8) · [After (L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/105.js#L93) · [Before (L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/105.js#L105)

```diff
-       return iV
+       return Vi = ni, ei
```

#### 8. `bundles/bloxd.io/chunks/js/105.js` (Changed code · before: `L107` → after: `L95`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8R95) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8) · [After (L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/105.js#L95) · [Before (L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/105.js#L107)

```diff
-     const RV = 15;
+     let Ei = mi;
```

#### 9. `bundles/bloxd.io/chunks/js/105.js` (Changed code · before: `L109-L110` → after: `L97-L98`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8R97) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8) · [After (L97-L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/105.js#L97-L98) · [Before (L109-L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/105.js#L109-L110)

```diff
-     function eV(VV, GV, FV) {
-       return FV || !VV && !GV ? "still" : VV && GV ? "glint_animated" : VV ? "glint" : "animated"
+     function fi() {
+       return (Ei === mi ? 0 : 3) + Vi
```

#### 10. `bundles/bloxd.io/chunks/js/105.js` (Changed code · before: `L113-L114` → after: `L101-L103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8R101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8) · [After (L101-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/105.js#L101-L103) · [Before (L113-L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/105.js#L113-L114)

```diff
-     function gV(VV) {
-       return VV.some((VV => VV >>> 16 > 0))
+     function Ni() {
+       const ii = fi();
+       return Ei = mi, ii
```

#### 11. `bundles/bloxd.io/chunks/js/105.js` (Changed code · before: `L118-L128` → after: `L107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8R107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8) · [After (L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/105.js#L107) · [Before (L118-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/105.js#L118-L128)

```diff
-       const GV = void 0 !== VV.pet && null !== (0, KV.h)(VV.pet),
-         FV = void 0 !== VV.aura && null !== (0, KV.g)(VV.aura);
-       return !(!GV && !FV) || iV.p.some((GV => {
-         var FV, kV;
-         const iV = VV[GV],
-           KV = void 0 === iV || null === (FV = (0, lV.f)(GV, iV)) || void 0 === FV ? void 0 : FV.attachments;
-         return null !== (kV = null === KV || void 0 === KV ? void 0 : KV.some((VV => {
-           var GV;
-           return void 0 !== VV.animation || void 0 !== (0, fV.b)(null !== (GV = VV.texture) && void 0 !== GV ? GV : VV.modelGlb)
-         }))) && void 0 !== kV && kV
-       }))
+       Ei = ii >= 3 ? Hi : mi, Vi = ii % 3
```

#### 12. `bundles/bloxd.io/chunks/js/105.js` (Changed code · before: `L132-L168` → after: `L126-L132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8R126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8) · [After (L126-L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/105.js#L126-L132) · [Before (L132-L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/105.js#L132-L168)

```diff
-       var GV, FV;
-       const kV = null === VV || void 0 === VV || null === (GV = VV.attributes) || void 0 === GV || null === (FV = GV.customAttributes) || void 0 === FV ? void 0 : FV.enchantmentTier,
-         iV = "string" === typeof kV ? /^Tier ([1-5])$/.exec(kV) : null;
-       return null === iV ? 0 : Number(iV[1])
-     }
-   },
-   39257: (VV, GV, FV) => {
-     FV.d(GV, {
-       B: () => eV,
-       d: () => jV,
-       h: () => qV,
-       l: () => OV,
-       o: () => XV,
-       p: () => MV,
-       q: () => tV,
-       r: () => RV,
- ... (21 more removed lines; see GitHub link above)
+       if ("function" !== typeof ii) return "#a0.0";
+       const ui = Ei(Mi, iu, [ii]);
+       if (void 0 !== ui) return ui;
+       const Ui = Ei(Ki, ii, []),
+         ei = Ui.length > Li ? Li : Ui.length,
+         Ri = `#${function(ii,ui){const Ui=Ei(Fi,Ji,[ui]);if(null===Ui)return"s";const ei=Ui[1];if("ProxyObject"===ei)return"p";if(""!==ei)return Ei(ai,ei,["bound "])?"b":"n";try{const ui=ci(ii,"name"),Ui=void 0!==ui&&Ei(oi,ui,["value"])?ui.value:void 0;return"string"===typeof Ui& … [truncated]
+       return Ei(bi, iu, [ii, Ri]), Ri
```

#### 13. `bundles/bloxd.io/chunks/js/105.js` (Changed code · before: `L172-L185` → after: `L137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8R137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8) · [After (L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/105.js#L137) · [Before (L172-L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/105.js#L172-L185)

```diff
-       return VV.creative && !VV.chest && GV >= VV.player.length
-     }
- 
-     function LV(VV, GV) {
-       var FV, iV;
-       const lV = VV.player.length;
-       if (GV >= lV || !VV.chest) return [0, lV - kV.e.length];
-       const [fV, KV] = null !== (FV = null === (iV = (0, yV.e)(VV.chest.type)) || void 0 === iV ? void 0 : iV.quickMoveRange) && void 0 !== FV ? FV : [0, VV.chest.numSlots];
-       return [lV + fV, lV + KV]
-     }
- 
-     function jV(VV) {
-       var GV;
-       return null !== (GV = VV.amount) && void 0 !== GV ? GV : 0
+       return "load" === ui ? `wb:${ii}` : `wb:${ii}:${ui}`
```

#### 14. `bundles/bloxd.io/chunks/js/105.js` (Changed code · before: `L189` → after: `L141-L146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8R141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8) · [After (L141-L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/105.js#L141-L146) · [Before (L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/105.js#L189)

```diff
-       return 0 === VV.button || void 0 === VV.button
+       if (ii.length < 2 || "w" !== ii[0] || "b" !== ii[1]) return null;
+       if (2 === ii.length) return "load";
+       if (3 === ii.length || ":" !== ii[2]) return null;
+       let ui = 3;
+       for (; ui < ii.length && ":" !== ii[ui];) ui++;
+       return ui === ii.length ? "load" : Wu(ii, ui + 1, "ahead") ? "ahead" : Wu(ii, ui + 1, "reload") ? "reload" : "optional"
```

#### 15. `bundles/bloxd.io/chunks/js/105.js` (Changed code · before: `L192-L193` → after: `L149-L153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8R149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8) · [After (L149-L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/105.js#L149-L153) · [Before (L192-L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/105.js#L192-L193)

```diff
-     function eV(VV) {
-       return !!VV.shiftKey
+     function Wu(ii, ui, Ui) {
+       if (ii.length - ui !== Ui.length) return !1;
+       for (let ei = 0; ei < Ui.length; ei++)
+         if (ii[ui + ei] !== Ui[ei]) return !1;
+       return !0
```

#### 16. `bundles/bloxd.io/chunks/js/105.js` (Changed code · before: `L197-L205` → after: `L157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8R157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8) · [After (L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/105.js#L157) · [Before (L197-L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/105.js#L197-L205)

```diff
-       return "touches" in VV || "touch" === VV.pointerType || "pen" === VV.pointerType
-     }
-     const YV = new Set,
-       wV = 50;
- 
-     function oV(VV, GV) {
-       var FV;
-       const kV = null === (FV = VV[GV]) || void 0 === FV ? void 0 : FV.displayName;
-       return (0, lV.E)(kV) ? "string" !== typeof GV ? "" : (!YV.has(GV) && YV.size < wV && (YV.add(GV), console.warn(`No item called "${GV}", so its hover shows the name as given`)), GV) : kV
+       return "load" === Ru(ii)
```

#### 17. `bundles/bloxd.io/chunks/js/105.js` (Changed code · before: `L422-L438` → after: `L173-L177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8R173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8) · [After (L173-L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/105.js#L173-L177) · [Before (L422-L438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/105.js#L422-L438)

```diff
-         name: pV,
-         desc: mV,
-         fontStyle: null !== (qV = AV.customAttributes) && void 0 !== qV && qV.author ? "italic" : "normal"
-       }
-     }
- 
-     function tV(VV, GV, FV, kV) {
-       const iV = XV(VV, FV),
-         lV = XV(VV, kV);
-       if (!iV) return !1;
-       const fV = GV[iV.name].armourReduction,
-         KV = GV[lV.name].armourReduction;
-       if (KV === fV) {
-         var yV, IV, dV, MV;
-         const VV = null !== (yV = null === (IV = iV.attributes.customAttributes) || void 0 === IV ? void 0 : IV.enchantmentTier) && void 0 !== yV ? yV : "Tier 0",
-           GV = null !== (dV = null === (MV = lV.attributes.customAttributes) || void 0 === MV ? void 0 : MV.enchantmentTier) && void 0 !== dV ? dV : "Tier 0";
- ... (1 more removed lines; see GitHub link above)
+         code: ii,
+         holder: ui,
+         key: Ui,
+         ...arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {},
+         native: new RegExp(`^function (get )?${Ui}\\(\\) \\{\\s*\\[native code\\]\\s*\\}$`)
```

#### 18. `bundles/bloxd.io/chunks/js/105.js` (Changed code · before: `L443-L453` → after: `L181-L182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8R181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8) · [After (L181-L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/105.js#L181-L182) · [Before (L443-L453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/105.js#L443-L453)

```diff
-     function qV(VV) {
-       let GV;
-       if ("number" === typeof VV) {
-         const FV = document.querySelector(`[data-inven-idx="${VV}"]`);
-         if (!FV) return null;
-         GV = FV.getBoundingClientRect()
-       } else GV = VV.getBoundingClientRect();
-       return {
-         x: GV.left + GV.width / 2,
-         y: GV.top + GV.height / 2
-       }
+     function du() {
+       return zu
```

#### 19. `bundles/bloxd.io/chunks/js/105.js` (Changed code · before: `L455-L471` → after: `L184-L185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8R184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8) · [After (L184-L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/105.js#L184-L185) · [Before (L455-L471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/105.js#L455-L471)

```diff
-   },
-   39135: (VV, GV, FV) => {
-     FV.d(GV, {
-       c: () => LV,
-       e: () => jV,
-       g: () => RV
-     });
-     var kV = FV(1649),
-       iV = FV(76),
-       lV = FV(39138),
-       fV = FV(1832),
-       KV = FV(7017),
-       yV = FV(4248),
-       IV = FV(116),
-       dV = FV(2696),
-       XV = FV(1988),
- ... (1 more removed lines; see GitHub link above)
+     const su = zu?.Instance.prototype,
+       Ou = zu?.Memory.prototype;
```

#### 20. `bundles/bloxd.io/chunks/js/105.js` (Changed code · before: `L473-L509` → after: `L187-L188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8R187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8) · [After (L187-L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/105.js#L187-L188) · [Before (L473-L509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/105.js#L473-L509)

```diff
-     function LV(VV) {
-       let {
-         show: GV,
-         onClose: FV
-       } = VV;
-       const {
-         requestedGameNameWithVariation: iV,
-         lobbyName: lV,
-         shownLobbyName: fV
-       } = (0, dV.i)("connectedGame"), LV = (0, yV.d)(iV, lV, !1);
-       return IV.featureFlags.canUseInviteLinks && (0, MV.jsx)(KV.d, {
-         className: "InviteLinkBoxBackgroundScreen",
-         show: GV,
-         close: FV,
-         padShowsHud: !0,
-         togglePointerLock: !1,
- ... (21 more removed lines; see GitHub link above)
+     function tu() {
+       return Ou
```

#### 21. `bundles/bloxd.io/chunks/js/105.js` (Changed code · before: `L512-L517` → after: `L197-L201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8R197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8) · [After (L197-L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/105.js#L197-L201) · [Before (L512-L517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/105.js#L512-L517)

```diff
-     function jV() {
-       var VV;
-       const GV = null !== (VV = RV(IV.featureFlags.canUseInviteLinks)) && void 0 !== VV ? VV : "Loading Link...";
-       return IV.featureFlags.canUseInviteLinks && (0, MV.jsx)(lV.c, {
-         text: GV
-       })
+     function hu(ii, ui) {
+       for (let Ui = ii; void 0 !== Ui && null !== Ui; Ui = Xu(Ui)) {
+         const ii = Gu(Ui, ui);
+         if (ii) return ii
+       }
```

#### 22. `bundles/bloxd.io/chunks/js/105.js` (Changed code · before: `L521-L532` → after: `L259-L264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8R259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8) · [After (L259-L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/105.js#L259-L264) · [Before (L521-L532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/105.js#L521-L532)

```diff
-       const [GV, FV] = (0, iV.useState)(null);
-       return (0, iV.useEffect)((() => {
-         if (!VV) return;
-         let GV = !0;
-         return (0, fV.E)().then((VV => {
-           GV && FV(VV)
-         })).catch((VV => {
-           console.error("Failed to get invite link:", VV)
-         })), () => {
-           GV = !1
-         }
-       }), [VV]), GV
+       let ui;
+       try {
+         const Ui = Zu(globalThis, ii);
+         ui = "function" === typeof Ui ? Ui.prototype : void 0
+       } catch {}
+       return () => ui
```

#### 23. `bundles/bloxd.io/chunks/js/105.js` (Changed code · before: `L554-L626` → after: `L267-L268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8R267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8) · [After (L267-L268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/105.js#L267-L268) · [Before (L554-L626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/105.js#L554-L626)

```diff
-     function gV(VV) {
-       let {
-         tabs: GV,
-         value: FV,
-         onChange: kV,
-         ariaLabel: gV,
-         reselectable: YV,
-         rowRef: wV,
-         swipeable: oV = !1,
-         dropdown: OV = !1
-       } = VV;
-       const tV = (0, lV.useRef)(null),
-         qV = null !== wV && void 0 !== wV ? wV : tV,
-         {
-           tabs: AV,
-           body: TV,
- ... (57 more removed lines; see GitHub link above)
+     function ku(ii, ui, Ui) {
+       return Ui.map((Ui => Yu(ii, ui, Ui)))
```

#### 24. `bundles/bloxd.io/chunks/js/105.js` (Changed code · before: `L628-L660` → after: `L270-L278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8R270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8) · [After (L270-L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/105.js#L270-L278) · [Before (L628-L660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/105.js#L628-L660)

```diff
-   },
-   39062: (VV, GV, FV) => {
-     FV.d(GV, {
-       c: () => jV,
-       e: () => RV
-     });
-     var kV = FV(1414),
-       iV = FV.n(kV),
-       lV = FV(76),
-       fV = FV(39059),
-       KV = FV(39069),
-       yV = FV(39081),
-       IV = FV(39087),
-       dV = FV(1463),
-       XV = FV(1186),
-       MV = FV(5293),
- ... (17 more removed lines; see GitHub link above)
+     const ju = Yu("rx", ru("HTMLCanvasElement"), "getContext"),
+       nu = ["createShader", "shaderSource", "compileShader", "createProgram", "linkProgram", "useProgram", "drawArrays", "drawElements", "depthFunc", "depthMask", "enable", "disable", "blendFuncSeparate", "colorMask"],
+       Vu = {
+         webgpu: [...ku("gd", ru("GPUDevice"), ["createShaderModule", "createRenderPipeline", "createCommandEncoder"]), ...ku("gq", ru("GPUQueue"), ["submit", "writeBuffer"]), ...ku("ge", ru("GPUCommandEncoder"), ["beginRenderPass", "finish"]), ...ku("gp", ru("GPURenderPassEncoder … [truncated]
+         webgl: [...ku("g2", ru("WebGL2RenderingContext"), [...nu, "drawArraysInstanced", "drawElementsInstanced"]), ju],
+         webgl1: [...ku("g1", ru("WebGLRenderingContext"), nu), ju]
+       };
+     let Hu = [];
+     const Eu = new WeakMap;
```

#### 25. `bundles/bloxd.io/chunks/js/105.js` (Changed code · before: `L662-L727` → after: `L280-L286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8R280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8) · [After (L280-L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/105.js#L280-L286) · [Before (L662-L727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/105.js#L662-L727)

```diff
-     function RV(VV) {
-       let {
-         tabs: GV,
-         value: FV,
-         onChange: kV,
-         ariaLabel: jV,
-         reselectable: RV = !1,
-         swipeable: eV = !1,
-         tabsRef: gV,
-         tallTabs: YV = !1,
-         children: wV
-       } = VV;
-       const oV = (0, XV.g)(dV.j),
-         {
-           pageTabs: OV
-         } = (0, lV.useContext)(fV.h);
- ... (50 more removed lines; see GitHub link above)
+     function fu(ii, ui) {
+       const Ui = Ni();
+       try {
+         Ei(Du, Eu, [ii, ui])
+       } finally {
+         yi(Ui)
+       }
```

#### 26. `bundles/bloxd.io/chunks/js/105.js` (Changed code · before: `L749-L777` → after: `L290-L296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8R290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8) · [After (L290-L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/105.js#L290-L296) · [Before (L749-L777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/105.js#L749-L777)

```diff
-       let {
-         className: GV,
-         labelClassName: FV,
-         quiet: kV,
-         titled: iV,
-         analyticsClick: lV
-       } = VV;
-       const {
-         t: fV
-       } = (0, XV.D)(), yV = fV("settingsMenu:exitGame");
-       return (0, jV.jsx)(LV.N, {
-         quiet: kV,
-         className: GV,
-         analyticsClick: lV,
-         title: iV ? yV : void 0,
-         touchPressOn: "pointerup",
- ... (13 more removed lines; see GitHub link above)
+       try {
+         const ui = DU(ii),
+           Ui = Ei(Pu, Eu, [ui]);
+         return uU(Ui, ii) ? yu(ii, !0) : `${yu(ii,!1)}${uu(Ui??ui)}`
+       } catch {
+         return `${yu(ii,!1)}${uu(void 0)}`
+       }
```

#### 27. `bundles/bloxd.io/chunks/js/105.js` (Changed code · before: `L779` → after: `L298-L299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8R298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8) · [After (L298-L299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/105.js#L298-L299) · [Before (L779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/105.js#L779)

```diff
-     const eV = (0, kV.memo)((function(VV) {
+ 
+     function yu(ii, ui) {
```

#### 28. `bundles/bloxd.io/chunks/js/105.js` (Changed code · before: `L781` → after: `L301-L302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8R301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8) · [After (L301-L302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/105.js#L301-L302) · [Before (L781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/105.js#L781)

```diff
-         place: GV
+         code: Ui,
+         key: ei
```

#### 29. `bundles/bloxd.io/chunks/js/105.js` (Changed code · before: `L783-L823` → after: `L304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8R304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8) · [After (L304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/105.js#L304) · [Before (L783-L823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/105.js#L783-L823)

```diff
-       const {
-         gameState: FV
-       } = (0, fV.l)(["gameState"]), kV = (0, dV.Q)((0, IV.d)((0, yV.k)()));
-       return "inGame" !== FV || "page" !== (null === kV || void 0 === kV ? void 0 : kV.kind) ? null : (0, jV.jsx)(RV, {
-         quiet: !0,
-         className: lV()("MenuPageLeave", {
-           MenuPageLeaveInBar: "bar" === GV,
-           MenuPageLeaveOnTabs: "tabs" === GV
-         }),
-         labelClassName: "MenuPageLeaveLabel",
-         titled: "bar" === GV,
-         analyticsClick: {
-           id: "menu.leave_lobby",
-           value: (0, dV.q)(kV)
-         }
-       })
- ... (25 more removed lines; see GitHub link above)
+       return `wh:${Ui}${ui?"-dbg":""}:${ei}`
```

#### 30. `bundles/bloxd.io/chunks/js/105.js` (Changed code · before: `L828` → after: `L308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8R308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8) · [After (L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/105.js#L308) · [Before (L828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/105.js#L828)

```diff
-       return wV(VV + XV)
+       return Object.values(Vu).flatMap((ui => ui.map((ui => yu(ui, ii)))))
```

#### 31. `bundles/bloxd.io/chunks/js/105.js` (Changed code · before: `L830-L831` → after: `L310-L312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8R310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8) · [After (L310-L312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/105.js#L310-L312) · [Before (L830-L831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/105.js#L830-L831)

```diff
-     let LV = 0,
-       jV = 0;
+     const cu = new Set(Ku(!0)),
+       ou = new Set([...Ku(!1), ...cu]),
+       Fu = yu(ju, !1);
```

#### 32. `bundles/bloxd.io/chunks/js/105.js` (Changed code · before: `L834-L838` → after: `L315`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8R315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8) · [After (L315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/105.js#L315) · [Before (L834-L838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/105.js#L834-L838)

```diff
-       (0, kV.useEffect)((() => {
-         if (VV) return YV(LV + 1, jV), () => {
-           YV(LV - 1, jV)
-         }
-       }), [VV])
+       Hu = Vu[ii]
```

#### 33. `bundles/bloxd.io/chunks/js/105.js` (Changed code · before: `L842-L850` → after: `L319`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8R319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8) · [After (L319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/105.js#L319) · [Before (L842-L850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/105.js#L842-L850)

```diff
-       (0, kV.useEffect)((() => {
-         if (VV) return lV.e.set({
-           isChatFoldedByPostMatch: !0
-         }), () => {
-           lV.e.set({
-             isChatFoldedByPostMatch: !1
-           })
-         }
-       }), [VV])
+       return Ei(Su, ou, [ii])
```

#### 34. `bundles/bloxd.io/chunks/js/105.js` (Changed code · before: `L854-L868` → after: `L323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8R323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8) · [After (L323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/105.js#L323) · [Before (L854-L868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/105.js#L854-L868)

```diff
-       (0, kV.useEffect)((() => {
-         if (VV) return YV(LV, jV + 1), () => {
-           YV(LV, jV - 1)
-         }
-       }), [VV])
-     }
- 
-     function YV(VV, GV) {
-       LV = VV, jV = GV, lV.e.set({
-         isUiHiddenByPostMatch: VV > 0
-       });
-       const FV = VV + GV > 0;
-       FV !== fV && (fV = FV, KV.forEach((VV => {
-         VV(FV)
-       })))
+       return new Set(gu.filter((ui => ui.tier === ii)).map((ii => `wh:${ii.code}`)))
```

#### 35. `bundles/bloxd.io/chunks/js/105.js` (Changed code · before: `L872-L882` → after: `L331`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8R331) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8) · [After (L331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/105.js#L331) · [Before (L872-L882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/105.js#L872-L882)

```diff
-       const [GV, FV] = (0, kV.useState)(null);
-       return (0, kV.useEffect)((() => {
-         const GV = VV - performance.now();
-         if (GV <= 0) return void FV(VV);
-         const kV = window.setTimeout((() => {
-           FV(VV)
-         }), GV);
-         return () => {
-           window.clearTimeout(kV)
-         }
-       }), [VV]), GV === VV || performance.now() >= VV
+       return Ei(Su, wu, [ii])
```

#### 36. `bundles/bloxd.io/chunks/js/105.js` (Changed code · before: `L896-L941` → after: `L335`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8R335) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8) · [After (L335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/105.js#L335) · [Before (L896-L941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/105.js#L896-L941)

```diff
-       const GV = Math.floor(VV / 3600),
-         FV = Math.floor(VV % 3600 / 60),
-         kV = Math.floor(VV % 60),
-         iV = `${FV.toString().padStart(2,"0")}:${kV.toString().padStart(2,"0")}`;
-       return GV > 0 ? `${GV}:${iV}` : iV
-     }
-     const IV = (0, kV.memo)((function(VV) {
-       let {
-         className: GV
-       } = VV;
-       const {
-         recording: FV,
-         seconds: kV
-       } = (0, fV.i)("replayRecorder");
-       return FV ? (0, KV.jsxs)("div", {
-         className: lV()("RecordingIndicator", GV),
- ... (30 more removed lines; see GitHub link above)
+       return Ei(Su, Ju, [ii])
```

#### 37. `bundles/bloxd.io/chunks/js/105.js` (Changed code · before: `L945-L958` → after: `L339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8R339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8) · [After (L339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/105.js#L339) · [Before (L945-L958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/105.js#L945-L958)

```diff
-       fV(lV, VV, iV.b.cantOpen.text)
-     }
-   },
-   39499: (VV, GV, FV) => {
-     FV.d(GV, {
-       c: () => lV
-     });
-     var kV = FV(2696),
-       iV = FV(6640);
- 
-     function lV() {
-       const VV = (0, iV.n)(),
-         GV = (0, kV.g)("replay", (VV => null !== VV));
-       return VV || GV
+       return mu(ii) || Ei(Su, Mu, [ii])
```

#### 38. `bundles/bloxd.io/chunks/js/105.js` (Changed code · before: `L976-L1001` → after: `L343-L348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8R343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8) · [After (L343-L348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/105.js#L343-L348) · [Before (L976-L1001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/105.js#L976-L1001)

```diff
-       let {
-         game: GV
-       } = VV;
-       const FV = (0, yV.is99NightsCrazyGamesBundle)() ? "large" : "small",
-         kV = (0, IV.h)(GV, FV),
-         MV = (0, KV.g)(kV),
-         LV = void 0 !== MV.blurhash;
-       return (0, XV.jsxs)("div", {
-         className: "SchematicImageContainer",
-         children: [MV.isLoading && !LV && (0, XV.jsx)(fV.c, {
-           loaderType: "Secondary"
-         }), !MV.failed && (null !== MV.src || LV) && (0, XV.jsx)("div", {
-           className: iV()("SchematicImage", dV.h, {
-             SchematicImageFadeIn: MV.fadeIn && !LV
-           }),
-           style: (0, dV.g)(MV),
- ... (10 more removed lines; see GitHub link above)
+       const ui = Ni();
+       try {
+         return mu(ii) || bu && Lu(ii)
+       } finally {
+         yi(ui)
+       }
```

#### 39. `bundles/bloxd.io/chunks/js/105.js` (Changed code · before: `L1014` → after: `L351`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8R351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8) · [After (L351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/105.js#L351) · [Before (L1014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/105.js#L1014)

```diff
-     function yV(VV) {
+     function iU(ii, ui) {
```

#### 40. `bundles/bloxd.io/chunks/js/105.js` (Changed code · before: `L1016-L1019` → after: `L353`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8R353) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8) · [After (L353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/105.js#L353) · [Before (L1016-L1019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/105.js#L1016-L1019)

```diff
-         tier: GV,
-         state: FV,
-         progress: kV,
-         size: yV = "large"
+         isGetter: Ui
```

#### 41. `bundles/bloxd.io/chunks/js/105.js` (Changed code · before: `L1021-L1072` → after: `L355-L356`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8R355) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8) · [After (L355-L356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/105.js#L355-L356) · [Before (L1021-L1072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/105.js#L1021-L1072)

```diff
-       const IV = iV()("SeasonPassTierNode", {
-         SeasonPassTierNodeSmall: "small" === yV,
-         SeasonPassTierNodeLarge: "large" === yV,
-         SeasonPassTierNodeReached: "reached" === FV,
-         SeasonPassTierNodeEarning: "earning" === FV
-       });
-       if ("earning" !== FV || "large" === yV) return (0, lV.jsx)("span", {
-         className: IV,
-         children: (0, lV.jsx)("span", {
-           className: "SeasonPassTierNodeNumber",
-           children: GV
-         })
-       });
-       const dV = Math.max(0, Math.min(1, kV));
-       return (0, lV.jsxs)("span", {
-         className: IV,
- ... (36 more removed lines; see GitHub link above)
+       const ei = Gu(ii, Ui ? "get" : "value");
+       return void 0 === ei ? void 0 : ei.value
```

#### 42. `bundles/bloxd.io/chunks/js/105.js` (Changed code · before: `L1093` → after: `L359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8R359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8) · [After (L359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/105.js#L359) · [Before (L1093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/105.js#L1093)

```diff
-     function eV(VV) {
+     function uU(ii, ui) {
```

#### 43. `bundles/bloxd.io/chunks/js/105.js` (Changed code · before: `L1095-L1099` → after: `L361-L362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8R361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8) · [After (L361-L362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/105.js#L361-L362) · [Before (L1095-L1099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/105.js#L1095-L1099)

```diff
-         folderName: GV,
-         onTexturePackUpdated: iV,
-         disabled: eV = !1,
-         maxFileSizeMb: gV,
-         packOwner: YV
+         isConstructor: Ui,
+         native: ei
```

#### 44. `bundles/bloxd.io/chunks/js/105.js` (Changed code · before: `L1101-L1244` → after: `L364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8R364) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8) · [After (L364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/105.js#L364) · [Before (L1101-L1244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/105.js#L1101-L1244)

```diff
-       const {
-         t: wV
-       } = (0, yV.D)(), [oV, OV] = (0, kV.useState)(!1), [tV, qV] = (0, kV.useState)(null), [AV, TV] = (0, kV.useState)([]), cV = (0, kV.useRef)(null);
-       async function pV(VV) {
-         OV(!0), TV([]), cV.current = null;
-         try {
-           const {
-             texturePackJson: GV,
-             warnings: kV
-           } = await (0, IV.l)(VV);
-           if ("customGame" === YV && (0, dV.l)(GV)) return void qV(wV(dV.c));
-           if (void 0 !== gV) {
-             const VV = JSON.stringify(GV).length / 1048576;
-             if (VV > gV) return void qV(wV("customTexturePack:packTooBig", {
-               size: VV.toFixed(1),
-               max: gV
- ... (128 more removed lines; see GitHub link above)
+       return "function" === typeof ii && (!(!Ui && Ei(vu, ii, ["prototype"])) && null !== Ei(Iu, ei, [Ei(lu, ii, [])]))
```

#### 45. `bundles/bloxd.io/chunks/js/105.js` (Changed code · before: `L1247-L1279` → after: `L367-L370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8R367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8) · [After (L367-L370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/105.js#L367-L370) · [Before (L1247-L1279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/105.js#L1247-L1279)

```diff
-     function dV(VV) {
-       let {
-         disabled: GV,
-         openFolderPicker: FV,
-         onFiles: fV
-       } = VV;
-       const {
-         t: dV
-       } = (0, lV.D)(), XV = (0, kV.useRef)(null);
-       return (0, yV.jsxs)("div", {
-         className: "PackPickButtons",
-         "data-pad-mouse-only": !0,
-         children: [(0, yV.jsx)("input", {
-           ref: XV,
-           type: "file",
-           accept: ".zip,application/zip",
- ... (17 more removed lines; see GitHub link above)
+     function UU(ii, ui) {
+       return uU(ii, Yu("", (() => {}), ui, arguments.length > 2 && void 0 !== arguments[2] && arguments[2] ? {
+         isConstructor: !0
+       } : {}))
```

#### 46. `bundles/bloxd.io/chunks/js/105.js` (Changed code · before: `L1281-L1298` → after: `L372-L380`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8R372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8) · [After (L372-L380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/105.js#L372-L380) · [Before (L1281-L1298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/105.js#L1281-L1298)

```diff
-   },
-   8107: (VV, GV, FV) => {
-     FV.d(GV, {
-       b: () => RV,
-       d: () => eV
-     });
-     var kV = FV(6152),
-       iV = FV(3054),
-       lV = FV(76),
-       fV = FV(1414),
-       KV = FV.n(fV),
-       yV = FV(1649),
-       IV = FV(1988),
-       dV = FV(6143),
-       XV = FV(1863),
-       MV = FV(8111),
- ... (2 more removed lines; see GitHub link above)
+     let eU = null,
+       RU = null;
+     const WU = {
+       __proto__: null
+     };
+     let mU = 0,
+       lU = null;
+     const GU = 24,
+       IU = 2e4;
```
