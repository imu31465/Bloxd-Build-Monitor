# Changed — Bundle Modifications Report (Part 051 / 156)

- **Updated at**: `2026-11-29T13:25 JST`
- **Part**: `51 / 156` (**417** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 050](part-050.md) · [Part 052 →](part-052.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/255.js` (75ii39.2d2d305d → rsoc6a.fa9d956b · continued)

- **File**: `bundles/bloxd.io/chunks/js/255.js` (89 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4c)

#### 71. `bundles/bloxd.io/chunks/js/255.js` (Changed code · before: `L699-L703` → after: `L699-L703`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4cR699) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4c) · [After (L699-L703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/255.js#L699-L703) · [Before (L699-L703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/255.js#L699-L703)

```diff
-         inventoryDropRequested: tJ.e.events.inventoryDropRequested,
-         chestToggled: tJ.e.events.chestToggled,
-         chestRefreshed: tJ.e.events.chestRefreshed,
-         inventorySynced: tJ.e.events.inventorySynced,
-         enchantingTableOpened: tJ.e.events.enchantingTableOpened
+         inventoryDropRequested: NX.d.events.inventoryDropRequested,
+         chestToggled: NX.d.events.chestToggled,
+         chestRefreshed: NX.d.events.chestRefreshed,
+         inventorySynced: NX.d.events.inventorySynced,
+         enchantingTableOpened: NX.d.events.enchantingTableOpened
```

#### 72. `bundles/bloxd.io/chunks/js/255.js` (Changed code · before: `L706-L710` → after: `L706-L710`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4cR706) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4c) · [After (L706-L710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/255.js#L706-L710) · [Before (L706-L710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/255.js#L706-L710)

```diff
-         removeInventoryItem: tJ.e.commands.removeInventoryItem,
-         swapInventorySlots: tJ.e.commands.swapInventorySlots,
-         moveInventoryItem: tJ.e.commands.moveInventoryItem,
-         quickMoveInventoryItem: tJ.e.commands.quickMoveInventoryItem,
-         closeChest: tJ.e.commands.closeChest,
+         removeInventoryItem: NX.d.commands.removeInventoryItem,
+         swapInventorySlots: NX.d.commands.swapInventorySlots,
+         moveInventoryItem: NX.d.commands.moveInventoryItem,
+         quickMoveInventoryItem: NX.d.commands.quickMoveInventoryItem,
+         closeChest: NX.d.commands.closeChest,
```

#### 73. `bundles/bloxd.io/chunks/js/255.js` (Changed code · before: `L712` → after: `L712`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4cR712) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4c) · [After (L712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/255.js#L712) · [Before (L712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/255.js#L712)

```diff
-           (0, hJ.h)(SJ.z.InventoryOpen, JJ ? SJ.z.InventoryOpen : 0)
+           (0, dX.l)(hX.v.InventoryOpen, XX ? hX.v.InventoryOpen : 0)
```

#### 74. `bundles/bloxd.io/chunks/js/255.js` (Changed code · before: `L714-L717` → after: `L714-L717`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4cR714) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4c) · [After (L714-L717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/255.js#L714-L717) · [Before (L714-L717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/255.js#L714-L717)

```diff
-         focusCrafting: tJ.e.commands.focusCrafting,
-         craftRecipe: tJ.e.commands.craftRecipe,
-         salvageItem: tJ.e.commands.salvageItem,
-         enchantItem: tJ.e.commands.enchantItem,
+         focusCrafting: NX.d.commands.focusCrafting,
+         craftRecipe: NX.d.commands.craftRecipe,
+         salvageItem: NX.d.commands.salvageItem,
+         enchantItem: NX.d.commands.enchantItem,
```

#### 75. `bundles/bloxd.io/chunks/js/255.js` (Changed code · before: `L722` → after: `L722`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4cR722) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4c) · [After (L722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/255.js#L722) · [Before (L722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/255.js#L722)

```diff
-             Cx: eJ
+             Ni: fX
```

#### 76. `bundles/bloxd.io/chunks/js/255.js` (Changed code · before: `L724-L726` → after: `L724-L726`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4cR724) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4c) · [After (L724-L726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/255.js#L724-L726) · [Before (L724-L726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/255.js#L724-L726)

```diff
-           null === (ZJ = (0, iJ.f)()) || void 0 === ZJ || ZJ.send(RJ.b.ChangeIronChestPasskey, (0, RJ.f)({
-             Ts: cJ,
-             Cx: eJ
+           null === (RX = (0, cX.h)()) || void 0 === RX || RX.send(PX.e.ChangeIronChestPasskey, (0, PX.i)({
+             Ya: CX,
+             Ni: fX
```

#### 77. `bundles/bloxd.io/chunks/js/255.js` (Changed code · before: `L733` → after: `L733`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4cR733) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4c) · [After (L733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/255.js#L733) · [Before (L733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/255.js#L733)

```diff
-             Cx: eJ
+             Ni: fX
```

#### 78. `bundles/bloxd.io/chunks/js/255.js` (Changed code · before: `L735-L737` → after: `L735-L737`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4cR735) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4c) · [After (L735-L737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/255.js#L735-L737) · [Before (L735-L737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/255.js#L735-L737)

```diff
-           null === (ZJ = (0, iJ.f)()) || void 0 === ZJ || ZJ.send(RJ.b.OpenIronChest, (0, RJ.D)({
-             Ts: cJ,
-             Cx: eJ
+           null === (RX = (0, cX.h)()) || void 0 === RX || RX.send(PX.e.OpenIronChest, (0, PX.C)({
+             Ya: CX,
+             Ni: fX
```

#### 79. `bundles/bloxd.io/chunks/js/255.js` (Changed code · before: `L742` → after: `L742`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4cR742) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4c) · [After (L742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/255.js#L742) · [Before (L742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/255.js#L742)

```diff
-         enchantingOffer: tJ.e.queries.enchantingOffer
+         enchantingOffer: NX.d.queries.enchantingOffer
```

#### 80. `bundles/bloxd.io/chunks/js/255.js` (Changed code · before: `L745` → after: `L745`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4cR745) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4c) · [After (L745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/255.js#L745) · [Before (L745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/255.js#L745)

```diff
-   42624: (JJ, ZJ, cJ) => {
+   42615: (XX, RX, CX) => {
```

#### 81. `bundles/bloxd.io/chunks/js/255.js` (Changed code · before: `L748` → after: `L748-L749`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4cR748) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4c) · [After (L748-L749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/255.js#L748-L749) · [Before (L748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/255.js#L748)

```diff
-       e: () => iJ,
+       d: () => cX,
+       f: () => AX,
```

#### 82. `bundles/bloxd.io/chunks/js/255.js` (Changed code · before: `L751-L752` → after: `L752`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4cR752) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4c) · [After (L752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/255.js#L752) · [Before (L751-L752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/255.js#L751-L752)

```diff
-       j: () => PJ,
-       m: () => FJ
+       k: () => LX
```

#### 83. `bundles/bloxd.io/chunks/js/255.js` (Changed code · before: `L767` → after: `L767`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4cR767) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4c) · [After (L767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/255.js#L767) · [Before (L767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/255.js#L767)

```diff
-       return JJ instanceof WebAssembly.RuntimeError || JJ instanceof eJ || sJ(JJ) && nJ.test(null !== (ZJ = JJ.stack) && void 0 !== ZJ ? ZJ : "")
+       return XX instanceof WebAssembly.RuntimeError || XX instanceof fX || aX(XX) && nX.test(null !== (RX = XX.stack) && void 0 !== RX ? RX : "")
```

#### 84. `bundles/bloxd.io/chunks/js/255.js` (Changed code · before: `L776` → after: `L776`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4cR776) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4c) · [After (L776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/255.js#L776) · [Before (L776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/255.js#L776)

```diff
-       if (ZJ % sJ !== 0 || ZJ + cJ > JJ.byteLength) throw new eJ(`${nJ}: ${cJ} bytes at ${ZJ}, ${sJ}-aligned, outside ${JJ.byteLength} bytes of memory`)
+       if (RX % aX !== 0 || RX + CX > XX.byteLength) throw new fX(`${nX}: ${CX} bytes at ${RX}, ${aX}-aligned, outside ${XX.byteLength} bytes of memory`)
```

#### 85. `bundles/bloxd.io/chunks/js/255.js` (Changed code · before: `L787` → after: `L787`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4cR787) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4c) · [After (L787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/255.js#L787) · [Before (L787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/255.js#L787)

```diff
-   42576: (JJ, ZJ, cJ) => {
+   42566: (XX, RX, CX) => {
```

#### 86. `bundles/bloxd.io/chunks/js/255.js` (Changed code · before: `L789-L794` → after: `L789-L794`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4cR789) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4c) · [After (L789-L794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/255.js#L789-L794) · [Before (L789-L794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/255.js#L789-L794)

```diff
-       b: () => eJ,
-       d: () => pJ,
-       f: () => tJ,
-       i: () => gJ,
-       m: () => SJ,
-       q: () => RJ,
+       c: () => fX,
+       g: () => bX,
+       h: () => NX,
+       l: () => eX,
+       p: () => hX,
+       s: () => PX,
```

#### 87. `bundles/bloxd.io/chunks/js/255.js` (Changed code · before: `L797` → after: `L797`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4cR797) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4c) · [After (L797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/255.js#L797) · [Before (L797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/255.js#L797)

```diff
-       w: () => CJ
+       y: () => GX
```

#### 88. `bundles/bloxd.io/chunks/js/255.js` (Changed code · before: `L801` → after: `L801`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4cR801) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4c) · [After (L801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/255.js#L801) · [Before (L801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/255.js#L801)

```diff
-         super(`the join's code did not load: ${JJ instanceof Error?JJ.message:String(JJ)}`, {
+         super(`the join's code did not load: ${XX instanceof Error?XX.message:String(XX)}`, {
```

#### 89. `bundles/bloxd.io/chunks/js/255.js` (Changed code · before: `L829` → after: `L829`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4cR829) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4c) · [After (L829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/255.js#L829) · [Before (L829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/255.js#L829)

```diff
-       return sJ ??= Promise.all([cJ.e(85), cJ.e(113), cJ.e(88), cJ.e(177), cJ.e(91), cJ.e(225), cJ.e(253), cJ.e(112), cJ.e(142), cJ.e(246), cJ.e(245), cJ.e(307), cJ.e(244), cJ.e(223), cJ.e(50), cJ.e(224), cJ.e(127), cJ.e(214), cJ.e(281), cJ.e(143), cJ.e(103), cJ.e(69)]).then((()  … [truncated]
+       return aX ??= Promise.all([CX.e(85), CX.e(113), CX.e(88), CX.e(177), CX.e(91), CX.e(225), CX.e(253), CX.e(112), CX.e(142), CX.e(246), CX.e(245), CX.e(307), CX.e(244), CX.e(223), CX.e(50), CX.e(224), CX.e(127), CX.e(214), CX.e(281), CX.e(143), CX.e(103), CX.e(69)]).then((()  … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/256.js` (75ii39.2d2d305d → rsoc6a.fa9d956b)

- **File**: `bundles/bloxd.io/chunks/js/256.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18f)

#### 1. `bundles/bloxd.io/chunks/js/256.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18fR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18f) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/256.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/256.js#L4)

```diff
-   38316: (JJ, ZJ, cJ) => {
+   38303: (XX, RX, CX) => {
```

#### 2. `bundles/bloxd.io/chunks/js/256.js` (Changed code · before: `L9` → after: `L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18fR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18f) · [After (L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/256.js#L9) · [Before (L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/256.js#L9)

```diff
-       c: () => sJ,
+       e: () => aX,
```

#### 3. `bundles/bloxd.io/chunks/js/256.js` (Changed code · before: `L11-L13` → after: `L11-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18fR11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18f) · [After (L11-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/256.js#L11-L13) · [Before (L11-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/256.js#L11-L13)

```diff
-       k: () => iJ,
-       l: () => PJ,
-       n: () => WJ,
+       i: () => cX,
+       m: () => oX,
+       q: () => AX,
```

#### 4. `bundles/bloxd.io/chunks/js/256.js` (Changed code · before: `L15-L16` → after: `L15-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18fR15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18f) · [After (L15-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/256.js#L15-L16) · [Before (L15-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/256.js#L15-L16)

```diff
-       v: () => eJ,
-       x: () => nJ
+       u: () => fX,
+       w: () => nX
```

#### 5. `bundles/bloxd.io/chunks/js/256.js` (Changed code · before: `L31-L32` → after: `L31-L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18fR31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18f) · [After (L31-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/256.js#L31-L32) · [Before (L31-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/256.js#L31-L32)

```diff
-         title: `wasmUnsupported:${JJ}Title`,
-         help: `wasmUnsupported:${JJ}Help${ZJ?"App":""}`,
+         title: `wasmUnsupported:${XX}Title`,
+         help: `wasmUnsupported:${XX}Help${RX?"App":""}`,
```

#### 6. `bundles/bloxd.io/chunks/js/256.js` (Changed code · before: `L51` → after: `L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18fR51) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18f) · [After (L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/256.js#L51) · [Before (L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/256.js#L51)

```diff
-         help: ZJ ? "wasmUnsupported:stillBlockedHelpApp" : `wasmUnsupported:${JJ}StillHelp`
+         help: RX ? "wasmUnsupported:stillBlockedHelpApp" : `wasmUnsupported:${XX}StillHelp`
```

#### 7. `bundles/bloxd.io/chunks/js/256.js` (Changed code · before: `L58` → after: `L58`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18fR58) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18f) · [After (L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/256.js#L58) · [Before (L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/256.js#L58)

```diff
-         title: `wasmUnsupported:${JJ}Title`,
+         title: `wasmUnsupported:${XX}Title`,
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/257.js` (75ii39.2d2d305d → rsoc6a.fa9d956b)

- **File**: `bundles/bloxd.io/chunks/js/257.js` (101 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558)

#### 1. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/257.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/257.js#L4)

```diff
-   38405: (JJ, ZJ, cJ) => {
+   38386: (XX, RX, CX) => {
```

#### 2. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L6-L7` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/257.js#L6-L7) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/257.js#L6-L7)

```diff
-       b: () => wJ,
-       c: () => IJ
+       c: () => jX,
+       d: () => uX
```

#### 3. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L9-L20` → after: `L9-L20`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L9-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/257.js#L9-L20) · [Before (L9-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/257.js#L9-L20)

```diff
-     var eJ = cJ(3065),
-       sJ = cJ(1532),
-       nJ = cJ(45),
-       WJ = cJ(7537),
-       PJ = cJ(3041),
-       xJ = cJ(1325),
-       FJ = cJ(2085),
-       iJ = cJ(2046),
-       hJ = cJ(1536),
-       SJ = cJ(1201),
-       RJ = cJ(38407),
-       CJ = cJ(1116),
+     var fX = CX(3068),
+       aX = CX(1585),
+       nX = CX(58),
+       AX = CX(7402),
+       oX = CX(3049),
+       iX = CX(1385),
+       LX = CX(2140),
+       cX = CX(2113),
+       dX = CX(1590),
+       hX = CX(1275),
+       PX = CX(38391),
+       GX = CX(1189),
```

#### 4. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L22-L25` → after: `L22-L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R22) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L22-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/257.js#L22-L25) · [Before (L22-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/257.js#L22-L25)

```diff
-       gJ = cJ(1377),
-       pJ = cJ(1409),
-       qJ = cJ(1308),
-       jJ = cJ(1317);
+       eX = CX(1445),
+       bX = CX(1482),
+       QX = CX(1356),
+       TX = CX(1373);
```

#### 5. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L31` → after: `L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/257.js#L31) · [Before (L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/257.js#L31)

```diff
-       } = (0, SJ.y)(), [ZJ, cJ] = (0, nJ.useState)(!1), [CJ, wJ] = (0, nJ.useState)(null), [AJ, bJ] = (0, nJ.useState)(1), [EJ, HJ] = (0, nJ.useState)(!1), [aJ, vJ] = (0, nJ.useState)(!1), zJ = (0, nJ.useRef)(0), QJ = (0, nJ.useRef)(!1), VJ = (0, nJ.useRef)(!1), GJ = (0, nJ.useRe … [truncated]
+       } = (0, hX.E)(), [RX, CX] = (0, nX.useState)(!1), [GX, jX] = (0, nX.useState)(null), [zX, WX] = (0, nX.useState)(1), [ZX, JX] = (0, nX.useState)(!1), [pX, BX] = (0, nX.useState)(!1), VX = (0, nX.useRef)(0), MX = (0, nX.useRef)(!1), UX = (0, nX.useRef)(!1), FX = (0, nX.useRe … [truncated]
```

#### 6. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L34-L35` → after: `L34-L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L34-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/257.js#L34-L35) · [Before (L34-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/257.js#L34-L35)

```diff
-         const JJ = null !== CJ && void 0 !== CJ ? CJ : "Rested Speed";
-         FJ.gameBridge.send("wakeUp", aJ ? JJ : null), kJ.current = null, cJ(!1), wJ(null), bJ(1), HJ(!1), vJ(!1)
+         const XX = null !== GX && void 0 !== GX ? GX : "Rested Speed";
+         LX.gameBridge.send("wakeUp", pX ? XX : null), xX.current = null, CX(!1), jX(null), WX(1), JX(!1), BX(!1)
```

#### 7. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L41-L42` → after: `L41-L42`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L41-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/257.js#L41-L42) · [Before (L41-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/257.js#L41-L42)

```diff
-       return (0, sJ.f)("PlayerPhysicsTypeUpdate", (JJ => {
-         JJ !== kJ.current && (kJ.current = JJ, JJ === WJ.o.SLEEPING ? (VJ.current || (zJ.current = FJ.gameBridge.lookup("cameraZoom", null), VJ.current = !0), QJ.current = !0, FJ.gameBridge.send("setCameraZoom", 3), cJ(!0), bJ(function() {
+       return (0, aX.c)("PlayerPhysicsTypeUpdate", (XX => {
+         XX !== xX.current && (xX.current = XX, XX === AX.p.SLEEPING ? (UX.current || (VX.current = LX.gameBridge.lookup("cameraZoom", null), UX.current = !0), MX.current = !0, LX.gameBridge.send("setCameraZoom", 3), CX(!0), WX(function() {
```

#### 8. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L44-L46` → after: `L44-L46`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R44) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L44-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/257.js#L44-L46) · [Before (L44-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/257.js#L44-L46)

```diff
-             if (RJ.c.leafBeds.includes(JJ)) return console.log(`Found leaf bed: ${JJ}`), 1;
-             if (RJ.c.woolBeds.includes(JJ)) return console.log(`Found woold bed: ${JJ}`), 2;
-             if (RJ.c.strongBeds.includes(JJ)) return console.log(`Found strong bed ${JJ}`), 3
+             if (PX.b.leafBeds.includes(XX)) return console.log(`Found leaf bed: ${XX}`), 1;
+             if (PX.b.woolBeds.includes(XX)) return console.log(`Found woold bed: ${XX}`), 2;
+             if (PX.b.strongBeds.includes(XX)) return console.log(`Found strong bed ${XX}`), 3
```

#### 9. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L51` → after: `L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R51) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/257.js#L51) · [Before (L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/257.js#L51)

```diff
-         (0, xJ.t)(IJ)
+         (0, iX.o)(uX)
```

#### 10. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L53-L54` → after: `L53-L54`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R53) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L53-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/257.js#L53-L54) · [Before (L53-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/257.js#L53-L54)

```diff
-         ZJ ? (0, xJ.v)(IJ) : ((0, xJ.t)(IJ), QJ.current && (FJ.gameBridge.send("setCameraZoom", zJ.current), QJ.current = !1))
-       }), [ZJ]), (0, qJ.r)("overlay", GJ, MJ, ZJ), (0, jJ.jsx)(eJ.b, {
+         RX ? (0, iX.q)(uX) : ((0, iX.o)(uX), MX.current && (LX.gameBridge.send("setCameraZoom", VX.current), MX.current = !1))
+       }), [RX]), (0, QX.q)("overlay", FX, kX, RX), (0, TX.jsx)(fX.c, {
```

#### 11. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L72` → after: `L72`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R72) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/257.js#L72) · [Before (L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/257.js#L72)

```diff
-                 Ci: CJ,
+                 Pc: GX,
```

#### 12. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L76` → after: `L76`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R76) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/257.js#L76) · [Before (L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/257.js#L76)

```diff
-                   children: [(0, jJ.jsx)(iJ.b, {
+                   children: [(0, TX.jsx)(cX.e, {
```

#### 13. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L92` → after: `L92`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R92) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/257.js#L92) · [Before (L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/257.js#L92)

```diff
-               }), (0, jJ.jsxs)(hJ.e, {
+               }), (0, TX.jsxs)(dX.d, {
```

#### 14. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L95` → after: `L95`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R95) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/257.js#L95) · [Before (L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/257.js#L95)

```diff
-                   aJ ? dJ() : (HJ(!0), (0, gJ.db)((() => {
+                   pX ? yX() : (JX(!0), (0, eX.ab)((() => {
```

#### 15. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L101` → after: `L101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/257.js#L101) · [Before (L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/257.js#L101)

```diff
-                   children: [(0, jJ.jsx)(pJ.e, {
+                   children: [(0, TX.jsx)(bX.c, {
```

#### 16. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L111` → after: `L111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/257.js#L111) · [Before (L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/257.js#L111)

```diff
-                   children: (0, jJ.jsx)(iJ.b, {
+                   children: (0, TX.jsx)(cX.e, {
```

#### 17. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L120` → after: `L120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/257.js#L120) · [Before (L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/257.js#L120)

```diff
-                   children: (0, jJ.jsx)(iJ.b, {
+                   children: (0, TX.jsx)(cX.e, {
```

#### 18. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L129` → after: `L129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/257.js#L129) · [Before (L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/257.js#L129)

```diff
-                   children: (0, jJ.jsx)(iJ.b, {
+                   children: (0, TX.jsx)(cX.e, {
```

#### 19. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L145` → after: `L145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/257.js#L145) · [Before (L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/257.js#L145)

```diff
-         Ci: eJ,
+         Pc: fX,
```

#### 20. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L148` → after: `L148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/257.js#L148) · [Before (L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/257.js#L148)

```diff
-       return cJ === eJ ? (0, jJ.jsx)(hJ.o, {
+       return CX === fX ? (0, TX.jsx)(dX.n, {
```

#### 21. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L153` → after: `L153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/257.js#L153) · [Before (L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/257.js#L153)

```diff
-       }) : (0, jJ.jsx)(hJ.i, {
+       }) : (0, TX.jsx)(dX.h, {
```

#### 22. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L161` → after: `L161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/257.js#L161) · [Before (L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/257.js#L161)

```diff
-   42543: (JJ, ZJ, cJ) => {
+   42549: (XX, RX, CX) => {
```

#### 23. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L163` → after: `L163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/257.js#L163) · [Before (L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/257.js#L163)

```diff
-       b: () => TJ
+       e: () => tX
```

#### 24. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L165-L187` → after: `L165-L187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L165-L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/257.js#L165-L187) · [Before (L165-L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/257.js#L165-L187)

```diff
-     var eJ = cJ(16),
-       sJ = cJ(18),
-       nJ = cJ(5019),
-       WJ = cJ(365),
-       PJ = cJ(1748),
-       xJ = cJ(9482),
-       FJ = cJ(5036),
-       iJ = cJ(9999),
-       hJ = cJ(9508),
-       SJ = cJ(9489),
-       RJ = cJ(9514),
-       CJ = cJ(1471),
-       tJ = cJ(1805),
-       gJ = cJ(9519),
-       pJ = cJ(9950),
-       qJ = cJ(10102),
- ... (7 more removed lines; see GitHub link above)
+     var fX = CX(23),
+       aX = CX(27),
+       nX = CX(4904),
+       AX = CX(381),
+       oX = CX(1803),
+       iX = CX(9368),
+       LX = CX(4929),
+       cX = CX(9874),
+       dX = CX(9398),
+       hX = CX(9381),
+       PX = CX(9404),
+       GX = CX(1539),
+       NX = CX(1862),
+       eX = CX(9409),
+       bX = CX(9841),
+       QX = CX(10002),
+ ... (7 more added lines; see GitHub link above)
```

#### 25. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L227` → after: `L227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/257.js#L227) · [Before (L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/257.js#L227)

```diff
-         const cJ = new EJ.d,
+         const CX = new ZX.b,
```

#### 26. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L271-L272` → after: `L271-L272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L271-L272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/257.js#L271-L272) · [Before (L271-L272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/257.js#L271-L272)

```diff
-               CJ = null !== (SJ = RJ[0]) && void 0 !== SJ ? SJ : vJ;
-             (0, bJ.c)((0, AJ.i)(CJ) ? CJ : null);
+               GX = null !== (hX = PX[0]) && void 0 !== hX ? hX : BX;
+             (0, WX.e)((0, zX.g)(GX) ? GX : null);
```

#### 27. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L274` → after: `L274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/257.js#L274) · [Before (L274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/257.js#L274)

```diff
-             (0, bJ.d)(tJ);
+             (0, WX.h)(NX);
```

#### 28. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L278` → after: `L278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/257.js#L278) · [Before (L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/257.js#L278)

```diff
-               "tap" === JJ ? nJ(WJ, CJ, [gJ], FJ) : "hold" === JJ && (hJ.b.consumeButton(gJ), sJ.j.ph(IJ.h, RJ))
+               "tap" === XX ? nX(AX, GX, [eX], LX) : "hold" === XX && (dX.b.consumeButton(eX), aX.j.ed(uX.k, PX))
```

#### 29. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L280` → after: `L280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/257.js#L280) · [Before (L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/257.js#L280)

```diff
-             ZJ && FJ - ZJ.atMs >= 40 && !ZJ.heldBy.some((JJ => (0, LJ.I)(PJ.frame.values, JJ))) && eJ()
+             RX && LX - RX.atMs >= 40 && !RX.heldBy.some((XX => (0, SX.K)(oX.frame.values, XX))) && fX()
```

#### 30. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L286` → after: `L286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/257.js#L286) · [Before (L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/257.js#L286)

```diff
-             cJ.release(), eJ(), (0, bJ.c)(null), (0, bJ.d)(!1)
+             CX.release(), fX(), (0, WX.e)(null), (0, WX.h)(!1)
```

#### 31. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L290-L302` → after: `L290-L302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L290-L302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/257.js#L290-L302) · [Before (L290-L302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/257.js#L290-L302)

```diff
-     var QJ = cJ(9471);
-     var VJ = cJ(42539),
-       GJ = cJ(10054),
-       kJ = cJ(3511),
-       dJ = cJ(9502),
-       MJ = cJ(10146);
-     var YJ = cJ(42536),
-       uJ = cJ(10153),
-       OJ = cJ(42552),
-       KJ = cJ(10130),
-       lJ = cJ(10057),
-       NJ = cJ(10061),
-       yJ = cJ(10067);
+     var MX = CX(9348);
+     var UX = CX(42542),
+       FX = CX(9924),
+       xX = CX(3483),
+       yX = CX(9394),
+       kX = CX(10039);
+     var mX = CX(42537),
+       vX = CX(10042),
+       KX = CX(42551),
+       qX = CX(10021),
+       lX = CX(9932),
+       YX = CX(9940),
+       DX = CX(9949);
```

#### 32. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L305` → after: `L305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/257.js#L305) · [Before (L305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/257.js#L305)

```diff
-         this.bodies = JJ, this.gesture = new EJ.d, this.zoomBodies = null
+         this.bodies = XX, this.gesture = new ZX.b, this.zoomBodies = null
```

#### 33. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L321-L324` → after: `L321-L324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R321) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L321-L324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/257.js#L321-L324) · [Before (L321-L324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/257.js#L321-L324)

```diff
-     var BJ = cJ(9959),
-       rJ = cJ(10026);
-     const mJ = () => BJ.e[(0, SJ.g)().tapHoldTime].wheelMs,
-       fJ = () => ((0, iJ.e)(), (0, rJ.d)("controllerMenuKey")),
+     var wX = CX(9845),
+       HX = CX(9893);
+     const sX = () => wX.b[(0, hX.i)().tapHoldTime].wheelMs,
+       OX = () => ((0, cX.e)(), (0, HX.c)("controllerMenuKey")),
```

#### 34. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L361` → after: `L361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/257.js#L361) · [Before (L361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/257.js#L361)

```diff
-           AJ = null, (0, lJ.f)(null)
+           zX = null, (0, lX.g)(null)
```

#### 35. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L366-L367` → after: `L366-L367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R366) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L366-L367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/257.js#L366-L367) · [Before (L366-L367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/257.js#L366-L367)

```diff
-           oJ = new EJ.d,
-           JZ = new EJ.d,
+           rX = new ZX.b,
+           XR = new ZX.b,
```

#### 36. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L369` → after: `L369`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/257.js#L369) · [Before (L369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/257.js#L369)

```diff
-           cZ = sJ.j.subscribe(IJ.i, (ZJ => {
+           CR = aX.j.subscribe(uX.n, (RX => {
```

#### 37. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L382-L384` → after: `L382-L384`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R382) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L382-L384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/257.js#L382-L384) · [Before (L382-L384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/257.js#L382-L384)

```diff
-         const FZ = (0, pJ.b)(LJ.W),
-           iZ = (0, pJ.b)(LJ.W),
-           hZ = new EJ.d;
+         const LR = (0, bX.c)(SX.X),
+           cR = (0, bX.c)(SX.X),
+           dR = new ZX.b;
```

#### 38. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L388` → after: `L388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/257.js#L388) · [Before (L388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/257.js#L388)

```diff
-             FZ.reset(), iZ.reset(), hZ.release(), RZ.release(), (0, yJ.h)(!1), TJ.release(), eZ.cancel(), (0, NJ.g)(!1), sZ.cancel(), ZZ.release(), oJ.release(), JZ.release(), aJ()
+             LR.reset(), cR.reset(), dR.release(), PR.release(), (0, DX.f)(!1), tX.release(), fR.cancel(), (0, YX.e)(!1), aR.cancel(), RR.release(), rX.release(), XR.release(), pX()
```

#### 39. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L406` → after: `L406`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R406) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/257.js#L406) · [Before (L406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/257.js#L406)

```diff
-             if (!(0, CJ.g)()) return void(gZ || (gZ = !0, nZ = !1, JJ.stopMoving()));
+             if (!(0, GX.k)()) return void(eR || (eR = !0, nR = !1, XX.stopMoving()));
```

#### 40. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L408` → after: `L408`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R408) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/257.js#L408) · [Before (L408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/257.js#L408)

```diff
-             const FJ = (0, SJ.g)(),
+             const LX = (0, hX.i)(),
```

#### 41. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L411` → after: `L411`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R411) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/257.js#L411) · [Before (L411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/257.js#L411)

```diff
-             cJ = (0, YJ.p)(cJ, {
+             CX = (0, mX.t)(CX, {
```

#### 42. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L416` → after: `L416`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R416) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/257.js#L416) · [Before (L416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/257.js#L416)

```diff
-             }), ZJ.running = cJ.running, ZJ.sprintHeld = eJ.isHeld(RJ), ZJ.x = hJ.x, ZJ.y = hJ.y, ZJ.magnitude = hJ.speed, ZJ.headingOffset = hJ.headingOffset, hJ.magnitude > 0 && (!nZ || WJ - WZ >= 1e3) && (WZ = WJ, sJ.j.ph("stickMoved")), nZ = hJ.magnitude > 0;
+             }), RX.running = CX.running, RX.sprintHeld = fX.isHeld(PX), RX.x = dX.x, RX.y = dX.y, RX.magnitude = dX.speed, RX.headingOffset = dX.headingOffset, dX.magnitude > 0 && (!nR || AX - AR >= 1e3) && (AR = AX, aX.j.ed("stickMoved")), nR = dX.magnitude > 0;
```

#### 43. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L432` → after: `L432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/257.js#L432) · [Before (L432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/257.js#L432)

```diff
-             if ("off" === (0, SJ.g)().quickChat) return void(JJ.wasPressed(cJ) && (hJ.b.consumeButton(cJ), sJ.j.ph(GJ.c)));
+             if ("off" === (0, hX.i)().quickChat) return void(XX.wasPressed(CX) && (dX.b.consumeButton(CX), aX.j.ed(FX.d)));
```

#### 44. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L434` → after: `L434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/257.js#L434) · [Before (L434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/257.js#L434)

```diff
-             "tap" === eJ || "hold" === eJ && null === (0, tJ.c)() ? sJ.j.ph(GJ.c) : "hold" === eJ && (hJ.b.consumeButton(cJ), sJ.j.ph(jJ.m))
+             "tap" === fX || "hold" === fX && null === (0, NX.e)() ? aX.j.ed(FX.d) : "hold" === fX && (dX.b.consumeButton(CX), aX.j.ed(TX.k))
```

#### 45. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L438` → after: `L438`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R438) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/257.js#L438) · [Before (L438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/257.js#L438)

```diff
-               const cJ = (0, qJ.c)(),
+               const CX = (0, QX.d)(),
```

#### 46. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L440` → after: `L440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/257.js#L440) · [Before (L440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/257.js#L440)

```diff
-               if ("wheel" === (0, SJ.g)().emoteButton) return JJ.wasPressed(eJ) && (hJ.b.consumeButton(eJ), sJ.j.ph("requestEmoteWheelPadOpen", !0)), (0, qJ.c)() !== cJ;
+               if ("wheel" === (0, hX.i)().emoteButton) return XX.wasPressed(fX) && (dX.b.consumeButton(fX), aX.j.ed("requestEmoteWheelPadOpen", !0)), (0, QX.d)() !== CX;
```

#### 47. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L442-L445` → after: `L442-L445`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L442-L445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/257.js#L442-L445) · [Before (L442-L445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/257.js#L442-L445)

```diff
-               return "tap" === nJ ? sJ.j.ph("requestEmoteRepeatLast") : "hold" === nJ && (hJ.b.consumeButton(eJ), sJ.j.ph("requestEmoteWheelPadOpen", !1)), (0, qJ.c)() !== cJ
-             })(ZJ, cJ) || qZ(ZJ, cJ), ZJ.wasPressed((0, xJ.g)("inventory")) && (hJ.b.consumeButton((0, xJ.g)("inventory")), (0, PJ.s)(fJ(), "inventory", JJ.hasFullInventory())), ZJ.wasPressed((0, xJ.g)("pause")) && (hJ.b.consumeButton((0, xJ.g)("pause")), (0, FJ.b)() === WJ.o.SOC … [truncated]
-               if ("shop" === (0, dJ.c)()) return sJ.j.ph(MJ.h), void(0, PJ.p)(JJ, WJ.o.SHOP, !0);
-               (0, PJ.t)(JJ, ZJ, (0, kJ.u)())
+               return "tap" === nX ? aX.j.ed("requestEmoteRepeatLast") : "hold" === nX && (dX.b.consumeButton(fX), aX.j.ed("requestEmoteWheelPadOpen", !1)), (0, QX.d)() !== CX
+             })(RX, CX) || QR(RX, CX), RX.wasPressed((0, iX.g)("inventory")) && (dX.b.consumeButton((0, iX.g)("inventory")), (0, oX.A)(OX(), "inventory", XX.hasFullInventory())), RX.wasPressed((0, iX.g)("pause")) && (dX.b.consumeButton((0, iX.g)("pause")), (0, LX.b)() === AX.p.SOC … [truncated]
+               if ("shop" === (0, yX.c)()) return aX.j.ed(kX.i), void(0, oX.y)(XX, AX.p.SHOP, !0);
+               (0, oX.D)(XX, RX, (0, xX.l)())
```

#### 48. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L453` → after: `L453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/257.js#L453) · [Before (L453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/257.js#L453)

```diff
-               sJ && !eZ.isLatched() && (vJ = JJ.targetsBlock()), eZ.update(sJ, ZJ.isHeld(eJ), cJ, "toggle" === (0, SJ.g)().attackMode), eZ.isLatched() && vJ ? rJ.update(JJ.targetsBlock(), cJ) && eZ.unlatch() : rJ.reset(), (0, NJ.g)(eZ.isLatched())
+               aX && !fR.isLatched() && (BX = XX.targetsBlock()), fR.update(aX, RX.isHeld(fX), CX, "toggle" === (0, hX.i)().attackMode), fR.isLatched() && BX ? HX.update(XX.targetsBlock(), CX) && fR.unlatch() : HX.reset(), (0, YX.e)(fR.isLatched())
```

#### 49. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L458` → after: `L458`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/257.js#L458) · [Before (L458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/257.js#L458)

```diff
-               (0, yJ.h)(WJ && !SZ && JJ.targetsBlock());
+               (0, DX.f)(AX && !hR && XX.targetsBlock());
```

#### 50. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L460` → after: `L460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/257.js#L460) · [Before (L460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/257.js#L460)

```diff
-                 cJ.pickBlock() && (SZ = !0, (0, yJ.h)(!1))
+                 CX.pickBlock() && (hR = !0, (0, DX.f)(!1))
```

#### 51. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L469-L470` → after: `L469-L470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L469-L470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/257.js#L469-L470) · [Before (L469-L470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/257.js#L469-L470)

```diff
-                 const JJ = (0, SJ.g)();
-                 "off" !== JJ.buttonRepeat && (AJ = eJ, bJ = BJ.e[JJ.tapHoldTime].dropStackMs, (0, lJ.f)(bJ))
+                 const XX = (0, hX.i)();
+                 "off" !== XX.buttonRepeat && (zX = fX, WX = wX.b[XX.tapHoldTime].dropStackMs, (0, lX.g)(WX))
```

#### 52. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L478-L480` → after: `L478-L480`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L478-L480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/257.js#L478-L480) · [Before (L478-L480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/257.js#L478-L480)

```diff
-               const ZJ = nZ && "keyboardMouse" === eJ.d.get("activeInputDevice") && !(0, RJ.C)(),
-                 cJ = (0, RJ.h)() ? [VJ.e] : [];
-               return ((0, RJ.h)() || ZJ) && (0, gJ.e)(cJ) && JJ.hasPlayer()
+               const RX = nR && "keyboardMouse" === fX.d.get("activeInputDevice") && !(0, PX.E)(),
+                 CX = (0, PX.l)() ? [UX.b] : [];
+               return ((0, PX.l)() || RX) && (0, eX.g)(CX) && XX.hasPlayer()
```

#### 53. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L484-L487` → after: `L484-L487`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R484) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L484-L487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/257.js#L484-L487) · [Before (L484-L487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/257.js#L484-L487)

```diff
-                 cJ = (0, SJ.g)(),
-                 eJ = (0, YJ.s)(JJ, (0, YJ.k)(cJ, (0, xJ.g)("pause"), (0, uJ.e)().isSupported())),
-                 sJ = (0, YJ.g)(eJ, cJ.swapSticks);
-               return (0, RJ.h)() ? (PZ = !1, (0, gJ.e)() ? (xZ = !1, TJ.update(sJ.look, cJ, eJ.isHeld((0, xJ.g)("use"))), pZ(eJ, sJ.move, ZJ), void IZ(eJ, ZJ)) : (xZ || (xZ = !0, iJ.lostToPadScreen(), tZ()), void qZ(eJ, ZJ))) : (PZ || (CZ(), PZ = !0), void pZ(eJ, sJ.move, ZJ))
+                 CX = (0, hX.i)(),
+                 fX = (0, mX.x)(XX, (0, mX.l)(CX, (0, iX.g)("pause"), (0, vX.b)().isSupported())),
+                 aX = (0, mX.h)(fX, CX.swapSticks);
+               return (0, PX.l)() ? (oR = !1, (0, eX.g)() ? (iR = !1, tX.update(aX.look, CX, fX.isHeld((0, iX.g)("use"))), bR(fX, aX.move, RX), void uR(fX, RX)) : (iR || (iR = !0, cX.lostToPadScreen(), NR()), void QR(fX, RX))) : (oR || (GR(), oR = !0), void bR(fX, aX.move, RX))
```

#### 54. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L490` → after: `L490`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R490) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/257.js#L490) · [Before (L490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/257.js#L490)

```diff
-               (0, RJ.h)() && iJ.lostToPadScreen(), tZ(JJ)
+               (0, PX.l)() && cX.lostToPadScreen(), NR(XX)
```

#### 55. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L493` → after: `L493`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/257.js#L493) · [Before (L493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/257.js#L493)

```diff
-               (0, RJ.h)() && (0, gJ.e)(VJ.m) && JJ.hasPlayer() ? pZ(ZJ, (0, YJ.g)(ZJ, (0, SJ.g)().swapSticks).move, performance.now(), !0) : tZ()
+               (0, PX.l)() && (0, eX.g)(UX.f) && XX.hasPlayer() ? bR(RX, (0, mX.h)(RX, (0, hX.i)().swapSticks).move, performance.now(), !0) : NR()
```

#### 56. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L496` → after: `L496`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R496) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/257.js#L496) · [Before (L496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/257.js#L496)

```diff
-           LZ = (0, VJ.i)(JJ),
+           SR = (0, UX.e)(XX),
```

#### 57. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L498-L499` → after: `L498-L499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L498-L499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/257.js#L498-L499) · [Before (L498-L499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/257.js#L498-L499)

```diff
-             const JJ = sJ.j.subscribe(QJ.c, (JJ => {
-               !JJ && (0, RJ.h)() && "inGame" === eJ.d.get("gameState") && sJ.j.ph("showBottomMessage", {
+             const XX = aX.j.subscribe(MX.e, (XX => {
+               !XX && (0, PX.l)() && "inGame" === fX.d.get("gameState") && aX.j.ed("showBottomMessage", {
```

#### 58. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L512` → after: `L512`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R512) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/257.js#L512) · [Before (L512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/257.js#L512)

```diff
-           tZ(), JJ.uninstall(), (0, KJ.d)(!1), (0, yJ.h)(!1), sJ.j.unsubscribe(wJ), sJ.j.unsubscribe(cZ), wZ(), LZ(), AZ(), TJ.uninstall()
+           NR(), XX.uninstall(), (0, qX.g)(!1), (0, DX.f)(!1), aX.j.unsubscribe(jX), aX.j.unsubscribe(CR), jR(), SR(), zR(), tX.uninstall()
```

#### 59. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L516` → after: `L516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R516) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/257.js#L516) · [Before (L516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/257.js#L516)

```diff
-   42539: (JJ, ZJ, cJ) => {
+   42542: (XX, RX, CX) => {
```

#### 60. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L519-L520` → after: `L520`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/257.js#L520) · [Before (L519-L520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/257.js#L519-L520)

```diff
-       i: () => gJ,
-       m: () => RJ
+       f: () => PX
```

#### 61. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L522-L530` → after: `L522-L530`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L522-L530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/257.js#L522-L530) · [Before (L522-L530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/257.js#L522-L530)

```diff
-     var eJ = cJ(1325),
-       sJ = cJ(5019),
-       nJ = cJ(10088),
-       WJ = cJ(38405),
-       PJ = cJ(1858),
-       xJ = cJ(1199),
-       FJ = cJ(9519),
-       iJ = cJ(10017),
-       hJ = cJ(10109);
+     var fX = CX(1385),
+       aX = CX(4904),
+       nX = CX(9978),
+       AX = CX(38386),
+       oX = CX(1900),
+       iX = CX(1270),
+       LX = CX(9409),
+       cX = CX(9889),
+       dX = CX(10006);
```

#### 62. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L532` → after: `L532`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R532) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/257.js#L532) · [Before (L532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/257.js#L532)

```diff
-         emoteWheel: nJ.c,
+         emoteWheel: nX.f,
```

#### 63. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L534` → after: `L534`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R534) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/257.js#L534) · [Before (L534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/257.js#L534)

```diff
-         actionWheel: hJ.m
+         actionWheel: dX.p
```

#### 64. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L538` → after: `L538`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R538) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/257.js#L538) · [Before (L538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/257.js#L538)

```diff
-       tJ = JJ => (0, eJ.p)().includes(JJ),
+       NX = XX => (0, fX.m)().includes(XX),
```

#### 65. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L540` → after: `L540`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R540) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/257.js#L540) · [Before (L540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/257.js#L540)

```diff
-         const ZJ = [(0, FJ.i)(CJ, (() => JJ.hasPlayer() && JJ.isPlayerDead())), (0, FJ.i)("sleeping", (() => tJ(WJ.c))), (0, FJ.i)("turnstile", (() => tJ(xJ.e))), (0, FJ.i)("videoAd", PJ.h), (0, FJ.i)("replay", (() => (0, sJ.d)() || JJ.isReplayMode())), (0, FJ.i)("freeCamera", (( … [truncated]
+         const RX = [(0, LX.k)(GX, (() => XX.hasPlayer() && XX.isPlayerDead())), (0, LX.k)("sleeping", (() => NX(AX.d))), (0, LX.k)("turnstile", (() => NX(iX.f))), (0, LX.k)("videoAd", oX.e), (0, LX.k)("replay", (() => (0, aX.d)() || XX.isReplayMode())), (0, LX.k)("freeCamera", (( … [truncated]
```

#### 66. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L542` → after: `L542`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R542) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/257.js#L542) · [Before (L542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/257.js#L542)

```diff
-           return (0, FJ.i)(ZJ, cJ)
+           return (0, LX.k)(RX, CX)
```

#### 67. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L549` → after: `L549`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R549) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/257.js#L549) · [Before (L549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/257.js#L549)

```diff
-   42536: (JJ, ZJ, cJ) => {
+   42537: (XX, RX, CX) => {
```

#### 68. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L551` → after: `L551`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R551) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/257.js#L551) · [Before (L551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/257.js#L551)

```diff
-       b: () => sJ,
+       d: () => aX,
```

#### 69. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L553-L554` → after: `L553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/257.js#L553) · [Before (L553-L554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/257.js#L553-L554)

```diff
-       g: () => PJ,
-       k: () => iJ,
+       h: () => oX,
```

#### 70. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L557-L558` → after: `L556-L558`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R556) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L556-L558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/257.js#L556-L558) · [Before (L557-L558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/257.js#L557-L558)

```diff
-       p: () => FJ,
-       s: () => hJ
+       q: () => nX,
+       t: () => LX,
+       x: () => dX
```

#### 71. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L560` → after: `L560`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R560) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/257.js#L560) · [Before (L560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/257.js#L560)

```diff
-     var eJ = cJ(9473);
+     var fX = CX(9352);
```

#### 72. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L566` → after: `L566`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/257.js#L566) · [Before (L566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/257.js#L566)

```diff
-         const sJ = (0, eJ.k)(JJ, ZJ.lookDeadzone);
+         const aX = (0, fX.j)(XX, RX.lookDeadzone);
```

#### 73. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L585` → after: `L585`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R585) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/257.js#L585) · [Before (L585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/257.js#L585)

```diff
-             const nJ = (0, eJ.h)((0, eJ.k)(JJ, ZJ.lookDeadzone), ZJ.lookCurve),
+             const nX = (0, fX.g)((0, fX.j)(XX, RX.lookDeadzone), RX.lookCurve),
```

#### 74. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L602-L603` → after: `L602-L603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L602-L603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/257.js#L602-L603) · [Before (L602-L603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/257.js#L602-L603)

```diff
-           YG: JJ.yawRadPerSec * cJ,
-           lG: JJ.pitchRadPerSec * cJ
+           pU: XX.yawRadPerSec * CX,
+           kU: XX.pitchRadPerSec * CX
```

#### 75. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L614` → after: `L614`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/257.js#L614) · [Before (L614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/257.js#L614)

```diff
-         const cJ = (0, eJ.k)(JJ, ZJ),
+         const CX = (0, fX.j)(XX, RX),
```

#### 76. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L631` → after: `L631`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R631) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/257.js#L631) · [Before (L631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/257.js#L631)

```diff
-         const WJ = cJ ? nJ : JJ.latchedAtMs,
+         const AX = CX ? nX : XX.latchedAtMs,
```

#### 77. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L660` → after: `L660`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R660) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/257.js#L660) · [Before (L660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/257.js#L660)

```diff
-   42552: (JJ, ZJ, cJ) => {
+   42551: (XX, RX, CX) => {
```

#### 78. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L680` → after: `L680`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R680) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/257.js#L680) · [Before (L680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/257.js#L680)

```diff
-         toggled: sJ ? !PJ : PJ
+         toggled: aX ? !oX : oX
```

#### 79. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L683` → after: `L683`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R683) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/257.js#L683) · [Before (L683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/257.js#L683)

```diff
-         toggled: eJ || sJ ? !PJ : PJ
+         toggled: fX || aX ? !oX : oX
```

#### 80. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L707-L708` → after: `L707-L708`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R707) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L707-L708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/257.js#L707-L708) · [Before (L707-L708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/257.js#L707-L708)

```diff
-   42523: (JJ, ZJ, cJ) => {
-     cJ(10153)
+   42519: (XX, RX, CX) => {
+     CX(10042)
```

#### 81. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L710` → after: `L710`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R710) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/257.js#L710) · [Before (L710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/257.js#L710)

```diff
-   42527: (JJ, ZJ, cJ) => {
+   42528: (XX, RX, CX) => {
```

#### 82. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L712` → after: `L712`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R712) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/257.js#L712) · [Before (L712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/257.js#L712)

```diff
-       c: () => jJ
+       d: () => TX
```

#### 83. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L714-L725` → after: `L714-L725`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R714) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L714-L725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/257.js#L714-L725) · [Before (L714-L725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/257.js#L714-L725)

```diff
-     var eJ = cJ(18),
-       sJ = cJ(10088),
-       nJ = cJ(10094),
-       WJ = cJ(9482),
-       PJ = cJ(9508),
-       xJ = cJ(9489),
-       FJ = cJ(42536),
-       iJ = cJ(42539),
-       hJ = cJ(9519),
-       SJ = cJ(9473),
-       RJ = cJ(10017),
-       CJ = cJ(10109);
+     var fX = CX(27),
+       aX = CX(9978),
+       nX = CX(9994),
+       AX = CX(9368),
+       oX = CX(9398),
+       iX = CX(9381),
+       LX = CX(42537),
+       cX = CX(42542),
+       dX = CX(9409),
+       hX = CX(9352),
+       PX = CX(9889),
+       GX = CX(10006);
```

#### 84. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L727` → after: `L727`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R727) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/257.js#L727) · [Before (L727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/257.js#L727)

```diff
-         isOpen: sJ.g,
+         isOpen: aX.h,
```

#### 85. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L730` → after: `L730`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R730) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/257.js#L730) · [Before (L730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/257.js#L730)

```diff
-           eJ.j.ph("emoteWheelPadAim", JJ)
+           fX.j.ed("emoteWheelPadAim", XX)
```

#### 86. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L733` → after: `L733`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R733) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/257.js#L733) · [Before (L733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/257.js#L733)

```diff
-           eJ.j.ph("requestEmoteWheelPadCommit", JJ)
+           fX.j.ed("requestEmoteWheelPadCommit", XX)
```

#### 87. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L736` → after: `L736`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R736) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/257.js#L736) · [Before (L736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/257.js#L736)

```diff
-           eJ.j.ph("requestEmoteWheelClose")
+           fX.j.ed("requestEmoteWheelClose")
```

#### 88. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L742` → after: `L742`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R742) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/257.js#L742) · [Before (L742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/257.js#L742)

```diff
-           eJ.j.ph(RJ.e, JJ)
+           fX.j.ed(PX.e, XX)
```

#### 89. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L745` → after: `L745`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R745) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/257.js#L745) · [Before (L745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/257.js#L745)

```diff
-           eJ.j.ph(RJ.k, JJ)
+           fX.j.ed(PX.j, XX)
```

#### 90. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L748` → after: `L748`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R748) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/257.js#L748) · [Before (L748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/257.js#L748)

```diff
-           eJ.j.ph(RJ.h)
+           fX.j.ed(PX.g)
```

#### 91. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L750` → after: `L750`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R750) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/257.js#L750) · [Before (L750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/257.js#L750)

```diff
-         keptOpenBy: [iJ.e]
+         keptOpenBy: [cX.b]
```

#### 92. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L752` → after: `L752`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R752) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/257.js#L752) · [Before (L752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/257.js#L752)

```diff
-         isOpen: CJ.m,
+         isOpen: GX.p,
```

#### 93. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L755` → after: `L755`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R755) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/257.js#L755) · [Before (L755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/257.js#L755)

```diff
-           eJ.j.ph(CJ.b, JJ)
+           fX.j.ed(GX.e, XX)
```

#### 94. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L758` → after: `L758`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R758) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/257.js#L758) · [Before (L758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/257.js#L758)

```diff
-           eJ.j.ph(CJ.f, JJ)
+           fX.j.ed(GX.h, XX)
```

#### 95. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L761` → after: `L761`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R761) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/257.js#L761) · [Before (L761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/257.js#L761)

```diff
-           eJ.j.ph(CJ.d)
+           fX.j.ed(GX.f)
```

#### 96. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L766` → after: `L766`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R766) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/257.js#L766) · [Before (L766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/257.js#L766)

```diff
-         return null !== (JJ = tJ.find((JJ => JJ.isOpen()))) && void 0 !== JJ ? JJ : null
+         return null !== (XX = NX.find((XX => XX.isOpen()))) && void 0 !== XX ? XX : null
```

#### 97. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L768-L769` → after: `L768-L769`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R768) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L768-L769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/257.js#L768-L769) · [Before (L768-L769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/257.js#L768-L769)

```diff
-       pJ = JJ => (0, WJ.Q)(JJ.openButton()),
-       qJ = (JJ, ZJ) => !(0, SJ.I)(JJ.frame.values, ZJ),
+       bX = XX => (0, AX.K)(XX.openButton()),
+       QX = (XX, RX) => !(0, hX.K)(XX.frame.values, RX),
```

#### 98. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L781` → after: `L781`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R781) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/257.js#L781) · [Before (L781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/257.js#L781)

```diff
-               stick: (0, xJ.g)().swapSticks ? "right" : "left"
+               stick: (0, iX.i)().swapSticks ? "right" : "left"
```

#### 99. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L788` → after: `L788`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R788) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/257.js#L788) · [Before (L788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/257.js#L788)

```diff
-             if (null !== (0, hJ.d)([...iJ.m, ...null !== (sJ = SJ.keptOpenBy) && void 0 !== sJ ? sJ : []])) return void SJ.close();
+             if (null !== (0, dX.d)([...cX.f, ...null !== (aX = hX.keptOpenBy) && void 0 !== aX ? aX : []])) return void hX.close();
```

#### 100. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L790` → after: `L790`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R790) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/257.js#L790) · [Before (L790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/257.js#L790)

```diff
-               CJ = (0, FJ.g)(eJ.frame, (0, xJ.g)().swapSticks),
+               GX = (0, LX.h)(fX.frame, (0, iX.i)().swapSticks),
```

#### 101. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L792` → after: `L792`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R792) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/257.js#L792) · [Before (L792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/257.js#L792)

```diff
-             JJ !== SJ ? (JJ = SJ, ZJ = !qJ(eJ, RJ) || Math.hypot(tJ.x, tJ.y) >= nJ.F, cJ = !1) : cJ && (cJ = !1, qJ(eJ, RJ) && (ZJ = !1)), SJ.aim(tJ);
+             XX !== hX ? (XX = hX, RX = !QX(fX, PX) || Math.hypot(NX.x, NX.y) >= nX.u, CX = !1) : CX && (CX = !1, QX(fX, PX) && (RX = !1)), hX.aim(NX);
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/258.js` (75ii39.2d2d305d → rsoc6a.fa9d956b)

- **File**: `bundles/bloxd.io/chunks/js/258.js` (121 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d)

#### 1. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/258.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/258.js#L4)

```diff
-   39962: (JJ, ZJ, cJ) => {
+   39980: (XX, RX, CX) => {
```

#### 2. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/258.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/258.js#L6)

```diff
-       b: () => CJ
+       d: () => GX
```

#### 3. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L8-L9` → after: `L8-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/258.js#L8-L9) · [Before (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/258.js#L8-L9)

```diff
-     var eJ = cJ(186),
-       sJ = cJ(39156);
+     var fX = CX(210),
+       aX = CX(39147);
```

#### 4. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L23-L24` → after: `L23-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L23-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/258.js#L23-L24) · [Before (L23-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/258.js#L23-L24)

```diff
-         RP: .5,
-         PcJ: !1
+         ao: .5,
+         lRX: !1
```

#### 5. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L37-L38` → after: `L37-L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR37) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L37-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/258.js#L37-L38) · [Before (L37-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/258.js#L37-L38)

```diff
-         RP: .5,
-         PcJ: !1
+         ao: .5,
+         lRX: !1
```

#### 6. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L42-L43` → after: `L42-L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR42) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L42-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/258.js#L42-L43) · [Before (L42-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/258.js#L42-L43)

```diff
-           width: eJ.h.jp,
-           height: eJ.h.Ip
+           width: fX.d.Gb,
+           height: fX.d.Nb
```

#### 7. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L46-L47` → after: `L46-L47`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR46) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L46-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/258.js#L46-L47) · [Before (L46-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/258.js#L46-L47)

```diff
-           width: eJ.h.jp + .4,
-           height: eJ.h.Ip + .6
+           width: fX.d.Gb + .4,
+           height: fX.d.Nb + .6
```

#### 8. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L49-L52` → after: `L49-L52`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR49) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L49-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/258.js#L49-L52) · [Before (L49-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/258.js#L49-L52)

```diff
-         eyeHeight: eJ.h.Ip * eJ.h.playerEyeToHeightRatio,
-         rideHeight: eJ.h.Ip - .3,
-         RP: .5,
-         PcJ: !1
+         eyeHeight: fX.d.Nb * fX.d.playerEyeToHeightRatio,
+         rideHeight: fX.d.Nb - .3,
+         ao: .5,
+         lRX: !1
```

#### 9. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L65-L66` → after: `L65-L66`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR65) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L65-L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/258.js#L65-L66) · [Before (L65-L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/258.js#L65-L66)

```diff
-         RP: .5,
-         PcJ: !1
+         ao: .5,
+         lRX: !1
```

#### 10. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L79-L80` → after: `L79-L80`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR79) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L79-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/258.js#L79-L80) · [Before (L79-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/258.js#L79-L80)

```diff
-         RP: .5,
-         PcJ: !1
+         ao: .5,
+         lRX: !1
```

#### 11. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L93-L94` → after: `L93-L94`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR93) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L93-L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/258.js#L93-L94) · [Before (L93-L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/258.js#L93-L94)

```diff
-         RP: .5,
-         PcJ: !1
+         ao: .5,
+         lRX: !1
```

#### 12. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L107-L108` → after: `L107-L108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L107-L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/258.js#L107-L108) · [Before (L107-L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/258.js#L107-L108)

```diff
-         RP: .5,
-         PcJ: !1
+         ao: .5,
+         lRX: !1
```

#### 13. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L114-L115` → after: `L114-L115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L114-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/258.js#L114-L115) · [Before (L114-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/258.js#L114-L115)

```diff
-             width: eJ.h.jp,
-             height: eJ.h.Ip
+             width: fX.d.Gb,
+             height: fX.d.Nb
```

#### 14. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L118-L119` → after: `L118-L119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L118-L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/258.js#L118-L119) · [Before (L118-L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/258.js#L118-L119)

```diff
-             width: eJ.h.jp + .4,
-             height: eJ.h.Ip + .6
+             width: fX.d.Gb + .4,
+             height: fX.d.Nb + .6
```

#### 15. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L121-L124` → after: `L121-L124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L121-L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/258.js#L121-L124) · [Before (L121-L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/258.js#L121-L124)

```diff
-           eyeHeight: eJ.h.Ip * eJ.h.playerEyeToHeightRatio,
-           rideHeight: eJ.h.Ip - .1,
-           RP: sJ.h.RP,
-           PcJ: !0
+           eyeHeight: fX.d.Nb * fX.d.playerEyeToHeightRatio,
+           rideHeight: fX.d.Nb - .1,
+           ao: aX.h.ao,
+           lRX: !0
```

#### 16. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L140-L141` → after: `L140-L141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L140-L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/258.js#L140-L141) · [Before (L140-L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/258.js#L140-L141)

```diff
-           RP: .5,
-           PcJ: !1
+           ao: .5,
+           lRX: !1
```

#### 17. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L154-L155` → after: `L154-L155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L154-L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/258.js#L154-L155) · [Before (L154-L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/258.js#L154-L155)

```diff
-           RP: .5,
-           PcJ: !1
+           ao: .5,
+           lRX: !1
```

#### 18. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L168-L169` → after: `L168-L169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L168-L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/258.js#L168-L169) · [Before (L168-L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/258.js#L168-L169)

```diff
-           RP: .5,
-           PcJ: !1
+           ao: .5,
+           lRX: !1
```

#### 19. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L182-L183` → after: `L182-L183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L182-L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/258.js#L182-L183) · [Before (L182-L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/258.js#L182-L183)

```diff
-           RP: .5,
-           PcJ: !1
+           ao: .5,
+           lRX: !1
```

#### 20. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L197-L198` → after: `L197-L198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L197-L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/258.js#L197-L198) · [Before (L197-L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/258.js#L197-L198)

```diff
-           RP: .5,
-           PcJ: !1
+           ao: .5,
+           lRX: !1
```

#### 21. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L211-L212` → after: `L211-L212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L211-L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/258.js#L211-L212) · [Before (L211-L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/258.js#L211-L212)

```diff
-           RP: .5,
-           PcJ: !1
+           ao: .5,
+           lRX: !1
```

#### 22. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L228-L229` → after: `L228-L229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L228-L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/258.js#L228-L229) · [Before (L228-L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/258.js#L228-L229)

```diff
-             width: eJ.h.jp,
-             height: eJ.h.Ip
+             width: fX.d.Gb,
+             height: fX.d.Nb
```

#### 23. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L232` → after: `L232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/258.js#L232) · [Before (L232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/258.js#L232)

```diff
-             width: eJ.h.jp + .4,
+             width: fX.d.Gb + .4,
```

#### 24. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L237-L238` → after: `L237-L238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L237-L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/258.js#L237-L238) · [Before (L237-L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/258.js#L237-L238)

```diff
-           RP: .5,
-           PcJ: !1
+           ao: .5,
+           lRX: !1
```

#### 25. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L253-L254` → after: `L253-L254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L253-L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/258.js#L253-L254) · [Before (L253-L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/258.js#L253-L254)

```diff
-           RP: .5,
-           PcJ: !1
+           ao: .5,
+           lRX: !1
```

#### 26. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L268-L269` → after: `L268-L269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L268-L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/258.js#L268-L269) · [Before (L268-L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/258.js#L268-L269)

```diff
-           RP: .5,
-           PcJ: !1
+           ao: .5,
+           lRX: !1
```

#### 27. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L283-L284` → after: `L283-L284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR283) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L283-L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/258.js#L283-L284) · [Before (L283-L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/258.js#L283-L284)

```diff
-           RP: .5,
-           PcJ: !1
+           ao: .5,
+           lRX: !1
```

#### 28. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L304-L305` → after: `L304-L305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L304-L305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/258.js#L304-L305) · [Before (L304-L305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/258.js#L304-L305)

```diff
-           RP: .5,
-           PcJ: !1
+           ao: .5,
+           lRX: !1
```

#### 29. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L319-L320` → after: `L319-L320`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L319-L320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/258.js#L319-L320) · [Before (L319-L320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/258.js#L319-L320)

```diff
-           RP: .5,
-           PcJ: !1
+           ao: .5,
+           lRX: !1
```

#### 30. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L333-L334` → after: `L333-L334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L333-L334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/258.js#L333-L334) · [Before (L333-L334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/258.js#L333-L334)

```diff
-           RP: .5,
-           PcJ: !1
+           ao: .5,
+           lRX: !1
```

#### 31. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L338-L339` → after: `L338-L339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L338-L339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/258.js#L338-L339) · [Before (L338-L339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/258.js#L338-L339)

```diff
-             width: eJ.h.jp,
-             height: eJ.h.Ip
+             width: fX.d.Gb,
+             height: fX.d.Nb
```

#### 32. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L342-L343` → after: `L342-L343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L342-L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/258.js#L342-L343) · [Before (L342-L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/258.js#L342-L343)

```diff
-             width: eJ.h.jp + .4,
-             height: eJ.h.Ip + .6
+             width: fX.d.Gb + .4,
+             height: fX.d.Nb + .6
```

#### 33. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L345-L348` → after: `L345-L348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L345-L348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/258.js#L345-L348) · [Before (L345-L348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/258.js#L345-L348)

```diff
-           eyeHeight: eJ.h.Ip * eJ.h.playerEyeToHeightRatio,
-           rideHeight: eJ.h.Ip - .1,
-           RP: .5,
-           PcJ: !1
+           eyeHeight: fX.d.Nb * fX.d.playerEyeToHeightRatio,
+           rideHeight: fX.d.Nb - .1,
+           ao: .5,
+           lRX: !1
```

#### 34. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L361-L362` → after: `L361-L362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L361-L362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/258.js#L361-L362) · [Before (L361-L362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/258.js#L361-L362)

```diff
-           RP: .5,
-           PcJ: !1
+           ao: .5,
+           lRX: !1
```

#### 35. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L366-L367` → after: `L366-L367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR366) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L366-L367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/258.js#L366-L367) · [Before (L366-L367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/258.js#L366-L367)

```diff
-             width: eJ.h.jp,
-             height: eJ.h.Ip
+             width: fX.d.Gb,
+             height: fX.d.Nb
```

#### 36. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L370-L371` → after: `L370-L371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L370-L371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/258.js#L370-L371) · [Before (L370-L371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/258.js#L370-L371)

```diff
-             width: eJ.h.jp + .4,
-             height: eJ.h.Ip + .6
+             width: fX.d.Gb + .4,
+             height: fX.d.Nb + .6
```

#### 37. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L373-L376` → after: `L373-L376`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR373) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L373-L376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/258.js#L373-L376) · [Before (L373-L376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/258.js#L373-L376)

```diff
-           eyeHeight: eJ.h.Ip * eJ.h.playerEyeToHeightRatio,
-           rideHeight: eJ.h.Ip - .1,
-           RP: .5,
-           PcJ: !1
+           eyeHeight: fX.d.Nb * fX.d.playerEyeToHeightRatio,
+           rideHeight: fX.d.Nb - .1,
+           ao: .5,
+           lRX: !1
```

#### 38. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L389-L390` → after: `L389-L390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR389) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L389-L390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/258.js#L389-L390) · [Before (L389-L390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/258.js#L389-L390)

```diff
-           RP: .5,
-           PcJ: !1
+           ao: .5,
+           lRX: !1
```

#### 39. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L403-L404` → after: `L403-L404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR403) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L403-L404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/258.js#L403-L404) · [Before (L403-L404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/258.js#L403-L404)

```diff
-           RP: .5,
-           PcJ: !1
+           ao: .5,
+           lRX: !1
```

#### 40. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L417-L418` → after: `L417-L418`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L417-L418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/258.js#L417-L418) · [Before (L417-L418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/258.js#L417-L418)

```diff
-           RP: .5,
-           PcJ: !1
+           ao: .5,
+           lRX: !1
```

#### 41. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L431-L432` → after: `L431-L432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR431) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L431-L432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/258.js#L431-L432) · [Before (L431-L432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/258.js#L431-L432)

```diff
-           RP: .5,
-           PcJ: !1
+           ao: .5,
+           lRX: !1
```

#### 42. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L445-L446` → after: `L445-L446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L445-L446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/258.js#L445-L446) · [Before (L445-L446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/258.js#L445-L446)

```diff
-           RP: .5,
-           PcJ: !1
+           ao: .5,
+           lRX: !1
```

#### 43. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L459-L460` → after: `L459-L460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR459) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L459-L460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/258.js#L459-L460) · [Before (L459-L460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/258.js#L459-L460)

```diff
-           RP: .5,
-           PcJ: !1
+           ao: .5,
+           lRX: !1
```

#### 44. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L473-L474` → after: `L473-L474`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L473-L474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/258.js#L473-L474) · [Before (L473-L474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/258.js#L473-L474)

```diff
-           RP: .5,
-           PcJ: !1
+           ao: .5,
+           lRX: !1
```

#### 45. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L487-L488` → after: `L487-L488`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L487-L488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/258.js#L487-L488) · [Before (L487-L488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/258.js#L487-L488)

```diff
-           RP: .5,
-           PcJ: !1
+           ao: .5,
+           lRX: !1
```

#### 46. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L510-L511` → after: `L510-L511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR510) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L510-L511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/258.js#L510-L511) · [Before (L510-L511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/258.js#L510-L511)

```diff
-           RP: .5,
-           PcJ: !1
+           ao: .5,
+           lRX: !1
```

#### 47. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L524-L525` → after: `L524-L525`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR524) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L524-L525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/258.js#L524-L525) · [Before (L524-L525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/258.js#L524-L525)

```diff
-           RP: .5,
-           PcJ: !1
+           ao: .5,
+           lRX: !1
```

#### 48. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L538-L539` → after: `L538-L539`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR538) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L538-L539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/258.js#L538-L539) · [Before (L538-L539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/258.js#L538-L539)

```diff
-           RP: .5,
-           PcJ: !1
+           ao: .5,
+           lRX: !1
```

#### 49. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L552-L553` → after: `L552-L553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR552) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L552-L553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/258.js#L552-L553) · [Before (L552-L553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/258.js#L552-L553)

```diff
-           RP: .5,
-           PcJ: !1
+           ao: .5,
+           lRX: !1
```

#### 50. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L566-L567` → after: `L566-L567`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L566-L567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/258.js#L566-L567) · [Before (L566-L567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/258.js#L566-L567)

```diff
-           RP: .5,
-           PcJ: !1
+           ao: .5,
+           lRX: !1
```

#### 51. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L581-L582` → after: `L581-L582`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR581) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L581-L582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/258.js#L581-L582) · [Before (L581-L582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/258.js#L581-L582)

```diff
-           RP: .5,
-           PcJ: !1
+           ao: .5,
+           lRX: !1
```

#### 52. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L604-L605` → after: `L604-L605`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L604-L605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/258.js#L604-L605) · [Before (L604-L605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/258.js#L604-L605)

```diff
-           RP: .5,
-           PcJ: !1
+           ao: .5,
+           lRX: !1
```

#### 53. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L613` → after: `L613`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR613) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/258.js#L613) · [Before (L613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/258.js#L613)

```diff
-   38556: (JJ, ZJ, cJ) => {
+   38513: (XX, RX, CX) => {
```

#### 54. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L615` → after: `L615`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR615) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/258.js#L615) · [Before (L615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/258.js#L615)

```diff
-       d: () => eJ
+       c: () => fX
```

#### 55. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L777` → after: `L777`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR777) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/258.js#L777) · [Before (L777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/258.js#L777)

```diff
-   39158: (JJ, ZJ, cJ) => {
+   39153: (XX, RX, CX) => {
```

#### 56. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L779` → after: `L779`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR779) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/258.js#L779) · [Before (L779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/258.js#L779)

```diff
-       d: () => WJ
+       c: () => AX
```

#### 57. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L781` → after: `L781`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR781) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/258.js#L781) · [Before (L781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/258.js#L781)

```diff
-     var eJ = cJ(387),
+     var fX = CX(408),
```

#### 58. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L783` → after: `L783`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR783) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/258.js#L783) · [Before (L783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/258.js#L783)

```diff
-       nJ = cJ(2040);
+       nX = CX(2110);
```

#### 59. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L786` → after: `L786`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR786) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/258.js#L786) · [Before (L786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/258.js#L786)

```diff
-     const gJ = [227, 0, 1, 203, "c", 107, 9, "g", 85, 11, "d", 8, 255, "length", "e", 3, 145, "undefined", 13, void 0, 41, "b", 63, 6, "fromCodePoint", 7, 12, "push", 64, 56, "h", "a", 132, 91, 75, 246, 8191, 88, 14, 94, 24, 109, 62, 10, 76, 51, 99, 113, 110, 111, 112, null, 117, … [truncated]
+     const eX = [2, 0, 1, 8, 78, 44, "i", 74, 102, "f", 4, 255, "length", "d", "e", "b", "undefined", void 0, 235, 52, "a", 63, 6, "fromCodePoint", 7, 12, "push", "c", 202, 3, 105, 237, 9, 138, 91, 203, 8191, 88, 13, 14, 125, "h", 230, !1, 127, 128, 129, 192, 99, 136, 249, 111, 11 … [truncated]
```

#### 60. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L789-L792` → after: `L789-L792`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR789) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L789-L792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/258.js#L789-L792) · [Before (L789-L792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/258.js#L789-L792)

```diff
-       return JJ[gJ[13]] = gJ[2], typeof PJ[JJ[gJ[1]]] === gJ[17] ? PJ[JJ[gJ[1]]] = function(...JJ) {
-         for (vJ(JJ[gJ[13]] = gJ[2], JJ[gJ[5]] = '"*&:|_$9!~5}`.]2%?,#t;A[z6OowJVZ0qcHGx4@rdgYE+vRFNSI<UQ/hWj>Ms=uKB(a{eP)liLfXnpbCmk^873TyD1', JJ[gJ[0]] = "" + (JJ[gJ[1]] || ""), JJ[gJ[4]] = JJ[gJ[0]].length, JJ[gJ[10]] = [], JJ[gJ[8]] = gJ[1], JJ[gJ[9]] = gJ[1], JJ[gJ[7]] = -gJ[ … [truncated]
-           if (JJ[gJ[6]] = JJ[gJ[5]].indexOf(JJ[gJ[0]][JJ[-gJ[3]]]), JJ[gJ[6]] !== -gJ[2])
-             if (JJ[gJ[7]] < gJ[1]) JJ[gJ[7]] = JJ[gJ[6]];
+       return XX[eX[12]] = eX[2], typeof oX[XX[eX[1]]] === eX[16] ? oX[XX[eX[1]]] = function(...XX) {
+         for (VX(XX[eX[12]] = eX[2], XX[eX[5]] = 'X5d[x`=Bpf|&+3c1CJAi8TRVu,Wa_$:HMK.l!s9g/2Z4EI~kF6%q{NO0?<ybDP"YQe)@LU*(]^vow#7zS}Ghmnt;rj>', XX[eX[0]] = "" + (XX[eX[1]] || ""), XX[eX[4]] = XX[eX[0]].length, XX[eX[10]] = [], XX[-eX[8]] = eX[1], XX[eX[9]] = eX[1], XX[-eX[7]] = -e … [truncated]
+           if (XX[eX[6]] = XX[eX[5]].indexOf(XX[eX[0]][XX[eX[3]]]), XX[eX[6]] !== -eX[2])
+             if (XX[-eX[7]] < eX[1]) XX[-eX[7]] = XX[eX[6]];
```

#### 61. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L794` → after: `L794`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR794) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/258.js#L794) · [Before (L794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/258.js#L794)

```diff
-               vJ(JJ[gJ[7]] += JJ[gJ[6]] * gJ[33], JJ[gJ[8]] |= JJ[gJ[7]] << JJ[gJ[9]], JJ[gJ[9]] += (JJ[gJ[7]] & gJ[36]) > gJ[37] ? gJ[18] : gJ[38]);
+               VX(XX[-eX[7]] += XX[eX[6]] * eX[34], XX[-eX[8]] |= XX[-eX[7]] << XX[eX[9]], XX[eX[9]] += (XX[-eX[7]] & eX[36]) > eX[37] ? eX[38] : eX[39]);
```

#### 62. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L796-L799` → after: `L796-L799`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR796) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L796-L799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/258.js#L796-L799) · [Before (L796-L799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/258.js#L796-L799)

```diff
-                 vJ(JJ[gJ[10]].push(JJ[gJ[8]] & gJ[12]), JJ[gJ[8]] >>= gJ[11], JJ[gJ[9]] -= gJ[11])
-               } while (JJ[gJ[9]] > gJ[25]);
-               JJ[gJ[7]] = -gJ[2]
-             } return JJ[gJ[7]] > -gJ[2] && JJ[gJ[10]].push((JJ[gJ[8]] | JJ[gJ[7]] << JJ[gJ[9]]) & gJ[12]), qJ(JJ[gJ[10]])
+                 VX(XX[eX[10]].push(XX[-eX[8]] & eX[11]), XX[-eX[8]] >>= eX[3], XX[eX[9]] -= eX[3])
+               } while (XX[eX[9]] > eX[24]);
+               XX[-eX[7]] = -eX[2]
+             } return XX[-eX[7]] > -eX[2] && XX[eX[10]].push((XX[-eX[8]] | XX[-eX[7]] << XX[eX[9]]) & eX[11]), QX(XX[eX[10]])
```

#### 63. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L804` → after: `L804-L821`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR804) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L804-L821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/258.js#L804-L821) · [Before (L804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/258.js#L804)

```diff
-       return JJ[gJ[13]] = gJ[2], typeof iJ !== gJ[17] && iJ ? (new iJ).decode(new hJ(JJ[gJ[1]])) : typeof SJ !== gJ[17] && SJ ? SJ.from(JJ[gJ[1]]).toString("utf-8") : tJ(JJ[gJ[1]])
+       return XX[eX[12]] = eX[2], typeof cX !== eX[16] && cX ? (new cX).decode(new dX(XX[eX[1]])) : typeof hX !== eX[16] && hX ? hX.from(XX[eX[1]]).toString("utf-8") : NX(XX[eX[1]])
+     }
+ 
+     function TX(...XX) {
+       if (XX[eX[12]] = eX[29], XX[eX[1]] === function(XX) {
+           return typeof oX[XX] === eX[16] ? oX[XX] = function(...XX) {
+             for (VX(XX[eX[12]] = eX[2], XX[-eX[31]] = 'Q0;[]_*5?!#$w{3@>%yDakCjKBIYxgAh.uvJG"U:tFRzdWrV,98`pXH4c(fbP~T/)1<}M26nZl+|SOL^q&NsEmeio=7', XX[-eX[30]] = "" + (XX[eX[1]] || ""), XX[eX[27]] = XX[-eX[30]].length, XX[eX[13]] = [], XX[eX[35]] = eX[1], XX[eX[22]] = eX[1], XX[ … [truncated]
+               if (XX[eX[32]] = XX[-eX[31]].indexOf(XX[-eX[30]][XX[eX[3]]]), XX[eX[32]] !== -eX[2])
+                 if (XX[eX[33]] < eX[1]) XX[eX[33]] = XX[eX[32]];
+                 else {
+                   VX(XX[eX[33]] += XX[eX[32]] * eX[34], XX[eX[35]] |= XX[eX[33]] << XX[eX[22]], XX[eX[22]] += (XX[eX[33]] & eX[36]) > eX[37] ? eX[38] : eX[39]);
+                   do {
+                     VX(XX[eX[13]].push(XX[eX[35]] & eX[11]), XX[eX[35]] >>= eX[3], XX[eX[22]] -= eX[3])
+                   } while (XX[eX[22]] > eX[24]);
+                   XX[eX[33]] = -eX[2]
+                 } return XX[eX[33]] > -eX[2] && XX[eX[13]].push((XX[eX[35]] | XX[eX[33]] << XX[eX[22]]) & eX[11]), QX(XX[eX[13]])
+ ... (2 more added lines; see GitHub link above)
```

#### 64. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L808-L809` → after: `L825-L826`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR825) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L825-L826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/258.js#L825-L826) · [Before (L808-L809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/258.js#L808-L809)

```diff
-     vJ(PJ = {}, xJ = ["0F9Xt^nWc2b|,sd@RrZNC4V`uuen!:vo;L3)2S[U>!WPa:Uo5vQ9J", ",v=|5F7dK2Pie|)xoJ/N{viI*~@X}4n#O)VN1WeW=>R=*", "h];99e|z^~r:zo^c)BwJV7iuHWO.DCROsFclJ7K{(`9kxloH}r`5D<rznh:j*", 'Y?2<BFBJ1?aUm|OdKF;9uU!!DB;t}4|Zf+o0V)"', 'xMkIxN2djt7,bP|zcc9X_eX,c`O=il.@DB%pXFWd_K[ … [truncated]
-       vJ(JJ[gJ[13]] = gJ[1], JJ[-gJ[16]] = [function() {
+     VX(oX = {}, iX = ['Y"X:.lN5!frRZs*s[Df]J!/ulD#xO,guZ(6MXF1i2yKHX(|', '~.R{7%5iD"g^vcJW:<!$`vKi,"p:i9=', "9s|MF6HB5fb#3!t/UqP0{sFyADKaN]d!T/X7t7Y<=", ']LcHc9Vl}+MzZ,Y:x+(w=D$$"NNx%sn2K<?Ot9X', "1+s|Yy(3X<&s9sYVU=Zoj{9yu8vSY[1/Df?6,{E~g3ET),|", "mZ>p/O~A[f?6Y*KuNWXO[v1,[i4USbDV … [truncated]
+       VX(XX[eX[12]] = eX[1], XX[eX[15]] = [function() {
```

#### 65. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L817` → after: `L834`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR834) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/258.js#L834) · [Before (L817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/258.js#L817)

```diff
-       }], JJ[gJ[2]] = gJ[19], JJ[gJ[14]] = []);
+       }], XX[eX[2]] = eX[17], XX[eX[13]] = []);
```

#### 66. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L819` → after: `L836`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR836) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/258.js#L836) · [Before (L819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/258.js#L819)

```diff
-         vJ(JJ[gJ[2]] = Object, JJ[gJ[14]][gJ[27]]("".__proto__.constructor.name))
+         VX(XX[eX[2]] = Object, XX[eX[13]][eX[26]]("".__proto__.constructor.name))
```

#### 67. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L821-L823` → after: `L838-L840`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR838) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L838-L840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/258.js#L838-L840) · [Before (L821-L823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/258.js#L821-L823)

```diff
-       JJ: for (JJ[gJ[15]] = gJ[1]; JJ[gJ[15]] < JJ[-gJ[16]][gJ[13]]; JJ[gJ[15]]++) try {
-         for (JJ[gJ[2]] = JJ[-gJ[16]][JJ[gJ[15]]](), JJ[gJ[7]] = gJ[1]; JJ[gJ[7]] < JJ[gJ[14]][gJ[13]]; JJ[gJ[7]]++)
-           if (typeof JJ[gJ[2]][JJ[gJ[14]][JJ[gJ[7]]]] === gJ[17]) continue JJ;
+       XX: for (XX[eX[14]] = eX[1]; XX[eX[14]] < XX[eX[15]][eX[12]]; XX[eX[14]]++) try {
+         for (XX[eX[2]] = XX[eX[15]][XX[eX[14]]](), XX[eX[10]] = eX[1]; XX[eX[10]] < XX[eX[13]][eX[12]]; XX[eX[10]]++)
+           if (typeof XX[eX[2]][XX[eX[13]][XX[eX[10]]]] === eX[16]) continue XX;
```

#### 68. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L827-L828` → after: `L844-L845`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR844) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L844-L845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/258.js#L844-L845) · [Before (L827-L828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/258.js#L827-L828)

```diff
-     }() || {}, iJ = FJ.TextDecoder, hJ = FJ.Uint8Array, SJ = FJ.qh, RJ = FJ.String || String, CJ = FJ.Array || Array, tJ = function(...JJ) {
-       return vJ(JJ[gJ[13]] = gJ[1], JJ[-gJ[28]] = new CJ(gJ[65]), JJ[gJ[2]] = RJ[gJ[24]] || RJ.fromCharCode, JJ[gJ[20]] = []),
+     }() || {}, cX = LX.TextDecoder, dX = LX.Uint8Array, hX = LX.bd, PX = LX.String || String, GX = LX.Array || Array, NX = function(...XX) {
+       return VX(XX[eX[12]] = eX[1], XX[eX[27]] = new GX(eX[45]), XX[-eX[28]] = PX[eX[23]] || PX.fromCharCode, XX[-eX[0]] = []),
```

#### 69. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L830-L831` → after: `L847-L848`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR847) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L847-L848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/258.js#L847-L848) · [Before (L830-L831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/258.js#L830-L831)

```diff
-           for (vJ(ZJ[gJ[13]] = gJ[2], ZJ[gJ[18]] = gJ[19], ZJ[gJ[21]] = gJ[19], ZJ[gJ[15]] = ZJ[gJ[1]][gJ[13]], JJ[gJ[20]][gJ[13]] = gJ[1]), ZJ[gJ[14]] = gJ[1]; ZJ[gJ[14]] < ZJ[gJ[15]];) vJ(ZJ[gJ[21]] = ZJ[gJ[1]][ZJ[gJ[14]]++], ZJ[gJ[21]] <= gJ[64] ? ZJ[gJ[18]] = ZJ[gJ[21]] : ZJ[ … [truncated]
-           return JJ[gJ[20]].join("")
+           for (VX(RX[eX[12]] = eX[2], RX[eX[20]] = eX[17], RX[eX[19]] = eX[17], RX[eX[18]] = RX[eX[1]][eX[12]], XX[-eX[0]][eX[12]] = eX[1]), RX[eX[10]] = eX[1]; RX[eX[10]] < RX[eX[18]];) VX(RX[eX[19]] = RX[eX[1]][RX[eX[10]]++], RX[eX[19]] <= eX[44] ? RX[eX[20]] = RX[eX[19]] : RX[ … [truncated]
+           return XX[-eX[0]].join("")
```

#### 70. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L833-L841` → after: `L850-L910`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR850) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L850-L910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/258.js#L850-L910) · [Before (L833-L841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/258.js#L833-L841)

```diff
-     }());
-     const IJ = sJ()[pJ(gJ[39])](),
-       wJ = sJ()[pJ(gJ[39])](),
-       LJ = sJ()[pJ(gJ[39])](),
-       AJ = sJ()[pJ(gJ[39])](),
-       bJ = sJ()[pJ(gJ[39])](),
-       EJ = sJ()[pJ(gJ[39])](),
-       HJ = sJ()[pJ(gJ[39])](),
-       aJ = (JJ, ZJ, cJ) => {
+     }()), bX(eX[40]) + "8" in uX && function(...XX) {
+       function RX(...XX) {
+         for (VX(XX[eX[12]] = eX[2], XX[eX[2]] = 'VNMmCisZRjkAbJteoTPhpXKlfWgBcQLInDGFyaUSuz#r",q3dYO.Hv+1:<$!|{`}%[^6]/(w=04&x~)@?>58*27_9;E', XX[eX[15]] = "" + (XX[eX[1]] || ""), XX[eX[32]] = XX[eX[15]].length, XX[eX[13]] = [], XX[eX[14]] = eX[1], XX[eX[40]] = eX[1], XX[eX[24]]  … [truncated]
+           if (XX[-eX[42]] = XX[eX[2]].indexOf(XX[eX[15]][XX[eX[41]]]), XX[-eX[42]] !== -eX[2])
+             if (XX[eX[24]] < eX[1]) XX[eX[24]] = XX[-eX[42]];
+             else {
+               VX(XX[eX[24]] += XX[-eX[42]] * eX[34], XX[eX[14]] |= XX[eX[24]] << XX[eX[40]], XX[eX[40]] += (XX[eX[24]] & eX[36]) > eX[37] ? eX[38] : eX[39]);
+               do {
+                 VX(XX[eX[13]].push(XX[eX[14]] & eX[11]), XX[eX[14]] >>= eX[3], XX[eX[40]] -= eX[3])
+               } while (XX[eX[40]] > eX[24]);
+               XX[eX[24]] = -eX[2]
+             } return XX[eX[24]] > -eX[2] && XX[eX[13]].push((XX[eX[14]] | XX[eX[24]] << XX[eX[40]]) & eX[11]), QX(XX[eX[13]])
+       }
+ 
+       function CX(XX) {
+         return typeof oX[XX] === eX[16] ? oX[XX] = RX(iX[XX]) : oX[XX]
+ ... (45 more added lines; see GitHub link above)
```

#### 71. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L843` → after: `L912`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR912) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/258.js#L912) · [Before (L843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/258.js#L843)

```diff
-           return JJ[gJ[13]] = gJ[2], typeof PJ[JJ[gJ[1]]] === gJ[17] ? PJ[JJ[gJ[1]]] = function(JJ) {
+           return XX[eX[12]] = eX[2], typeof oX[XX[eX[1]]] === eX[16] ? oX[XX[eX[1]]] = function(XX) {
```

#### 72. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L846` → after: `L915`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR915) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/258.js#L915) · [Before (L846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/258.js#L846)

```diff
-               var xJ = 'ZDH}Ax[b;knLc`|a9rRM#FQoVT,l.2Ns4v/zE5dmw:Sf&g(~B]3+qXU06%*OCiP?=huW"jJ$1Yy!G<K{>Ie^p@_7t)8'.indexOf(ZJ[PJ]);
+               var iX = 'N9OnmreADbZfqktSILdV.>=HJpj4,U"yB!](#GYw^FKM@zT}C{X[hW$)iP3aQ0R/g;E8o7?usvc|l`5<16%&2x~_:*+'.indexOf(RX[oX]);
```

#### 73. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L850` → after: `L919`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR919) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/258.js#L919) · [Before (L850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/258.js#L850)

```diff
-                   vJ(WJ += xJ * gJ[33], sJ |= WJ << nJ, nJ += (WJ & gJ[36]) > gJ[37] ? gJ[18] : gJ[38]);
+                   VX(AX += iX * eX[34], aX |= AX << nX, nX += (AX & eX[36]) > eX[37] ? eX[38] : eX[39]);
```

#### 74. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L852-L853` → after: `L921-L922`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR921) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L921-L922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/258.js#L921-L922) · [Before (L852-L853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/258.js#L852-L853)

```diff
-                     vJ(eJ.push(sJ & gJ[12]), sJ >>= gJ[11], nJ -= gJ[11])
-                   } while (nJ > gJ[25]);
+                     VX(fX.push(aX & eX[11]), aX >>= eX[3], nX -= eX[3])
+                   } while (nX > eX[24]);
```

#### 75. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L857` → after: `L926`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR926) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/258.js#L926) · [Before (L857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/258.js#L857)

```diff
-             return WJ > -gJ[2] && eJ.push((sJ | WJ << nJ) & gJ[12]), qJ(eJ)
+             return AX > -eX[2] && fX.push((aX | AX << nX) & eX[11]), QX(fX)
```

#### 76. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L861` → after: `L1118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR1118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L1118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/258.js#L1118) · [Before (L861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/258.js#L861)

```diff
-         return sJ()[eJ(gJ[87]) + eJ(gJ[94])](nJ, cJ), sJ()[eJ(97)](JJ, nJ, sJ()[eJ(gJ[92])](nJ, ZJ))
+         return aX()[RX(145) + RX(146)](CX, XX[eX[0]]), aX()[RX(147)](XX[eX[1]], CX, aX()[RX(148)](CX, XX[eX[2]]))
```

#### 77. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L868-L872` → after: `L1125-L1129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR1125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L1125-L1129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/258.js#L1125-L1129) · [Before (L868-L872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/258.js#L868-L872)

```diff
-       function ZJ(...JJ) {
-         return JJ[gJ[13]] = gJ[2], typeof PJ[JJ[gJ[1]]] === gJ[17] ? PJ[JJ[gJ[1]]] = function(...JJ) {
-           for (vJ(JJ[gJ[13]] = gJ[2], JJ[gJ[41]] = '2TGMAFLOn~}|wadqx?Hv/+eVs<B^3mu>:EJf")=KShZNCYU6r[p*]#_(915i8t,Xo;l&D`40I{!ygQ$@j%7ckPRb.Wz', JJ[gJ[40]] = "" + (JJ[gJ[1]] || ""), JJ[-gJ[25]] = JJ[gJ[40]].length, JJ[-gJ[45]] = [], JJ[gJ[44]] = gJ[1], JJ[gJ[23]] = gJ[1], JJ[gJ[ … [truncated]
-             if (JJ[-gJ[42]] = JJ[gJ[41]].indexOf(JJ[gJ[40]][JJ[gJ[11]]]), JJ[-gJ[42]] !== -gJ[2])
-               if (JJ[gJ[43]] < gJ[1]) JJ[gJ[43]] = JJ[-gJ[42]];
+       function RX(XX) {
+         return typeof oX[XX] === eX[16] ? oX[XX] = function(...XX) {
+           for (VX(XX[eX[12]] = eX[2], XX[eX[2]] = '*FAWjdBIge<{D7]0Nz:bMf@2mr~xHlpT%&}X|i,`Q4kPOsw/?hE;YCuayo9U$8v5n>RL3^J6#G)K1.["SZ!q+t(_V=c', XX[eX[80]] = "" + (XX[eX[1]] || ""), XX[eX[27]] = XX[eX[80]].length, XX[eX[10]] = [], XX[-eX[64]] = eX[1], XX[-eX[7]] = eX[1], XX[eX[24 … [truncated]
+             if (XX[-eX[32]] = XX[eX[2]].indexOf(XX[eX[80]][XX[eX[3]]]), XX[-eX[32]] !== -eX[2])
+               if (XX[eX[24]] < eX[1]) XX[eX[24]] = XX[-eX[32]];
```

#### 78. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L874` → after: `L1131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR1131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L1131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/258.js#L1131) · [Before (L874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/258.js#L874)

```diff
-                 vJ(JJ[gJ[43]] += JJ[-gJ[42]] * gJ[33], JJ[gJ[44]] |= JJ[gJ[43]] << JJ[gJ[23]], JJ[gJ[23]] += (JJ[gJ[43]] & gJ[36]) > gJ[37] ? gJ[18] : gJ[38]);
+                 VX(XX[eX[24]] += XX[-eX[32]] * eX[34], XX[-eX[64]] |= XX[eX[24]] << XX[-eX[7]], XX[-eX[7]] += (XX[eX[24]] & eX[36]) > eX[37] ? eX[38] : eX[39]);
```

#### 79. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L876-L880` → after: `L1133-L1137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR1133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L1133-L1137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/258.js#L1133-L1137) · [Before (L876-L880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/258.js#L876-L880)

```diff
-                   vJ(JJ[-gJ[45]].push(JJ[gJ[44]] & gJ[12]), JJ[gJ[44]] >>= gJ[11], JJ[gJ[23]] -= gJ[11])
-                 } while (JJ[gJ[23]] > gJ[25]);
-                 JJ[gJ[43]] = -gJ[2]
-               } return JJ[gJ[43]] > -gJ[2] && JJ[-gJ[45]].push((JJ[gJ[44]] | JJ[gJ[43]] << JJ[gJ[23]]) & gJ[12]), qJ(JJ[-gJ[45]])
-         }(xJ[JJ[gJ[1]]]) : PJ[JJ[gJ[1]]]
+                   VX(XX[eX[10]].push(XX[-eX[64]] & eX[11]), XX[-eX[64]] >>= eX[3], XX[-eX[7]] -= eX[3])
+                 } while (XX[-eX[7]] > eX[24]);
+                 XX[eX[24]] = -eX[2]
+               } return XX[eX[24]] > -eX[2] && XX[eX[10]].push((XX[-eX[64]] | XX[eX[24]] << XX[-eX[7]]) & eX[11]), QX(XX[eX[10]])
+         }(iX[XX]) : oX[XX]
```

#### 80. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L882-L895` → after: `L1139-L1143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR1139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L1139-L1143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/258.js#L1139-L1143) · [Before (L882-L895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/258.js#L882-L895)

```diff
-       JJ[gJ[13]] = gJ[11];
-       const cJ = JJ[gJ[1]][ZJ(gJ[46])][ZJ(gJ[106]) + ZJ(101) + ZJ(gJ[75])](JJ[gJ[2]]);
-       JJ[-gJ[47]] = JJ[gJ[1]][ZJ(gJ[46])][ZJ(gJ[55]) + ZJ(gJ[56]) + ZJ(gJ[57]) + ZJ(gJ[58])](cJ);
-       const eJ = JJ[-gJ[47]] === gJ[51] ? JJ[gJ[1]][ZJ(gJ[46])][ZJ(gJ[5]) + ZJ(108) + ZJ(gJ[41])](JJ[gJ[2]], ZJ(gJ[48]) + ZJ(gJ[49]) + ZJ(gJ[50]) + gJ[14]) : JJ[-gJ[47]][ZJ(gJ[48]) + ZJ(gJ[49]) + ZJ(gJ[50]) + gJ[14]],
-         WJ = JJ[-gJ[47]] === gJ[51] ? JJ[gJ[1]][ZJ(gJ[46])][ZJ(gJ[47]) + ZJ(gJ[59]) + ZJ(gJ[60]) + ZJ(gJ[61])](JJ[gJ[2]], ZJ(gJ[52]) + ZJ(gJ[53]) + ZJ(gJ[54])) : JJ[-gJ[47]][ZJ(gJ[52]) + ZJ(gJ[53]) + ZJ(gJ[54])];
-       vJ(sJ()[ZJ(gJ[99])](IJ, gJ[1], gJ[1], JJ[gJ[68]]), sJ().Hg(IJ, IJ, sJ()[ZJ(121)], JJ[gJ[15]].heading), sJ()[ZJ(122)](HJ, JJ[gJ[71]].Kg), HJ[gJ[2]] = gJ[1]);
-       const FJ = JJ[gJ[70]][ZJ(123) + ZJ(124)]();
-       if (vJ(JJ[-gJ[47]] = JJ[gJ[1]][ZJ(gJ[46])][ZJ(gJ[55]) + ZJ(gJ[56]) + ZJ(gJ[57]) + ZJ(gJ[58])](cJ), JJ[gJ[6]] = JJ[-gJ[47]] === gJ[51] ? JJ[gJ[1]][ZJ(gJ[46])][ZJ(gJ[47]) + ZJ(gJ[59]) + ZJ(gJ[60]) + ZJ(gJ[61])](JJ[gJ[2]], ZJ(gJ[62]) + ZJ(gJ[63])) : JJ[-gJ[47]][ZJ(gJ[62]) + ZJ … [truncated]
-         function CJ(JJ) {
-           var ZJ, cJ, eJ, sJ, nJ, WJ, PJ;
-           for (vJ(ZJ = "" + (JJ || ""), cJ = ZJ.length, eJ = [], sJ = gJ[1], nJ = gJ[1], WJ = -gJ[2]), PJ = gJ[1]; PJ < cJ; PJ++) {
-             var xJ = ',^!]5udD0iPvS{1yA/#fT=9I(s?28eahOMw~q`CjUR@J7K|"3*z;}+rF4E[Zm<Wk>Bl)xXc_6%NGHVQn&:p.gLY$bto'.indexOf(ZJ[PJ]);
-             if (xJ !== -gJ[2])
-               if (WJ < gJ[1]) WJ = xJ;
+       XX[eX[12]] = eX[3], bX(149) in uX && function(...XX) {
+         function RX(...XX) {
+           for (VX(XX[eX[12]] = eX[2], XX[eX[2]] = 'CfZbshtHTkIgSJlB_,3FP^oN`up9]8c1/#VmQ)|7nGO*=@e0.iX$?:>LWYUEMKrR[&"{~jwDA5ad64z;}(2x<!%yvq+', XX[eX[15]] = "" + (XX[eX[1]] || ""), XX[eX[82]] = XX[eX[15]].length, XX[eX[10]] = [], XX[eX[14]] = eX[1], XX[eX[22]] = eX[1], XX[-eX[81 … [truncated]
+             if (XX[-eX[8]] = XX[eX[2]].indexOf(XX[eX[15]][XX[eX[3]]]), XX[-eX[8]] !== -eX[2])
+               if (XX[-eX[81]] < eX[1]) XX[-eX[81]] = XX[-eX[8]];
```

#### 81. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L897` → after: `L1145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR1145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L1145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/258.js#L1145) · [Before (L897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/258.js#L897)

```diff
-                 vJ(WJ += xJ * gJ[33], sJ |= WJ << nJ, nJ += (WJ & gJ[36]) > gJ[37] ? gJ[18] : gJ[38]);
+                 VX(XX[-eX[81]] += XX[-eX[8]] * eX[34], XX[eX[14]] |= XX[-eX[81]] << XX[eX[22]], XX[eX[22]] += (XX[-eX[81]] & eX[36]) > eX[37] ? eX[38] : eX[39]);
```

#### 82. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L899-L904` → after: `L1147-L1150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR1147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L1147-L1150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/258.js#L1147-L1150) · [Before (L899-L904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/258.js#L899-L904)

```diff
-                   vJ(eJ.push(sJ & gJ[12]), sJ >>= gJ[11], nJ -= gJ[11])
-                 } while (nJ > gJ[25]);
-                 WJ = -gJ[2]
-               }
-           }
-           return WJ > -gJ[2] && eJ.push((sJ | WJ << nJ) & gJ[12]), qJ(eJ)
+                   VX(XX[eX[10]].push(XX[eX[14]] & eX[11]), XX[eX[14]] >>= eX[3], XX[eX[22]] -= eX[3])
+                 } while (XX[eX[22]] > eX[24]);
+                 XX[-eX[81]] = -eX[2]
+               } return XX[-eX[81]] > -eX[2] && XX[eX[10]].push((XX[eX[14]] | XX[-eX[81]] << XX[eX[22]]) & eX[11]), QX(XX[eX[10]])
```

#### 83. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L908` → after: `L1154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR1154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L1154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/258.js#L1154) · [Before (L908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/258.js#L908)

```diff
-           return JJ[gJ[13]] = gJ[2], typeof PJ[JJ[gJ[1]]] === gJ[17] ? PJ[JJ[gJ[1]]] = CJ(xJ[JJ[gJ[1]]]) : PJ[JJ[gJ[1]]]
+           return XX[eX[12]] = eX[2], typeof oX[XX[eX[1]]] === eX[16] ? oX[XX[eX[1]]] = RX(iX[XX[eX[1]]]) : oX[XX[eX[1]]]
```

#### 84. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L910-L927` → after: `L1156-L1168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR1156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L1156-L1168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/258.js#L1156-L1168) · [Before (L910-L927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/258.js#L910-L927)

```diff
-         vJ(aJ(wJ, IJ, HJ), aJ(LJ, HJ, IJ), sJ()[tJ(131)](AJ, HJ, LJ));
-         const pJ = sJ()[tJ(gJ[32])](HJ),
-           EJ = sJ()[tJ(133)](IJ, HJ) / JJ[gJ[68]] / pJ,
-           zJ = Math[tJ(gJ[104])](EJ, gJ[1]) + gJ[2];
-         if (JJ[gJ[68]] * JJ[gJ[68]] < sJ()[gJ[69]](LJ)) {
-           function QJ(JJ) {
-             var ZJ, cJ, eJ, sJ, nJ, WJ, PJ;
-             for (vJ(ZJ = "" + (JJ || ""), cJ = ZJ.length, eJ = [], sJ = gJ[1], nJ = gJ[1], WJ = -gJ[2]), PJ = gJ[1]; PJ < cJ; PJ++) {
-               var xJ = '6NCdSIKhbWlv]`qG<&@#Qg.;}k>!efyzax?9c^O+X{:uTtH$nZ%oLRw[Ej_"YB20*msFAV1=r~3i)7JDP4,/5M8U|(p'.indexOf(ZJ[PJ]);
-               if (xJ !== -gJ[2])
-                 if (WJ < gJ[1]) WJ = xJ;
-                 else {
-                   vJ(WJ += xJ * gJ[33], sJ |= WJ << nJ, nJ += (WJ & gJ[36]) > gJ[37] ? gJ[18] : gJ[38]);
-                   do {
-                     vJ(eJ.push(sJ & gJ[12]), sJ >>= gJ[11], nJ -= gJ[11])
-                   } while (nJ > gJ[25]);
- ... (2 more removed lines; see GitHub link above)
+         XX[eX[12]] = eX[1],
+           function(...XX) {
+             function RX(...XX) {
+               for (VX(XX[eX[12]] = eX[2], XX[eX[20]] = 'S`w{EX2vkugA<ZYIM!_Q.?}7*4=r%56]/+$93x^1y,|@:~>"z(&08;[#)mepUPHRTajiGosdCBFtLnNOhDJKlqcfVbW', XX[eX[0]] = "" + (XX[eX[1]] || ""), XX[eX[29]] = XX[eX[0]].length, XX[-eX[87]] = [], XX[eX[85]] = eX[1], XX[-eX[86]] = eX[1], XX[e … [truncated]
+                 if (XX[eX[83]] = XX[eX[20]].indexOf(XX[eX[0]][XX[eX[3]]]), XX[eX[83]] !== -eX[2])
+                   if (XX[eX[84]] < eX[1]) XX[eX[84]] = XX[eX[83]];
+                   else {
+                     VX(XX[eX[84]] += XX[eX[83]] * eX[34], XX[eX[85]] |= XX[eX[84]] << XX[-eX[86]], XX[-eX[86]] += (XX[eX[84]] & eX[36]) > eX[37] ? eX[38] : eX[39]);
+                     do {
+                       VX(XX[-eX[87]].push(XX[eX[85]] & eX[11]), XX[eX[85]] >>= eX[3], XX[-eX[86]] -= eX[3])
+                     } while (XX[-eX[86]] > eX[24]);
+                     XX[eX[84]] = -eX[2]
+                   } return XX[eX[84]] > -eX[2] && XX[-eX[87]].push((XX[eX[85]] | XX[eX[84]] << XX[-eX[86]]) & eX[11]), QX(XX[-eX[87]])
```

#### 85. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L936-L939` → after: `L1171-L1173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR1171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L1171-L1173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/258.js#L1171-L1173) · [Before (L936-L939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/258.js#L936-L939)

```diff
-           function GJ(...JJ) {
-             JJ[gJ[13]] = gJ[1],
-               function(JJ) {
-                 var ZJ, cJ, eJ, sJ;
+             function CX(XX) {
+               return typeof oX[XX] === eX[16] ? oX[XX] = RX(iX[XX]) : oX[XX]
+             }
```

#### 86. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L941-L944` → after: `L1175-L1179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR1175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L1175-L1179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/258.js#L1175-L1179) · [Before (L941-L944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/258.js#L941-L944)

```diff
-                 function nJ(...JJ) {
-                   for (vJ(JJ[gJ[13]] = gJ[2], JJ[-gJ[76]] = [], JJ[gJ[21]] = gJ[1], JJ[gJ[4]] = JJ[gJ[1]].length, JJ[-gJ[75]] = gJ[19], JJ[gJ[14]] = gJ[19]); JJ[gJ[21]] < JJ[gJ[4]];) vJ(JJ[-gJ[75]] = JJ[gJ[1]].charCodeAt(JJ[gJ[21]]++), JJ[-gJ[75]] >= gJ[79] && JJ[-gJ[75]] <= 5631 … [truncated]
-                   return JJ[-gJ[76]]
-                 }
+             function fX(XX) {
+               var RX, CX, fX, aX, nX = [];
+               for (VX(RX = eX[1], CX = XX.length, fX = void 0, aX = void 0); RX < CX;) VX(fX = XX.charCodeAt(RX++), fX >= eX[88] && fX <= eX[89] && RX < CX ? (64512 & (aX = XX.charCodeAt(RX++))) == eX[90] ? nX.push(((fX & eX[68]) << eX[75]) + (aX & eX[68]) + eX[91]) : (nX.push(fX … [truncated]
+               return nX
+             }
```

#### 87. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L946-L959` → after: `L1181-L1184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR1181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L1181-L1184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/258.js#L1181-L1184) · [Before (L946-L959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/258.js#L946-L959)

```diff
-                 function WJ(JJ) {
-                   if (JJ >= gJ[79] && JJ <= 57343) {
-                     function ZJ(...JJ) {
-                       for (vJ(JJ[gJ[13]] = gJ[2], JJ[gJ[28]] = 'M$GfSiCrjslh>nuOKQ;P*}e{E)pBN=?bvUc&z:kR+H@3w(|#A8Y,[1]_xX<mIJ9%yq4t~L!/V"^2`WDgF5Tda.70oZ6', JJ[gJ[21]] = "" + (JJ[gJ[1]] || ""), JJ[gJ[4]] = JJ[gJ[21]].length, JJ[gJ[71]] = [], JJ[gJ[68]] = gJ[1], JJ[gJ[82]] = gJ[1 … [truncated]
-                         if (JJ[gJ[81]] = JJ[gJ[28]].indexOf(JJ[gJ[21]][JJ[gJ[11]]]), JJ[gJ[81]] !== -gJ[2])
-                           if (JJ[gJ[25]] < gJ[1]) JJ[gJ[25]] = JJ[gJ[81]];
-                           else {
-                             vJ(JJ[gJ[25]] += JJ[gJ[81]] * gJ[33], JJ[gJ[68]] |= JJ[gJ[25]] << JJ[gJ[82]], JJ[gJ[82]] += (JJ[gJ[25]] & gJ[36]) > gJ[37] ? gJ[18] : gJ[38]);
-                             do {
-                               vJ(JJ[gJ[71]].push(JJ[gJ[68]] & gJ[12]), JJ[gJ[68]] >>= gJ[11], JJ[gJ[82]] -= gJ[11])
-                             } while (JJ[gJ[82]] > gJ[25]);
-                             JJ[gJ[25]] = -gJ[2]
-                           } return JJ[gJ[25]] > -gJ[2] && JJ[gJ[71]].push((JJ[gJ[68]] | JJ[gJ[25]] << JJ[gJ[82]]) & gJ[12]), qJ(JJ[gJ[71]])
-                     }
+             function aX(...RX) {
+               for (VX(RX[eX[12]] = eX[2], RX[-eX[44]] = RX[eX[1]].length, RX[-eX[92]] = -eX[2], RX[eX[29]] = eX[17], RX[eX[72]] = ""); ++RX[-eX[92]] < RX[-eX[44]];) RX[eX[29]] = RX[eX[1]][RX[-eX[92]]], RX[eX[29]] > eX[78] && VX(RX[eX[29]] -= eX[91], RX[eX[72]] += XX[eX[93]](RX[eX … [truncated]
+               return RX[eX[72]]
+             }
```

#### 88. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L961-L965` → after: `L1186-L1198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR1186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L1186-L1198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/258.js#L1186-L1198) · [Before (L961-L965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/258.js#L961-L965)

```diff
-                     function cJ(...JJ) {
-                       return JJ[gJ[13]] = gJ[2], typeof PJ[JJ[gJ[1]]] === gJ[17] ? PJ[JJ[gJ[1]]] = ZJ(xJ[JJ[gJ[1]]]) : PJ[JJ[gJ[1]]]
-                     }
-                     throw Error(cJ(136) + cJ(137) + cJ(138) + JJ.toString(16).toUpperCase() + (cJ(139) + cJ(140) + cJ(141) + cJ(142)))
-                   }
+             function nX(...XX) {
+               if (XX[eX[12]] = eX[2], XX[eX[1]] >= eX[88] && XX[eX[1]] <= eX[94]) {
+                 function RX(...XX) {
+                   for (VX(XX[eX[12]] = eX[2], XX[-eX[96]] = 'z9]x/%,1Q{n5<kKg#)WAY|=_`:oT4}(Ds~y.uVpN0e7CGJ*ji^[?b2ZXSRq6h;lw8@I$OHfvaPrdtU!+3>"McE&mBFL', XX[eX[0]] = "" + (XX[eX[1]] || ""), XX[eX[29]] = XX[eX[0]].length, XX[eX[10]] = [], XX[eX[60]] = eX[1], XX[eX[9]] = eX[1], XX … [truncated]
+                     if (XX[-eX[83]] = XX[-eX[96]].indexOf(XX[eX[0]][XX[eX[95]]]), XX[-eX[83]] !== -eX[2])
+                       if (XX[eX[59]] < eX[1]) XX[eX[59]] = XX[-eX[83]];
+                       else {
+                         VX(XX[eX[59]] += XX[-eX[83]] * eX[34], XX[eX[60]] |= XX[eX[59]] << XX[eX[9]], XX[eX[9]] += (XX[eX[59]] & eX[36]) > eX[37] ? eX[38] : eX[39]);
+                         do {
+                           VX(XX[eX[10]].push(XX[eX[60]] & eX[11]), XX[eX[60]] >>= eX[3], XX[eX[9]] -= eX[3])
+                         } while (XX[eX[9]] > eX[24]);
+                         XX[eX[59]] = -eX[2]
+                       } return XX[eX[59]] > -eX[2] && XX[eX[10]].push((XX[eX[60]] | XX[eX[59]] << XX[eX[9]]) & eX[11]), QX(XX[eX[10]])
```

#### 89. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L969` → after: `L1202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR1202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L1202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/258.js#L1202) · [Before (L969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/258.js#L969)

```diff
-                   return JJ[gJ[13]] = gJ[70], ZJ(JJ[gJ[1]] >> JJ[gJ[2]] & gJ[22] | gJ[65])
+                   return XX[eX[12]] = eX[2], typeof oX[XX[eX[1]]] === eX[16] ? oX[XX[eX[1]]] = RX(iX[XX[eX[1]]]) : oX[XX[eX[1]]]
```

#### 90. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L972-L975` → after: `L1208-L1219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR1208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L1208-L1219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/258.js#L1208-L1219) · [Before (L972-L975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/258.js#L972-L975)

```diff
-                 function iJ(JJ) {
-                   var cJ;
-                   return (4294967168 & JJ) == gJ[1] ? ZJ(JJ) : (cJ = "", (4294965248 & JJ) == gJ[1] ? cJ = ZJ(JJ >> gJ[23] & gJ[83] | gJ[91]) : (4294901760 & JJ) == gJ[1] ? vJ(WJ(JJ), cJ = ZJ(JJ >> gJ[26] & gJ[84] | gJ[97]), cJ += FJ(JJ, gJ[23])) : (4292870144 & JJ) == gJ[1] && v … [truncated]
-                 }
+             function AX(...RX) {
+               return RX[eX[12]] = eX[0], XX[eX[93]](RX[eX[1]] >> RX[eX[2]] & eX[21] | eX[45])
+             }
+ 
+             function LX(...RX) {
+               return RX[eX[12]] = eX[2], (4294967168 & RX[eX[1]]) == eX[1] ? XX[eX[93]](RX[eX[1]]) : (RX[eX[97]] = "", (4294965248 & RX[eX[1]]) == eX[1] ? RX[eX[97]] = XX[eX[93]](RX[eX[1]] >> eX[22] & eX[69] | eX[47]) : (4294901760 & RX[eX[1]]) == eX[1] ? VX(nX(RX[eX[1]]), RX[eX[ … [truncated]
+             }
+ 
+             function cX(...XX) {
+               for (VX(XX[eX[12]] = eX[2], XX[eX[20]] = fX(XX[eX[1]]), XX[-eX[100]] = XX[eX[20]].length, XX[eX[27]] = -eX[2], XX[eX[101]] = eX[17], XX[-eX[5]] = ""); ++XX[eX[27]] < XX[-eX[100]];) VX(XX[eX[101]] = XX[eX[20]][XX[eX[27]]], XX[-eX[5]] += LX(XX[eX[101]]));
+               return XX[-eX[5]]
+             }
```

#### 91. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L978-L993` → after: `L1240-L1249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR1240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L1240-L1249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/258.js#L1240-L1249) · [Before (L978-L993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/258.js#L978-L993)

```diff
-                   if (JJ[gJ[13]] = gJ[1], sJ >= eJ) throw Error(VJ(gJ[95]));
-                   if (vJ(JJ[-gJ[90]] = cJ[sJ] & gJ[12], sJ++), (JJ[-gJ[90]] & gJ[91]) == gJ[65]) return JJ[-gJ[90]] & gJ[22];
-                   throw Error(function(...JJ) {
-                     return JJ[gJ[13]] = gJ[2], typeof PJ[JJ[gJ[1]]] === gJ[17] ? PJ[JJ[gJ[1]]] = function(...JJ) {
-                       for (vJ(JJ[gJ[13]] = gJ[2], JJ[-gJ[63]] = '%WbIonOcHrTgkSAe6tK.uV[9450<xzQ>,@+*hm}"v/p]B=|wLC`7J2qif1Z?~3N_jy;:$D)U&{P!^Ma#dX(GE8RFlsY', JJ[-gJ[87]] = "" + (JJ[gJ[1]] || ""), JJ[gJ[4]] = JJ[-gJ[87]].length, JJ[gJ[71]] = [], JJ[gJ[14]] = gJ[1], JJ[gJ[89]] = g … [truncated]
-                         if (JJ[gJ[88]] = JJ[-gJ[63]].indexOf(JJ[-gJ[87]][JJ[gJ[11]]]), JJ[gJ[88]] !== -gJ[2])
-                           if (JJ[gJ[25]] < gJ[1]) JJ[gJ[25]] = JJ[gJ[88]];
-                           else {
-                             vJ(JJ[gJ[25]] += JJ[gJ[88]] * gJ[33], JJ[gJ[14]] |= JJ[gJ[25]] << JJ[gJ[89]], JJ[gJ[89]] += (JJ[gJ[25]] & gJ[36]) > gJ[37] ? gJ[18] : gJ[38]);
-                             do {
-                               vJ(JJ[gJ[71]].push(JJ[gJ[14]] & gJ[12]), JJ[gJ[14]] >>= gJ[11], JJ[gJ[89]] -= gJ[11])
-                             } while (JJ[gJ[89]] > gJ[25]);
-                             JJ[gJ[25]] = -gJ[2]
-                           } return JJ[gJ[25]] > -gJ[2] && JJ[gJ[71]].push((JJ[gJ[14]] | JJ[gJ[25]] << JJ[gJ[89]]) & gJ[12]), qJ(JJ[gJ[71]])
-                     }(xJ[JJ[gJ[1]]]) : PJ[JJ[gJ[1]]]
-                   }(144))
+                   for (VX(XX[eX[12]] = eX[2], XX[eX[104]] = '3sFehDkCy:Q]>!Z"HXB,8#}(g%t`6&$4[);q+Ln=MTNSPzcpuKdR7l/?Y9.|arbE~fmIW{ji<_2JAU5v0Ow1G@x*oV^', XX[eX[0]] = "" + (XX[eX[1]] || ""), XX[-eX[45]] = XX[eX[0]].length, XX[eX[10]] = [], XX[eX[60]] = eX[1], XX[-eX[72]] = eX[1], … [truncated]
+                     if (XX[eX[32]] = XX[eX[104]].indexOf(XX[eX[0]][XX[-eX[103]]]), XX[eX[32]] !== -eX[2])
+                       if (XX[eX[105]] < eX[1]) XX[eX[105]] = XX[eX[32]];
+                       else {
+                         VX(XX[eX[105]] += XX[eX[32]] * eX[34], XX[eX[60]] |= XX[eX[105]] << XX[-eX[72]], XX[-eX[72]] += (XX[eX[105]] & eX[36]) > eX[37] ? eX[38] : eX[39]);
+                         do {
+                           VX(XX[eX[10]].push(XX[eX[60]] & eX[11]), XX[eX[60]] >>= eX[3], XX[-eX[72]] -= eX[3])
+                         } while (XX[-eX[72]] > eX[24]);
+                         XX[eX[105]] = -eX[2]
+                       } return XX[eX[105]] > -eX[2] && XX[eX[10]].push((XX[eX[60]] | XX[eX[105]] << XX[-eX[72]]) & eX[11]), QX(XX[eX[10]])
```

#### 92. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L997-L1014` → after: `L1253-L1259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR1253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L1253-L1259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/258.js#L1253-L1259) · [Before (L997-L1014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/258.js#L997-L1014)

```diff
-                   if (JJ[gJ[13]] = gJ[1], vJ(JJ[gJ[96]] = gJ[19], JJ[gJ[2]] = gJ[19], JJ[gJ[10]] = gJ[19], JJ[-gJ[94]] = gJ[19], JJ[gJ[98]] = gJ[19]), sJ > eJ) throw Error(VJ(gJ[95]));
-                   if (sJ == eJ) return gJ[102];
-                   if (vJ(JJ[gJ[96]] = cJ[sJ] & gJ[12], sJ++), (JJ[gJ[96]] & gJ[65]) == gJ[1]) return JJ[gJ[96]];
-                   if ((JJ[gJ[96]] & gJ[97]) == gJ[91]) {
-                     if (vJ(JJ[gJ[2]] = hJ(), JJ[gJ[98]] = (JJ[gJ[96]] & gJ[83]) << gJ[23] | JJ[gJ[2]]), JJ[gJ[98]] >= gJ[65]) return JJ[gJ[98]];
-                     {
-                       function ZJ(...JJ) {
-                         for (vJ(JJ[gJ[13]] = gJ[2], JJ[-gJ[54]] = '*CpXmicBSaIUg&YR_$JQzWbV:T~lnDxHhZ5Gd}/(^2A"#OkeME=7>NwK|)]@t3j+1v;Fo9u[8P<!y`40q{6,Ls%rf?.', JJ[gJ[21]] = "" + (JJ[gJ[1]] || ""), JJ[-gJ[26]] = JJ[gJ[21]].length, JJ[gJ[71]] = [], JJ[gJ[68]] = gJ[1], JJ[gJ[82]] = … [truncated]
-                           if (JJ[gJ[99]] = JJ[-gJ[54]].indexOf(JJ[gJ[21]][JJ[gJ[30]]]), JJ[gJ[99]] !== -gJ[2])
-                             if (JJ[gJ[100]] < gJ[1]) JJ[gJ[100]] = JJ[gJ[99]];
-                             else {
-                               vJ(JJ[gJ[100]] += JJ[gJ[99]] * gJ[33], JJ[gJ[68]] |= JJ[gJ[100]] << JJ[gJ[82]], JJ[gJ[82]] += (JJ[gJ[100]] & gJ[36]) > gJ[37] ? gJ[18] : gJ[38]);
-                               do {
-                                 vJ(JJ[gJ[71]].push(JJ[gJ[68]] & gJ[12]), JJ[gJ[68]] >>= gJ[11], JJ[gJ[82]] -= gJ[11])
-                               } while (JJ[gJ[82]] > gJ[25]);
-                               JJ[gJ[100]] = -gJ[2]
- ... (2 more removed lines; see GitHub link above)
+                   return XX[eX[12]] = eX[2], typeof oX[XX[eX[1]]] === eX[16] ? oX[XX[eX[1]]] = aX(iX[XX[eX[1]]]) : oX[XX[eX[1]]]
+                 }
+                 throw Error(nX(157))
+               }
+               if (VX(RX[eX[106]] = XX[eX[10]][XX[eX[15]]] & eX[11], XX[eX[15]]++), (RX[eX[106]] & eX[47]) == eX[45]) return RX[eX[106]] & eX[21];
+               throw Error(fX(158))
+             }
```

#### 93. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L1016-L1020` → after: `L1261-L1294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR1261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L1261-L1294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/258.js#L1261-L1294) · [Before (L1016-L1020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/258.js#L1016-L1020)

```diff
-                       function nJ(...JJ) {
-                         return JJ[gJ[13]] = gJ[2], typeof PJ[JJ[gJ[1]]] === gJ[17] ? PJ[JJ[gJ[1]]] = ZJ(xJ[JJ[gJ[1]]]) : PJ[JJ[gJ[1]]]
-                       }
-                       throw Error(nJ(gJ[16]))
-                     }
+             function hX(...RX) {
+               function CX(...XX) {
+                 for (VX(XX[eX[12]] = eX[2], XX[-eX[29]] = 'PJK<3vi`@.Fq$R:;^D*5/1S"+]2Ih_9b{XcT}%80(M7U|jau=?z[x~>6WN#odtL)s&4CO,y!nVfeYGZkrlgApHEBmQw', XX[eX[15]] = "" + (XX[eX[1]] || ""), XX[eX[27]] = XX[eX[15]].length, XX[-eX[107]] = [], XX[-eX[109]] = eX[1], XX[eX[9]] = eX[1] … [truncated]
+                   if (XX[eX[6]] = XX[-eX[29]].indexOf(XX[eX[15]][XX[eX[3]]]), XX[eX[6]] !== -eX[2])
+                     if (XX[-eX[108]] < eX[1]) XX[-eX[108]] = XX[eX[6]];
+                     else {
+                       VX(XX[-eX[108]] += XX[eX[6]] * eX[34], XX[-eX[109]] |= XX[-eX[108]] << XX[eX[9]], XX[eX[9]] += (XX[-eX[108]] & eX[36]) > eX[37] ? eX[38] : eX[39]);
+                       do {
+                         VX(XX[-eX[107]].push(XX[-eX[109]] & eX[11]), XX[-eX[109]] >>= eX[3], XX[eX[9]] -= eX[3])
+                       } while (XX[eX[9]] > eX[24]);
+                       XX[-eX[108]] = -eX[2]
+                     } return XX[-eX[108]] > -eX[2] && XX[-eX[107]].push((XX[-eX[109]] | XX[-eX[108]] << XX[eX[9]]) & eX[11]), QX(XX[-eX[107]])
+               }
+ 
+               function fX(...XX) {
+                 return XX[eX[12]] = eX[2], typeof oX[XX[eX[1]]] === eX[16] ? oX[XX[eX[1]]] = CX(iX[XX[eX[1]]]) : oX[XX[eX[1]]]
+ ... (18 more added lines; see GitHub link above)
```

#### 94. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L1022-L1024` → after: `L1296-L1298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR1296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L1296-L1298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/258.js#L1296-L1298) · [Before (L1022-L1024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/258.js#L1022-L1024)

```diff
-                   if ((JJ[gJ[96]] & gJ[101]) == gJ[97]) {
-                     if (vJ(JJ[gJ[2]] = hJ(), JJ[gJ[10]] = hJ(), JJ[gJ[98]] = (JJ[gJ[96]] & gJ[84]) << gJ[26] | JJ[gJ[2]] << gJ[23] | JJ[gJ[10]]), JJ[gJ[98]] >= 2048) return WJ(JJ[gJ[98]]), JJ[gJ[98]];
-                     throw Error(VJ(146))
+ 
+                   function AX(...XX) {
+                     return XX[eX[12]] = eX[2], typeof oX[XX[eX[1]]] === eX[16] ? oX[XX[eX[1]]] = aX(iX[XX[eX[1]]]) : oX[XX[eX[1]]]
```

#### 95. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L1026-L1040` → after: `L1300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR1300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L1300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/258.js#L1300) · [Before (L1026-L1040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/258.js#L1026-L1040)

```diff
-                   if ((JJ[gJ[96]] & gJ[93]) == gJ[101] && (vJ(JJ[gJ[2]] = hJ(), JJ[gJ[10]] = hJ(), JJ[-gJ[94]] = hJ(), JJ[gJ[98]] = (JJ[gJ[96]] & gJ[25]) << gJ[85] | JJ[gJ[2]] << gJ[26] | JJ[gJ[10]] << gJ[23] | JJ[-gJ[94]]), JJ[gJ[98]] >= gJ[78] && JJ[gJ[98]] <= 1114111)) return  … [truncated]
-                   throw Error(function(...JJ) {
-                     return JJ[gJ[13]] = gJ[2], typeof PJ[JJ[gJ[1]]] === gJ[17] ? PJ[JJ[gJ[1]]] = function(...JJ) {
-                       for (vJ(JJ[gJ[13]] = gJ[2], JJ[gJ[2]] = 'K7Eu$+^GXcRO1bWgrDx}jpl:.|s&hi0*`9o2vfk#tHeLM%,"8q)65!w;=>N]PV34CZz?Yy{@n/(I<_Fda~[BQUmJAST', JJ[gJ[21]] = "" + (JJ[gJ[1]] || ""), JJ[gJ[15]] = JJ[gJ[21]].length, JJ[gJ[93]] = [], JJ[gJ[68]] = gJ[1], JJ[gJ[82]] = gJ[1 … [truncated]
-                         if (JJ[gJ[92]] = JJ[gJ[2]].indexOf(JJ[gJ[21]][JJ[gJ[30]]]), JJ[gJ[92]] !== -gJ[2])
-                           if (JJ[gJ[25]] < gJ[1]) JJ[gJ[25]] = JJ[gJ[92]];
-                           else {
-                             vJ(JJ[gJ[25]] += JJ[gJ[92]] * gJ[33], JJ[gJ[68]] |= JJ[gJ[25]] << JJ[gJ[82]], JJ[gJ[82]] += (JJ[gJ[25]] & gJ[36]) > gJ[37] ? gJ[18] : gJ[38]);
-                             do {
-                               vJ(JJ[gJ[93]].push(JJ[gJ[68]] & gJ[12]), JJ[gJ[68]] >>= gJ[11], JJ[gJ[82]] -= gJ[11])
-                             } while (JJ[gJ[82]] > gJ[25]);
-                             JJ[gJ[25]] = -gJ[2]
-                           } return JJ[gJ[25]] > -gJ[2] && JJ[gJ[93]].push((JJ[gJ[68]] | JJ[gJ[25]] << JJ[gJ[82]]) & gJ[12]), qJ(JJ[gJ[93]])
-                     }(xJ[JJ[gJ[1]]]) : PJ[JJ[gJ[1]]]
-                   }(147))
+                   throw Error(AX(160))
```

#### 96. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L1042-L1048` → after: `L1302-L1309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR1302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L1302-L1309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/258.js#L1302-L1309) · [Before (L1042-L1048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/258.js#L1042-L1048)

```diff
-                 ZJ = String.fromCharCode, vJ(cJ = void 0, eJ = void 0, sJ = void 0), vJ(JJ.version = function(...JJ) {
-                   return JJ[gJ[13]] = gJ[2], typeof PJ[JJ[gJ[1]]] === gJ[17] ? PJ[JJ[gJ[1]]] = function(JJ) {
-                     var ZJ, cJ, eJ, sJ, nJ, WJ, PJ;
-                     for (vJ(ZJ = "" + (JJ || ""), cJ = ZJ.length, eJ = [], sJ = gJ[1], nJ = gJ[1], WJ = -gJ[2]), PJ = gJ[1]; PJ < cJ; PJ++) {
-                       var xJ = '09,(+4{#u=3vz)_6VK^N]y"GRA/|*`%b?Z2qL<tYFXJxU.nSM@7P&r:icol$wB~fWj8IQ}gC[phHEe!5akT>mO1Dds;'.indexOf(ZJ[PJ]);
-                       if (xJ !== -gJ[2])
-                         if (WJ < gJ[1]) WJ = xJ;
+               }
+               if ((RX[eX[20]] & eX[99]) == eX[98]) {
+                 if (VX(RX[eX[15]] = dX(), RX[eX[0]] = dX(), RX[eX[10]] = (RX[eX[20]] & eX[64]) << eX[25] | RX[eX[15]] << eX[22] | RX[eX[0]]), RX[eX[10]] >= 2048) return nX(RX[eX[10]]), RX[eX[10]];
+                 {
+                   function LX(...XX) {
+                     for (VX(XX[eX[12]] = eX[2], XX[eX[2]] = 'e<CqT@W6jZ{(G)9PIu?:KzdnB+L27>.ils*D"}XQ~a^bvY%OM8JNpy|$HA1#t&E]ghS0/5F_w;U,3[mc4V=r!Rfkox`', XX[eX[15]] = "" + (XX[eX[1]] || ""), XX[eX[29]] = XX[eX[15]].length, XX[-eX[112]] = [], XX[eX[60]] = eX[1], XX[eX[9]] = eX[1] … [truncated]
+                       if (XX[eX[32]] = XX[eX[2]].indexOf(XX[eX[15]][XX[eX[3]]]), XX[eX[32]] !== -eX[2])
+                         if (XX[-eX[111]] < eX[1]) XX[-eX[111]] = XX[eX[32]];
```

#### 97. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L1050` → after: `L1311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR1311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L1311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/258.js#L1311) · [Before (L1050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/258.js#L1050)

```diff
-                           vJ(WJ += xJ * gJ[33], sJ |= WJ << nJ, nJ += (WJ & gJ[36]) > gJ[37] ? gJ[18] : gJ[38]);
+                           VX(XX[-eX[111]] += XX[eX[32]] * eX[34], XX[eX[60]] |= XX[-eX[111]] << XX[eX[9]], XX[eX[9]] += (XX[-eX[111]] & eX[36]) > eX[37] ? eX[38] : eX[39]);
```

#### 98. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L1052-L1084` → after: `L1313-L1376`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR1313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L1313-L1376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/258.js#L1313-L1376) · [Before (L1052-L1084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/258.js#L1052-L1084)

```diff
-                             vJ(eJ.push(sJ & gJ[12]), sJ >>= gJ[11], nJ -= gJ[11])
-                           } while (nJ > gJ[25]);
-                           WJ = -gJ[2]
-                         }
-                     }
-                     return WJ > -gJ[2] && eJ.push((sJ | WJ << nJ) & gJ[12]), qJ(eJ)
-                   }(xJ[JJ[gJ[1]]]) : PJ[JJ[gJ[1]]]
-                 }(148), JJ.encode = function(...JJ) {
-                   for (vJ(JJ[gJ[13]] = gJ[2], JJ[gJ[2]] = nJ(JJ[gJ[1]]), JJ[gJ[86]] = JJ[gJ[2]].length, JJ[gJ[4]] = -gJ[2], JJ[gJ[71]] = gJ[19], JJ[gJ[14]] = ""); ++JJ[gJ[4]] < JJ[gJ[86]];) vJ(JJ[gJ[71]] = JJ[gJ[2]][JJ[gJ[4]]], JJ[gJ[14]] += iJ(JJ[gJ[71]]));
-                   return JJ[gJ[14]]
-                 }, JJ.decode = function(...JJ) {
-                   for (vJ(JJ[gJ[13]] = gJ[2], cJ = nJ(JJ[gJ[1]]), eJ = cJ.length, sJ = gJ[1], JJ[-gJ[103]] = [], JJ[gJ[21]] = gJ[19]);
-                     (JJ[gJ[21]] = SJ()) !== gJ[102];) JJ[-gJ[103]].push(JJ[gJ[21]]);
-                   return function(JJ) {
-                     var cJ, eJ, sJ, nJ = JJ.length;
-                     for (vJ(cJ = -gJ[2], eJ = void 0, sJ = ""); ++cJ < nJ;)(eJ = JJ[cJ]) > 65535 && vJ(eJ -= gJ[78], sJ += ZJ(eJ >>> gJ[43] & gJ[77] | gJ[79]), eJ = gJ[80] | eJ & gJ[77]), sJ += ZJ(eJ);
- ... (17 more removed lines; see GitHub link above)
+                             VX(XX[-eX[112]].push(XX[eX[60]] & eX[11]), XX[eX[60]] >>= eX[3], XX[eX[9]] -= eX[3])
+                           } while (XX[eX[9]] > eX[24]);
+                           XX[-eX[111]] = -eX[2]
+                         } return XX[-eX[111]] > -eX[2] && XX[-eX[112]].push((XX[eX[60]] | XX[-eX[111]] << XX[eX[9]]) & eX[11]), QX(XX[-eX[112]])
+                   }
+ 
+                   function cX(...XX) {
+                     return XX[eX[12]] = eX[2], typeof oX[XX[eX[1]]] === eX[16] ? oX[XX[eX[1]]] = LX(iX[XX[eX[1]]]) : oX[XX[eX[1]]]
+                   }
+                   throw Error(cX(161))
+                 }
+               }
+               if ((248 & RX[eX[20]]) == eX[99] && (VX(RX[eX[15]] = dX(), RX[eX[0]] = dX(), RX[eX[113]] = dX(), RX[eX[10]] = (RX[eX[20]] & eX[24]) << eX[70] | RX[eX[15]] << eX[25] | RX[eX[0]] << eX[22] | RX[eX[113]]), RX[eX[10]] >= eX[91] && RX[eX[10]] <= 1114111)) return RX[eX[10 … [truncated]
+               throw Error(fX(162))
+             }
+ 
+ ... (48 more added lines; see GitHub link above)
```

#### 99. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L1086` → after: `L1378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR1378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L1378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/258.js#L1378) · [Before (L1086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/258.js#L1086)

```diff
-           VJ(135) in jJ && GJ(), sJ()[VJ(151)](IJ, IJ, LJ, zJ)
+           NX(eX[35]) + "r" in uX && UX(), aX()[NX(204)](jX, jX, zX, MX)
```

#### 100. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L1088` → after: `L1380`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR1380) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L1380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/258.js#L1380) · [Before (L1088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/258.js#L1088)

```diff
-         vJ(JJ[gJ[6]] = (0, nJ.w)(JJ[gJ[6]], 1, Math[tJ(gJ[104])](gJ[2], Math[tJ(152)](gJ[1], -EJ, gJ[2] - pJ / JJ[gJ[68]]))), sJ()[tJ(153)](IJ, IJ, AJ))
+         VX(XX[eX[32]] = (0, nX.y)(XX[eX[32]], 1, Math[NX(eX[28])](eX[2], Math[NX(eX[87])](eX[1], -JX, eX[2] - TX / XX[eX[60]]))), aX()[NX(206)](jX, jX, WX))
```

#### 101. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L1091-L1095` → after: `L1383-L1404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR1383) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L1383-L1404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/258.js#L1383-L1404) · [Before (L1091-L1095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/258.js#L1091-L1095)

```diff
-       vJ(sJ()[ZJ(154)](iJ, IJ, HJ), iJ[gJ[2]] = gJ[1], JJ[gJ[4]] = sJ()[ZJ(155)](iJ)), FJ || (JJ[gJ[4]] *= JJ[gJ[6]]);
-       const hJ = JJ[gJ[23]][ZJ(gJ[76]) + ZJ(157) + ZJ(158)],
-         SJ = hJ ? Math[ZJ(159)](hJ, JJ[gJ[4]]) : JJ[gJ[4]];
-       sJ()[ZJ(160) + ZJ(161)](iJ, iJ);
-       const RJ = JJ[gJ[25]] !== gJ[51] && void 0 !== JJ[gJ[25]] ? JJ[gJ[25]] : JJ[gJ[23]][ZJ(162) + ZJ(163) + ZJ(164) + ZJ(gJ[105])];
+       if (VX(aX()[RX(eX[131])](cX, jX, pX), cX[eX[2]] = eX[1], XX[eX[75]] = aX()[RX(207)](cX)), !LX) {
+         function FX() {
+           console.log((function(...XX) {
+             for (VX(XX[eX[12]] = eX[2], XX[eX[20]] = XX[eX[1]].length, XX[eX[0]] = [], XX[eX[27]] = eX[1], XX[eX[13]] = eX[1], XX[eX[1]].sort(((XX, RX) => XX - RX))), XX[eX[14]] = eX[1]; XX[eX[14]] < XX[eX[20]]; XX[eX[14]]++)
+               if (!(XX[eX[14]] > eX[1] && XX[eX[1]][XX[eX[14]]] === XX[eX[1]][XX[eX[14]] - eX[2]]))
+                 for (VX(XX[eX[27]] = XX[eX[14]] + eX[2], XX[eX[13]] = XX[eX[20]] - eX[2]); XX[eX[27]] < XX[eX[13]];)
+                   if (XX[eX[1]][XX[eX[14]]] + XX[eX[1]][XX[eX[27]]] + XX[eX[1]][XX[eX[13]]] < eX[1]) XX[eX[27]]++;
+                   else if (XX[eX[1]][XX[eX[14]]] + XX[eX[1]][XX[eX[27]]] + XX[eX[1]][XX[eX[13]]] > eX[1]) XX[eX[13]]--;
+             else {
+               for (XX[eX[0]].push([XX[eX[1]][XX[eX[14]]], XX[eX[1]][XX[eX[27]]], XX[eX[1]][XX[eX[13]]]]); XX[eX[27]] < XX[eX[13]] && XX[eX[1]][XX[eX[27]]] === XX[eX[1]][XX[eX[27]] + eX[2]];) XX[eX[27]]++;
+               for (; XX[eX[27]] < XX[eX[13]] && XX[eX[1]][XX[eX[13]]] === XX[eX[1]][XX[eX[13]] - eX[2]];) XX[eX[13]]--;
+               VX(XX[eX[27]]++, XX[eX[13]]--)
+             }
+             return XX[eX[0]]
+           }))
+         }
+ ... (6 more added lines; see GitHub link above)
```

#### 102. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L1097-L1102` → after: `L1406-L1409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR1406) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L1406-L1409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/258.js#L1406-L1409) · [Before (L1097-L1102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/258.js#L1097-L1102)

```diff
-         function kJ(JJ) {
-           var ZJ, cJ, eJ, sJ, nJ, WJ, PJ;
-           for (vJ(ZJ = "" + (JJ || ""), cJ = ZJ.length, eJ = [], sJ = gJ[1], nJ = gJ[1], WJ = -gJ[2]), PJ = gJ[1]; PJ < cJ; PJ++) {
-             var xJ = 'Cu%`:vw=#xKh<;>/F.]y)znObI@j+BDd~c[kVY0!&12*,^3Ams4PtN6QLZS|E{i9THagJ}_X8GWpqUlM57$Ro(r?fe"'.indexOf(ZJ[PJ]);
-             if (xJ !== -gJ[2])
-               if (WJ < gJ[1]) WJ = xJ;
+         function xX(...XX) {
+           for (VX(XX[eX[12]] = eX[2], XX[eX[20]] = '_LC?XQe=sHj9+31<(fbTJAc{w8}Sn>.U6v!/V,RFo74&5OMz*il2Y`BG|kN[I~gP)m@uZK0xqty$#%^ah]r"d:W;pED', XX[eX[132]] = "" + (XX[eX[1]] || ""), XX[eX[29]] = XX[eX[132]].length, XX[eX[10]] = [], XX[eX[14]] = eX[1], XX[eX[9]] = eX[1], XX[-eX[ … [truncated]
+             if (XX[eX[6]] = XX[eX[20]].indexOf(XX[eX[132]][XX[eX[41]]]), XX[eX[6]] !== -eX[2])
+               if (XX[-eX[133]] < eX[1]) XX[-eX[133]] = XX[eX[6]];
```

#### 103. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L1104` → after: `L1411`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR1411) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L1411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/258.js#L1411) · [Before (L1104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/258.js#L1104)

```diff
-                 vJ(WJ += xJ * gJ[33], sJ |= WJ << nJ, nJ += (WJ & gJ[36]) > gJ[37] ? gJ[18] : gJ[38]);
+                 VX(XX[-eX[133]] += XX[eX[6]] * eX[34], XX[eX[14]] |= XX[-eX[133]] << XX[eX[9]], XX[eX[9]] += (XX[-eX[133]] & eX[36]) > eX[37] ? eX[38] : eX[39]);
```

#### 104. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L1106-L1111` → after: `L1413-L1416`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR1413) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L1413-L1416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/258.js#L1413-L1416) · [Before (L1106-L1111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/258.js#L1106-L1111)

```diff
-                   vJ(eJ.push(sJ & gJ[12]), sJ >>= gJ[11], nJ -= gJ[11])
-                 } while (nJ > gJ[25]);
-                 WJ = -gJ[2]
-               }
-           }
-           return WJ > -gJ[2] && eJ.push((sJ | WJ << nJ) & gJ[12]), qJ(eJ)
+                   VX(XX[eX[10]].push(XX[eX[14]] & eX[11]), XX[eX[14]] >>= eX[3], XX[eX[9]] -= eX[3])
+                 } while (XX[eX[9]] > eX[24]);
+                 XX[-eX[133]] = -eX[2]
+               } return XX[-eX[133]] > -eX[2] && XX[eX[10]].push((XX[eX[14]] | XX[-eX[133]] << XX[eX[9]]) & eX[11]), QX(XX[eX[10]])
```

#### 105. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L1115` → after: `L1420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR1420) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L1420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/258.js#L1420) · [Before (L1115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/258.js#L1115)

```diff
-           return typeof PJ[JJ] === gJ[17] ? PJ[JJ] = kJ(xJ[JJ]) : PJ[JJ]
+           return typeof oX[XX] === eX[16] ? oX[XX] = xX(iX[XX]) : oX[XX]
```

#### 106. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L1117` → after: `L1422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR1422) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L1422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/258.js#L1422) · [Before (L1117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/258.js#L1117)

```diff
-         let MJ = JJ[gJ[70]][dJ(166) + dJ(167)] * RJ;
+         let kX = XX[eX[0]][RX(219) + RX(eX[105])] * PX;
```

#### 107. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L1120-L1122` → after: `L1425-L1427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR1425) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L1425-L1427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/258.js#L1425-L1427) · [Before (L1120-L1122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/258.js#L1120-L1122)

```diff
-             for (vJ(JJ[gJ[13]] = gJ[2], JJ[gJ[31]] = '>g&~L*PWxAv}_.TwBqDd3]Fl6;2y,Cu)+{(9ONhU/KeH=VMnc0rp8toG$Yk4QE5ma[jZz`?J|<1R^fs#:"iXI@S%!7b', JJ[gJ[21]] = "" + (JJ[gJ[1]] || ""), JJ[gJ[15]] = JJ[gJ[21]].length, JJ[gJ[71]] = [], JJ[gJ[74]] = gJ[1], JJ[gJ[23]] = gJ[1], JJ[gJ[ … [truncated]
-               if (JJ[gJ[6]] = JJ[gJ[31]].indexOf(JJ[gJ[21]][JJ[-gJ[105]]]), JJ[gJ[6]] !== -gJ[2])
-                 if (JJ[gJ[7]] < gJ[1]) JJ[gJ[7]] = JJ[gJ[6]];
+             for (VX(XX[eX[12]] = eX[2], XX[-eX[106]] = '9JG:rl#q2p!>[Xu0L<(zAO`=+"P%d&YyK8BaHI;)3Qn?R]4|C7fjUb}$*/SD^vM5W,gV6@NEsT{kxi_ho~et1wc.mFZ', XX[eX[0]] = "" + (XX[eX[1]] || ""), XX[-eX[134]] = XX[eX[0]].length, XX[eX[10]] = [], XX[eX[135]] = eX[1], XX[eX[9]] = eX[1], XX[e … [truncated]
+               if (XX[-eX[124]] = XX[-eX[106]].indexOf(XX[eX[0]][XX[eX[3]]]), XX[-eX[124]] !== -eX[2])
+                 if (XX[eX[24]] < eX[1]) XX[eX[24]] = XX[-eX[124]];
```

#### 108. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L1124` → after: `L1429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR1429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L1429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/258.js#L1429) · [Before (L1124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/258.js#L1124)

```diff
-                   vJ(JJ[gJ[7]] += JJ[gJ[6]] * gJ[33], JJ[gJ[74]] |= JJ[gJ[7]] << JJ[gJ[23]], JJ[gJ[23]] += (JJ[gJ[7]] & gJ[36]) > gJ[37] ? gJ[18] : gJ[38]);
+                   VX(XX[eX[24]] += XX[-eX[124]] * eX[34], XX[eX[135]] |= XX[eX[24]] << XX[eX[9]], XX[eX[9]] += (XX[eX[24]] & eX[36]) > eX[37] ? eX[38] : eX[39]);
```

#### 109. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L1126-L1129` → after: `L1431-L1434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR1431) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L1431-L1434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/258.js#L1431-L1434) · [Before (L1126-L1129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/258.js#L1126-L1129)

```diff
-                     vJ(JJ[gJ[71]].push(JJ[gJ[74]] & gJ[12]), JJ[gJ[74]] >>= gJ[11], JJ[gJ[23]] -= gJ[11])
-                   } while (JJ[gJ[23]] > gJ[25]);
-                   JJ[gJ[7]] = -gJ[2]
-                 } return JJ[gJ[7]] > -gJ[2] && JJ[gJ[71]].push((JJ[gJ[74]] | JJ[gJ[7]] << JJ[gJ[23]]) & gJ[12]), qJ(JJ[gJ[71]])
+                     VX(XX[eX[10]].push(XX[eX[135]] & eX[11]), XX[eX[135]] >>= eX[3], XX[eX[9]] -= eX[3])
+                   } while (XX[eX[9]] > eX[24]);
+                   XX[eX[24]] = -eX[2]
+                 } return XX[eX[24]] > -eX[2] && XX[eX[10]].push((XX[eX[135]] | XX[eX[24]] << XX[eX[9]]) & eX[11]), QX(XX[eX[10]])
```

#### 110. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L1133` → after: `L1438`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR1438) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L1438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/258.js#L1438) · [Before (L1133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/258.js#L1133)

```diff
-             return JJ[gJ[13]] = gJ[2], typeof PJ[JJ[gJ[1]]] === gJ[17] ? PJ[JJ[gJ[1]]] = uJ(xJ[JJ[gJ[1]]]) : PJ[JJ[gJ[1]]]
+             return XX[eX[12]] = eX[2], typeof oX[XX[eX[1]]] === eX[16] ? oX[XX[eX[1]]] = vX(iX[XX[eX[1]]]) : oX[XX[eX[1]]]
```

#### 111. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L1135` → after: `L1440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR1440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L1440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/258.js#L1440) · [Before (L1135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/258.js#L1135)

```diff
-           MJ *= JJ[gJ[70]][dJ(168) + OJ(gJ[98])]
+           kX *= XX[eX[0]][RX(221) + KX(222)]
```

#### 112. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L1137-L1186` → after: `L1442-L1444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR1442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L1442-L1444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/258.js#L1442-L1444) · [Before (L1137-L1186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/258.js#L1137-L1186)

```diff
-         let YJ = JJ[gJ[70]][dJ(170) + dJ(171) + "ss"] * SJ;
-         if (SJ < .3) {
-           function KJ(...JJ) {
-             JJ[gJ[13]] = gJ[1];
-             const ZJ = require("big-integer");
-             vJ(JJ[gJ[4]] = class {
-               static randomPrime(...JJ) {
-                 JJ[gJ[13]] = gJ[2];
-                 const cJ = ZJ.one.shiftLeft(JJ[gJ[1]] - gJ[2]),
-                   eJ = ZJ.one.shiftLeft(JJ[gJ[1]]).prev();
-                 for (;;) {
-                   let JJ = ZJ.randBetween(cJ, eJ);
-                   if (JJ.isProbablePrime(256)) return JJ
-                 }
-               }
-               static generate(JJ) {
- ... (34 more removed lines; see GitHub link above)
+         let mX = XX[eX[0]][RX(eX[136]) + yX(eX[98]) + "ss"] * hX;
+         if (hX < .3 && (mX *= hX), kX > mX) {
+           yX(225), kX = mX
```

#### 113. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L1188` → after: `L1446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR1446) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L1446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/258.js#L1446) · [Before (L1188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/258.js#L1188)

```diff
-         MJ > YJ && (MJ = YJ), vJ(sJ()[dJ(173)](iJ, iJ, MJ), JJ[gJ[71]][dJ(174) + dJ(175)](iJ))
+         VX(aX()[yX(eX[18])](cX, cX, kX), XX[eX[10]][yX(eX[85]) + yX(eX[31])](cX))
```

#### 114. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L1190` → after: `L1448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR1448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L1448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/258.js#L1448) · [Before (L1190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/258.js#L1190)

```diff
-       JJ[gJ[71]][ZJ(176) + gJ[107]] = JJ[gJ[70]][ZJ(177) + ZJ(gJ[49]) + gJ[107]] * (FJ ? eJ : WJ)
+       XX[eX[10]][RX(238) + eX[141]] = XX[eX[0]][RX(eX[62]) + RX(eX[116]) + eX[141]] * (LX ? fX : AX)
```

#### 115. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L1193` → after: `L1451`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR1451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L1451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/258.js#L1451) · [Before (L1193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/258.js#L1193)

```diff
-   39156: (JJ, ZJ, cJ) => {
+   39147: (XX, RX, CX) => {
```

#### 116. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L1195` → after: `L1453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR1453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L1453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/258.js#L1453) · [Before (L1195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/258.js#L1195)

```diff
-       e: () => xJ,
+       d: () => iX,
```

#### 117. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L1198-L1199` → after: `L1456-L1457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR1456) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L1456-L1457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/258.js#L1456-L1457) · [Before (L1198-L1199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/258.js#L1198-L1199)

```diff
-     var eJ = cJ(39158),
-       sJ = cJ(2040);
+     var fX = CX(39153),
+       aX = CX(2110);
```

#### 118. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L1203` → after: `L1461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR1461) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L1461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/258.js#L1461) · [Before (L1203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/258.js#L1203)

```diff
-         RP: 1,
+         ao: 1,
```

#### 119. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L1243` → after: `L1501`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR1501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L1501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/258.js#L1501) · [Before (L1243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/258.js#L1243)

```diff
-       if (xJ.speed) return (0, eJ.d)(ZJ, cJ, PJ, xJ, FJ, iJ, JJ), void(xJ.ticksToReachMaxIdleFriction = nJ);
+       if (iX.speed) return (0, fX.c)(RX, CX, oX, iX, LX, cX, XX), void(iX.ticksToReachMaxIdleFriction = nX);
```

#### 120. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L1248` → after: `L1506`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR1506) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L1506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/258.js#L1506) · [Before (L1248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/258.js#L1248)

```diff
-         tJ = hJ ? RJ : CJ,
+         NX = dX ? PX : GX,
```

#### 121. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L1251-L1252` → after: `L1509-L1510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR1509) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L1509-L1510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/258.js#L1509-L1510) · [Before (L1251-L1252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/258.js#L1251-L1252)

```diff
-         qJ = (0, sJ.w)(gJ, tJ, pJ);
-       FJ.friction = JJ.standingFriction * ((null === SJ ? ZJ.bloxd.getClientPredictedOption(cJ, "airMomentumConservation") : SJ.airMomentumConservation) ? qJ : tJ), xJ.ticksToReachMaxIdleFriction > 0 && xJ.ticksToReachMaxIdleFriction--
+         QX = (0, aX.y)(eX, NX, bX);
+       LX.friction = XX.standingFriction * ((null === hX ? RX.bloxd.getClientPredictedOption(CX, "airMomentumConservation") : hX.airMomentumConservation) ? QX : NX), iX.ticksToReachMaxIdleFriction > 0 && iX.ticksToReachMaxIdleFriction--
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/259.js` (75ii39.2d2d305d → rsoc6a.fa9d956b)

- **File**: `bundles/bloxd.io/chunks/js/259.js` (11 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1b)

#### 1. `bundles/bloxd.io/chunks/js/259.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1b) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/259.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/259.js#L4)

```diff
-   41770: (JJ, ZJ, cJ) => {
+   41769: (XX, RX, CX) => {
```

#### 2. `bundles/bloxd.io/chunks/js/259.js` (Changed code · before: `L12-L15` → after: `L12-L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1bR12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1b) · [After (L12-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/259.js#L12-L15) · [Before (L12-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/259.js#L12-L15)

```diff
-     var eJ = cJ(5261),
-       sJ = cJ(38521),
-       nJ = cJ(10541),
-       WJ = cJ(4473);
+     var fX = CX(5144),
+       aX = CX(38496),
+       nX = CX(10431),
+       AX = CX(4394);
```

#### 3. `bundles/bloxd.io/chunks/js/259.js` (Changed code · before: `L22` → after: `L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1bR22) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1b) · [After (L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/259.js#L22) · [Before (L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/259.js#L22)

```diff
-         console.warn(`Docs gallery: no default texture for ${xJ.size} names`, [...xJ]), xJ.clear(), FJ = null
+         console.warn(`Docs gallery: no default texture for ${iX.size} names`, [...iX]), iX.clear(), LX = null
```

#### 4. `bundles/bloxd.io/chunks/js/259.js` (Changed code · before: `L36` → after: `L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1bR36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1b) · [After (L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/259.js#L36) · [Before (L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/259.js#L36)

```diff
-       const nJ = sJ.j[JJ];
+       const nX = aX.s[XX];
```

#### 5. `bundles/bloxd.io/chunks/js/259.js` (Changed code · before: `L42` → after: `L42`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1bR42) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1b) · [After (L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/259.js#L42) · [Before (L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/259.js#L42)

```diff
-         return "string" === typeof(ZJ = xJ && Array.isArray(PJ) ? PJ[xJ[JJ]] : PJ) ? hJ(ZJ, WJ.l.BLOCK) : ZJ && "object" === typeof ZJ && "animTextures" in ZJ ? hJ((0, eJ.m)(ZJ), WJ.l.BLOCK) : null;
+         return "string" === typeof(RX = iX && Array.isArray(oX) ? oX[iX[XX]] : oX) ? dX(RX, AX.h.BLOCK) : RX && "object" === typeof RX && "animTextures" in RX ? dX((0, fX.m)(RX), AX.h.BLOCK) : null;
```

#### 6. `bundles/bloxd.io/chunks/js/259.js` (Changed code · before: `L47-L48` → after: `L47-L48`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1bR47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1b) · [After (L47-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/259.js#L47-L48) · [Before (L47-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/259.js#L47-L48)

```diff
-         left: null !== (ZJ = FJ(4)) && void 0 !== ZJ ? ZJ : iJ,
-         right: null !== (cJ = FJ(0)) && void 0 !== cJ ? cJ : iJ
+         left: null !== (RX = LX(4)) && void 0 !== RX ? RX : cX,
+         right: null !== (CX = LX(0)) && void 0 !== CX ? CX : cX
```

#### 7. `bundles/bloxd.io/chunks/js/259.js` (Changed code · before: `L54-L55` → after: `L54-L55`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1bR54) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1b) · [After (L54-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/259.js#L54-L55) · [Before (L54-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/259.js#L54-L55)

```diff
-       const cJ = sJ.j[JJ];
-       return hJ(null !== (ZJ = null === cJ || void 0 === cJ ? void 0 : cJ.itemTexture) && void 0 !== ZJ ? ZJ : "string" === typeof(null === cJ || void 0 === cJ ? void 0 : cJ.textureInfo) ? cJ.textureInfo : JJ, WJ.l.ITEM)
+       const CX = aX.s[XX];
+       return dX(null !== (RX = null === CX || void 0 === CX ? void 0 : CX.itemTexture) && void 0 !== RX ? RX : "string" === typeof(null === CX || void 0 === CX ? void 0 : CX.textureInfo) ? CX.textureInfo : XX, AX.h.ITEM)
```

#### 8. `bundles/bloxd.io/chunks/js/259.js` (Changed code · before: `L60-L64` → after: `L60-L64`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1bR60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1b) · [After (L60-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/259.js#L60-L64) · [Before (L60-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/259.js#L60-L64)

```diff
-       return sJ.j[JJ] ? null !== (ZJ = null === (cJ = SJ(JJ)) || void 0 === cJ ? void 0 : cJ.top) && void 0 !== ZJ ? ZJ : RJ(JJ) : null
-     }
- 
-     function tJ(JJ) {
-       return hJ(JJ, WJ.l.ICON)
+       return aX.s[XX] ? null !== (RX = null === (CX = hX(XX)) || void 0 === CX ? void 0 : CX.top) && void 0 !== RX ? RX : PX(XX) : null
+     }
+ 
+     function NX(XX) {
+       return dX(XX, AX.h.ICON)
```

#### 9. `bundles/bloxd.io/chunks/js/259.js` (Changed code · before: `L69` → after: `L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1bR69) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1b) · [After (L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/259.js#L69) · [Before (L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/259.js#L69)

```diff
-         return cJ(4613)(`./${JJ}.png`)
+         return CX(4531)(`./${XX}.png`)
```

#### 10. `bundles/bloxd.io/chunks/js/259.js` (Changed code · before: `L75` → after: `L75`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1bR75) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1b) · [After (L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/259.js#L75) · [Before (L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/259.js#L75)

```diff
-   38556: (JJ, ZJ, cJ) => {
+   38513: (XX, RX, CX) => {
```

#### 11. `bundles/bloxd.io/chunks/js/259.js` (Changed code · before: `L77` → after: `L77`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1bR77) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1b) · [After (L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/259.js#L77) · [Before (L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/259.js#L77)

```diff
-       d: () => eJ
+       c: () => fX
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/260.js` (75ii39.2d2d305d → rsoc6a.fa9d956b)

- **File**: `bundles/bloxd.io/chunks/js/260.js` (14 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073)

#### 1. `bundles/bloxd.io/chunks/js/260.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/260.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/260.js#L4)

```diff
-   38584: (JJ, ZJ, cJ) => {
+   38552: (XX, RX, CX) => {
```

#### 2. `bundles/bloxd.io/chunks/js/260.js` (Changed code · before: `L15` → after: `L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073R15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073) · [After (L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/260.js#L15) · [Before (L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/260.js#L15)

```diff
-   38615: (JJ, ZJ, cJ) => {
+   38584: (XX, RX, CX) => {
```

#### 3. `bundles/bloxd.io/chunks/js/260.js` (Changed code · before: `L31` → after: `L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073R31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073) · [After (L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/260.js#L31) · [Before (L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/260.js#L31)

```diff
-       return JJ === ZJ ? JJ : Math.random() * (ZJ - JJ) + JJ
+       return XX === RX ? XX : Math.random() * (RX - XX) + XX
```

#### 4. `bundles/bloxd.io/chunks/js/260.js` (Changed code · before: `L116` → after: `L116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073R116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073) · [After (L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/260.js#L116) · [Before (L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/260.js#L116)

```diff
-       return eJ = Math.abs(ZJ - JJ) <= cJ ? ZJ : JJ + Math.sign(ZJ - JJ) * cJ, eJ
+       return fX = Math.abs(RX - XX) <= CX ? RX : XX + Math.sign(RX - XX) * CX, fX
```

#### 5. `bundles/bloxd.io/chunks/js/260.js` (Changed code · before: `L122` → after: `L122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073R122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073) · [After (L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/260.js#L122) · [Before (L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/260.js#L122)

```diff
-       return sJ = -cJ < eJ && eJ < cJ ? ZJ : LJ(JJ, ZJ = JJ + eJ, cJ), sJ
+       return aX = -CX < fX && fX < CX ? RX : SX(XX, RX = XX + fX, CX), aX
```

#### 6. `bundles/bloxd.io/chunks/js/260.js` (Changed code · before: `L135` → after: `L135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073R135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073) · [After (L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/260.js#L135) · [Before (L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/260.js#L135)

```diff
-       return 0 === cJ ? ZJ : HJ(ZJ, cJ)
+       return 0 === CX ? RX : JX(RX, CX)
```

#### 7. `bundles/bloxd.io/chunks/js/260.js` (Changed code · before: `L164` → after: `L164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073R164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073) · [After (L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/260.js#L164) · [Before (L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/260.js#L164)

```diff
-   38576: (JJ, ZJ, cJ) => {
+   38542: (XX, RX, CX) => {
```

#### 8. `bundles/bloxd.io/chunks/js/260.js` (Changed code · before: `L166` → after: `L166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073R166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073) · [After (L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/260.js#L166) · [Before (L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/260.js#L166)

```diff
-       Matrix: () => eJ.e,
+       Matrix: () => fX.b,
```

#### 9. `bundles/bloxd.io/chunks/js/260.js` (Changed code · before: `L169` → after: `L169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073R169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073) · [After (L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/260.js#L169) · [Before (L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/260.js#L169)

```diff
-       TmpVectors: () => eJ.k,
+       TmpVectors: () => fX.m,
```

#### 10. `bundles/bloxd.io/chunks/js/260.js` (Changed code · before: `L171-L174` → after: `L171-L174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073R171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073) · [After (L171-L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/260.js#L171-L174) · [Before (L171-L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/260.js#L171-L174)

```diff
-       Jt: () => eJ.o,
-       Vector4: () => eJ.r
-     });
-     var eJ = cJ(38579);
+       tG: () => fX.r,
+       Vector4: () => fX.t
+     });
+     var fX = CX(38547);
```

#### 11. `bundles/bloxd.io/chunks/js/260.js` (Changed code · before: `L177` → after: `L177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073R177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073) · [After (L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/260.js#L177) · [Before (L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/260.js#L177)

```diff
-   38590: (JJ, ZJ, cJ) => {
+   38561: (XX, RX, CX) => {
```

#### 12. `bundles/bloxd.io/chunks/js/260.js` (Changed code · before: `L190` → after: `L190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073R190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073) · [After (L190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/260.js#L190) · [Before (L190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/260.js#L190)

```diff
-       i: () => WJ
+       k: () => AX
```

#### 13. `bundles/bloxd.io/chunks/js/260.js` (Changed code · before: `L215` → after: `L215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073R215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073) · [After (L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/260.js#L215) · [Before (L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/260.js#L215)

```diff
-   38627: (JJ, ZJ, cJ) => {
+   38593: (XX, RX, CX) => {
```

#### 14. `bundles/bloxd.io/chunks/js/260.js` (Changed code · before: `L217` → after: `L217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073R217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073) · [After (L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/260.js#L217) · [Before (L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/260.js#L217)

```diff
-       b: () => nJ,
+       e: () => nX,
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/261.js` (75ii39.2d2d305d → rsoc6a.fa9d956b)

- **File**: `bundles/bloxd.io/chunks/js/261.js` (111 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9)

#### 1. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L1` → after: `L1`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R1) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L1)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/261.js#L1) · [Before (L1)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/261.js#L1)

```diff
- /*! For license information please see 75ii39.261.68b1713d.chunk.js.LICENSE.txt */
+ /*! For license information please see rsoc6a.261.911609ad.chunk.js.LICENSE.txt */
```

#### 2. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L5` → after: `L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/261.js#L5) · [Before (L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/261.js#L5)

```diff
-   39794: JJ => {
+   39812: XX => {
```

#### 3. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L10-L13` → after: `L10-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L10-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/261.js#L10-L13) · [Before (L10-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/261.js#L10-L13)

```diff
-   39782: (JJ, ZJ, cJ) => {
-     var eJ = cJ(39785),
-       sJ = cJ(39791),
-       nJ = cJ(39794);
+   39803: (XX, RX, CX) => {
+     var fX = CX(39806),
+       aX = CX(39810),
+       nX = CX(39812);
```

#### 4. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L135` → after: `L135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/261.js#L135) · [Before (L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/261.js#L135)

```diff
-   39785: (JJ, ZJ) => {
+   39806: (XX, RX) => {
```

#### 5. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L189` → after: `L189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/261.js#L189) · [Before (L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/261.js#L189)

```diff
-   39773: (JJ, ZJ, cJ) => {
+   39799: (XX, RX, CX) => {
```

#### 6. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L205-L207` → after: `L205-L207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L205-L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/261.js#L205-L207) · [Before (L205-L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/261.js#L205-L207)

```diff
-     var eJ, sJ = cJ(39782),
-       nJ = cJ(39796),
-       WJ = cJ(39801);
+     var fX, aX = CX(39803),
+       nX = CX(39818),
+       AX = CX(39830);
```

#### 7. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L252` → after: `L252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/261.js#L252) · [Before (L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/261.js#L252)

```diff
-   39810: (JJ, ZJ) => {
+   39833: (XX, RX) => {
```

#### 8. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L291` → after: `L291`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R291) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/261.js#L291) · [Before (L291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/261.js#L291)

```diff
-   39801: (JJ, ZJ, cJ) => {
+   39830: (XX, RX, CX) => {
```

#### 9. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L367-L369` → after: `L367-L369`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L367-L369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/261.js#L367-L369) · [Before (L367-L369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/261.js#L367-L369)

```diff
-     var eJ = cJ(39782),
-       sJ = cJ(39785),
-       nJ = cJ(39810),
+     var fX = CX(39803),
+       aX = CX(39806),
+       nX = CX(39833),
```

#### 10. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L372-L374` → after: `L372-L374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L372-L374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/261.js#L372-L374) · [Before (L372-L374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/261.js#L372-L374)

```diff
-       xJ = cJ(39796),
-       FJ = cJ(39814),
-       iJ = cJ(39823),
+       iX = CX(39818),
+       LX = CX(39835),
+       cX = CX(39843),
```

#### 11. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L400` → after: `L400`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R400) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/261.js#L400) · [Before (L400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/261.js#L400)

```diff
-       JJ: for (var CJ = sJ, tJ = sJ * hJ; CJ < nJ; ++CJ, tJ += hJ) {
+       XX: for (var GX = aX, NX = aX * dX; GX < nX; ++GX, NX += dX) {
```

#### 12. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L419` → after: `L419`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R419) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/261.js#L419) · [Before (L419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/261.js#L419)

```diff
-       JJ: for (var RJ = eJ, CJ = eJ * iJ; RJ < sJ; ++RJ, CJ += iJ) {
+       XX: for (var PX = fX, GX = fX * cX; PX < aX; ++PX, GX += cX) {
```

#### 13. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L438` → after: `L438`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R438) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/261.js#L438) · [Before (L438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/261.js#L438)

```diff
-   39814: (JJ, ZJ, cJ) => {
+   39835: (XX, RX, CX) => {
```

#### 14. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L481` → after: `L481`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/261.js#L481) · [Before (L481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/261.js#L481)

```diff
-     var eJ = cJ(39823)("lo<p0", ["p0"]),
+     var fX = CX(39843)("lo<p0", ["p0"]),
```

#### 15. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L496` → after: `L496`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R496) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/261.js#L496) · [Before (L496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/261.js#L496)

```diff
-   39823: JJ => {
+   39843: XX => {
```

#### 16. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L506` → after: `L506`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R506) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/261.js#L506) · [Before (L506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/261.js#L506)

```diff
-   39798: JJ => {
+   39826: XX => {
```

#### 17. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L595` → after: `L595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/261.js#L595) · [Before (L595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/261.js#L595)

```diff
-   39796: (JJ, ZJ, cJ) => {
+   39818: (XX, RX, CX) => {
```

#### 18. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L689` → after: `L689`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R689) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/261.js#L689) · [Before (L689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/261.js#L689)

```diff
-         eJ ? bJ = WJ : AJ = WJ;
+         fX ? WX = AX : zX = AX;
```

#### 19. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L713` → after: `L713`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R713) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/261.js#L713) · [Before (L713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/261.js#L713)

```diff
-               JJ: for (var uJ = 0; uJ < QJ; ++uJ) {
+               XX: for (var vX = 0; vX < MX; ++vX) {
```

#### 20. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L750` → after: `L750`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R750) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/261.js#L750) · [Before (L750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/261.js#L750)

```diff
-               JJ: for (var QJ = 0; QJ < bJ; ++QJ) {
+               XX: for (var MX = 0; MX < WX; ++MX) {
```

#### 21. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L773-L775` → after: `L773-L775`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R773) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L773-L775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/261.js#L773-L775) · [Before (L773-L775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/261.js#L773-L775)

```diff
-     var eJ = cJ(39782),
-       sJ = cJ(39785),
-       nJ = cJ(39798),
+     var fX = CX(39803),
+       aX = CX(39806),
+       nX = CX(39826),
```

#### 22. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L796` → after: `L796`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R796) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/261.js#L796) · [Before (L796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/261.js#L796)

```diff
-   39791: JJ => {
+   39810: XX => {
```

#### 23. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L822` → after: `L822`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R822) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/261.js#L822) · [Before (L822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/261.js#L822)

```diff
-   39738: (JJ, ZJ, cJ) => {
+   39767: (XX, RX, CX) => {
```

#### 24. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L841-L843` → after: `L841-L843`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R841) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L841-L843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/261.js#L841-L843) · [Before (L841-L843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/261.js#L841-L843)

```diff
-         WJ && (nJ.remove(JJ), eJ.wG && (eJ.multi ? (WJ.forEach((ZJ => {
-           ZJ && eJ.wG(JJ, ZJ)
-         })), WJ.length = 0) : eJ.wG(JJ, WJ)), PJ.removals.push(nJ), FJ())
+         AX && (nX.remove(XX), fX.hU && (fX.multi ? (AX.forEach((RX => {
+           RX && fX.hU(XX, RX)
+         })), AX.length = 0) : fX.hU(XX, AX)), oX.removals.push(nX), LX())
```

#### 25. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L874` → after: `L874`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R874) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/261.js#L874) · [Before (L874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/261.js#L874)

```diff
-       this.Nt = sJ, this._systems = nJ, this._renderSystems = WJ, this.BX = function(ZJ) {
+       this.xN = aX, this._systems = nX, this._renderSystems = AX, this.pI = function(RX) {
```

#### 26. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L876` → after: `L876`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R876) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/261.js#L876) · [Before (L876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/261.js#L876)

```diff
-         return Array.isArray(ZJ) && ZJ.forEach((ZJ => JJ.aY(eJ, ZJ))), eJ
+         return Array.isArray(RX) && RX.forEach((RX => XX.Uy(fX, RX))), fX
```

#### 27. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L881` → after: `L881`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R881) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/261.js#L881) · [Before (L881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/261.js#L881)

```diff
-       }, this.LcJ = function(JJ) {
+       }, this.fCX = function(XX) {
```

#### 28. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L887` → after: `L887`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R887) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/261.js#L887) · [Before (L887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/261.js#L887)

```diff
-         if (sJ[cJ]) throw new Error(`Component ${cJ} already exists.`);
+         if (aX[CX]) throw new Error(`Component ${CX} already exists.`);
```

#### 29. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L889` → after: `L889`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R889) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/261.js#L889) · [Before (L889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/261.js#L889)

```diff
-         return PJ.name = cJ, PJ.multi = !!JJ.multi, PJ.order = isNaN(JJ.order) ? 99 : JJ.order, PJ.stateConstructor = JJ.stateConstructor || null, PJ.state = JJ.state || {}, PJ.qE = JJ.qE || null, PJ.wG = JJ.wG || null, PJ.system = JJ.system || null, PJ.QE = JJ.QE || null, ZJ[cJ] … [truncated]
+         return oX.name = CX, oX.multi = !!XX.multi, oX.order = isNaN(XX.order) ? 99 : XX.order, oX.stateConstructor = XX.stateConstructor || null, oX.state = XX.state || {}, oX.dJ = XX.dJ || null, oX.hU = XX.hU || null, oX.system = XX.system || null, oX.GJ = XX.GJ || null, RX[CX] … [truncated]
```

#### 30. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L892` → after: `L892`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R892) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/261.js#L892) · [Before (L892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/261.js#L892)

```diff
-         if (!eJ) throw new Error(`Unknown component: ${JJ}`);
+         if (!fX) throw new Error(`Unknown component: ${XX}`);
```

#### 31. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L896` → after: `L896`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R896) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/261.js#L896) · [Before (L896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/261.js#L896)

```diff
-         PJ.name = JJ, PJ.multi = !!cJ.multi, PJ.order = isNaN(cJ.order) ? 99 : cJ.order, PJ.state = cJ.state || {}, PJ.qE = cJ.qE || null, PJ.wG = cJ.wG || null, PJ.system = cJ.system || null, PJ.QE = cJ.QE || null, ZJ[JJ] = PJ, sJ[JJ]._pendingMultiCleanup = !1, sJ[JJ]._multiClea … [truncated]
+         oX.name = XX, oX.multi = !!CX.multi, oX.order = isNaN(CX.order) ? 99 : CX.order, oX.state = CX.state || {}, oX.dJ = CX.dJ || null, oX.hU = CX.hU || null, oX.system = CX.system || null, oX.GJ = CX.GJ || null, RX[XX] = oX, aX[XX]._pendingMultiCleanup = !1, aX[XX]._multiClea … [truncated]
```

#### 32. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L900` → after: `L900`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R900) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/261.js#L900) · [Before (L900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/261.js#L900)

```diff
-         PJ.QE && FJ < 0 && WJ.push(JJ), !PJ.QE && FJ >= 0 && WJ.splice(FJ, 1), WJ.sort(((JJ, cJ) => ZJ[JJ].order - ZJ[cJ].order));
+         oX.GJ && LX < 0 && AX.push(XX), !oX.GJ && LX >= 0 && AX.splice(LX, 1), AX.sort(((XX, CX) => RX[XX].order - RX[CX].order));
```

#### 33. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L902` → after: `L902`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R902) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/261.js#L902) · [Before (L902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/261.js#L902)

```diff
-         return this.bY(JJ).forEach((JJ => {
+         return this.Sy(XX).forEach((XX => {
```

#### 34. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L904` → after: `L904`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R904) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/261.js#L904) · [Before (L904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/261.js#L904)

```diff
-           PJ.qE && PJ.qE(JJ.EY, JJ)
+           oX.dJ && oX.dJ(XX.Wy, XX)
```

#### 35. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L908` → after: `L908`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R908) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/261.js#L908) · [Before (L908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/261.js#L908)

```diff
-         if (!eJ) throw new Error(`Unknown component: ${cJ}`);
+         if (!fX) throw new Error(`Unknown component: ${CX}`);
```

#### 36. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L910` → after: `L910`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R910) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/261.js#L910) · [Before (L910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/261.js#L910)

```diff
-           JJ && xJ(JJ.EY || JJ[0].EY, cJ)
+           XX && iX(XX.Wy || XX[0].Wy, CX)
```

#### 37. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L915` → after: `L915`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R915) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/261.js#L915) · [Before (L915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/261.js#L915)

```diff
-       }, this.aY = function(JJ, cJ, eJ) {
+       }, this.Uy = function(XX, CX, fX) {
```

#### 38. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L918-L919` → after: `L918-L919`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R918) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L918-L919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/261.js#L918-L919) · [Before (L918-L919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/261.js#L918-L919)

```diff
-         if (!PJ) throw new Error(`Unknown component: ${cJ}.`);
-         if (PJ.hash[JJ] && !WJ.multi) throw new Error(`Entity ${JJ} already has component: ${cJ}.`);
+         if (!oX) throw new Error(`Unknown component: ${CX}.`);
+         if (oX.hash[XX] && !AX.multi) throw new Error(`Entity ${XX} already has component: ${CX}.`);
```

#### 39. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L921` → after: `L921`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R921) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/261.js#L921) · [Before (L921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/261.js#L921)

```diff
-           if (!(nJ = new WJ.stateConstructor).hasOwnProperty("EY")) throw new Error(`Component ${WJ.name} stateConstructor type does not have property __id`);
+           if (!(nX = new AX.stateConstructor).hasOwnProperty("Wy")) throw new Error(`Component ${AX.name} stateConstructor type does not have property __id`);
```

#### 40. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L924` → after: `L924`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R924) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/261.js#L924) · [Before (L924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/261.js#L924)

```diff
-           EY: JJ,
+           Wy: XX,
```

#### 41. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L928` → after: `L928`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R928) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/261.js#L928) · [Before (L928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/261.js#L928)

```diff
-         if (nJ.EY = JJ, WJ.multi) {
+         if (nX.Wy = XX, AX.multi) {
```

#### 42. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L932-L933` → after: `L932-L933`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R932) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L932-L933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/261.js#L932-L933) · [Before (L932-L933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/261.js#L932-L933)

```diff
-         return WJ.qE && WJ.qE(JJ, nJ), this
-       }, this.wZJ = function(JJ, ZJ) {
+         return AX.dJ && AX.dJ(XX, nX), this
+       }, this.RRX = function(XX, RX) {
```

#### 43. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L935` → after: `L935`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R935) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/261.js#L935) · [Before (L935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/261.js#L935)

```diff
-         if (!cJ) throw new Error(`Unknown component: ${ZJ}.`);
+         if (!CX) throw new Error(`Unknown component: ${RX}.`);
```

#### 44. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L937-L938` → after: `L937-L938`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R937) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L937-L938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/261.js#L937-L938) · [Before (L937-L938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/261.js#L937-L938)

```diff
-       }, this.vY = function(ZJ, cJ) {
-         if (!sJ[cJ]) throw new Error(`Unknown component: ${cJ}.`);
+       }, this.Fy = function(RX, CX) {
+         if (!aX[CX]) throw new Error(`Unknown component: ${CX}.`);
```

#### 45. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L942` → after: `L942`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R942) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/261.js#L942) · [Before (L942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/261.js#L942)

```diff
-         if (!cJ) throw new Error(`Unknown component: ${ZJ}.`);
+         if (!CX) throw new Error(`Unknown component: ${RX}.`);
```

#### 46. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L944` → after: `L944`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R944) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/261.js#L944) · [Before (L944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/261.js#L944)

```diff
-       }, this.bY = function(JJ) {
+       }, this.Sy = function(XX) {
```

#### 47. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L946` → after: `L946`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R946) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/261.js#L946) · [Before (L946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/261.js#L946)

```diff
-         if (!ZJ) throw new Error(`Unknown component: ${JJ}.`);
+         if (!RX) throw new Error(`Unknown component: ${XX}.`);
```

#### 48. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L948-L949` → after: `L948-L949`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R948) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L948-L949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/261.js#L948-L949) · [Before (L948-L949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/261.js#L948-L949)

```diff
-       }, this.ccJ = function(JJ) {
-         if (!sJ[JJ]) throw new Error(`Unknown component: ${JJ}.`);
+       }, this.kRX = function(XX) {
+         if (!aX[XX]) throw new Error(`Unknown component: ${XX}.`);
```

#### 49. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L952-L953` → after: `L952-L953`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R952) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L952-L953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/261.js#L952-L953) · [Before (L952-L953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/261.js#L952-L953)

```diff
-       }, this.xcJ = function(JJ) {
-         if (!sJ[JJ]) throw new Error(`Unknown component: ${JJ}.`);
+       }, this.YRX = function(XX) {
+         if (!aX[XX]) throw new Error(`Unknown component: ${XX}.`);
```

#### 50. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L956` → after: `L956`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R956) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/261.js#L956) · [Before (L956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/261.js#L956)

```diff
-       }, this.rh = function(cJ) {
+       }, this.Id = function(CX) {
```

#### 51. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L971` → after: `L971`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R971) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/261.js#L971) · [Before (L971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/261.js#L971)

```diff
-           PJ.QE(cJ, xJ.list), hJ()
+           oX.GJ(CX, iX.list), dX()
```

#### 52. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L977` → after: `L977`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R977) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/261.js#L977) · [Before (L977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/261.js#L977)

```diff
-         if (!xJ) throw new Error(`Unknown component: ${eJ}.`);
+         if (!iX) throw new Error(`Unknown component: ${fX}.`);
```

#### 53. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L983` → after: `L983`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R983) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/261.js#L983) · [Before (L983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/261.js#L983)

```diff
-             nJ && (sJ[eJ] = null, ZJ.wG && ZJ.wG(JJ, nJ), PJ.multiComps.push({
+             nX && (aX[fX] = null, RX.hU && RX.hU(XX, nX), oX.multiComps.push({
```

#### 54. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L991` → after: `L991`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R991) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/261.js#L991) · [Before (L991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/261.js#L991)

```diff
-     var eJ = cJ(39745)
+     var fX = CX(39770)
```

#### 55. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L993` → after: `L993`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R993) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/261.js#L993) · [Before (L993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/261.js#L993)

```diff
-   39745: JJ => {
+   39770: XX => {
```

#### 56. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L1030` → after: `L1030`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R1030) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L1030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/261.js#L1030) · [Before (L1030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/261.js#L1030)

```diff
-   39532: (JJ, ZJ, cJ) => {
+   39581: (XX, RX, CX) => {
```

#### 57. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L1121` → after: `L1121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R1121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L1121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/261.js#L1121) · [Before (L1121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/261.js#L1121)

```diff
-         return JJ ? "Symbol(src)_1." + JJ : ""
+         return XX ? "Symbol(src)_1." + XX : ""
```

#### 58. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L1127` → after: `L1127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R1127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L1127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/261.js#L1127) · [Before (L1127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/261.js#L1127)

```diff
-       sZ = KJ ? YJ.qh : void 0,
+       aR = qX ? mX.bd : void 0,
```

#### 59. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L1237` → after: `L1237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R1237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L1237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/261.js#L1237) · [Before (L1237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/261.js#L1237)

```diff
-           if (DJ(JJ)) return RJ ? JJ : {};
+           if (IX(XX)) return PX ? XX : {};
```

#### 60. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L1247` → after: `L1247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R1247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L1247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/261.js#L1247) · [Before (L1247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/261.js#L1247)

```diff
-           if (!kJ[dJ]) return RJ ? JJ : {};
+           if (!xX[yX]) return PX ? XX : {};
```

#### 61. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L1251` → after: `L1251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R1251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L1251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/261.js#L1251) · [Before (L1251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/261.js#L1251)

```diff
-               case jJ:
+               case TX:
```

#### 62. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L1253-L1254` → after: `L1253-L1254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R1253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L1253-L1254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/261.js#L1253-L1254) · [Before (L1253-L1254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/261.js#L1253-L1254)

```diff
-               case WJ:
-               case PJ:
+               case AX:
+               case oX:
```

#### 63. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L1256` → after: `L1256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R1256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L1256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/261.js#L1256) · [Before (L1256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/261.js#L1256)

```diff
-               case IJ:
+               case uX:
```

#### 64. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L1261-L1269` → after: `L1261-L1269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R1261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L1261-L1269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/261.js#L1261-L1269) · [Before (L1261-L1269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/261.js#L1261-L1269)

```diff
-               case wJ:
-               case LJ:
-               case AJ:
-               case bJ:
-               case EJ:
-               case HJ:
-               case aJ:
-               case vJ:
-               case zJ:
+               case jX:
+               case SX:
+               case zX:
+               case WX:
+               case ZX:
+               case JX:
+               case pX:
+               case BX:
+               case VX:
```

#### 65. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L1274` → after: `L1274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R1274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L1274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/261.js#L1274) · [Before (L1274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/261.js#L1274)

```diff
-               case iJ:
+               case cX:
```

#### 66. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L1279-L1280` → after: `L1279-L1280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R1279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L1279-L1280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/261.js#L1279-L1280) · [Before (L1279-L1280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/261.js#L1279-L1280)

```diff
-               case hJ:
-               case gJ:
+               case dX:
+               case eX:
```

#### 67. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L1282` → after: `L1282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R1282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L1282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/261.js#L1282) · [Before (L1282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/261.js#L1282)

```diff
-               case CJ:
+               case GX:
```

#### 68. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L1287` → after: `L1287`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R1287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L1287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/261.js#L1287) · [Before (L1287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/261.js#L1287)

```diff
-               case tJ:
+               case NX:
```

#### 69. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L1292` → after: `L1292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R1292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L1292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/261.js#L1292) · [Before (L1292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/261.js#L1292)

```diff
-               case pJ:
+               case bX:
```

#### 70. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L1305` → after: `L1305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R1305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L1305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/261.js#L1305) · [Before (L1305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/261.js#L1305)

```diff
-           return mZ(JJ) ? eJ : function(JJ, ZJ) {
+           return sR(XX) ? fX : function(XX, RX) {
```

#### 71. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L1319` → after: `L1319`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R1319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L1319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/261.js#L1319) · [Before (L1319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/261.js#L1319)

```diff
-       return !(!TZ(JJ) || (ZJ = JJ, oJ && oJ in ZJ)) && (UZ(JJ) || DJ(JJ) ? eZ : VJ).test(BZ(JJ));
+       return !(!tR(XX) || (RX = XX, rX && rX in RX)) && (ER(XX) || IX(XX) ? fR : UX).test(wR(XX));
```

#### 72. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L1342` → after: `L1342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R1342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L1342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/261.js#L1342) · [Before (L1342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/261.js#L1342)

```diff
-         return "string" == ZJ || "number" == ZJ || "symbol" == ZJ || "boolean" == ZJ ? "__proto__" !== JJ : null === JJ
+         return "string" == RX || "number" == RX || "symbol" == RX || "boolean" == RX ? "__proto__" !== XX : null === XX
```

#### 73. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L1350` → after: `L1350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R1350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L1350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/261.js#L1350) · [Before (L1350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/261.js#L1350)

```diff
-       return MZ(cJ) ? cJ : void 0
+       return kR(CX) ? CX : void 0
```

#### 74. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L1367` → after: `L1367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R1367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L1367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/261.js#L1367) · [Before (L1367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/261.js#L1367)

```diff
-       return this.__data__[JJ] = jZ && void 0 === ZJ ? eJ : ZJ, this
+       return this.__data__[XX] = TR && void 0 === RX ? fX : RX, this
```

#### 75. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L1423` → after: `L1423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R1423) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L1423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/261.js#L1423) · [Before (L1423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/261.js#L1423)

```diff
-       return !!(ZJ = null == ZJ ? sJ : ZJ) && ("number" == typeof JJ || GJ.test(JJ)) && JJ > -1 && JJ % 1 == 0 && JJ < ZJ
+       return !!(RX = null == RX ? aX : RX) && ("number" == typeof XX || FX.test(XX)) && XX > -1 && XX % 1 == 0 && XX < RX
```

#### 76. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L1450` → after: `L1450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R1450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L1450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/261.js#L1450) · [Before (L1450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/261.js#L1450)

```diff
-         case IZ:
+         case uR:
```

#### 77. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L1452` → after: `L1452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R1452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L1452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/261.js#L1452) · [Before (L1452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/261.js#L1452)

```diff
-         case wZ:
+         case jR:
```

#### 78. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L1454` → after: `L1454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R1454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L1454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/261.js#L1454) · [Before (L1454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/261.js#L1454)

```diff
-         case LZ:
+         case SR:
```

#### 79. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L1456` → after: `L1456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R1456) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L1456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/261.js#L1456) · [Before (L1456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/261.js#L1456)

```diff
-         case AZ:
+         case zR:
```

#### 80. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L1458` → after: `L1458`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R1458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L1458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/261.js#L1458) · [Before (L1458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/261.js#L1458)

```diff
-         case bZ:
+         case WR:
```

#### 81. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L1496` → after: `L1496`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R1496) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L1496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/261.js#L1496) · [Before (L1496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/261.js#L1496)

```diff
-   39940: JJ => {
+   39951: XX => {
```

#### 82. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L1520-L1521` → after: `L1520-L1521`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R1520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L1520-L1521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/261.js#L1520-L1521) · [Before (L1520-L1521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/261.js#L1520-L1521)

```diff
-   39230: (JJ, ZJ, cJ) => {
-     var eJ = cJ(39232);
+   39226: (XX, RX, CX) => {
+     var fX = CX(39234);
```

#### 83. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L1553` → after: `L1553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R1553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L1553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/261.js#L1553) · [Before (L1553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/261.js#L1553)

```diff
-   39232: (JJ, ZJ) => {
+   39234: (XX, RX) => {
```

#### 84. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L1607` → after: `L1607`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R1607) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L1607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/261.js#L1607) · [Before (L1607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/261.js#L1607)

```diff
-   38699: (JJ, ZJ, cJ) => {
+   38657: (XX, RX, CX) => {
```

#### 85. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L1610` → after: `L1610`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R1610) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L1610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/261.js#L1610) · [Before (L1610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/261.js#L1610)

```diff
-       b: () => eJ.f
+       d: () => fX.d
```

#### 86. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L1612-L1613` → after: `L1612-L1613`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R1612) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L1612-L1613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/261.js#L1612-L1613) · [Before (L1612-L1613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/261.js#L1612-L1613)

```diff
-     var eJ = cJ(38702);
-     (0, eJ.g)()
+     var fX = CX(38664);
+     (0, fX.h)()
```

#### 87. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L1615` → after: `L1615`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R1615) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L1615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/261.js#L1615) · [Before (L1615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/261.js#L1615)

```diff
-   39259: (JJ, ZJ, cJ) => {
+   39261: (XX, RX, CX) => {
```

#### 88. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L1617` → after: `L1617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R1617) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L1617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/261.js#L1617) · [Before (L1617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/261.js#L1617)

```diff
-       e: () => sJ
+       c: () => aX
```

#### 89. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L1619` → after: `L1619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R1619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L1619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/261.js#L1619) · [Before (L1619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/261.js#L1619)

```diff
-     var eJ = cJ(39268);
+     var fX = CX(39263);
```

#### 90. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L1623` → after: `L1623`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R1623) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L1623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/261.js#L1623) · [Before (L1623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/261.js#L1623)

```diff
-         for (let cJ = 0; cJ < 6; cJ++) ZJ.push(new eJ.c(0, 0, 0, 0));
+         for (let CX = 0; CX < 6; CX++) RX.push(new fX.b(0, 0, 0, 0));
```

#### 91. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L1660` → after: `L1660`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R1660) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L1660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/261.js#L1660) · [Before (L1660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/261.js#L1660)

```diff
-   39268: (JJ, ZJ, cJ) => {
+   39263: (XX, RX, CX) => {
```

#### 92. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L1662` → after: `L1662`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R1662) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L1662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/261.js#L1662) · [Before (L1662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/261.js#L1662)

```diff
-       c: () => sJ
+       b: () => aX
```

#### 93. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L1664` → after: `L1664`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R1664) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L1664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/261.js#L1664) · [Before (L1664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/261.js#L1664)

```diff
-     var eJ = cJ(38579);
+     var fX = CX(38547);
```

#### 94. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L1667` → after: `L1667`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R1667) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L1667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/261.js#L1667) · [Before (L1667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/261.js#L1667)

```diff
-         this.normal = new eJ.o(JJ, ZJ, cJ), this.d = sJ
+         this.normal = new fX.r(XX, RX, CX), this.d = aX
```

#### 95. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L1669` → after: `L1669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R1669) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L1669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/261.js#L1669) · [Before (L1669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/261.js#L1669)

```diff
-       gsJ() {
+       CaX() {
```

#### 96. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L1716` → after: `L1716`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R1716) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L1716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/261.js#L1716) · [Before (L1716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/261.js#L1716)

```diff
-         return RJ = 0 !== SJ ? 1 / SJ : 0, this.normal.x = FJ * RJ, this.normal.y = iJ * RJ, this.normal.z = hJ * RJ, this.d = -(this.normal.x * JJ.x + this.normal.y * JJ.y + this.normal.z * JJ.z), this
+         return PX = 0 !== hX ? 1 / hX : 0, this.normal.x = LX * PX, this.normal.y = cX * PX, this.normal.z = dX * PX, this.d = -(this.normal.x * XX.x + this.normal.y * XX.y + this.normal.z * XX.z), this
```

#### 97. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L1719` → after: `L1719`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R1719) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L1719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/261.js#L1719) · [Before (L1719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/261.js#L1719)

```diff
-         return eJ.o.Dot(this.normal, JJ) <= ZJ
+         return fX.r.Dot(this.normal, XX) <= RX
```

#### 98. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L1722` → after: `L1722`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R1722) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L1722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/261.js#L1722) · [Before (L1722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/261.js#L1722)

```diff
-         return eJ.o.Dot(JJ, this.normal) + this.d
+         return fX.r.Dot(XX, this.normal) + this.d
```

#### 99. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L1736` → after: `L1736`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R1736) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L1736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/261.js#L1736) · [Before (L1736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/261.js#L1736)

```diff
-         return cJ.normal.yV(ZJ), cJ.normal.normalize(), cJ.d = -JJ.dot(cJ.normal), cJ
+         return CX.normal.YV(RX), CX.normal.normalize(), CX.d = -XX.dot(CX.normal), CX
```

#### 100. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L1740` → after: `L1740`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R1740) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L1740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/261.js#L1740) · [Before (L1740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/261.js#L1740)

```diff
-         return eJ.o.Dot(cJ, ZJ) + sJ
+         return fX.r.Dot(CX, RX) + aX
```

#### 101. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L1743` → after: `L1743`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R1743) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L1743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/261.js#L1743) · [Before (L1743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/261.js#L1743)

```diff
-     sJ._TmpMatrix = eJ.e.Identity()
+     aX._TmpMatrix = fX.b.Identity()
```

#### 102. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L1745` → after: `L1745`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R1745) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L1745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/261.js#L1745) · [Before (L1745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/261.js#L1745)

```diff
-   38576: (JJ, ZJ, cJ) => {
+   38542: (XX, RX, CX) => {
```

#### 103. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L1747` → after: `L1747`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R1747) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L1747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/261.js#L1747) · [Before (L1747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/261.js#L1747)

```diff
-       Matrix: () => eJ.e,
+       Matrix: () => fX.b,
```

#### 104. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L1750` → after: `L1750`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R1750) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L1750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/261.js#L1750) · [Before (L1750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/261.js#L1750)

```diff
-       TmpVectors: () => eJ.k,
+       TmpVectors: () => fX.m,
```

#### 105. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L1752-L1753` → after: `L1752-L1753`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R1752) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L1752-L1753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/261.js#L1752-L1753) · [Before (L1752-L1753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/261.js#L1752-L1753)

```diff
-       Jt: () => eJ.o,
-       Vector4: () => eJ.r
+       tG: () => fX.r,
+       Vector4: () => fX.t
```

#### 106. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L1755` → after: `L1755`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R1755) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L1755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/261.js#L1755) · [Before (L1755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/261.js#L1755)

```diff
-     var eJ = cJ(38579);
+     var fX = CX(38547);
```

#### 107. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L1758` → after: `L1758`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R1758) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L1758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/261.js#L1758) · [Before (L1758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/261.js#L1758)

```diff
-   39584: (JJ, ZJ, cJ) => {
+   39618: (XX, RX, CX) => {
```

#### 108. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L1760` → after: `L1760`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R1760) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L1760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/261.js#L1760) · [Before (L1760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/261.js#L1760)

```diff
-       b: () => eJ
+       d: () => fX
```

#### 109. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L1777` → after: `L1777`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R1777) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L1777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/261.js#L1777) · [Before (L1777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/261.js#L1777)

```diff
-   39407: (JJ, ZJ, cJ) => {
+   39424: (XX, RX, CX) => {
```

#### 110. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L1781` → after: `L1781`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R1781) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L1781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/261.js#L1781) · [Before (L1781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/261.js#L1781)

```diff
-         return ("x" === JJ ? ZJ : 3 & ZJ | 8).toString(16)
+         return ("x" === XX ? RX : 3 & RX | 8).toString(16)
```

#### 111. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L1785` → after: `L1785`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R1785) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L1785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/261.js#L1785) · [Before (L1785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/261.js#L1785)

```diff
-       c: () => eJ
+       e: () => fX
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/262.js` (75ii39.2d2d305d → rsoc6a.fa9d956b)

- **File**: `bundles/bloxd.io/chunks/js/262.js` (98 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e)

#### 1. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/262.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/262.js#L4)

```diff
-   42195: (JJ, ZJ, cJ) => {
+   42208: (XX, RX, CX) => {
```

#### 2. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L6-L7` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/262.js#L6-L7) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/262.js#L6-L7)

```diff
-       d: () => WJ,
-       g: () => PJ
+       c: () => AX,
+       d: () => oX
```

#### 3. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L9-L11` → after: `L9-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L9-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/262.js#L9-L11) · [Before (L9-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/262.js#L9-L11)

```diff
-     var eJ = cJ(40256),
-       sJ = cJ(41968),
-       nJ = cJ(42159),
+     var fX = CX(40278),
+       aX = CX(41994),
+       nX = CX(42181),
```

#### 4. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L19` → after: `L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/262.js#L19) · [Before (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/262.js#L19)

```diff
-         this.attached[ZJ] ? eJ.b.Warn("camera input of type " + ZJ + " already exists on camera") : (this.attached[ZJ] = JJ, JJ.camera = this.camera, JJ.checkInputs && (this.checkInputs = this._addCheckInputs(JJ.checkInputs.bind(JJ))), this.attachedToElement && JJ.attachControl(t … [truncated]
+         this.attached[RX] ? fX.e.Warn("camera input of type " + RX + " already exists on camera") : (this.attached[RX] = XX, XX.camera = this.camera, XX.checkInputs && (this.checkInputs = this._addCheckInputs(XX.checkInputs.bind(XX))), this.attachedToElement && XX.attachControl(t … [truncated]
```

#### 5. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L45` → after: `L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/262.js#L45) · [Before (L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/262.js#L45)

```diff
-           JJ = !nJ.b.ForceAttachControlToAlwaysPreventDefault && JJ, this.attachedToElement = !0, this.noPreventDefault = JJ;
+           XX = !nX.c.ForceAttachControlToAlwaysPreventDefault && XX, this.attachedToElement = !0, this.noPreventDefault = XX;
```

#### 6. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L68` → after: `L68`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR68) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/262.js#L68) · [Before (L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/262.js#L68)

```diff
-             eJ = sJ.e.Serialize(JJ);
+             fX = aX.d.Serialize(XX);
```

#### 7. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L81` → after: `L81`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR81) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/262.js#L81) · [Before (L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/262.js#L81)

```diff
-                 nJ = sJ.e.Parse((() => new cJ), eJ, null);
+                 nX = aX.d.Parse((() => new CX), fX, null);
```

#### 8. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L89` → after: `L89`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR89) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/262.js#L89) · [Before (L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/262.js#L89)

```diff
-               const eJ = sJ.e.Parse((() => new ZJ), JJ, null);
+               const fX = aX.d.Parse((() => new RX), XX, null);
```

#### 9. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L96` → after: `L96`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR96) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/262.js#L96) · [Before (L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/262.js#L96)

```diff
-   42198: (JJ, ZJ, cJ) => {
+   42212: (XX, RX, CX) => {
```

#### 10. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L98` → after: `L98`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR98) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/262.js#L98) · [Before (L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/262.js#L98)

```diff
-       b: () => eJ.d
+       e: () => fX.c
```

#### 11. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L100-L101` → after: `L100-L101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L100-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/262.js#L100-L101) · [Before (L100-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/262.js#L100-L101)

```diff
-     var eJ = cJ(42205);
-     (0, eJ.g)()
+     var fX = CX(42217);
+     (0, fX.d)()
```

#### 12. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L103` → after: `L103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/262.js#L103) · [Before (L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/262.js#L103)

```diff
-   42205: (JJ, ZJ, cJ) => {
+   42217: (XX, RX, CX) => {
```

#### 13. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L105-L106` → after: `L105-L106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L105-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/262.js#L105-L106) · [Before (L105-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/262.js#L105-L106)

```diff
-       d: () => iJ,
-       g: () => SJ
+       c: () => cX,
+       d: () => hX
```

#### 14. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L108-L114` → after: `L108-L114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L108-L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/262.js#L108-L114) · [Before (L108-L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/262.js#L108-L114)

```diff
-     var eJ = cJ(41949),
-       sJ = cJ(41952),
-       nJ = cJ(38579),
-       WJ = cJ(38702),
-       PJ = cJ(42213),
-       xJ = cJ(42162),
-       FJ = cJ(38627);
+     var fX = CX(41969),
+       aX = CX(41975),
+       nX = CX(38547),
+       AX = CX(38664),
+       oX = CX(42222),
+       iX = CX(42184),
+       LX = CX(38593);
```

#### 15. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L117` → after: `L117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/262.js#L117) · [Before (L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/262.js#L117)

```diff
-         let ZJ, cJ, xJ = PJ.c,
+         let RX, CX, iX = oX.b,
```

#### 16. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L124` → after: `L124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/262.js#L124) · [Before (L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/262.js#L124)

```diff
-             super(JJ, cJ, sJ), this.groundColor = (0, eJ.i)(this, FJ, new WJ.b(0, 0, 0)), this.direction = ((0, eJ.i)(this, iJ), (0, eJ.i)(this, hJ, void 0)), (0, eJ.i)(this, SJ), this.direction = ZJ || nJ.o.Up()
+             super(XX, CX, aX), this.groundColor = (0, fX.k)(this, LX, new AX.b(0, 0, 0)), this.direction = ((0, fX.k)(this, cX), (0, fX.k)(this, dX, void 0)), (0, fX.k)(this, hX), this.direction = RX || nX.r.Up()
```

#### 17. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L133` → after: `L133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/262.js#L133) · [Before (L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/262.js#L133)

```diff
-             return this.direction = nJ.o.Normalize(JJ.subtract(nJ.o.Zero())), this.direction
+             return this.direction = nX.r.Normalize(XX.subtract(nX.r.Zero())), this.direction
```

#### 18. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L139` → after: `L139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/262.js#L139) · [Before (L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/262.js#L139)

```diff
-             const cJ = nJ.o.Normalize(this.direction);
+             const CX = nX.r.Normalize(this.direction);
```

#### 19. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L143` → after: `L143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/262.js#L143) · [Before (L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/262.js#L143)

```diff
-             const cJ = nJ.o.Normalize(this.direction);
+             const CX = nX.r.Normalize(this.direction);
```

#### 20. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L147` → after: `L147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/262.js#L147) · [Before (L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/262.js#L147)

```diff
-             return this._worldMatrix || (this._worldMatrix = nJ.e.Identity()), this._worldMatrix
+             return this._worldMatrix || (this._worldMatrix = nX.b.Identity()), this._worldMatrix
```

#### 21. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L150` → after: `L150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/262.js#L150) · [Before (L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/262.js#L150)

```diff
-             return PJ.c.LIGHTTYPEID_HEMISPHERICLIGHT
+             return oX.b.LIGHTTYPEID_HEMISPHERICLIGHT
```

#### 22. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L157` → after: `L157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/262.js#L157) · [Before (L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/262.js#L157)

```diff
-           ZJ = [(0, sJ.l)()], cJ = [(0, sJ.F)()], (0, eJ.h)(null, null, ZJ, {
+           RX = [(0, aX.j)()], CX = [(0, aX.G)()], (0, fX.j)(null, null, RX, {
```

#### 23. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L170` → after: `L170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/262.js#L170) · [Before (L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/262.js#L170)

```diff
-           }, FJ, iJ), (0, eJ.h)(null, null, cJ, {
+           }, LX, cX), (0, fX.j)(null, null, CX, {
```

#### 24. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L194` → after: `L194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/262.js#L194) · [Before (L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/262.js#L194)

```diff
-       hJ || (hJ = !0, xJ.c.AddNodeConstructor("Light_Type_3", ((JJ, ZJ) => () => new iJ(JJ, nJ.o.Zero(), ZJ))), (0, FJ.f)("BABYLON.HemisphericLight", iJ))
+       dX || (dX = !0, iX.e.AddNodeConstructor("Light_Type_3", ((XX, RX) => () => new cX(XX, nX.r.Zero(), RX))), (0, LX.f)("BABYLON.HemisphericLight", cX))
```

#### 25. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L197` → after: `L197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/262.js#L197) · [Before (L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/262.js#L197)

```diff
-   38699: (JJ, ZJ, cJ) => {
+   38657: (XX, RX, CX) => {
```

#### 26. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L200` → after: `L200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/262.js#L200) · [Before (L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/262.js#L200)

```diff
-       b: () => eJ.f
+       d: () => fX.d
```

#### 27. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L202-L203` → after: `L202-L203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L202-L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/262.js#L202-L203) · [Before (L202-L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/262.js#L202-L203)

```diff
-     var eJ = cJ(38702);
-     (0, eJ.g)()
+     var fX = CX(38664);
+     (0, fX.h)()
```

#### 28. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L205` → after: `L205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/262.js#L205) · [Before (L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/262.js#L205)

```diff
-   39259: (JJ, ZJ, cJ) => {
+   39261: (XX, RX, CX) => {
```

#### 29. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L207` → after: `L207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/262.js#L207) · [Before (L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/262.js#L207)

```diff
-       e: () => sJ
+       c: () => aX
```

#### 30. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L209` → after: `L209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/262.js#L209) · [Before (L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/262.js#L209)

```diff
-     var eJ = cJ(39268);
+     var fX = CX(39263);
```

#### 31. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L213` → after: `L213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/262.js#L213) · [Before (L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/262.js#L213)

```diff
-         for (let cJ = 0; cJ < 6; cJ++) ZJ.push(new eJ.c(0, 0, 0, 0));
+         for (let CX = 0; CX < 6; CX++) RX.push(new fX.b(0, 0, 0, 0));
```

#### 32. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L250` → after: `L250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/262.js#L250) · [Before (L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/262.js#L250)

```diff
-   39268: (JJ, ZJ, cJ) => {
+   39263: (XX, RX, CX) => {
```

#### 33. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L252` → after: `L252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/262.js#L252) · [Before (L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/262.js#L252)

```diff
-       c: () => sJ
+       b: () => aX
```
