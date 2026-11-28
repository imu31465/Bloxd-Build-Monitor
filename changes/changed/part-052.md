# Changed — Bundle Modifications Report (Part 052 / 155)

- **Updated at**: `2026-11-29T03:52 JST`
- **Part**: `52 / 155` (**415** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 051](part-051.md) · [Part 053 →](part-053.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/255.js` (2ftl9.b431fc5e → 75ii39.2d2d305d · continued)

- **File**: `bundles/bloxd.io/chunks/js/255.js` (84 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4c)

#### 67. `bundles/bloxd.io/chunks/js/255.js` (Changed code · before: `L699-L703` → after: `L699-L703`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4cR699) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4c) · [After (L699-L703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/255.js#L699-L703) · [Before (L699-L703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/255.js#L699-L703)

```diff
-         inventoryDropRequested: nt.c.events.inventoryDropRequested,
-         chestToggled: nt.c.events.chestToggled,
-         chestRefreshed: nt.c.events.chestRefreshed,
-         inventorySynced: nt.c.events.inventorySynced,
-         enchantingTableOpened: nt.c.events.enchantingTableOpened
+         inventoryDropRequested: tJ.e.events.inventoryDropRequested,
+         chestToggled: tJ.e.events.chestToggled,
+         chestRefreshed: tJ.e.events.chestRefreshed,
+         inventorySynced: tJ.e.events.inventorySynced,
+         enchantingTableOpened: tJ.e.events.enchantingTableOpened
```

#### 68. `bundles/bloxd.io/chunks/js/255.js` (Changed code · before: `L706-L710` → after: `L706-L710`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4cR706) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4c) · [After (L706-L710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/255.js#L706-L710) · [Before (L706-L710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/255.js#L706-L710)

```diff
-         removeInventoryItem: nt.c.commands.removeInventoryItem,
-         swapInventorySlots: nt.c.commands.swapInventorySlots,
-         moveInventoryItem: nt.c.commands.moveInventoryItem,
-         quickMoveInventoryItem: nt.c.commands.quickMoveInventoryItem,
-         closeChest: nt.c.commands.closeChest,
+         removeInventoryItem: tJ.e.commands.removeInventoryItem,
+         swapInventorySlots: tJ.e.commands.swapInventorySlots,
+         moveInventoryItem: tJ.e.commands.moveInventoryItem,
+         quickMoveInventoryItem: tJ.e.commands.quickMoveInventoryItem,
+         closeChest: tJ.e.commands.closeChest,
```

#### 69. `bundles/bloxd.io/chunks/js/255.js` (Changed code · before: `L712` → after: `L712`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4cR712) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4c) · [After (L712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/255.js#L712) · [Before (L712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/255.js#L712)

```diff
-           (0, Vt.i)(pt.s.InventoryOpen, tt ? pt.s.InventoryOpen : 0)
+           (0, hJ.h)(SJ.z.InventoryOpen, JJ ? SJ.z.InventoryOpen : 0)
```

#### 70. `bundles/bloxd.io/chunks/js/255.js` (Changed code · before: `L714-L717` → after: `L714-L717`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4cR714) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4c) · [After (L714-L717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/255.js#L714-L717) · [Before (L714-L717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/255.js#L714-L717)

```diff
-         focusCrafting: nt.c.commands.focusCrafting,
-         craftRecipe: nt.c.commands.craftRecipe,
-         salvageItem: nt.c.commands.salvageItem,
-         enchantItem: nt.c.commands.enchantItem,
+         focusCrafting: tJ.e.commands.focusCrafting,
+         craftRecipe: tJ.e.commands.craftRecipe,
+         salvageItem: tJ.e.commands.salvageItem,
+         enchantItem: tJ.e.commands.enchantItem,
```

#### 71. `bundles/bloxd.io/chunks/js/255.js` (Changed code · before: `L722` → after: `L722`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4cR722) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4c) · [After (L722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/255.js#L722) · [Before (L722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/255.js#L722)

```diff
-             AD: dt
+             Cx: eJ
```

#### 72. `bundles/bloxd.io/chunks/js/255.js` (Changed code · before: `L724-L726` → after: `L724-L726`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4cR724) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4c) · [After (L724-L726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/255.js#L724-L726) · [Before (L724-L726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/255.js#L724-L726)

```diff
-           null === (jt = (0, Jt.k)()) || void 0 === jt || jt.send(It.c.ChangeIronChestPasskey, (0, It.h)({
-             Xq: bt,
-             AD: dt
+           null === (ZJ = (0, iJ.f)()) || void 0 === ZJ || ZJ.send(RJ.b.ChangeIronChestPasskey, (0, RJ.f)({
+             Ts: cJ,
+             Cx: eJ
```

#### 73. `bundles/bloxd.io/chunks/js/255.js` (Changed code · before: `L733` → after: `L733`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4cR733) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4c) · [After (L733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/255.js#L733) · [Before (L733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/255.js#L733)

```diff
-             AD: dt
+             Cx: eJ
```

#### 74. `bundles/bloxd.io/chunks/js/255.js` (Changed code · before: `L735-L737` → after: `L735-L737`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4cR735) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4c) · [After (L735-L737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/255.js#L735-L737) · [Before (L735-L737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/255.js#L735-L737)

```diff
-           null === (jt = (0, Jt.k)()) || void 0 === jt || jt.send(It.c.OpenIronChest, (0, It.A)({
-             Xq: bt,
-             AD: dt
+           null === (ZJ = (0, iJ.f)()) || void 0 === ZJ || ZJ.send(RJ.b.OpenIronChest, (0, RJ.D)({
+             Ts: cJ,
+             Cx: eJ
```

#### 75. `bundles/bloxd.io/chunks/js/255.js` (Changed code · before: `L742` → after: `L742`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4cR742) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4c) · [After (L742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/255.js#L742) · [Before (L742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/255.js#L742)

```diff
-         enchantingOffer: nt.c.queries.enchantingOffer
+         enchantingOffer: tJ.e.queries.enchantingOffer
```

#### 76. `bundles/bloxd.io/chunks/js/255.js` (Changed code · before: `L745` → after: `L745`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4cR745) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4c) · [After (L745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/255.js#L745) · [Before (L745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/255.js#L745)

```diff
-   42485: (tt, jt, bt) => {
+   42624: (JJ, ZJ, cJ) => {
```

#### 77. `bundles/bloxd.io/chunks/js/255.js` (Changed code · before: `L748-L749` → after: `L748-L749`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4cR748) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4c) · [After (L748-L749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/255.js#L748-L749) · [Before (L748-L749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/255.js#L748-L749)

```diff
-       c: () => Jt,
-       f: () => Wt,
+       e: () => iJ,
+       h: () => WJ,
```

#### 78. `bundles/bloxd.io/chunks/js/255.js` (Changed code · before: `L767` → after: `L767`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4cR767) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4c) · [After (L767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/255.js#L767) · [Before (L767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/255.js#L767)

```diff
-       return tt instanceof WebAssembly.RuntimeError || tt instanceof dt || qt(tt) && Kt.test(null !== (jt = tt.stack) && void 0 !== jt ? jt : "")
+       return JJ instanceof WebAssembly.RuntimeError || JJ instanceof eJ || sJ(JJ) && nJ.test(null !== (ZJ = JJ.stack) && void 0 !== ZJ ? ZJ : "")
```

#### 79. `bundles/bloxd.io/chunks/js/255.js` (Changed code · before: `L776` → after: `L776`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4cR776) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4c) · [After (L776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/255.js#L776) · [Before (L776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/255.js#L776)

```diff
-       if (jt % qt !== 0 || jt + bt > tt.byteLength) throw new dt(`${Kt}: ${bt} bytes at ${jt}, ${qt}-aligned, outside ${tt.byteLength} bytes of memory`)
+       if (ZJ % sJ !== 0 || ZJ + cJ > JJ.byteLength) throw new eJ(`${nJ}: ${cJ} bytes at ${ZJ}, ${sJ}-aligned, outside ${JJ.byteLength} bytes of memory`)
```

#### 80. `bundles/bloxd.io/chunks/js/255.js` (Changed code · before: `L787` → after: `L787`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4cR787) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4c) · [After (L787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/255.js#L787) · [Before (L787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/255.js#L787)

```diff
-   42435: (tt, jt, bt) => {
+   42576: (JJ, ZJ, cJ) => {
```

#### 81. `bundles/bloxd.io/chunks/js/255.js` (Changed code · before: `L789-L794` → after: `L789-L795`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4cR789) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4c) · [After (L789-L795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/255.js#L789-L795) · [Before (L789-L794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/255.js#L789-L794)

```diff
-       e: () => dt,
-       g: () => rt,
-       k: () => nt,
-       o: () => ot,
-       p: () => pt,
-       r: () => It,
+       b: () => eJ,
+       d: () => pJ,
+       f: () => tJ,
+       i: () => gJ,
+       m: () => SJ,
+       q: () => RJ,
+       t: () => iJ,
```

#### 82. `bundles/bloxd.io/chunks/js/255.js` (Changed code · before: `L796-L797` → after: `L797`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4cR797) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4c) · [After (L797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/255.js#L797) · [Before (L796-L797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/255.js#L796-L797)

```diff
-       w: () => Vt,
-       x: () => Tt
+       w: () => CJ
```

#### 83. `bundles/bloxd.io/chunks/js/255.js` (Changed code · before: `L801` → after: `L801`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4cR801) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4c) · [After (L801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/255.js#L801) · [Before (L801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/255.js#L801)

```diff
-         super(`the join's code did not load: ${tt instanceof Error?tt.message:String(tt)}`, {
+         super(`the join's code did not load: ${JJ instanceof Error?JJ.message:String(JJ)}`, {
```

#### 84. `bundles/bloxd.io/chunks/js/255.js` (Changed code · before: `L829` → after: `L829`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4cR829) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4c) · [After (L829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/255.js#L829) · [Before (L829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/255.js#L829)

```diff
-       return qt ??= Promise.all([bt.e(85), bt.e(113), bt.e(88), bt.e(177), bt.e(91), bt.e(225), bt.e(253), bt.e(112), bt.e(142), bt.e(246), bt.e(245), bt.e(307), bt.e(244), bt.e(223), bt.e(50), bt.e(224), bt.e(127), bt.e(214), bt.e(281), bt.e(143), bt.e(103), bt.e(69)]).then((()  … [truncated]
+       return sJ ??= Promise.all([cJ.e(85), cJ.e(113), cJ.e(88), cJ.e(177), cJ.e(91), cJ.e(225), cJ.e(253), cJ.e(112), cJ.e(142), cJ.e(246), cJ.e(245), cJ.e(307), cJ.e(244), cJ.e(223), cJ.e(50), cJ.e(224), cJ.e(127), cJ.e(214), cJ.e(281), cJ.e(143), cJ.e(103), cJ.e(69)]).then((()  … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/256.js` (2ftl9.b431fc5e → 75ii39.2d2d305d)

- **File**: `bundles/bloxd.io/chunks/js/256.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18f)

#### 1. `bundles/bloxd.io/chunks/js/256.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18fR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18f) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/256.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/256.js#L4)

```diff
-   38295: (tt, jt, bt) => {
+   38316: (JJ, ZJ, cJ) => {
```

#### 2. `bundles/bloxd.io/chunks/js/256.js` (Changed code · before: `L9` → after: `L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18fR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18f) · [After (L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/256.js#L9) · [Before (L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/256.js#L9)

```diff
-       e: () => qt,
+       c: () => sJ,
```

#### 3. `bundles/bloxd.io/chunks/js/256.js` (Changed code · before: `L14-L16` → after: `L13-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18fR13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18f) · [After (L13-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/256.js#L13-L16) · [Before (L14-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/256.js#L14-L16)

```diff
-       p: () => Ct,
-       s: () => dt,
-       t: () => Kt
+       n: () => WJ,
+       r: () => FJ,
+       v: () => eJ,
+       x: () => nJ
```

#### 4. `bundles/bloxd.io/chunks/js/256.js` (Changed code · before: `L31-L32` → after: `L31-L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18fR31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18f) · [After (L31-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/256.js#L31-L32) · [Before (L31-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/256.js#L31-L32)

```diff
-         title: `wasmUnsupported:${tt}Title`,
-         help: `wasmUnsupported:${tt}Help${jt?"App":""}`,
+         title: `wasmUnsupported:${JJ}Title`,
+         help: `wasmUnsupported:${JJ}Help${ZJ?"App":""}`,
```

#### 5. `bundles/bloxd.io/chunks/js/256.js` (Changed code · before: `L51` → after: `L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18fR51) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18f) · [After (L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/256.js#L51) · [Before (L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/256.js#L51)

```diff
-         help: jt ? "wasmUnsupported:stillBlockedHelpApp" : `wasmUnsupported:${tt}StillHelp`
+         help: ZJ ? "wasmUnsupported:stillBlockedHelpApp" : `wasmUnsupported:${JJ}StillHelp`
```

#### 6. `bundles/bloxd.io/chunks/js/256.js` (Changed code · before: `L58` → after: `L58`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18fR58) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18f) · [After (L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/256.js#L58) · [Before (L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/256.js#L58)

```diff
-         title: `wasmUnsupported:${tt}Title`,
+         title: `wasmUnsupported:${JJ}Title`,
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/257.js` (2ftl9.b431fc5e → 75ii39.2d2d305d)

- **File**: `bundles/bloxd.io/chunks/js/257.js` (104 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558)

#### 1. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/257.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/257.js#L4)

```diff
-   38382: (tt, jt, bt) => {
+   38405: (JJ, ZJ, cJ) => {
```

#### 2. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L6-L7` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/257.js#L6-L7) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/257.js#L6-L7)

```diff
-       e: () => lt,
-       h: () => zt
+       b: () => wJ,
+       c: () => IJ
```

#### 3. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L9-L19` → after: `L9-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L9-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/257.js#L9-L19) · [Before (L9-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/257.js#L9-L19)

```diff
-     var dt = bt(2977),
-       qt = bt(1539),
-       Kt = bt(44),
-       Wt = bt(7407),
-       Dt = bt(2959),
-       Qt = bt(1328),
-       Ct = bt(2063),
-       Jt = bt(2037),
-       Vt = bt(1545),
-       pt = bt(1204),
-       It = bt(38391),
+     var eJ = cJ(3065),
+       sJ = cJ(1532),
+       nJ = cJ(45),
+       WJ = cJ(7537),
+       PJ = cJ(3041),
+       xJ = cJ(1325),
+       FJ = cJ(2085),
+       iJ = cJ(2046),
+       hJ = cJ(1536),
+       SJ = cJ(1201),
+       RJ = cJ(38407),
```

#### 4. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L22-L23` → after: `L22-L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R22) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L22-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/257.js#L22-L23) · [Before (L22-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/257.js#L22-L23)

```diff
-       ot = bt(1390),
-       rt = bt(1434),
+       gJ = cJ(1377),
+       pJ = cJ(1409),
```

#### 5. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L31` → after: `L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/257.js#L31) · [Before (L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/257.js#L31)

```diff
-       } = (0, pt.J)(), [jt, bt] = (0, Kt.useState)(!1), [Tt, lt] = (0, Kt.useState)(null), [Yt, Nt] = (0, Kt.useState)(1), [vt, Ot] = (0, Kt.useState)(!1), [St, Mt] = (0, Kt.useState)(!1), Ht = (0, Kt.useRef)(0), ct = (0, Kt.useRef)(!1), st = (0, Kt.useRef)(!1), mt = (0, Kt.useRe … [truncated]
+       } = (0, SJ.y)(), [ZJ, cJ] = (0, nJ.useState)(!1), [CJ, wJ] = (0, nJ.useState)(null), [AJ, bJ] = (0, nJ.useState)(1), [EJ, HJ] = (0, nJ.useState)(!1), [aJ, vJ] = (0, nJ.useState)(!1), zJ = (0, nJ.useRef)(0), QJ = (0, nJ.useRef)(!1), VJ = (0, nJ.useRef)(!1), GJ = (0, nJ.useRe … [truncated]
```

#### 6. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L34-L35` → after: `L34-L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L34-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/257.js#L34-L35) · [Before (L34-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/257.js#L34-L35)

```diff
-         const tt = null !== Tt && void 0 !== Tt ? Tt : "Rested Speed";
-         Ct.gameBridge.send("wakeUp", St ? tt : null), et.current = null, bt(!1), lt(null), Nt(1), Ot(!1), Mt(!1)
+         const JJ = null !== CJ && void 0 !== CJ ? CJ : "Rested Speed";
+         FJ.gameBridge.send("wakeUp", aJ ? JJ : null), kJ.current = null, cJ(!1), wJ(null), bJ(1), HJ(!1), vJ(!1)
```

#### 7. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L41-L42` → after: `L41-L42`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L41-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/257.js#L41-L42) · [Before (L41-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/257.js#L41-L42)

```diff
-       return (0, qt.g)("PlayerPhysicsTypeUpdate", (tt => {
-         tt !== et.current && (et.current = tt, tt === Wt.t.SLEEPING ? (st.current || (Ht.current = Ct.gameBridge.lookup("cameraZoom", null), st.current = !0), ct.current = !0, Ct.gameBridge.send("setCameraZoom", 3), bt(!0), Nt(function() {
+       return (0, sJ.f)("PlayerPhysicsTypeUpdate", (JJ => {
+         JJ !== kJ.current && (kJ.current = JJ, JJ === WJ.o.SLEEPING ? (VJ.current || (zJ.current = FJ.gameBridge.lookup("cameraZoom", null), VJ.current = !0), QJ.current = !0, FJ.gameBridge.send("setCameraZoom", 3), cJ(!0), bJ(function() {
```

#### 8. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L44-L46` → after: `L44-L46`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R44) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L44-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/257.js#L44-L46) · [Before (L44-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/257.js#L44-L46)

```diff
-             if (It.b.leafBeds.includes(tt)) return console.log(`Found leaf bed: ${tt}`), 1;
-             if (It.b.woolBeds.includes(tt)) return console.log(`Found woold bed: ${tt}`), 2;
-             if (It.b.strongBeds.includes(tt)) return console.log(`Found strong bed ${tt}`), 3
+             if (RJ.c.leafBeds.includes(JJ)) return console.log(`Found leaf bed: ${JJ}`), 1;
+             if (RJ.c.woolBeds.includes(JJ)) return console.log(`Found woold bed: ${JJ}`), 2;
+             if (RJ.c.strongBeds.includes(JJ)) return console.log(`Found strong bed ${JJ}`), 3
```

#### 9. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L51` → after: `L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R51) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/257.js#L51) · [Before (L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/257.js#L51)

```diff
-         (0, Qt.s)(zt)
+         (0, xJ.t)(IJ)
```

#### 10. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L53-L54` → after: `L53-L54`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R53) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L53-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/257.js#L53-L54) · [Before (L53-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/257.js#L53-L54)

```diff
-         jt ? (0, Qt.v)(zt) : ((0, Qt.s)(zt), ct.current && (Ct.gameBridge.send("setCameraZoom", Ht.current), ct.current = !1))
-       }), [jt]), (0, it.m)("overlay", mt, Gt, jt), (0, Rt.jsx)(dt.c, {
+         ZJ ? (0, xJ.v)(IJ) : ((0, xJ.t)(IJ), QJ.current && (FJ.gameBridge.send("setCameraZoom", zJ.current), QJ.current = !1))
+       }), [ZJ]), (0, qJ.r)("overlay", GJ, MJ, ZJ), (0, jJ.jsx)(eJ.b, {
```

#### 11. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L70` → after: `L70`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R70) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/257.js#L70) · [Before (L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/257.js#L70)

```diff
-               children: Dt.g.map((jt => (0, Rt.jsxs)(Bt, {
+               children: PJ.h.map((ZJ => (0, jJ.jsxs)(LJ, {
```

#### 12. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L72` → after: `L72`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R72) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/257.js#L72) · [Before (L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/257.js#L72)

```diff
-                 LQ: Tt,
+                 Ci: CJ,
```

#### 13. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L80` → after: `L80`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R80) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/257.js#L80) · [Before (L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/257.js#L80)

```diff
-                   }), Dt.e[jt].shortName]
+                   }), PJ.g[ZJ].shortName]
```

#### 14. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L83-L84` → after: `L83-L84`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R83) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L83-L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/257.js#L83-L84) · [Before (L83-L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/257.js#L83-L84)

```diff
-                   children: tt(Dt.e[jt].description, {
-                     time: Dt.e[jt].effectLevelDurations[Yt] / 6e4
+                   children: JJ(PJ.g[ZJ].description, {
+                     time: PJ.g[ZJ].effectLevelDurations[AJ] / 6e4
```

#### 15. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L92` → after: `L92`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R92) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/257.js#L92) · [Before (L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/257.js#L92)

```diff
-               }), (0, Rt.jsxs)(Vt.f, {
+               }), (0, jJ.jsxs)(hJ.e, {
```

#### 16. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L95` → after: `L95`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R95) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/257.js#L95) · [Before (L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/257.js#L95)

```diff
-                   St ? Ut() : (Ot(!0), (0, ot.X)((() => {
+                   aJ ? dJ() : (HJ(!0), (0, gJ.db)((() => {
```

#### 17. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L101` → after: `L101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/257.js#L101) · [Before (L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/257.js#L101)

```diff
-                   children: [(0, Rt.jsx)(rt.d, {
+                   children: [(0, jJ.jsx)(pJ.e, {
```

#### 18. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L145` → after: `L145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/257.js#L145) · [Before (L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/257.js#L145)

```diff
-         LQ: dt,
+         Ci: eJ,
```

#### 19. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L148` → after: `L148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/257.js#L148) · [Before (L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/257.js#L148)

```diff
-       return bt === dt ? (0, Rt.jsx)(Vt.q, {
+       return cJ === eJ ? (0, jJ.jsx)(hJ.o, {
```

#### 20. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L153` → after: `L153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/257.js#L153) · [Before (L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/257.js#L153)

```diff
-       }) : (0, Rt.jsx)(Vt.j, {
+       }) : (0, jJ.jsx)(hJ.i, {
```

#### 21. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L161` → after: `L161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/257.js#L161) · [Before (L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/257.js#L161)

```diff
-   42408: (tt, jt, bt) => {
+   42543: (JJ, ZJ, cJ) => {
```

#### 22. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L163` → after: `L163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/257.js#L163) · [Before (L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/257.js#L163)

```diff
-       e: () => At
+       b: () => TJ
```

#### 23. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L166-L187` → after: `L166-L187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L166-L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/257.js#L166-L187) · [Before (L166-L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/257.js#L166-L187)

```diff
-       qt = bt(19),
-       Kt = bt(4942),
-       Wt = bt(331),
-       Dt = bt(1745),
-       Qt = bt(9310),
-       Ct = bt(4969),
-       Jt = bt(9850),
-       Vt = bt(9342),
-       pt = bt(9314),
-       It = bt(9349),
-       Tt = bt(1490),
-       nt = bt(1817),
-       ot = bt(9354),
-       rt = bt(9805),
-       it = bt(9970),
-       Rt = bt(9861),
- ... (6 more removed lines; see GitHub link above)
+       sJ = cJ(18),
+       nJ = cJ(5019),
+       WJ = cJ(365),
+       PJ = cJ(1748),
+       xJ = cJ(9482),
+       FJ = cJ(5036),
+       iJ = cJ(9999),
+       hJ = cJ(9508),
+       SJ = cJ(9489),
+       RJ = cJ(9514),
+       CJ = cJ(1471),
+       tJ = cJ(1805),
+       gJ = cJ(9519),
+       pJ = cJ(9950),
+       qJ = cJ(10102),
+       jJ = cJ(10017),
+ ... (6 more added lines; see GitHub link above)
```

#### 24. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L227` → after: `L227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/257.js#L227) · [Before (L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/257.js#L227)

```diff
-         const bt = new vt.c,
+         const cJ = new EJ.d,
```

#### 25. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L270-L275` → after: `L270-L275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L270-L275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/257.js#L270-L275) · [Before (L270-L275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/257.js#L270-L275)

```diff
-             const It = (0, Yt.j)(tt.contextActionInputs()),
-               Tt = null !== (pt = It[0]) && void 0 !== pt ? pt : Mt;
-             (0, Nt.e)((0, Yt.c)(Tt) ? Tt : null);
-             const nt = (0, Yt.b)(It);
-             (0, Nt.f)(nt);
-             const ot = (0, Qt.e)("actionButton");
+             const RJ = (0, AJ.n)(JJ.contextActionInputs()),
+               CJ = null !== (SJ = RJ[0]) && void 0 !== SJ ? SJ : vJ;
+             (0, bJ.c)((0, AJ.i)(CJ) ? CJ : null);
+             const tJ = (0, AJ.e)(RJ);
+             (0, bJ.d)(tJ);
+             const gJ = (0, xJ.g)("actionButton");
```

#### 26. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L278` → after: `L278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/257.js#L278) · [Before (L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/257.js#L278)

```diff
-               "tap" === tt ? Kt(Wt, Tt, [ot], Ct) : "hold" === tt && (Vt.d.consumeButton(ot), qt.k.kC(zt.j, It))
+               "tap" === JJ ? nJ(WJ, CJ, [gJ], FJ) : "hold" === JJ && (hJ.b.consumeButton(gJ), sJ.j.ph(IJ.h, RJ))
```

#### 27. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L280` → after: `L280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/257.js#L280) · [Before (L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/257.js#L280)

```diff
-             jt && Ct - jt.atMs >= 40 && !jt.heldBy.some((tt => (0, Bt.z)(Dt.frame.values, tt))) && dt()
+             ZJ && FJ - ZJ.atMs >= 40 && !ZJ.heldBy.some((JJ => (0, LJ.I)(PJ.frame.values, JJ))) && eJ()
```

#### 28. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L283` → after: `L283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R283) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/257.js#L283) · [Before (L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/257.js#L283)

```diff
-             Kt(tt, jt, [(0, Qt.e)("menuConfirm"), (0, Qt.e)("actionButton")], performance.now())
+             nJ(JJ, ZJ, [(0, xJ.g)("menuConfirm"), (0, xJ.g)("actionButton")], performance.now())
```

#### 29. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L286` → after: `L286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/257.js#L286) · [Before (L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/257.js#L286)

```diff
-             bt.release(), dt(), (0, Nt.e)(null), (0, Nt.f)(!1)
+             cJ.release(), eJ(), (0, bJ.c)(null), (0, bJ.d)(!1)
```

#### 30. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L290-L302` → after: `L290-L302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L290-L302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/257.js#L290-L302) · [Before (L290-L302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/257.js#L290-L302)

```diff
-     var ct = bt(9300);
-     var st = bt(42406),
-       mt = bt(9910),
-       et = bt(3398),
-       Ut = bt(9333),
-       Gt = bt(10004);
-     var xt = bt(42397),
-       ht = bt(10008),
-       Zt = bt(42412),
-       Pt = bt(9993),
-       ut = bt(9917),
-       gt = bt(9921),
-       Xt = bt(9928);
+     var QJ = cJ(9471);
+     var VJ = cJ(42539),
+       GJ = cJ(10054),
+       kJ = cJ(3511),
+       dJ = cJ(9502),
+       MJ = cJ(10146);
+     var YJ = cJ(42536),
+       uJ = cJ(10153),
+       OJ = cJ(42552),
+       KJ = cJ(10130),
+       lJ = cJ(10057),
+       NJ = cJ(10061),
+       yJ = cJ(10067);
```

#### 31. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L305` → after: `L305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/257.js#L305) · [Before (L305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/257.js#L305)

```diff
-         this.bodies = tt, this.gesture = new vt.c, this.zoomBodies = null
+         this.bodies = JJ, this.gesture = new EJ.d, this.zoomBodies = null
```

#### 32. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L321-L322` → after: `L321-L322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R321) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L321-L322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/257.js#L321-L322) · [Before (L321-L322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/257.js#L321-L322)

```diff
-     var Ft = bt(9812),
-       yt = bt(9870);
+     var BJ = cJ(9959),
+       rJ = cJ(10026);
```

#### 33. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L324` → after: `L324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/257.js#L324) · [Before (L324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/257.js#L324)

```diff
-       kt = () => ((0, Jt.b)(), (0, yt.e)("controllerMenuKey")),
+       fJ = () => ((0, iJ.e)(), (0, rJ.d)("controllerMenuKey")),
```

#### 34. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L354-L355` → after: `L354-L355`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L354-L355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/257.js#L354-L355) · [Before (L354-L355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/257.js#L354-L355)

```diff
-         const Jt = new Zt.e,
-           lt = qt.k.subscribe("appManagerUpdated|activeInputDevice", (jt => {
+         const iJ = new OJ.c,
+           wJ = sJ.j.subscribe("appManagerUpdated|activeInputDevice", (ZJ => {
```

#### 35. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L366-L367` → after: `L366-L367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R366) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L366-L367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/257.js#L366-L367) · [Before (L366-L367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/257.js#L366-L367)

```diff
-           tj = new vt.c,
-           jj = new vt.c,
+           oJ = new EJ.d,
+           JZ = new EJ.d,
```

#### 36. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L369` → after: `L369`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/257.js#L369) · [Before (L369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/257.js#L369)

```diff
-           dj = qt.k.subscribe(zt.m, (jt => {
+           cZ = sJ.j.subscribe(IJ.i, (ZJ => {
```

#### 37. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L382-L384` → after: `L382-L384`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R382) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L382-L384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/257.js#L382-L384) · [Before (L382-L384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/257.js#L382-L384)

```diff
-         const Cj = (0, rt.b)(Bt.U),
-           Jj = (0, rt.b)(Bt.U),
-           Vj = new vt.c;
+         const FZ = (0, pJ.b)(LJ.W),
+           iZ = (0, pJ.b)(LJ.W),
+           hZ = new EJ.d;
```

#### 38. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L388` → after: `L388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/257.js#L388) · [Before (L388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/257.js#L388)

```diff
-             Cj.reset(), Jj.reset(), Vj.release(), Ij.release(), (0, Xt.g)(!1), At.release(), qj.cancel(), (0, gt.f)(!1), Kj.cancel(), bj.release(), tj.release(), jj.release(), St()
+             FZ.reset(), iZ.reset(), hZ.release(), RZ.release(), (0, yJ.h)(!1), TJ.release(), eZ.cancel(), (0, NJ.g)(!1), sZ.cancel(), ZZ.release(), oJ.release(), JZ.release(), aJ()
```

#### 39. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L406` → after: `L406`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R406) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/257.js#L406) · [Before (L406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/257.js#L406)

```diff
-             if (!(0, Tt.h)()) return void(oj || (oj = !0, Wj = !1, tt.stopMoving()));
+             if (!(0, CJ.g)()) return void(gZ || (gZ = !0, nZ = !1, JJ.stopMoving()));
```

#### 40. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L409-L411` → after: `L409-L411`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R409) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L409-L411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/257.js#L409-L411) · [Before (L409-L411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/257.js#L409-L411)

```diff
-               Vt = (0, xt.h)(Kt, Ct.moveDeadzone),
-               It = (0, Qt.e)("sprint");
-             bt = (0, xt.x)(bt, {
+               hJ = (0, YJ.f)(nJ, FJ.moveDeadzone),
+               RJ = (0, xJ.g)("sprint");
+             cJ = (0, YJ.p)(cJ, {
```

#### 41. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L416-L417` → after: `L416-L417`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R416) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L416-L417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/257.js#L416-L417) · [Before (L416-L417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/257.js#L416-L417)

```diff
-             }), jt.running = bt.running, jt.sprintHeld = dt.isHeld(It), jt.x = Vt.x, jt.y = Vt.y, jt.magnitude = Vt.speed, jt.headingOffset = Vt.headingOffset, Vt.magnitude > 0 && (!Wj || Wt - Dj >= 1e3) && (Dj = Wt, qt.k.kC("stickMoved")), Wj = Vt.magnitude > 0;
-             const nt = (0, Qt.e)("jump");
+             }), ZJ.running = cJ.running, ZJ.sprintHeld = eJ.isHeld(RJ), ZJ.x = hJ.x, ZJ.y = hJ.y, ZJ.magnitude = hJ.speed, ZJ.headingOffset = hJ.headingOffset, hJ.magnitude > 0 && (!nZ || WJ - WZ >= 1e3) && (WZ = WJ, sJ.j.ph("stickMoved")), nZ = hJ.magnitude > 0;
+             const tJ = (0, xJ.g)("jump");
```

#### 42. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L419` → after: `L419`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R419) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/257.js#L419) · [Before (L419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/257.js#L419)

```diff
-             const ot = (0, Qt.e)("sneak"),
+             const gJ = (0, xJ.g)("sneak"),
```

#### 43. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L423` → after: `L423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R423) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/257.js#L423) · [Before (L423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/257.js#L423)

```diff
-                 sneakTogglePressed: Ij.update(dt, (0, Qt.e)("sneakToggle"), Wt, Lt(), tt.zoomAllowed())
+                 sneakTogglePressed: RZ.update(eJ, (0, xJ.g)("sneakToggle"), WJ, mJ(), JJ.zoomAllowed())
```

#### 44. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L431-L432` → after: `L431-L432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R431) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L431-L432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/257.js#L431-L432) · [Before (L431-L432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/257.js#L431-L432)

```diff
-             const bt = (0, Qt.e)("chat");
-             if ("off" === (0, pt.g)().quickChat) return void(tt.wasPressed(bt) && (Vt.d.consumeButton(bt), qt.k.kC(mt.d)));
+             const cJ = (0, xJ.g)("chat");
+             if ("off" === (0, SJ.g)().quickChat) return void(JJ.wasPressed(cJ) && (hJ.b.consumeButton(cJ), sJ.j.ph(GJ.c)));
```

#### 45. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L434` → after: `L434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/257.js#L434) · [Before (L434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/257.js#L434)

```diff
-             "tap" === dt || "hold" === dt && null === (0, nt.d)() ? qt.k.kC(mt.d) : "hold" === dt && (Vt.d.consumeButton(bt), qt.k.kC(Rt.p))
+             "tap" === eJ || "hold" === eJ && null === (0, tJ.c)() ? sJ.j.ph(GJ.c) : "hold" === eJ && (hJ.b.consumeButton(cJ), sJ.j.ph(jJ.m))
```

#### 46. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L439-L440` → after: `L439-L440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L439-L440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/257.js#L439-L440) · [Before (L439-L440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/257.js#L439-L440)

```diff
-                 dt = (0, Qt.e)("emoteWheel");
-               if ("wheel" === (0, pt.g)().emoteButton) return tt.wasPressed(dt) && (Vt.d.consumeButton(dt), qt.k.kC("requestEmoteWheelPadOpen", !0)), (0, it.c)() !== bt;
+                 eJ = (0, xJ.g)("emoteWheel");
+               if ("wheel" === (0, SJ.g)().emoteButton) return JJ.wasPressed(eJ) && (hJ.b.consumeButton(eJ), sJ.j.ph("requestEmoteWheelPadOpen", !0)), (0, qJ.c)() !== cJ;
```

#### 47. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L442-L445` → after: `L442-L445`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L442-L445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/257.js#L442-L445) · [Before (L442-L445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/257.js#L442-L445)

```diff
-               return "tap" === Kt ? qt.k.kC("requestEmoteRepeatLast") : "hold" === Kt && (Vt.d.consumeButton(dt), qt.k.kC("requestEmoteWheelPadOpen", !1)), (0, it.c)() !== bt
-             })(jt, bt) || ij(jt, bt), jt.wasPressed((0, Qt.e)("inventory")) && (Vt.d.consumeButton((0, Qt.e)("inventory")), (0, Dt.B)(kt(), "inventory", tt.hasFullInventory())), jt.wasPressed((0, Qt.e)("pause")) && (Vt.d.consumeButton((0, Qt.e)("pause")), (0, Ct.d)() === Wt.t.SOC … [truncated]
-               if ("shop" === (0, Ut.d)()) return qt.k.kC(Gt.j), void(0, Dt.z)(tt, Wt.t.SHOP, !0);
-               (0, Dt.E)(tt, jt, (0, et.q)())
+               return "tap" === nJ ? sJ.j.ph("requestEmoteRepeatLast") : "hold" === nJ && (hJ.b.consumeButton(eJ), sJ.j.ph("requestEmoteWheelPadOpen", !1)), (0, qJ.c)() !== cJ
+             })(ZJ, cJ) || qZ(ZJ, cJ), ZJ.wasPressed((0, xJ.g)("inventory")) && (hJ.b.consumeButton((0, xJ.g)("inventory")), (0, PJ.s)(fJ(), "inventory", JJ.hasFullInventory())), ZJ.wasPressed((0, xJ.g)("pause")) && (hJ.b.consumeButton((0, xJ.g)("pause")), (0, FJ.b)() === WJ.o.SOC … [truncated]
+               if ("shop" === (0, dJ.c)()) return sJ.j.ph(MJ.h), void(0, PJ.p)(JJ, WJ.o.SHOP, !0);
+               (0, PJ.t)(JJ, ZJ, (0, kJ.u)())
```

#### 48. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L451` → after: `L451`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/257.js#L451) · [Before (L451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/257.js#L451)

```diff
-               const dt = (0, Qt.e)("attack"),
+               const eJ = (0, xJ.g)("attack"),
```

#### 49. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L453-L456` → after: `L453-L456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L453-L456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/257.js#L453-L456) · [Before (L453-L456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/257.js#L453-L456)

```diff
-               qt && !qj.isLatched() && (Mt = tt.targetsBlock()), qj.update(qt, jt.isHeld(dt), bt, "toggle" === (0, pt.g)().attackMode), qj.isLatched() && Mt ? yt.update(tt.targetsBlock(), bt) && qj.unlatch() : yt.reset(), (0, gt.f)(qj.isLatched())
-             })(jt, bt), Kj.update(jt.wasPressed((0, Qt.e)("use")), jt.isHeld((0, Qt.e)("use")), bt, !1), Cj.update(jt.isHeld((0, Qt.e)("hotbarPrevious")), bt) && tt.scrollHotbar(-1), Jj.update(jt.isHeld((0, Qt.e)("hotbarNext")), bt) && tt.scrollHotbar(1), ((jt, bt, dt) => {
-               const qt = (0, Qt.e)("perspective"),
-                 Kt = (0, Qt.e)("pickBlock"),
+               sJ && !eZ.isLatched() && (vJ = JJ.targetsBlock()), eZ.update(sJ, ZJ.isHeld(eJ), cJ, "toggle" === (0, SJ.g)().attackMode), eZ.isLatched() && vJ ? rJ.update(JJ.targetsBlock(), cJ) && eZ.unlatch() : rJ.reset(), (0, NJ.g)(eZ.isLatched())
+             })(ZJ, cJ), sZ.update(ZJ.wasPressed((0, xJ.g)("use")), ZJ.isHeld((0, xJ.g)("use")), cJ, !1), FZ.update(ZJ.isHeld((0, xJ.g)("hotbarPrevious")), cJ) && JJ.scrollHotbar(-1), iZ.update(ZJ.isHeld((0, xJ.g)("hotbarNext")), cJ) && JJ.scrollHotbar(1), ((ZJ, cJ, eJ) => {
+               const sJ = (0, xJ.g)("perspective"),
+                 nJ = (0, xJ.g)("pickBlock"),
```

#### 50. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L458` → after: `L458`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/257.js#L458) · [Before (L458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/257.js#L458)

```diff
-               (0, Xt.g)(Wt && !pj && tt.targetsBlock());
+               (0, yJ.h)(WJ && !SZ && JJ.targetsBlock());
```

#### 51. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L460` → after: `L460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/257.js#L460) · [Before (L460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/257.js#L460)

```diff
-                 bt.pickBlock() && (pj = !0, (0, Xt.g)(!1))
+                 cJ.pickBlock() && (SZ = !0, (0, yJ.h)(!1))
```

#### 52. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L466` → after: `L466`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R466) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/257.js#L466) · [Before (L466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/257.js#L466)

```diff
-               const qt = (0, Qt.e)("drop");
+               const sJ = (0, xJ.g)("drop");
```

#### 53. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L475` → after: `L475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/257.js#L475) · [Before (L475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/257.js#L475)

```diff
-           lj = Vt.d.register({
+           wZ = hJ.b.register({
```

#### 54. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L478-L480` → after: `L478-L480`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L478-L480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/257.js#L478-L480) · [Before (L478-L480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/257.js#L478-L480)

```diff
-               const jt = Wj && "keyboardMouse" === dt.e.get("activeInputDevice") && !(0, It.B)(),
-                 bt = (0, It.g)() ? [st.d] : [];
-               return ((0, It.g)() || jt) && (0, ot.h)(bt) && tt.hasPlayer()
+               const ZJ = nZ && "keyboardMouse" === eJ.d.get("activeInputDevice") && !(0, RJ.C)(),
+                 cJ = (0, RJ.h)() ? [VJ.e] : [];
+               return ((0, RJ.h)() || ZJ) && (0, gJ.e)(cJ) && JJ.hasPlayer()
```

#### 55. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L485-L487` → after: `L485-L487`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R485) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L485-L487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/257.js#L485-L487) · [Before (L485-L487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/257.js#L485-L487)

```diff
-                 dt = (0, xt.y)(tt, (0, xt.l)(bt, (0, Qt.e)("pause"), (0, ht.d)().isSupported())),
-                 qt = (0, xt.j)(dt, bt.swapSticks);
-               return (0, It.g)() ? (aj = !1, (0, ot.h)() ? (Qj = !1, At.update(qt.look, bt, dt.isHeld((0, Qt.e)("use"))), rj(dt, qt.move, jt), void zj(dt, jt)) : (Qj || (Qj = !0, Jt.lostToPadScreen(), nj()), void ij(dt, jt))) : (aj || (Tj(), aj = !0), void rj(dt, qt.move, jt))
+                 eJ = (0, YJ.s)(JJ, (0, YJ.k)(cJ, (0, xJ.g)("pause"), (0, uJ.e)().isSupported())),
+                 sJ = (0, YJ.g)(eJ, cJ.swapSticks);
+               return (0, RJ.h)() ? (PZ = !1, (0, gJ.e)() ? (xZ = !1, TJ.update(sJ.look, cJ, eJ.isHeld((0, xJ.g)("use"))), pZ(eJ, sJ.move, ZJ), void IZ(eJ, ZJ)) : (xZ || (xZ = !0, iJ.lostToPadScreen(), tZ()), void qZ(eJ, ZJ))) : (PZ || (CZ(), PZ = !0), void pZ(eJ, sJ.move, ZJ))
```

#### 56. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L490` → after: `L490`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R490) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/257.js#L490) · [Before (L490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/257.js#L490)

```diff
-               (0, It.g)() && Jt.lostToPadScreen(), nj(tt)
+               (0, RJ.h)() && iJ.lostToPadScreen(), tZ(JJ)
```

#### 57. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L493` → after: `L493`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/257.js#L493) · [Before (L493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/257.js#L493)

```diff
-               (0, It.g)() && (0, ot.h)(st.i) && tt.hasPlayer() ? rj(jt, (0, xt.j)(jt, (0, pt.g)().swapSticks).move, performance.now(), !0) : nj()
+               (0, RJ.h)() && (0, gJ.e)(VJ.m) && JJ.hasPlayer() ? pZ(ZJ, (0, YJ.g)(ZJ, (0, SJ.g)().swapSticks).move, performance.now(), !0) : tZ()
```

#### 58. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L496` → after: `L496`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R496) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/257.js#L496) · [Before (L496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/257.js#L496)

```diff
-           Bj = (0, st.e)(tt),
+           LZ = (0, VJ.i)(JJ),
```

#### 59. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L498-L499` → after: `L498-L499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L498-L499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/257.js#L498-L499) · [Before (L498-L499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/257.js#L498-L499)

```diff
-             const tt = qt.k.subscribe(ct.e, (tt => {
-               !tt && (0, It.g)() && "inGame" === dt.e.get("gameState") && qt.k.kC("showBottomMessage", {
+             const JJ = sJ.j.subscribe(QJ.c, (JJ => {
+               !JJ && (0, RJ.h)() && "inGame" === eJ.d.get("gameState") && sJ.j.ph("showBottomMessage", {
```

#### 60. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L508` → after: `L508`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R508) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/257.js#L508) · [Before (L508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/257.js#L508)

```diff
-               qt.k.unsubscribe(tt)
+               sJ.j.unsubscribe(JJ)
```

#### 61. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L512` → after: `L512`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R512) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/257.js#L512) · [Before (L512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/257.js#L512)

```diff
-           nj(), tt.uninstall(), (0, Pt.e)(!1), (0, Xt.g)(!1), qt.k.unsubscribe(lt), qt.k.unsubscribe(dj), lj(), Bj(), Yj(), At.uninstall()
+           tZ(), JJ.uninstall(), (0, KJ.d)(!1), (0, yJ.h)(!1), sJ.j.unsubscribe(wJ), sJ.j.unsubscribe(cZ), wZ(), LZ(), AZ(), TJ.uninstall()
```

#### 62. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L516` → after: `L516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R516) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/257.js#L516) · [Before (L516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/257.js#L516)

```diff
-   42406: (tt, jt, bt) => {
+   42539: (JJ, ZJ, cJ) => {
```

#### 63. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L520` → after: `L519-L520`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R519) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L519-L520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/257.js#L519-L520) · [Before (L520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/257.js#L520)

```diff
-       i: () => It
+       i: () => gJ,
+       m: () => RJ
```

#### 64. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L522-L530` → after: `L522-L530`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L522-L530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/257.js#L522-L530) · [Before (L522-L530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/257.js#L522-L530)

```diff
-     var dt = bt(1328),
-       qt = bt(4942),
-       Kt = bt(9949),
-       Wt = bt(38382),
-       Dt = bt(1857),
-       Qt = bt(1197),
-       Ct = bt(9354),
-       Jt = bt(9861),
-       Vt = bt(9975);
+     var eJ = cJ(1325),
+       sJ = cJ(5019),
+       nJ = cJ(10088),
+       WJ = cJ(38405),
+       PJ = cJ(1858),
+       xJ = cJ(1199),
+       FJ = cJ(9519),
+       iJ = cJ(10017),
+       hJ = cJ(10109);
```

#### 65. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L532-L534` → after: `L532-L534`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R532) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L532-L534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/257.js#L532-L534) · [Before (L532-L534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/257.js#L532-L534)

```diff
-         emoteWheel: Kt.i,
-         quickChatWheel: Jt.e,
-         actionWheel: Vt.q
+         emoteWheel: nJ.c,
+         quickChatWheel: iJ.b,
+         actionWheel: hJ.m
```

#### 66. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L538` → after: `L538`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R538) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/257.js#L538) · [Before (L538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/257.js#L538)

```diff
-       nt = tt => (0, dt.r)().includes(tt),
+       tJ = JJ => (0, eJ.p)().includes(JJ),
```

#### 67. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L540` → after: `L540`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R540) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/257.js#L540) · [Before (L540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/257.js#L540)

```diff
-         const jt = [(0, Ct.m)(Tt, (() => tt.hasPlayer() && tt.isPlayerDead())), (0, Ct.m)("sleeping", (() => nt(Wt.h))), (0, Ct.m)("turnstile", (() => nt(Qt.g))), (0, Ct.m)("videoAd", Dt.d), (0, Ct.m)("replay", (() => (0, qt.f)() || tt.isReplayMode())), (0, Ct.m)("freeCamera", (( … [truncated]
+         const ZJ = [(0, FJ.i)(CJ, (() => JJ.hasPlayer() && JJ.isPlayerDead())), (0, FJ.i)("sleeping", (() => tJ(WJ.c))), (0, FJ.i)("turnstile", (() => tJ(xJ.e))), (0, FJ.i)("videoAd", PJ.h), (0, FJ.i)("replay", (() => (0, sJ.d)() || JJ.isReplayMode())), (0, FJ.i)("freeCamera", (( … [truncated]
```

#### 68. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L542` → after: `L542`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R542) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/257.js#L542) · [Before (L542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/257.js#L542)

```diff
-           return (0, Ct.m)(jt, bt)
+           return (0, FJ.i)(ZJ, cJ)
```

#### 69. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L549` → after: `L549`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R549) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/257.js#L549) · [Before (L549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/257.js#L549)

```diff
-   42397: (tt, jt, bt) => {
+   42536: (JJ, ZJ, cJ) => {
```

#### 70. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L551-L553` → after: `L551-L554`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R551) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L551-L554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/257.js#L551-L554) · [Before (L551-L553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/257.js#L551-L553)

```diff
-       d: () => qt,
-       h: () => Qt,
-       j: () => Dt,
+       b: () => sJ,
+       f: () => xJ,
+       g: () => PJ,
+       k: () => iJ,
```

#### 71. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L556-L558` → after: `L558`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R558) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/257.js#L558) · [Before (L556-L558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/257.js#L556-L558)

```diff
-       t: () => Kt,
-       x: () => Ct,
-       y: () => Vt
+       s: () => hJ
```

#### 72. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L560` → after: `L560`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R560) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/257.js#L560) · [Before (L560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/257.js#L560)

```diff
-     var dt = bt(9304);
+     var eJ = cJ(9473);
```

#### 73. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L566` → after: `L566`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/257.js#L566) · [Before (L566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/257.js#L566)

```diff
-         const qt = (0, dt.f)(tt, jt.lookDeadzone);
+         const sJ = (0, eJ.k)(JJ, ZJ.lookDeadzone);
```

#### 74. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L585` → after: `L585`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R585) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/257.js#L585) · [Before (L585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/257.js#L585)

```diff
-             const Kt = (0, dt.e)((0, dt.f)(tt, jt.lookDeadzone), jt.lookCurve),
+             const nJ = (0, eJ.h)((0, eJ.k)(JJ, ZJ.lookDeadzone), ZJ.lookCurve),
```

#### 75. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L602-L603` → after: `L602-L603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L602-L603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/257.js#L602-L603) · [Before (L602-L603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/257.js#L602-L603)

```diff
-           QG: tt.yawRadPerSec * bt,
-           JG: tt.pitchRadPerSec * bt
+           YG: JJ.yawRadPerSec * cJ,
+           lG: JJ.pitchRadPerSec * cJ
```

#### 76. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L614` → after: `L614`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/257.js#L614) · [Before (L614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/257.js#L614)

```diff
-         const bt = (0, dt.f)(tt, jt),
+         const cJ = (0, eJ.k)(JJ, ZJ),
```

#### 77. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L631` → after: `L631`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R631) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/257.js#L631) · [Before (L631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/257.js#L631)

```diff
-         const Wt = bt ? Kt : tt.latchedAtMs,
+         const WJ = cJ ? nJ : JJ.latchedAtMs,
```

#### 78. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L660` → after: `L660`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R660) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/257.js#L660) · [Before (L660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/257.js#L660)

```diff
-   42412: (tt, jt, bt) => {
+   42552: (JJ, ZJ, cJ) => {
```

#### 79. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L662-L663` → after: `L662-L663`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R662) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L662-L663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/257.js#L662-L663) · [Before (L662-L663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/257.js#L662-L663)

```diff
-       e: () => qt,
-       i: () => dt
+       c: () => sJ,
+       e: () => eJ
```

#### 80. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L680` → after: `L680`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R680) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/257.js#L680) · [Before (L680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/257.js#L680)

```diff
-         toggled: qt ? !Dt : Dt
+         toggled: sJ ? !PJ : PJ
```

#### 81. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L683` → after: `L683`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R683) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/257.js#L683) · [Before (L683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/257.js#L683)

```diff
-         toggled: dt || qt ? !Dt : Dt
+         toggled: eJ || sJ ? !PJ : PJ
```

#### 82. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L707-L708` → after: `L707-L708`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R707) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L707-L708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/257.js#L707-L708) · [Before (L707-L708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/257.js#L707-L708)

```diff
-   42392: (tt, jt, bt) => {
-     bt(10008)
+   42523: (JJ, ZJ, cJ) => {
+     cJ(10153)
```

#### 83. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L710` → after: `L710`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R710) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/257.js#L710) · [Before (L710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/257.js#L710)

```diff
-   42394: (tt, jt, bt) => {
+   42527: (JJ, ZJ, cJ) => {
```

#### 84. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L712` → after: `L712`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R712) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/257.js#L712) · [Before (L712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/257.js#L712)

```diff
-       d: () => Rt
+       c: () => jJ
```

#### 85. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L714-L725` → after: `L714-L725`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R714) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L714-L725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/257.js#L714-L725) · [Before (L714-L725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/257.js#L714-L725)

```diff
-     var dt = bt(19),
-       qt = bt(9949),
-       Kt = bt(9962),
-       Wt = bt(9310),
-       Dt = bt(9342),
-       Qt = bt(9314),
-       Ct = bt(42397),
-       Jt = bt(42406),
-       Vt = bt(9354),
-       pt = bt(9304),
-       It = bt(9861),
-       Tt = bt(9975);
+     var eJ = cJ(18),
+       sJ = cJ(10088),
+       nJ = cJ(10094),
+       WJ = cJ(9482),
+       PJ = cJ(9508),
+       xJ = cJ(9489),
+       FJ = cJ(42536),
+       iJ = cJ(42539),
+       hJ = cJ(9519),
+       SJ = cJ(9473),
+       RJ = cJ(10017),
+       CJ = cJ(10109);
```

#### 86. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L727-L728` → after: `L727-L728`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R727) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L727-L728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/257.js#L727-L728) · [Before (L727-L728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/257.js#L727-L728)

```diff
-         isOpen: qt.l,
-         openButton: () => (0, Wt.e)("emoteWheel"),
+         isOpen: sJ.g,
+         openButton: () => (0, WJ.g)("emoteWheel"),
```

#### 87. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L730` → after: `L730`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R730) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/257.js#L730) · [Before (L730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/257.js#L730)

```diff
-           dt.k.kC("emoteWheelPadAim", tt)
+           eJ.j.ph("emoteWheelPadAim", JJ)
```

#### 88. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L733` → after: `L733`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R733) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/257.js#L733) · [Before (L733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/257.js#L733)

```diff
-           dt.k.kC("requestEmoteWheelPadCommit", tt)
+           eJ.j.ph("requestEmoteWheelPadCommit", JJ)
```

#### 89. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L736` → after: `L736`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R736) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/257.js#L736) · [Before (L736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/257.js#L736)

```diff
-           dt.k.kC("requestEmoteWheelClose")
+           eJ.j.ph("requestEmoteWheelClose")
```

#### 90. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L739-L740` → after: `L739-L740`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R739) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L739-L740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/257.js#L739-L740) · [Before (L739-L740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/257.js#L739-L740)

```diff
-         isOpen: It.e,
-         openButton: () => (0, Wt.e)("chat"),
+         isOpen: RJ.b,
+         openButton: () => (0, WJ.g)("chat"),
```

#### 91. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L742` → after: `L742`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R742) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/257.js#L742) · [Before (L742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/257.js#L742)

```diff
-           dt.k.kC(It.h, tt)
+           eJ.j.ph(RJ.e, JJ)
```

#### 92. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L745` → after: `L745`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R745) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/257.js#L745) · [Before (L745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/257.js#L745)

```diff
-           dt.k.kC(It.n, tt)
+           eJ.j.ph(RJ.k, JJ)
```

#### 93. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L748` → after: `L748`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R748) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/257.js#L748) · [Before (L748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/257.js#L748)

```diff
-           dt.k.kC(It.l)
+           eJ.j.ph(RJ.h)
```

#### 94. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L750` → after: `L750`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R750) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/257.js#L750) · [Before (L750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/257.js#L750)

```diff
-         keptOpenBy: [Jt.d]
+         keptOpenBy: [iJ.e]
```

#### 95. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L752-L753` → after: `L752-L753`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R752) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L752-L753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/257.js#L752-L753) · [Before (L752-L753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/257.js#L752-L753)

```diff
-         isOpen: Tt.q,
-         openButton: () => (0, Wt.e)("actionButton"),
+         isOpen: CJ.m,
+         openButton: () => (0, WJ.g)("actionButton"),
```

#### 96. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L755` → after: `L755`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R755) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/257.js#L755) · [Before (L755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/257.js#L755)

```diff
-           dt.k.kC(Tt.d, tt)
+           eJ.j.ph(CJ.b, JJ)
```

#### 97. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L758` → after: `L758`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R758) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/257.js#L758) · [Before (L758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/257.js#L758)

```diff
-           dt.k.kC(Tt.h, tt)
+           eJ.j.ph(CJ.f, JJ)
```

#### 98. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L761` → after: `L761`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R761) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/257.js#L761) · [Before (L761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/257.js#L761)

```diff
-           dt.k.kC(Tt.f)
+           eJ.j.ph(CJ.d)
```

#### 99. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L766` → after: `L766`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R766) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/257.js#L766) · [Before (L766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/257.js#L766)

```diff
-         return null !== (tt = nt.find((tt => tt.isOpen()))) && void 0 !== tt ? tt : null
+         return null !== (JJ = tJ.find((JJ => JJ.isOpen()))) && void 0 !== JJ ? JJ : null
```

#### 100. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L768-L769` → after: `L768-L769`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R768) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L768-L769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/257.js#L768-L769) · [Before (L768-L769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/257.js#L768-L769)

```diff
-       rt = tt => (0, Wt.E)(tt.openButton()),
-       it = (tt, jt) => !(0, pt.z)(tt.frame.values, jt),
+       pJ = JJ => (0, WJ.Q)(JJ.openButton()),
+       qJ = (JJ, ZJ) => !(0, SJ.I)(JJ.frame.values, ZJ),
```

#### 101. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L774` → after: `L774`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R774) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/257.js#L774) · [Before (L774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/257.js#L774)

```diff
-         return Dt.d.register({
+         return PJ.b.register({
```

#### 102. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L788` → after: `L788`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R788) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/257.js#L788) · [Before (L788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/257.js#L788)

```diff
-             if (null !== (0, Vt.d)([...Jt.i, ...null !== (qt = pt.keptOpenBy) && void 0 !== qt ? qt : []])) return void pt.close();
+             if (null !== (0, hJ.d)([...iJ.m, ...null !== (sJ = SJ.keptOpenBy) && void 0 !== sJ ? sJ : []])) return void SJ.close();
```

#### 103. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L790` → after: `L790`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R790) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/257.js#L790) · [Before (L790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/257.js#L790)

```diff
-               Tt = (0, Ct.j)(dt.frame, (0, Qt.g)().swapSticks),
+               CJ = (0, FJ.g)(eJ.frame, (0, xJ.g)().swapSticks),
```

#### 104. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L792-L795` → after: `L792-L795`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R792) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L792-L795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/257.js#L792-L795) · [Before (L792-L795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/257.js#L792-L795)

```diff
-             tt !== pt ? (tt = pt, jt = !it(dt, It) || Math.hypot(nt.x, nt.y) >= Kt.A, bt = !1) : bt && (bt = !1, it(dt, It) && (jt = !1)), pt.aim(nt);
-             const Rt = (0, Wt.e)("menuConfirm"),
-               zt = (0, Wt.e)("menuBack");
-             return dt.wasPressed(zt) ? (Dt.d.consumeButton(zt), void pt.close()) : dt.wasPressed(Rt) || dt.wasPressed(It) ? (Dt.d.consumeButton(Rt), Dt.d.consumeButton(It), void pt.commit(!1)) : void(jt && it(dt, It) && (jt = !1, pt.commit(!0)))
+             JJ !== SJ ? (JJ = SJ, ZJ = !qJ(eJ, RJ) || Math.hypot(tJ.x, tJ.y) >= nJ.F, cJ = !1) : cJ && (cJ = !1, qJ(eJ, RJ) && (ZJ = !1)), SJ.aim(tJ);
+             const jJ = (0, WJ.g)("menuConfirm"),
+               IJ = (0, WJ.g)("menuBack");
+             return eJ.wasPressed(IJ) ? (PJ.b.consumeButton(IJ), void SJ.close()) : eJ.wasPressed(jJ) || eJ.wasPressed(RJ) ? (PJ.b.consumeButton(jJ), PJ.b.consumeButton(RJ), void SJ.commit(!1)) : void(ZJ && qJ(eJ, RJ) && (ZJ = !1, SJ.commit(!0)))
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/258.js` (2ftl9.b431fc5e → 75ii39.2d2d305d)

- **File**: `bundles/bloxd.io/chunks/js/258.js` (125 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d)

#### 1. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/258.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/258.js#L4)

```diff
-   39931: (tt, jt, bt) => {
+   39962: (JJ, ZJ, cJ) => {
```

#### 2. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/258.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/258.js#L6)

```diff
-       d: () => Tt
+       b: () => CJ
```

#### 3. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L8-L9` → after: `L8-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/258.js#L8-L9) · [Before (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/258.js#L8-L9)

```diff
-     var dt = bt(182),
-       qt = bt(39131);
+     var eJ = cJ(186),
+       sJ = cJ(39156);
```

#### 4. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L23-L24` → after: `L23-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L23-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/258.js#L23-L24) · [Before (L23-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/258.js#L23-L24)

```diff
-         AW: .5,
-         Kdt: !1
+         RP: .5,
+         PcJ: !1
```

#### 5. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L37-L38` → after: `L37-L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR37) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L37-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/258.js#L37-L38) · [Before (L37-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/258.js#L37-L38)

```diff
-         AW: .5,
-         Kdt: !1
+         RP: .5,
+         PcJ: !1
```

#### 6. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L42-L43` → after: `L42-L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR42) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L42-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/258.js#L42-L43) · [Before (L42-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/258.js#L42-L43)

```diff
-           width: dt.e.Do,
-           height: dt.e.ao
+           width: eJ.h.jp,
+           height: eJ.h.Ip
```

#### 7. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L46-L47` → after: `L46-L47`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR46) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L46-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/258.js#L46-L47) · [Before (L46-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/258.js#L46-L47)

```diff
-           width: dt.e.Do + .4,
-           height: dt.e.ao + .6
+           width: eJ.h.jp + .4,
+           height: eJ.h.Ip + .6
```

#### 8. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L49-L52` → after: `L49-L52`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR49) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L49-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/258.js#L49-L52) · [Before (L49-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/258.js#L49-L52)

```diff
-         eyeHeight: dt.e.ao * dt.e.playerEyeToHeightRatio,
-         rideHeight: dt.e.ao - .3,
-         AW: .5,
-         Kdt: !1
+         eyeHeight: eJ.h.Ip * eJ.h.playerEyeToHeightRatio,
+         rideHeight: eJ.h.Ip - .3,
+         RP: .5,
+         PcJ: !1
```

#### 9. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L65-L66` → after: `L65-L66`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR65) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L65-L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/258.js#L65-L66) · [Before (L65-L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/258.js#L65-L66)

```diff
-         AW: .5,
-         Kdt: !1
+         RP: .5,
+         PcJ: !1
```

#### 10. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L79-L80` → after: `L79-L80`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR79) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L79-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/258.js#L79-L80) · [Before (L79-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/258.js#L79-L80)

```diff
-         AW: .5,
-         Kdt: !1
+         RP: .5,
+         PcJ: !1
```

#### 11. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L93-L94` → after: `L93-L94`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR93) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L93-L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/258.js#L93-L94) · [Before (L93-L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/258.js#L93-L94)

```diff
-         AW: .5,
-         Kdt: !1
+         RP: .5,
+         PcJ: !1
```

#### 12. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L107-L108` → after: `L107-L108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L107-L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/258.js#L107-L108) · [Before (L107-L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/258.js#L107-L108)

```diff
-         AW: .5,
-         Kdt: !1
+         RP: .5,
+         PcJ: !1
```

#### 13. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L114-L115` → after: `L114-L115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L114-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/258.js#L114-L115) · [Before (L114-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/258.js#L114-L115)

```diff
-             width: dt.e.Do,
-             height: dt.e.ao
+             width: eJ.h.jp,
+             height: eJ.h.Ip
```

#### 14. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L118-L119` → after: `L118-L119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L118-L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/258.js#L118-L119) · [Before (L118-L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/258.js#L118-L119)

```diff
-             width: dt.e.Do + .4,
-             height: dt.e.ao + .6
+             width: eJ.h.jp + .4,
+             height: eJ.h.Ip + .6
```

#### 15. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L121-L124` → after: `L121-L124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L121-L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/258.js#L121-L124) · [Before (L121-L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/258.js#L121-L124)

```diff
-           eyeHeight: dt.e.ao * dt.e.playerEyeToHeightRatio,
-           rideHeight: dt.e.ao - .1,
-           AW: qt.f.AW,
-           Kdt: !0
+           eyeHeight: eJ.h.Ip * eJ.h.playerEyeToHeightRatio,
+           rideHeight: eJ.h.Ip - .1,
+           RP: sJ.h.RP,
+           PcJ: !0
```

#### 16. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L140-L141` → after: `L140-L141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L140-L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/258.js#L140-L141) · [Before (L140-L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/258.js#L140-L141)

```diff
-           AW: .5,
-           Kdt: !1
+           RP: .5,
+           PcJ: !1
```

#### 17. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L154-L155` → after: `L154-L155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L154-L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/258.js#L154-L155) · [Before (L154-L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/258.js#L154-L155)

```diff
-           AW: .5,
-           Kdt: !1
+           RP: .5,
+           PcJ: !1
```

#### 18. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L168-L169` → after: `L168-L169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L168-L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/258.js#L168-L169) · [Before (L168-L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/258.js#L168-L169)

```diff
-           AW: .5,
-           Kdt: !1
+           RP: .5,
+           PcJ: !1
```

#### 19. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L182-L183` → after: `L182-L183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L182-L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/258.js#L182-L183) · [Before (L182-L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/258.js#L182-L183)

```diff
-           AW: .5,
-           Kdt: !1
+           RP: .5,
+           PcJ: !1
```

#### 20. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L197-L198` → after: `L197-L198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L197-L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/258.js#L197-L198) · [Before (L197-L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/258.js#L197-L198)

```diff
-           AW: .5,
-           Kdt: !1
+           RP: .5,
+           PcJ: !1
```

#### 21. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L211-L212` → after: `L211-L212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L211-L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/258.js#L211-L212) · [Before (L211-L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/258.js#L211-L212)

```diff
-           AW: .5,
-           Kdt: !1
+           RP: .5,
+           PcJ: !1
```

#### 22. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L228-L229` → after: `L228-L229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L228-L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/258.js#L228-L229) · [Before (L228-L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/258.js#L228-L229)

```diff
-             width: dt.e.Do,
-             height: dt.e.ao
+             width: eJ.h.jp,
+             height: eJ.h.Ip
```

#### 23. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L232` → after: `L232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/258.js#L232) · [Before (L232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/258.js#L232)

```diff
-             width: dt.e.Do + .4,
+             width: eJ.h.jp + .4,
```

#### 24. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L237-L238` → after: `L237-L238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L237-L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/258.js#L237-L238) · [Before (L237-L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/258.js#L237-L238)

```diff
-           AW: .5,
-           Kdt: !1
+           RP: .5,
+           PcJ: !1
```

#### 25. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L253-L254` → after: `L253-L254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L253-L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/258.js#L253-L254) · [Before (L253-L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/258.js#L253-L254)

```diff
-           AW: .5,
-           Kdt: !1
+           RP: .5,
+           PcJ: !1
```

#### 26. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L268-L269` → after: `L268-L269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L268-L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/258.js#L268-L269) · [Before (L268-L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/258.js#L268-L269)

```diff
-           AW: .5,
-           Kdt: !1
+           RP: .5,
+           PcJ: !1
```

#### 27. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L283-L284` → after: `L283-L284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR283) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L283-L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/258.js#L283-L284) · [Before (L283-L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/258.js#L283-L284)

```diff
-           AW: .5,
-           Kdt: !1
+           RP: .5,
+           PcJ: !1
```

#### 28. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L304-L305` → after: `L304-L305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L304-L305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/258.js#L304-L305) · [Before (L304-L305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/258.js#L304-L305)

```diff
-           AW: .5,
-           Kdt: !1
+           RP: .5,
+           PcJ: !1
```

#### 29. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L319-L320` → after: `L319-L320`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L319-L320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/258.js#L319-L320) · [Before (L319-L320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/258.js#L319-L320)

```diff
-           AW: .5,
-           Kdt: !1
+           RP: .5,
+           PcJ: !1
```

#### 30. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L333-L334` → after: `L333-L334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L333-L334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/258.js#L333-L334) · [Before (L333-L334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/258.js#L333-L334)

```diff
-           AW: .5,
-           Kdt: !1
+           RP: .5,
+           PcJ: !1
```

#### 31. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L338-L339` → after: `L338-L339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L338-L339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/258.js#L338-L339) · [Before (L338-L339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/258.js#L338-L339)

```diff
-             width: dt.e.Do,
-             height: dt.e.ao
+             width: eJ.h.jp,
+             height: eJ.h.Ip
```

#### 32. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L342-L343` → after: `L342-L343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L342-L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/258.js#L342-L343) · [Before (L342-L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/258.js#L342-L343)

```diff
-             width: dt.e.Do + .4,
-             height: dt.e.ao + .6
+             width: eJ.h.jp + .4,
+             height: eJ.h.Ip + .6
```

#### 33. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L345-L348` → after: `L345-L348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L345-L348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/258.js#L345-L348) · [Before (L345-L348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/258.js#L345-L348)

```diff
-           eyeHeight: dt.e.ao * dt.e.playerEyeToHeightRatio,
-           rideHeight: dt.e.ao - .1,
-           AW: .5,
-           Kdt: !1
+           eyeHeight: eJ.h.Ip * eJ.h.playerEyeToHeightRatio,
+           rideHeight: eJ.h.Ip - .1,
+           RP: .5,
+           PcJ: !1
```

#### 34. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L361-L362` → after: `L361-L362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L361-L362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/258.js#L361-L362) · [Before (L361-L362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/258.js#L361-L362)

```diff
-           AW: .5,
-           Kdt: !1
+           RP: .5,
+           PcJ: !1
```

#### 35. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L366-L367` → after: `L366-L367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR366) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L366-L367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/258.js#L366-L367) · [Before (L366-L367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/258.js#L366-L367)

```diff
-             width: dt.e.Do,
-             height: dt.e.ao
+             width: eJ.h.jp,
+             height: eJ.h.Ip
```

#### 36. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L370-L371` → after: `L370-L371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L370-L371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/258.js#L370-L371) · [Before (L370-L371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/258.js#L370-L371)

```diff
-             width: dt.e.Do + .4,
-             height: dt.e.ao + .6
+             width: eJ.h.jp + .4,
+             height: eJ.h.Ip + .6
```

#### 37. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L373-L376` → after: `L373-L376`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR373) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L373-L376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/258.js#L373-L376) · [Before (L373-L376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/258.js#L373-L376)

```diff
-           eyeHeight: dt.e.ao * dt.e.playerEyeToHeightRatio,
-           rideHeight: dt.e.ao - .1,
-           AW: .5,
-           Kdt: !1
+           eyeHeight: eJ.h.Ip * eJ.h.playerEyeToHeightRatio,
+           rideHeight: eJ.h.Ip - .1,
+           RP: .5,
+           PcJ: !1
```

#### 38. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L389-L390` → after: `L389-L390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR389) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L389-L390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/258.js#L389-L390) · [Before (L389-L390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/258.js#L389-L390)

```diff
-           AW: .5,
-           Kdt: !1
+           RP: .5,
+           PcJ: !1
```

#### 39. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L403-L404` → after: `L403-L404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR403) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L403-L404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/258.js#L403-L404) · [Before (L403-L404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/258.js#L403-L404)

```diff
-           AW: .5,
-           Kdt: !1
+           RP: .5,
+           PcJ: !1
```

#### 40. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L417-L418` → after: `L417-L418`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L417-L418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/258.js#L417-L418) · [Before (L417-L418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/258.js#L417-L418)

```diff
-           AW: .5,
-           Kdt: !1
+           RP: .5,
+           PcJ: !1
```

#### 41. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L431-L432` → after: `L431-L432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR431) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L431-L432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/258.js#L431-L432) · [Before (L431-L432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/258.js#L431-L432)

```diff
-           AW: .5,
-           Kdt: !1
+           RP: .5,
+           PcJ: !1
```

#### 42. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L445-L446` → after: `L445-L446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L445-L446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/258.js#L445-L446) · [Before (L445-L446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/258.js#L445-L446)

```diff
-           AW: .5,
-           Kdt: !1
+           RP: .5,
+           PcJ: !1
```

#### 43. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L459-L460` → after: `L459-L460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR459) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L459-L460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/258.js#L459-L460) · [Before (L459-L460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/258.js#L459-L460)

```diff
-           AW: .5,
-           Kdt: !1
+           RP: .5,
+           PcJ: !1
```

#### 44. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L473-L474` → after: `L473-L474`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L473-L474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/258.js#L473-L474) · [Before (L473-L474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/258.js#L473-L474)

```diff
-           AW: .5,
-           Kdt: !1
+           RP: .5,
+           PcJ: !1
```

#### 45. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L487-L488` → after: `L487-L488`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L487-L488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/258.js#L487-L488) · [Before (L487-L488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/258.js#L487-L488)

```diff
-           AW: .5,
-           Kdt: !1
+           RP: .5,
+           PcJ: !1
```

#### 46. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L510-L511` → after: `L510-L511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR510) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L510-L511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/258.js#L510-L511) · [Before (L510-L511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/258.js#L510-L511)

```diff
-           AW: .5,
-           Kdt: !1
+           RP: .5,
+           PcJ: !1
```

#### 47. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L524-L525` → after: `L524-L525`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR524) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L524-L525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/258.js#L524-L525) · [Before (L524-L525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/258.js#L524-L525)

```diff
-           AW: .5,
-           Kdt: !1
+           RP: .5,
+           PcJ: !1
```

#### 48. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L538-L539` → after: `L538-L539`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR538) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L538-L539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/258.js#L538-L539) · [Before (L538-L539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/258.js#L538-L539)

```diff
-           AW: .5,
-           Kdt: !1
+           RP: .5,
+           PcJ: !1
```

#### 49. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L552-L553` → after: `L552-L553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR552) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L552-L553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/258.js#L552-L553) · [Before (L552-L553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/258.js#L552-L553)

```diff
-           AW: .5,
-           Kdt: !1
+           RP: .5,
+           PcJ: !1
```

#### 50. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L566-L567` → after: `L566-L567`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L566-L567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/258.js#L566-L567) · [Before (L566-L567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/258.js#L566-L567)

```diff
-           AW: .5,
-           Kdt: !1
+           RP: .5,
+           PcJ: !1
```

#### 51. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L581-L582` → after: `L581-L582`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR581) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L581-L582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/258.js#L581-L582) · [Before (L581-L582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/258.js#L581-L582)

```diff
-           AW: .5,
-           Kdt: !1
+           RP: .5,
+           PcJ: !1
```

#### 52. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L604-L605` → after: `L604-L605`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L604-L605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/258.js#L604-L605) · [Before (L604-L605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/258.js#L604-L605)

```diff
-           AW: .5,
-           Kdt: !1
+           RP: .5,
+           PcJ: !1
```

#### 53. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L613` → after: `L613`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR613) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/258.js#L613) · [Before (L613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/258.js#L613)

```diff
-   38511: (tt, jt, bt) => {
+   38556: (JJ, ZJ, cJ) => {
```

#### 54. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L777` → after: `L777`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR777) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/258.js#L777) · [Before (L777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/258.js#L777)

```diff
-   39138: (tt, jt, bt) => {
+   39158: (JJ, ZJ, cJ) => {
```

#### 55. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L779` → after: `L779`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR779) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/258.js#L779) · [Before (L779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/258.js#L779)

```diff
-       e: () => Wt
+       d: () => WJ
```

#### 56. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L781` → after: `L781`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR781) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/258.js#L781) · [Before (L781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/258.js#L781)

```diff
-     var dt = bt(365),
+     var eJ = cJ(387),
```

#### 57. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L783` → after: `L783`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR783) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/258.js#L783) · [Before (L783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/258.js#L783)

```diff
-       Kt = bt(2031);
+       nJ = cJ(2040);
```

#### 58. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L786` → after: `L786`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR786) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/258.js#L786) · [Before (L786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/258.js#L786)

```diff
-     const ot = [1, 80, 0, 8, 89, 182, 33, 5, 108, "d", 255, "length", 191, 204, 3, "e", 4, "undefined", void 0, 2, 19, "a", 63, 6, "fromCodePoint", 7, 12, "push", 134, 241, 139, 217, !1, 39, 96, "b", 156, 9, 91, 8191, 88, 13, 14, 45, 203, 98, 51, "h", 192, "f", 201, "c", 15, 103, … [truncated]
+     const gJ = [227, 0, 1, 203, "c", 107, 9, "g", 85, 11, "d", 8, 255, "length", "e", 3, 145, "undefined", 13, void 0, 41, "b", 63, 6, "fromCodePoint", 7, 12, "push", 64, 56, "h", "a", 132, 91, 75, 246, 8191, 88, 14, 94, 24, 109, 62, 10, 76, 51, 99, 113, 110, 111, 112, null, 117, … [truncated]
```

#### 59. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L788-L792` → after: `L788-L792`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR788) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L788-L792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/258.js#L788-L792) · [Before (L788-L792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/258.js#L788-L792)

```diff
-     function rt(tt) {
-       return typeof Dt[tt] === ot[17] ? Dt[tt] = function(...tt) {
-         for (Mt(tt[ot[11]] = ot[0], tt[ot[0]] = 'U}>eLxXw^tg5rPYA#3=S2D;.QI,"TCm&FEzKf%]cZdV6$q0JnM/@vya1ilR4:s)~p*(H<WGo{bhkB[Nj!+u`897?|_O', tt[ot[1]] = "" + (tt[ot[2]] || ""), tt[ot[4]] = tt[ot[1]].length, tt[ot[9]] = [], tt[ot[7]] = ot[2], tt[-ot[8]] = ot[2], tt[ot[6]] = -ot[ … [truncated]
-           if (tt[-ot[5]] = tt[ot[0]].indexOf(tt[ot[1]][tt[ot[3]]]), tt[-ot[5]] !== -ot[0])
-             if (tt[ot[6]] < ot[2]) tt[ot[6]] = tt[-ot[5]];
+     function pJ(...JJ) {
+       return JJ[gJ[13]] = gJ[2], typeof PJ[JJ[gJ[1]]] === gJ[17] ? PJ[JJ[gJ[1]]] = function(...JJ) {
+         for (vJ(JJ[gJ[13]] = gJ[2], JJ[gJ[5]] = '"*&:|_$9!~5}`.]2%?,#t;A[z6OowJVZ0qcHGx4@rdgYE+vRFNSI<UQ/hWj>Ms=uKB(a{eP)liLfXnpbCmk^873TyD1', JJ[gJ[0]] = "" + (JJ[gJ[1]] || ""), JJ[gJ[4]] = JJ[gJ[0]].length, JJ[gJ[10]] = [], JJ[gJ[8]] = gJ[1], JJ[gJ[9]] = gJ[1], JJ[gJ[7]] = -gJ[ … [truncated]
+           if (JJ[gJ[6]] = JJ[gJ[5]].indexOf(JJ[gJ[0]][JJ[-gJ[3]]]), JJ[gJ[6]] !== -gJ[2])
+             if (JJ[gJ[7]] < gJ[1]) JJ[gJ[7]] = JJ[gJ[6]];
```

#### 60. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L794` → after: `L794`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR794) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/258.js#L794) · [Before (L794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/258.js#L794)

```diff
-               Mt(tt[ot[6]] += tt[-ot[5]] * ot[38], tt[ot[7]] |= tt[ot[6]] << tt[-ot[8]], tt[-ot[8]] += (tt[ot[6]] & ot[39]) > ot[40] ? ot[41] : ot[42]);
+               vJ(JJ[gJ[7]] += JJ[gJ[6]] * gJ[33], JJ[gJ[8]] |= JJ[gJ[7]] << JJ[gJ[9]], JJ[gJ[9]] += (JJ[gJ[7]] & gJ[36]) > gJ[37] ? gJ[18] : gJ[38]);
```

#### 61. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L796-L800` → after: `L796-L800`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR796) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L796-L800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/258.js#L796-L800) · [Before (L796-L800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/258.js#L796-L800)

```diff
-                 Mt(tt[ot[9]].push(tt[ot[7]] & ot[10]), tt[ot[7]] >>= ot[3], tt[-ot[8]] -= ot[3])
-               } while (tt[-ot[8]] > ot[25]);
-               tt[ot[6]] = -ot[0]
-             } return tt[ot[6]] > -ot[0] && tt[ot[9]].push((tt[ot[7]] | tt[ot[6]] << tt[-ot[8]]) & ot[10]), it(tt[ot[9]])
-       }(Qt[tt]) : Dt[tt]
+                 vJ(JJ[gJ[10]].push(JJ[gJ[8]] & gJ[12]), JJ[gJ[8]] >>= gJ[11], JJ[gJ[9]] -= gJ[11])
+               } while (JJ[gJ[9]] > gJ[25]);
+               JJ[gJ[7]] = -gJ[2]
+             } return JJ[gJ[7]] > -gJ[2] && JJ[gJ[10]].push((JJ[gJ[8]] | JJ[gJ[7]] << JJ[gJ[9]]) & gJ[12]), qJ(JJ[gJ[10]])
+       }(xJ[JJ[gJ[1]]]) : PJ[JJ[gJ[1]]]
```

#### 62. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L804` → after: `L804`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR804) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/258.js#L804) · [Before (L804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/258.js#L804)

```diff
-       return tt[ot[11]] = ot[0], typeof Jt !== ot[17] && Jt ? (new Jt).decode(new Vt(tt[ot[2]])) : typeof pt !== ot[17] && pt ? pt.from(tt[ot[2]]).toString("utf-8") : nt(tt[ot[2]])
+       return JJ[gJ[13]] = gJ[2], typeof iJ !== gJ[17] && iJ ? (new iJ).decode(new hJ(JJ[gJ[1]])) : typeof SJ !== gJ[17] && SJ ? SJ.from(JJ[gJ[1]]).toString("utf-8") : tJ(JJ[gJ[1]])
```

#### 63. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L808-L809` → after: `L808-L809`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR808) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L808-L809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/258.js#L808-L809) · [Before (L808-L809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/258.js#L808-L809)

```diff
-     Mt(Dt = {}, Qt = ['Q0V"uW)m?RF4N+V])aa1:{G73lVQ.]:fE@ZX<{5~LpTv$o~%AMwX0[U', '_i+^fK*}KrbGpnSzSZW1%sK~"39[Lc^]$o.Xo)~}3=BF`]f=X:4y;', ".FYwB)?}", "x:{Xi~jwx", "uea1d!}S+:O,/%<&Lrq&2Zl}", ',0<CuW]!HSZjv:"Vk@.Lq<RmGpF{(%]=/*;w:z6J@pgmbfc%]:oBM@U', ")%@FY+FQV5XRGW>fX:SFS", "+IJM … [truncated]
-       Mt(tt[ot[11]] = ot[2], tt[ot[15]] = [function() {
+     vJ(PJ = {}, xJ = ["0F9Xt^nWc2b|,sd@RrZNC4V`uuen!:vo;L3)2S[U>!WPa:Uo5vQ9J", ",v=|5F7dK2Pie|)xoJ/N{viI*~@X}4n#O)VN1WeW=>R=*", "h];99e|z^~r:zo^c)BwJV7iuHWO.DCROsFclJ7K{(`9kxloH}r`5D<rznh:j*", 'Y?2<BFBJ1?aUm|OdKF;9uU!!DB;t}4|Zf+o0V)"', 'xMkIxN2djt7,bP|zcc9X_eX,c`O=il.@DB%pXFWd_K[ … [truncated]
+       vJ(JJ[gJ[13]] = gJ[1], JJ[-gJ[16]] = [function() {
```

#### 64. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L817` → after: `L817`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR817) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/258.js#L817) · [Before (L817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/258.js#L817)

```diff
-       }], tt[-ot[12]] = ot[18], tt[ot[13]] = []);
+       }], JJ[gJ[2]] = gJ[19], JJ[gJ[14]] = []);
```

#### 65. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L819` → after: `L819`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR819) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/258.js#L819) · [Before (L819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/258.js#L819)

```diff
-         Mt(tt[-ot[12]] = Object, tt[ot[13]][ot[27]]("".__proto__.constructor.name))
+         vJ(JJ[gJ[2]] = Object, JJ[gJ[14]][gJ[27]]("".__proto__.constructor.name))
```

#### 66. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L821-L824` → after: `L821-L824`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR821) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L821-L824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/258.js#L821-L824) · [Before (L821-L824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/258.js#L821-L824)

```diff
-       tt: for (tt[ot[14]] = ot[2]; tt[ot[14]] < tt[ot[15]][ot[11]]; tt[ot[14]]++) try {
-         for (tt[-ot[12]] = tt[ot[15]][tt[ot[14]]](), tt[ot[16]] = ot[2]; tt[ot[16]] < tt[ot[13]][ot[11]]; tt[ot[16]]++)
-           if (typeof tt[-ot[12]][tt[ot[13]][tt[ot[16]]]] === ot[17]) continue tt;
-         return tt[-ot[12]]
+       JJ: for (JJ[gJ[15]] = gJ[1]; JJ[gJ[15]] < JJ[-gJ[16]][gJ[13]]; JJ[gJ[15]]++) try {
+         for (JJ[gJ[2]] = JJ[-gJ[16]][JJ[gJ[15]]](), JJ[gJ[7]] = gJ[1]; JJ[gJ[7]] < JJ[gJ[14]][gJ[13]]; JJ[gJ[7]]++)
+           if (typeof JJ[gJ[2]][JJ[gJ[14]][JJ[gJ[7]]]] === gJ[17]) continue JJ;
+         return JJ[gJ[2]]
```

#### 67. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L826-L828` → after: `L826-L828`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR826) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L826-L828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/258.js#L826-L828) · [Before (L826-L828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/258.js#L826-L828)

```diff
-       return tt[-ot[12]] || this
-     }() || {}, Jt = Ct.TextDecoder, Vt = Ct.Uint8Array, pt = Ct.fC, It = Ct.String || String, Tt = Ct.Array || Array, nt = function(...tt) {
-       return Mt(tt[ot[11]] = ot[2], tt[-ot[28]] = new Tt(ot[69]), tt[ot[0]] = It[ot[24]] || It.fromCharCode, tt[ot[19]] = []),
+       return JJ[gJ[2]] || this
+     }() || {}, iJ = FJ.TextDecoder, hJ = FJ.Uint8Array, SJ = FJ.qh, RJ = FJ.String || String, CJ = FJ.Array || Array, tJ = function(...JJ) {
+       return vJ(JJ[gJ[13]] = gJ[1], JJ[-gJ[28]] = new CJ(gJ[65]), JJ[gJ[2]] = RJ[gJ[24]] || RJ.fromCharCode, JJ[gJ[20]] = []),
```

#### 68. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L830-L848` → after: `L830-L831`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR830) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L830-L831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/258.js#L830-L831) · [Before (L830-L848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/258.js#L830-L848)

```diff
-           for (Mt(jt[ot[11]] = ot[0], jt[ot[21]] = ot[18], jt[ot[20]] = ot[18], jt[ot[14]] = jt[ot[2]][ot[11]], tt[ot[19]][ot[11]] = ot[2]), jt[ot[9]] = ot[2]; jt[ot[9]] < jt[ot[14]];) Mt(jt[ot[20]] = jt[ot[2]][jt[ot[9]]++], jt[ot[20]] <= ot[68] ? jt[ot[21]] = jt[ot[20]] : jt[ot[ … [truncated]
-           return tt[ot[19]].join("")
-         }
-     }()), rt(95) in Rt && function(...tt) {
-       Mt(tt[ot[11]] = ot[2], tt[ot[33]] = function(...jt) {
-         return Mt(jt[ot[11]] = ot[0], jt[ot[0]] = []), (jt[ot[2]] === ot[0] || jt[ot[2]] >= ot[16]) && tt[ot[0]](jt[ot[0]], [], jt[ot[2]], ot[2]), jt[ot[0]]
-       }, tt[ot[0]] = function(...jt) {
-         for (jt[ot[11]] = ot[16], jt[ot[16]] = jt[ot[14]]; jt[ot[16]] < jt[ot[19]]; jt[ot[16]]++) {
-           if (jt[ot[0]].length !== jt[ot[16]]) return;
-           for (jt[ot[7]] = ot[2]; jt[ot[7]] < jt[ot[19]]; jt[ot[7]]++) tt[-ot[31]](jt[ot[0]], [jt[ot[16]], jt[ot[7]]]) && (Mt(jt[ot[0]].push([jt[ot[16]], jt[ot[7]]]), tt[ot[0]](jt[ot[2]], jt[ot[0]], jt[ot[19]], jt[ot[16]] + ot[0])), jt[ot[0]].length === jt[ot[19]] && jt[ot[2]].pu … [truncated]
-         }
-       }, tt[-ot[29]] = function(...tt) {
-         for (Mt(tt[ot[11]] = ot[0], tt[ot[0]] = [], tt[ot[30]] = tt[ot[2]].length), tt[ot[14]] = ot[2]; tt[ot[14]] < tt[ot[30]]; tt[ot[14]]++)
-           for (tt[ot[0]][tt[ot[14]]] = "", tt[ot[15]] = ot[2]; tt[ot[15]] < tt[ot[30]]; tt[ot[15]]++) tt[ot[0]][tt[ot[14]]] += tt[ot[2]][tt[ot[14]]][ot[0]] === tt[ot[15]] ? ot[95] : ot[96];
-         return tt[ot[0]]
-       }, tt[-ot[31]] = function(...tt) {
- ... (3 more removed lines; see GitHub link above)
+           for (vJ(ZJ[gJ[13]] = gJ[2], ZJ[gJ[18]] = gJ[19], ZJ[gJ[21]] = gJ[19], ZJ[gJ[15]] = ZJ[gJ[1]][gJ[13]], JJ[gJ[20]][gJ[13]] = gJ[1]), ZJ[gJ[14]] = gJ[1]; ZJ[gJ[14]] < ZJ[gJ[15]];) vJ(ZJ[gJ[21]] = ZJ[gJ[1]][ZJ[gJ[14]]++], ZJ[gJ[21]] <= gJ[64] ? ZJ[gJ[18]] = ZJ[gJ[21]] : ZJ[ … [truncated]
+           return JJ[gJ[20]].join("")
```

#### 69. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L850-L860` → after: `L833-L841`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR833) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L833-L841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/258.js#L833-L841) · [Before (L850-L860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/258.js#L850-L860)

```diff
-         return ot[78]
-       }, console.log(tt[ot[33]]))
-     }();
-     const zt = qt()[rt(ot[34])](),
-       lt = qt()[rt(ot[34])](),
-       Bt = qt()[rt(ot[34])](),
-       Yt = qt()[rt(ot[34])](),
-       Nt = qt()[rt(ot[34])](),
-       vt = qt()[rt(ot[34])](),
-       Ot = qt()[rt(ot[34])](),
-       St = (...tt) => {
+     }());
+     const IJ = sJ()[pJ(gJ[39])](),
+       wJ = sJ()[pJ(gJ[39])](),
+       LJ = sJ()[pJ(gJ[39])](),
+       AJ = sJ()[pJ(gJ[39])](),
+       bJ = sJ()[pJ(gJ[39])](),
+       EJ = sJ()[pJ(gJ[39])](),
+       HJ = sJ()[pJ(gJ[39])](),
+       aJ = (JJ, ZJ, cJ) => {
```

#### 70. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L862-L865` → after: `L843-L848`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR843) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L843-L848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/258.js#L843-L848) · [Before (L862-L865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/258.js#L862-L865)

```diff
-           return tt[ot[11]] = ot[0], typeof Dt[tt[ot[2]]] === ot[17] ? Dt[tt[ot[2]]] = function(...tt) {
-             for (Mt(tt[ot[11]] = ot[0], tt[ot[0]] = 'o/Ah(^1B=6@7dO|yzQ#%CIXP8u0!g_>TtvwG;<sYSH3ibE5xfcDnmp+N,R4}V&j9"~]l?.L*{)K$[MUk2e`:qJaZrFW', tt[ot[35]] = "" + (tt[ot[2]] || ""), tt[ot[36]] = tt[ot[35]].length, tt[-ot[43]] = [], tt[ot[20]] = ot[2], tt[ot[23]] = ot[2], tt[ot[ … [truncated]
-               if (tt[ot[37]] = tt[ot[0]].indexOf(tt[ot[35]][tt[ot[3]]]), tt[ot[37]] !== -ot[0])
-                 if (tt[ot[25]] < ot[2]) tt[ot[25]] = tt[ot[37]];
+           return JJ[gJ[13]] = gJ[2], typeof PJ[JJ[gJ[1]]] === gJ[17] ? PJ[JJ[gJ[1]]] = function(JJ) {
+             var ZJ, cJ, eJ, sJ, nJ, WJ, PJ;
+             for (vJ(ZJ = "" + (JJ || ""), cJ = ZJ.length, eJ = [], sJ = gJ[1], nJ = gJ[1], WJ = -gJ[2]), PJ = gJ[1]; PJ < cJ; PJ++) {
+               var xJ = 'ZDH}Ax[b;knLc`|a9rRM#FQoVT,l.2Ns4v/zE5dmw:Sf&g(~B]3+qXU06%*OCiP?=huW"jJ$1Yy!G<K{>Ie^p@_7t)8'.indexOf(ZJ[PJ]);
+               if (xJ !== -gJ[2])
+                 if (WJ < gJ[1]) WJ = xJ;
```

#### 71. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L867` → after: `L850`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR850) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/258.js#L850) · [Before (L867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/258.js#L867)

```diff
-                   Mt(tt[ot[25]] += tt[ot[37]] * ot[38], tt[ot[20]] |= tt[ot[25]] << tt[ot[23]], tt[ot[23]] += (tt[ot[25]] & ot[39]) > ot[40] ? ot[41] : ot[42]);
+                   vJ(WJ += xJ * gJ[33], sJ |= WJ << nJ, nJ += (WJ & gJ[36]) > gJ[37] ? gJ[18] : gJ[38]);
```

#### 72. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L869-L885` → after: `L852-L855`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR852) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L852-L855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/258.js#L852-L855) · [Before (L869-L885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/258.js#L869-L885)

```diff
-                     Mt(tt[-ot[43]].push(tt[ot[20]] & ot[10]), tt[ot[20]] >>= ot[3], tt[ot[23]] -= ot[3])
-                   } while (tt[ot[23]] > ot[25]);
-                   tt[ot[25]] = -ot[0]
-                 } return tt[ot[25]] > -ot[0] && tt[-ot[43]].push((tt[ot[20]] | tt[ot[25]] << tt[ot[23]]) & ot[10]), it(tt[-ot[43]])
-           }(Qt[tt[ot[2]]]) : Dt[tt[ot[2]]]
-         }
-         tt[ot[11]] = ot[14], rt(97) in Rt && function(...tt) {
-           Mt(tt[ot[11]] = ot[2], tt[ot[46]] = function(...tt) {
-             for (Mt(tt[ot[11]] = ot[0], tt[ot[0]] = tt[ot[2]].length, tt[ot[45]] = [], tt[-ot[44]] = ot[2], tt[ot[9]] = ot[2], tt[ot[2]].sort(((tt, jt) => tt - jt))), tt[ot[7]] = ot[2]; tt[ot[7]] < tt[ot[0]]; tt[ot[7]]++)
-               if (!(tt[ot[7]] > ot[2] && tt[ot[2]][tt[ot[7]]] === tt[ot[2]][tt[ot[7]] - ot[0]]))
-                 for (Mt(tt[-ot[44]] = tt[ot[7]] + ot[0], tt[ot[9]] = tt[ot[0]] - ot[0]); tt[-ot[44]] < tt[ot[9]];)
-                   if (tt[ot[2]][tt[ot[7]]] + tt[ot[2]][tt[-ot[44]]] + tt[ot[2]][tt[ot[9]]] < ot[2]) tt[-ot[44]]++;
-                   else if (tt[ot[2]][tt[ot[7]]] + tt[ot[2]][tt[-ot[44]]] + tt[ot[2]][tt[ot[9]]] > ot[2]) tt[ot[9]]--;
-             else {
-               for (tt[ot[45]].push([tt[ot[2]][tt[ot[7]]], tt[ot[2]][tt[-ot[44]]], tt[ot[2]][tt[ot[9]]]]); tt[-ot[44]] < tt[ot[9]] && tt[ot[2]][tt[-ot[44]]] === tt[ot[2]][tt[-ot[44]] + ot[0]];) tt[-ot[44]]++;
-               for (; tt[-ot[44]] < tt[ot[9]] && tt[ot[2]][tt[ot[9]]] === tt[ot[2]][tt[ot[9]] - ot[0]];) tt[ot[9]]--;
- ... (1 more removed lines; see GitHub link above)
+                     vJ(eJ.push(sJ & gJ[12]), sJ >>= gJ[11], nJ -= gJ[11])
+                   } while (nJ > gJ[25]);
+                   WJ = -gJ[2]
+                 }
```

#### 73. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L887-L889` → after: `L857-L859`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR857) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L857-L859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/258.js#L857-L859) · [Before (L887-L889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/258.js#L887-L889)

```diff
-             return tt[ot[45]]
-           }, console.log(tt[ot[46]]))
-         }();
+             return WJ > -gJ[2] && eJ.push((sJ | WJ << nJ) & gJ[12]), qJ(eJ)
+           }(xJ[JJ[gJ[1]]]) : PJ[JJ[gJ[1]]]
+         }
```

#### 74. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L891` → after: `L861`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR861) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/258.js#L861) · [Before (L891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/258.js#L891)

```diff
-         return qt()[jt(ot[45]) + jt(99)](bt, tt[ot[19]]), qt()[jt(ot[87])](tt[ot[2]], bt, qt()[jt(101)](bt, tt[ot[0]]))
+         return sJ()[eJ(gJ[87]) + eJ(gJ[94])](nJ, cJ), sJ()[eJ(97)](JJ, nJ, sJ()[eJ(gJ[92])](nJ, ZJ))
```

#### 75. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L899-L902` → after: `L869-L872`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR869) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L869-L872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/258.js#L869-L872) · [Before (L899-L902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/258.js#L899-L902)

```diff
-         return tt[ot[11]] = ot[0], typeof Dt[tt[ot[2]]] === ot[17] ? Dt[tt[ot[2]]] = function(...tt) {
-           for (Mt(tt[ot[11]] = ot[0], tt[ot[0]] = 'yXtDYBUpieKZlOFPWaCdSqsEGQVArMIhjgncfw@mJ:o&L!kH#)3N7*.bR9^<T(+]8{;~"54[>_xv12/?$6}=0%z,`u|', tt[ot[35]] = "" + (tt[ot[2]] || ""), tt[ot[14]] = tt[ot[35]].length, tt[ot[9]] = [], tt[ot[15]] = ot[2], tt[ot[23]] = ot[2], tt[ot[25]] … [truncated]
-             if (tt[ot[48]] = tt[ot[0]].indexOf(tt[ot[35]][tt[ot[47]]]), tt[ot[48]] !== -ot[0])
-               if (tt[ot[25]] < ot[2]) tt[ot[25]] = tt[ot[48]];
+         return JJ[gJ[13]] = gJ[2], typeof PJ[JJ[gJ[1]]] === gJ[17] ? PJ[JJ[gJ[1]]] = function(...JJ) {
+           for (vJ(JJ[gJ[13]] = gJ[2], JJ[gJ[41]] = '2TGMAFLOn~}|wadqx?Hv/+eVs<B^3mu>:EJf")=KShZNCYU6r[p*]#_(915i8t,Xo;l&D`40I{!ygQ$@j%7ckPRb.Wz', JJ[gJ[40]] = "" + (JJ[gJ[1]] || ""), JJ[-gJ[25]] = JJ[gJ[40]].length, JJ[-gJ[45]] = [], JJ[gJ[44]] = gJ[1], JJ[gJ[23]] = gJ[1], JJ[gJ[ … [truncated]
+             if (JJ[-gJ[42]] = JJ[gJ[41]].indexOf(JJ[gJ[40]][JJ[gJ[11]]]), JJ[-gJ[42]] !== -gJ[2])
+               if (JJ[gJ[43]] < gJ[1]) JJ[gJ[43]] = JJ[-gJ[42]];
```

#### 76. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L904` → after: `L874`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR874) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/258.js#L874) · [Before (L904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/258.js#L904)

```diff
-                 Mt(tt[ot[25]] += tt[ot[48]] * ot[38], tt[ot[15]] |= tt[ot[25]] << tt[ot[23]], tt[ot[23]] += (tt[ot[25]] & ot[39]) > ot[40] ? ot[41] : ot[42]);
+                 vJ(JJ[gJ[43]] += JJ[-gJ[42]] * gJ[33], JJ[gJ[44]] |= JJ[gJ[43]] << JJ[gJ[23]], JJ[gJ[23]] += (JJ[gJ[43]] & gJ[36]) > gJ[37] ? gJ[18] : gJ[38]);
```

#### 77. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L906` → after: `L876`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR876) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/258.js#L876) · [Before (L906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/258.js#L906)

```diff
-                   Mt(tt[ot[9]].push(tt[ot[15]] & ot[10]), tt[ot[15]] >>= ot[3], tt[ot[23]] -= ot[3])
+                   vJ(JJ[-gJ[45]].push(JJ[gJ[44]] & gJ[12]), JJ[gJ[44]] >>= gJ[11], JJ[gJ[23]] -= gJ[11])
```

#### 78. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L908-L910` → after: `L878-L880`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR878) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L878-L880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/258.js#L878-L880) · [Before (L908-L910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/258.js#L908-L910)

```diff
-                 tt[ot[25]] = -ot[0]
-               } return tt[ot[25]] > -ot[0] && tt[ot[9]].push((tt[ot[15]] | tt[ot[25]] << tt[ot[23]]) & ot[10]), it(tt[ot[9]])
-         }(Qt[tt[ot[2]]]) : Dt[tt[ot[2]]]
+                 JJ[gJ[43]] = -gJ[2]
+               } return JJ[gJ[43]] > -gJ[2] && JJ[-gJ[45]].push((JJ[gJ[44]] | JJ[gJ[43]] << JJ[gJ[23]]) & gJ[12]), qJ(JJ[-gJ[45]])
+         }(xJ[JJ[gJ[1]]]) : PJ[JJ[gJ[1]]]
```

#### 79. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L912-L931` → after: `L882-L895`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR882) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L882-L895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/258.js#L882-L895) · [Before (L912-L931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/258.js#L912-L931)

```diff
-       tt[ot[11]] = ot[3], jt(102) in Rt && function(...tt) {
-         Mt(tt[ot[11]] = ot[2], tt[ot[21]] = function(...tt) {
-           for (Mt(tt[ot[11]] = ot[0], tt[ot[0]] = ot[2], tt[-ot[50]] = {}, tt[ot[51]] = ot[2], tt[ot[16]] = ot[2], tt[ot[7]] = ot[2], tt[ot[49]] = tt[ot[2]].length), tt[ot[25]] = ot[2]; tt[ot[25]] < tt[ot[49]]; tt[ot[25]]++) {
-             for (Mt(tt[-ot[50]] = {}, tt[ot[51]] = ot[2], tt[ot[16]] = ot[0]), tt[ot[52]] = tt[ot[25]] + ot[0]; tt[ot[52]] < tt[ot[49]]; tt[ot[52]]++) tt[ot[2]][tt[ot[25]]].x !== tt[ot[2]][tt[ot[52]]].x || tt[ot[2]][tt[ot[25]]].y !== tt[ot[2]][tt[ot[52]]].y ? (tt[ot[2]][tt[ot[25] … [truncated]
-             Mt(tt[ot[51]] += tt[ot[16]], tt[ot[0]] = Math.max(tt[ot[0]], tt[ot[51]]))
-           }
-           return tt[ot[0]]
-         }, console.log(tt[ot[21]]))
-       }();
-       const bt = tt[ot[2]][jt(ot[53])][jt(104) + jt(105) + jt(106)](tt[ot[0]]);
-       tt[ot[21]] = tt[ot[2]][jt(ot[53])][jt(ot[65]) + jt(ot[8]) + jt(ot[66]) + jt(ot[67])](bt);
-       const dt = tt[ot[21]] === ot[57] ? tt[ot[2]][jt(ot[53])][jt(ot[58]) + jt(ot[59]) + jt(ot[60]) + jt(ot[61])](tt[ot[0]], jt(ot[54]) + jt(ot[55]) + jt(ot[56]) + ot[15]) : tt[ot[21]][jt(ot[54]) + jt(ot[55]) + jt(ot[56]) + ot[15]],
-         Wt = tt[ot[21]] === ot[57] ? tt[ot[2]][jt(ot[53])][jt(ot[58]) + jt(ot[59]) + jt(ot[60]) + jt(ot[61])](tt[ot[0]], jt(ot[62]) + jt(ot[63]) + jt(ot[64])) : tt[ot[21]][jt(ot[62]) + jt(ot[63]) + jt(ot[64])];
-       Mt(qt()[jt(121)](zt, ot[2], ot[2], tt[ot[7]]), qt().wT(zt, zt, qt()[jt(122)], tt[ot[14]].heading), qt()[jt(123)](Ot, tt[ot[16]].Vn), Ot[ot[0]] = ot[2]);
-       const Ct = tt[ot[19]][jt(124) + jt(125)]();
-       if (Mt(tt[ot[21]] = tt[ot[2]][jt(ot[53])][jt(ot[65]) + jt(ot[8]) + jt(ot[66]) + jt(ot[67])](bt), tt[ot[37]] = tt[ot[21]] === ot[57] ? tt[ot[2]][jt(ot[53])][jt(126) + jt(ot[68]) + jt(ot[69])](tt[ot[0]], jt(ot[70]) + jt(ot[71])) : tt[ot[21]][jt(ot[70]) + jt(ot[71])]), !Ct &&  … [truncated]
- ... (4 more removed lines; see GitHub link above)
+       JJ[gJ[13]] = gJ[11];
+       const cJ = JJ[gJ[1]][ZJ(gJ[46])][ZJ(gJ[106]) + ZJ(101) + ZJ(gJ[75])](JJ[gJ[2]]);
+       JJ[-gJ[47]] = JJ[gJ[1]][ZJ(gJ[46])][ZJ(gJ[55]) + ZJ(gJ[56]) + ZJ(gJ[57]) + ZJ(gJ[58])](cJ);
+       const eJ = JJ[-gJ[47]] === gJ[51] ? JJ[gJ[1]][ZJ(gJ[46])][ZJ(gJ[5]) + ZJ(108) + ZJ(gJ[41])](JJ[gJ[2]], ZJ(gJ[48]) + ZJ(gJ[49]) + ZJ(gJ[50]) + gJ[14]) : JJ[-gJ[47]][ZJ(gJ[48]) + ZJ(gJ[49]) + ZJ(gJ[50]) + gJ[14]],
+         WJ = JJ[-gJ[47]] === gJ[51] ? JJ[gJ[1]][ZJ(gJ[46])][ZJ(gJ[47]) + ZJ(gJ[59]) + ZJ(gJ[60]) + ZJ(gJ[61])](JJ[gJ[2]], ZJ(gJ[52]) + ZJ(gJ[53]) + ZJ(gJ[54])) : JJ[-gJ[47]][ZJ(gJ[52]) + ZJ(gJ[53]) + ZJ(gJ[54])];
+       vJ(sJ()[ZJ(gJ[99])](IJ, gJ[1], gJ[1], JJ[gJ[68]]), sJ().Hg(IJ, IJ, sJ()[ZJ(121)], JJ[gJ[15]].heading), sJ()[ZJ(122)](HJ, JJ[gJ[71]].Kg), HJ[gJ[2]] = gJ[1]);
+       const FJ = JJ[gJ[70]][ZJ(123) + ZJ(124)]();
+       if (vJ(JJ[-gJ[47]] = JJ[gJ[1]][ZJ(gJ[46])][ZJ(gJ[55]) + ZJ(gJ[56]) + ZJ(gJ[57]) + ZJ(gJ[58])](cJ), JJ[gJ[6]] = JJ[-gJ[47]] === gJ[51] ? JJ[gJ[1]][ZJ(gJ[46])][ZJ(gJ[47]) + ZJ(gJ[59]) + ZJ(gJ[60]) + ZJ(gJ[61])](JJ[gJ[2]], ZJ(gJ[62]) + ZJ(gJ[63])) : JJ[-gJ[47]][ZJ(gJ[62]) + ZJ … [truncated]
+         function CJ(JJ) {
+           var ZJ, cJ, eJ, sJ, nJ, WJ, PJ;
+           for (vJ(ZJ = "" + (JJ || ""), cJ = ZJ.length, eJ = [], sJ = gJ[1], nJ = gJ[1], WJ = -gJ[2]), PJ = gJ[1]; PJ < cJ; PJ++) {
+             var xJ = ',^!]5udD0iPvS{1yA/#fT=9I(s?28eahOMw~q`CjUR@J7K|"3*z;}+rF4E[Zm<Wk>Bl)xXc_6%NGHVQn&:p.gLY$bto'.indexOf(ZJ[PJ]);
+             if (xJ !== -gJ[2])
+               if (WJ < gJ[1]) WJ = xJ;
```

#### 80. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L933` → after: `L897`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR897) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/258.js#L897) · [Before (L933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/258.js#L933)

```diff
-                 Mt(tt[ot[25]] += tt[ot[37]] * ot[38], tt[ot[15]] |= tt[ot[25]] << tt[ot[75]], tt[ot[75]] += (tt[ot[25]] & ot[39]) > ot[40] ? ot[41] : ot[42]);
+                 vJ(WJ += xJ * gJ[33], sJ |= WJ << nJ, nJ += (WJ & gJ[36]) > gJ[37] ? gJ[18] : gJ[38]);
```

#### 81. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L935-L942` → after: `L899-L904`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR899) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L899-L904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/258.js#L899-L904) · [Before (L935-L942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/258.js#L935-L942)

```diff
-                   Mt(tt[ot[76]].push(tt[ot[15]] & ot[10]), tt[ot[15]] >>= ot[3], tt[ot[75]] -= ot[3])
-                 } while (tt[ot[75]] > ot[25]);
-                 tt[ot[25]] = -ot[0]
-               } return tt[ot[25]] > -ot[0] && tt[ot[76]].push((tt[ot[15]] | tt[ot[25]] << tt[ot[75]]) & ot[10]), it(tt[ot[76]])
-         }
- 
-         function nt(...tt) {
-           return tt[ot[11]] = ot[0], typeof Dt[tt[ot[2]]] === ot[17] ? Dt[tt[ot[2]]] = Tt(Qt[tt[ot[2]]]) : Dt[tt[ot[2]]]
+                   vJ(eJ.push(sJ & gJ[12]), sJ >>= gJ[11], nJ -= gJ[11])
+                 } while (nJ > gJ[25]);
+                 WJ = -gJ[2]
+               }
+           }
+           return WJ > -gJ[2] && eJ.push((sJ | WJ << nJ) & gJ[12]), qJ(eJ)
```

#### 82. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L946-L957` → after: `L908`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR908) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/258.js#L908) · [Before (L946-L957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/258.js#L946-L957)

```diff
-           Mt(tt[ot[11]] = ot[2], tt[-ot[80]] = function(...jt) {
-             return jt[ot[11]] = ot[19], tt[-ot[77]]({}, jt[ot[2]], jt[ot[0]])
-           }, tt[-ot[77]] = function(...jt) {
-             if (Mt(jt[ot[11]] = ot[14], jt[ot[21]] = {}), jt[ot[2]][jt[ot[0]] + jt[ot[19]]] !== ot[18]) return jt[ot[2]][jt[ot[0]] + jt[ot[19]]];
-             if (jt[ot[0]] === jt[ot[19]]) return ot[78];
-             for (jt[ot[79]] = ot[2]; jt[ot[79]] < jt[ot[0]].length; jt[ot[79]]++) jt[ot[21]][jt[ot[0]][jt[ot[79]]]] === ot[18] && (jt[ot[21]][jt[ot[0]][jt[ot[79]]]] = ot[2]), jt[ot[21]][jt[ot[19]][jt[ot[79]]]] === ot[18] && (jt[ot[21]][jt[ot[19]][jt[ot[79]]]] = ot[2]), Mt(jt[ot[2 … [truncated]
-             for (jt[ot[51]] in jt[ot[21]])
-               if (jt[ot[21]][jt[ot[51]]] !== ot[2]) return jt[ot[2]][jt[ot[0]] + jt[ot[19]]] = ot[32], ot[32];
-             for (jt[ot[9]] = ot[0]; jt[ot[9]] < jt[ot[0]].length; jt[ot[9]]++)
-               if (tt[-ot[77]](jt[ot[2]], jt[ot[0]].substr(ot[2], jt[ot[9]]), jt[ot[19]].substr(ot[2], jt[ot[9]])) && tt[-ot[77]](jt[ot[2]], jt[ot[0]].substr(jt[ot[9]]), jt[ot[19]].substr(jt[ot[9]])) || tt[-ot[77]](jt[ot[2]], jt[ot[0]].substr(ot[2], jt[ot[9]]), jt[ot[19]].substr(j … [truncated]
-             return jt[ot[2]][jt[ot[0]] + jt[ot[19]]] = ot[32], ot[32]
-           }, console.log(tt[-ot[80]]))
+           return JJ[gJ[13]] = gJ[2], typeof PJ[JJ[gJ[1]]] === gJ[17] ? PJ[JJ[gJ[1]]] = CJ(xJ[JJ[gJ[1]]]) : PJ[JJ[gJ[1]]]
```

#### 83. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L959-L967` → after: `L910-L920`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR910) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L910-L920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/258.js#L910-L920) · [Before (L959-L967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/258.js#L959-L967)

```diff
-         nt(ot[28]) in Rt && rt(), Mt(St(lt, zt, Ot), St(Bt, Ot, zt), qt()[nt(135)](Yt, Ot, Bt));
-         const vt = qt()[nt(136)](Ot),
-           Ht = qt()[nt(137)](zt, Ot) / tt[ot[7]] / vt,
-           ct = Math[nt(ot[88])](Ht, ot[2]) + ot[0];
-         if (tt[ot[7]] * tt[ot[7]] < qt()[ot[81]](Bt)) {
-           function st(...tt) {
-             for (Mt(tt[ot[11]] = ot[0], tt[-ot[83]] = 'C*JUdokqneTPMLIXmVlRsKj)u$>F,:+@&5Sv]H7YyhbQ<2/;~"30|(}49[8{6D1_ag.#BA=E`NW?wGpOxzZfrit!%c^', tt[ot[26]] = "" + (tt[ot[2]] || ""), tt[ot[82]] = tt[ot[26]].length, tt[ot[23]] = [], tt[ot[85]] = ot[2], tt[ot[49]] = ot[2], tt[ot … [truncated]
-               if (tt[ot[84]] = tt[-ot[83]].indexOf(tt[ot[26]][tt[ot[60]]]), tt[ot[84]] !== -ot[0])
-                 if (tt[ot[25]] < ot[2]) tt[ot[25]] = tt[ot[84]];
+         vJ(aJ(wJ, IJ, HJ), aJ(LJ, HJ, IJ), sJ()[tJ(131)](AJ, HJ, LJ));
+         const pJ = sJ()[tJ(gJ[32])](HJ),
+           EJ = sJ()[tJ(133)](IJ, HJ) / JJ[gJ[68]] / pJ,
+           zJ = Math[tJ(gJ[104])](EJ, gJ[1]) + gJ[2];
+         if (JJ[gJ[68]] * JJ[gJ[68]] < sJ()[gJ[69]](LJ)) {
+           function QJ(JJ) {
+             var ZJ, cJ, eJ, sJ, nJ, WJ, PJ;
+             for (vJ(ZJ = "" + (JJ || ""), cJ = ZJ.length, eJ = [], sJ = gJ[1], nJ = gJ[1], WJ = -gJ[2]), PJ = gJ[1]; PJ < cJ; PJ++) {
+               var xJ = '6NCdSIKhbWlv]`qG<&@#Qg.;}k>!efyzax?9c^O+X{:uTtH$nZ%oLRw[Ej_"YB20*msFAV1=r~3i)7JDP4,/5M8U|(p'.indexOf(ZJ[PJ]);
+               if (xJ !== -gJ[2])
+                 if (WJ < gJ[1]) WJ = xJ;
```

#### 84. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L969` → after: `L922`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR922) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/258.js#L922) · [Before (L969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/258.js#L969)

```diff
-                   Mt(tt[ot[25]] += tt[ot[84]] * ot[38], tt[ot[85]] |= tt[ot[25]] << tt[ot[49]], tt[ot[49]] += (tt[ot[25]] & ot[39]) > ot[40] ? ot[41] : ot[42]);
+                   vJ(WJ += xJ * gJ[33], sJ |= WJ << nJ, nJ += (WJ & gJ[36]) > gJ[37] ? gJ[18] : gJ[38]);
```

#### 85. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L971-L974` → after: `L924-L929`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR924) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L924-L929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/258.js#L924-L929) · [Before (L971-L974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/258.js#L971-L974)

```diff
-                     Mt(tt[ot[23]].push(tt[ot[85]] & ot[10]), tt[ot[85]] >>= ot[3], tt[ot[49]] -= ot[3])
-                   } while (tt[ot[49]] > ot[25]);
-                   tt[ot[25]] = -ot[0]
-                 } return tt[ot[25]] > -ot[0] && tt[ot[23]].push((tt[ot[85]] | tt[ot[25]] << tt[ot[49]]) & ot[10]), it(tt[ot[23]])
+                     vJ(eJ.push(sJ & gJ[12]), sJ >>= gJ[11], nJ -= gJ[11])
+                   } while (nJ > gJ[25]);
+                   WJ = -gJ[2]
+                 }
+             }
+             return WJ > -gJ[2] && eJ.push((sJ | WJ << nJ) & gJ[12]), qJ(eJ)
```

#### 86. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L978` → after: `L933`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR933) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/258.js#L933) · [Before (L978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/258.js#L978)

```diff
-             return tt[ot[11]] = ot[0], typeof Dt[tt[ot[2]]] === ot[17] ? Dt[tt[ot[2]]] = st(Qt[tt[ot[2]]]) : Dt[tt[ot[2]]]
+             return JJ[gJ[13]] = gJ[2], typeof PJ[JJ[gJ[1]]] === gJ[17] ? PJ[JJ[gJ[1]]] = QJ(xJ[JJ[gJ[1]]]) : PJ[JJ[gJ[1]]]
```

#### 87. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L982-L991` → after: `L937-L943`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR937) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L937-L943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/258.js#L937-L943) · [Before (L982-L991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/258.js#L982-L991)

```diff
-             tt[ot[11]] = ot[2];
-             const jt = require("big-integer");
-             Mt(tt[ot[21]] = class {
-               static randomPrime(...tt) {
-                 tt[ot[11]] = ot[0];
-                 const bt = jt.one.shiftLeft(tt[ot[2]] - ot[0]),
-                   dt = jt.one.shiftLeft(tt[ot[2]]).prev();
-                 for (; ot[78];) {
-                   let tt = jt.randBetween(bt, dt);
-                   if (tt.isProbablePrime(ot[106])) return tt
+             JJ[gJ[13]] = gJ[1],
+               function(JJ) {
+                 var ZJ, cJ, eJ, sJ;
+ 
+                 function nJ(...JJ) {
+                   for (vJ(JJ[gJ[13]] = gJ[2], JJ[-gJ[76]] = [], JJ[gJ[21]] = gJ[1], JJ[gJ[4]] = JJ[gJ[1]].length, JJ[-gJ[75]] = gJ[19], JJ[gJ[14]] = gJ[19]); JJ[gJ[21]] < JJ[gJ[4]];) vJ(JJ[-gJ[75]] = JJ[gJ[1]].charCodeAt(JJ[gJ[21]]++), JJ[-gJ[75]] >= gJ[79] && JJ[-gJ[75]] <= 5631 … [truncated]
+                   return JJ[-gJ[76]]
```

#### 88. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L993-L1005` → after: `L945-L965`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR945) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L945-L965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/258.js#L945-L965) · [Before (L993-L1005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/258.js#L993-L1005)

```diff
-               }
-               static generate(...tt) {
-                 tt[ot[11]] = ot[0];
-                 const bt = jt(ot[107]);
-                 let dt, qt;
-                 tt[-ot[86]] = ot[18];
-                 do {
-                   Mt(dt = this.randomPrime(tt[ot[2]] / ot[19]), qt = this.randomPrime(tt[ot[2]] / ot[19]), tt[-ot[86]] = jt.lcm(dt.prev(), qt.prev()))
-                 } while (jt.gcd(bt, tt[-ot[86]]).notEquals(ot[0]) || dt.minus(qt).abs().shiftRight(tt[ot[2]] / ot[19] - ot[87]).isZero());
-                 return {
-                   e: bt,
-                   n: dt.multiply(qt),
-                   d: bt.modInv(tt[-ot[86]])
+ 
+                 function WJ(JJ) {
+                   if (JJ >= gJ[79] && JJ <= 57343) {
+                     function ZJ(...JJ) {
+                       for (vJ(JJ[gJ[13]] = gJ[2], JJ[gJ[28]] = 'M$GfSiCrjslh>nuOKQ;P*}e{E)pBN=?bvUc&z:kR+H@3w(|#A8Y,[1]_xX<mIJ9%yq4t~L!/V"^2`WDgF5Tda.70oZ6', JJ[gJ[21]] = "" + (JJ[gJ[1]] || ""), JJ[gJ[4]] = JJ[gJ[21]].length, JJ[gJ[71]] = [], JJ[gJ[68]] = gJ[1], JJ[gJ[82]] = gJ[1 … [truncated]
+                         if (JJ[gJ[81]] = JJ[gJ[28]].indexOf(JJ[gJ[21]][JJ[gJ[11]]]), JJ[gJ[81]] !== -gJ[2])
+                           if (JJ[gJ[25]] < gJ[1]) JJ[gJ[25]] = JJ[gJ[81]];
+                           else {
+                             vJ(JJ[gJ[25]] += JJ[gJ[81]] * gJ[33], JJ[gJ[68]] |= JJ[gJ[25]] << JJ[gJ[82]], JJ[gJ[82]] += (JJ[gJ[25]] & gJ[36]) > gJ[37] ? gJ[18] : gJ[38]);
+                             do {
+                               vJ(JJ[gJ[71]].push(JJ[gJ[68]] & gJ[12]), JJ[gJ[68]] >>= gJ[11], JJ[gJ[82]] -= gJ[11])
+                             } while (JJ[gJ[82]] > gJ[25]);
+                             JJ[gJ[25]] = -gJ[2]
+                           } return JJ[gJ[25]] > -gJ[2] && JJ[gJ[71]].push((JJ[gJ[68]] | JJ[gJ[25]] << JJ[gJ[82]]) & gJ[12]), qJ(JJ[gJ[71]])
+                     }
+ 
+ ... (5 more added lines; see GitHub link above)
```

#### 89. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L1007-L1025` → after: `L967-L969`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR967) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L967-L969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/258.js#L967-L969) · [Before (L1007-L1025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/258.js#L1007-L1025)

```diff
-               }
-               static encrypt(...tt) {
-                 return tt[ot[11]] = ot[14], jt(tt[ot[2]]).modPow(tt[ot[19]], tt[ot[0]])
-               }
-               static decrypt(...tt) {
-                 return tt[ot[11]] = ot[14], jt(tt[ot[2]]).modPow(tt[ot[0]], tt[ot[19]])
-               }
-               static encode(...tt) {
-                 tt[ot[11]] = ot[0];
-                 const bt = tt[ot[2]].split("").map((tt => tt.charCodeAt())).join("");
-                 return jt(bt)
-               }
-               static decode(...tt) {
-                 tt[ot[11]] = ot[0];
-                 const jt = tt[ot[2]].toString();
-                 tt[ot[0]] = "";
- ... (3 more removed lines; see GitHub link above)
+ 
+                 function FJ(...JJ) {
+                   return JJ[gJ[13]] = gJ[70], ZJ(JJ[gJ[1]] >> JJ[gJ[2]] & gJ[22] | gJ[65])
```

#### 90. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L1050-L1052` → after: `L972-L975`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR972) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L972-L975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/258.js#L972-L975) · [Before (L1050-L1052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/258.js#L1050-L1052)

```diff
-         function Gt(...tt) {
-           return tt[ot[11]] = ot[0], typeof Dt[tt[ot[2]]] === ot[17] ? Dt[tt[ot[2]]] = Ut(Qt[tt[ot[2]]]) : Dt[tt[ot[2]]]
-         }
+                 function iJ(JJ) {
+                   var cJ;
+                   return (4294967168 & JJ) == gJ[1] ? ZJ(JJ) : (cJ = "", (4294965248 & JJ) == gJ[1] ? cJ = ZJ(JJ >> gJ[23] & gJ[83] | gJ[91]) : (4294901760 & JJ) == gJ[1] ? vJ(WJ(JJ), cJ = ZJ(JJ >> gJ[26] & gJ[84] | gJ[97]), cJ += FJ(JJ, gJ[23])) : (4292870144 & JJ) == gJ[1] && v … [truncated]
+                 }
```

#### 91. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L1054-L1072` → after: `L977-L1086`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR977) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L977-L1086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/258.js#L977-L1086) · [Before (L1054-L1072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/258.js#L1054-L1072)

```diff
-         function xt(...tt) {
-           Mt(tt[ot[11]] = ot[2], tt[-ot[97]] = function(...jt) {
-             return Mt(jt[ot[11]] = ot[0], jt[ot[21]] = []), (jt[ot[2]] === ot[0] || jt[ot[2]] >= ot[16]) && tt[ot[0]](jt[ot[21]], [], jt[ot[2]], ot[2]), jt[ot[21]]
-           }, tt[ot[0]] = function(...jt) {
-             for (jt[ot[11]] = ot[16], jt[ot[16]] = jt[ot[14]]; jt[ot[16]] < jt[ot[19]]; jt[ot[16]]++) {
-               if (jt[ot[0]].length !== jt[ot[16]]) return;
-               for (jt[ot[35]] = ot[2]; jt[ot[35]] < jt[ot[19]]; jt[ot[35]]++) tt[ot[19]](jt[ot[0]], [jt[ot[16]], jt[ot[35]]]) && (Mt(jt[ot[0]].push([jt[ot[16]], jt[ot[35]]]), tt[ot[0]](jt[ot[2]], jt[ot[0]], jt[ot[19]], jt[ot[16]] + ot[0])), jt[ot[0]].length === jt[ot[19]] && jt[o … [truncated]
-             }
-           }, tt[ot[14]] = function(...tt) {
-             for (Mt(tt[ot[11]] = ot[0], tt[ot[0]] = [], tt[-ot[93]] = tt[ot[2]].length), tt[ot[14]] = ot[2]; tt[ot[14]] < tt[-ot[93]]; tt[ot[14]]++)
-               for (tt[ot[0]][tt[ot[14]]] = "", tt[-ot[94]] = ot[2]; tt[-ot[94]] < tt[-ot[93]]; tt[-ot[94]]++) tt[ot[0]][tt[ot[14]]] += tt[ot[2]][tt[ot[14]]][ot[0]] === tt[-ot[94]] ? ot[95] : ot[96];
-             return tt[ot[0]]
-           }, tt[ot[19]] = function(...tt) {
-             for (Mt(tt[ot[11]] = ot[19], tt[ot[19]] = tt[ot[2]].length), tt[ot[56]] = ot[2]; tt[ot[56]] < tt[ot[19]]; tt[ot[56]]++) {
-               if (tt[ot[2]][tt[ot[56]]][ot[2]] === tt[ot[0]][ot[2]] || tt[ot[2]][tt[ot[56]]][ot[0]] === tt[ot[0]][ot[0]]) return ot[32];
-               if (Math.abs((tt[ot[2]][tt[ot[56]]][ot[2]] - tt[ot[0]][ot[2]]) / (tt[ot[2]][tt[ot[56]]][ot[0]] - tt[ot[0]][ot[0]])) === ot[0]) return ot[32]
- ... (3 more removed lines; see GitHub link above)
+                 function hJ(...JJ) {
+                   if (JJ[gJ[13]] = gJ[1], sJ >= eJ) throw Error(VJ(gJ[95]));
+                   if (vJ(JJ[-gJ[90]] = cJ[sJ] & gJ[12], sJ++), (JJ[-gJ[90]] & gJ[91]) == gJ[65]) return JJ[-gJ[90]] & gJ[22];
+                   throw Error(function(...JJ) {
+                     return JJ[gJ[13]] = gJ[2], typeof PJ[JJ[gJ[1]]] === gJ[17] ? PJ[JJ[gJ[1]]] = function(...JJ) {
+                       for (vJ(JJ[gJ[13]] = gJ[2], JJ[-gJ[63]] = '%WbIonOcHrTgkSAe6tK.uV[9450<xzQ>,@+*hm}"v/p]B=|wLC`7J2qif1Z?~3N_jy;:$D)U&{P!^Ma#dX(GE8RFlsY', JJ[-gJ[87]] = "" + (JJ[gJ[1]] || ""), JJ[gJ[4]] = JJ[-gJ[87]].length, JJ[gJ[71]] = [], JJ[gJ[14]] = gJ[1], JJ[gJ[89]] = g … [truncated]
+                         if (JJ[gJ[88]] = JJ[-gJ[63]].indexOf(JJ[-gJ[87]][JJ[gJ[11]]]), JJ[gJ[88]] !== -gJ[2])
+                           if (JJ[gJ[25]] < gJ[1]) JJ[gJ[25]] = JJ[gJ[88]];
+                           else {
+                             vJ(JJ[gJ[25]] += JJ[gJ[88]] * gJ[33], JJ[gJ[14]] |= JJ[gJ[25]] << JJ[gJ[89]], JJ[gJ[89]] += (JJ[gJ[25]] & gJ[36]) > gJ[37] ? gJ[18] : gJ[38]);
+                             do {
+                               vJ(JJ[gJ[71]].push(JJ[gJ[14]] & gJ[12]), JJ[gJ[14]] >>= gJ[11], JJ[gJ[89]] -= gJ[11])
+                             } while (JJ[gJ[89]] > gJ[25]);
+                             JJ[gJ[25]] = -gJ[2]
+                           } return JJ[gJ[25]] > -gJ[2] && JJ[gJ[71]].push((JJ[gJ[14]] | JJ[gJ[25]] << JJ[gJ[89]]) & gJ[12]), qJ(JJ[gJ[71]])
+                     }(xJ[JJ[gJ[1]]]) : PJ[JJ[gJ[1]]]
+ ... (94 more added lines; see GitHub link above)
```

#### 92. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L1074` → after: `L1088`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR1088) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L1088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/258.js#L1088) · [Before (L1074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/258.js#L1074)

```diff
-         Gt(145) in Rt && xt(), tt[-ot[98]] *= tt[ot[37]]
+         vJ(JJ[gJ[6]] = (0, nJ.w)(JJ[gJ[6]], 1, Math[tJ(gJ[104])](gJ[2], Math[tJ(152)](gJ[1], -EJ, gJ[2] - pJ / JJ[gJ[68]]))), sJ()[tJ(153)](IJ, IJ, AJ))
```

#### 93. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L1076-L1084` → after: `L1090-L1102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR1090) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L1090-L1102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/258.js#L1090-L1102) · [Before (L1076-L1084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/258.js#L1076-L1084)

```diff
-       const Vt = tt[ot[23]][jt(ot[77]) + jt(147) + jt(ot[113])],
-         pt = Vt ? Math[jt(149)](Vt, tt[-ot[98]]) : tt[-ot[98]];
-       qt()[jt(150) + jt(ot[103])](Jt, Jt);
-       const It = tt[ot[25]] !== ot[57] && tt[ot[25]] !== void ot[2] ? tt[ot[25]] : tt[ot[23]][jt(152) + jt(153) + jt(154) + jt(155)];
-       if (pt > ot[2]) {
-         function ht(...tt) {
-           for (Mt(tt[ot[11]] = ot[0], tt[ot[99]] = 'HuPOSRrKegEGoMVsDin^@zF/L1!aj8C$TIpvWf=tYJ}w_(5kZqxmy?hdUN)`bX0Q"63:;.9{<4[2,&|7B]*l%+c#>A~', tt[ot[19]] = "" + (tt[ot[2]] || ""), tt[ot[14]] = tt[ot[19]].length, tt[ot[100]] = [], tt[ot[7]] = ot[2], tt[ot[23]] = ot[2], tt[ot[25 … [truncated]
-             if (tt[ot[84]] = tt[ot[99]].indexOf(tt[ot[19]][tt[ot[3]]]), tt[ot[84]] !== -ot[0])
-               if (tt[ot[25]] < ot[2]) tt[ot[25]] = tt[ot[84]];
+       const iJ = bJ;
+       vJ(sJ()[ZJ(154)](iJ, IJ, HJ), iJ[gJ[2]] = gJ[1], JJ[gJ[4]] = sJ()[ZJ(155)](iJ)), FJ || (JJ[gJ[4]] *= JJ[gJ[6]]);
+       const hJ = JJ[gJ[23]][ZJ(gJ[76]) + ZJ(157) + ZJ(158)],
+         SJ = hJ ? Math[ZJ(159)](hJ, JJ[gJ[4]]) : JJ[gJ[4]];
+       sJ()[ZJ(160) + ZJ(161)](iJ, iJ);
+       const RJ = JJ[gJ[25]] !== gJ[51] && void 0 !== JJ[gJ[25]] ? JJ[gJ[25]] : JJ[gJ[23]][ZJ(162) + ZJ(163) + ZJ(164) + ZJ(gJ[105])];
+       if (SJ > gJ[1]) {
+         function kJ(JJ) {
+           var ZJ, cJ, eJ, sJ, nJ, WJ, PJ;
+           for (vJ(ZJ = "" + (JJ || ""), cJ = ZJ.length, eJ = [], sJ = gJ[1], nJ = gJ[1], WJ = -gJ[2]), PJ = gJ[1]; PJ < cJ; PJ++) {
+             var xJ = 'Cu%`:vw=#xKh<;>/F.]y)znObI@j+BDd~c[kVY0!&12*,^3Ams4PtN6QLZS|E{i9THagJ}_X8GWpqUlM57$Ro(r?fe"'.indexOf(ZJ[PJ]);
+             if (xJ !== -gJ[2])
+               if (WJ < gJ[1]) WJ = xJ;
```

#### 94. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L1086` → after: `L1104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR1104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L1104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/258.js#L1104) · [Before (L1086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/258.js#L1086)

```diff
-                 Mt(tt[ot[25]] += tt[ot[84]] * ot[38], tt[ot[7]] |= tt[ot[25]] << tt[ot[23]], tt[ot[23]] += (tt[ot[25]] & ot[39]) > ot[40] ? ot[41] : ot[42]);
+                 vJ(WJ += xJ * gJ[33], sJ |= WJ << nJ, nJ += (WJ & gJ[36]) > gJ[37] ? gJ[18] : gJ[38]);
```

#### 95. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L1088-L1095` → after: `L1106-L1111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR1106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L1106-L1111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/258.js#L1106-L1111) · [Before (L1088-L1095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/258.js#L1088-L1095)

```diff
-                   Mt(tt[ot[100]].push(tt[ot[7]] & ot[10]), tt[ot[7]] >>= ot[3], tt[ot[23]] -= ot[3])
-                 } while (tt[ot[23]] > ot[25]);
-                 tt[ot[25]] = -ot[0]
-               } return tt[ot[25]] > -ot[0] && tt[ot[100]].push((tt[ot[7]] | tt[ot[25]] << tt[ot[23]]) & ot[10]), it(tt[ot[100]])
-         }
- 
-         function Zt(...tt) {
-           return tt[ot[11]] = ot[0], typeof Dt[tt[ot[2]]] === ot[17] ? Dt[tt[ot[2]]] = ht(Qt[tt[ot[2]]]) : Dt[tt[ot[2]]]
+                   vJ(eJ.push(sJ & gJ[12]), sJ >>= gJ[11], nJ -= gJ[11])
+                 } while (nJ > gJ[25]);
+                 WJ = -gJ[2]
+               }
+           }
+           return WJ > -gJ[2] && eJ.push((sJ | WJ << nJ) & gJ[12]), qJ(eJ)
```

#### 96. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L1098-L1105` → after: `L1114-L1115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR1114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L1114-L1115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/258.js#L1114-L1115) · [Before (L1098-L1105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/258.js#L1098-L1105)

```diff
-         function Pt(...tt) {
-           Mt(tt[ot[11]] = ot[2], tt[ot[35]] = function(...tt) {
-             for (Mt(tt[ot[11]] = ot[0], tt[ot[21]] = ot[2], tt[ot[19]] = {}, tt[-ot[102]] = ot[2], tt[-ot[70]] = ot[2], tt[ot[7]] = ot[2], tt[ot[23]] = tt[ot[2]].length), tt[ot[101]] = ot[2]; tt[ot[101]] < tt[ot[23]]; tt[ot[101]]++) {
-               for (Mt(tt[ot[19]] = {}, tt[-ot[102]] = ot[2], tt[-ot[70]] = ot[0]), tt[ot[47]] = tt[ot[101]] + ot[0]; tt[ot[47]] < tt[ot[23]]; tt[ot[47]]++) tt[ot[2]][tt[ot[101]]].x !== tt[ot[2]][tt[ot[47]]].x || tt[ot[2]][tt[ot[101]]].y !== tt[ot[2]][tt[ot[47]]].y ? (tt[ot[2]][tt … [truncated]
-               Mt(tt[-ot[102]] += tt[-ot[70]], tt[ot[21]] = Math.max(tt[ot[21]], tt[-ot[102]]))
-             }
-             return tt[ot[21]]
-           }, console.log(tt[ot[35]]))
+         function dJ(JJ) {
+           return typeof PJ[JJ] === gJ[17] ? PJ[JJ] = kJ(xJ[JJ]) : PJ[JJ]
```

#### 97. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L1107-L1108` → after: `L1117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR1117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L1117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/258.js#L1117) · [Before (L1107-L1108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/258.js#L1107-L1108)

```diff
-         jt(ot[36]) + "D" in Rt && Pt();
-         let ut = tt[ot[19]][Zt(157) + Zt(ot[102])] * It;
+         let MJ = JJ[gJ[70]][dJ(166) + dJ(167)] * RJ;
```

#### 98. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L1111-L1113` → after: `L1120-L1122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR1120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L1120-L1122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/258.js#L1120-L1122) · [Before (L1111-L1113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/258.js#L1111-L1113)

```diff
-             for (Mt(tt[ot[11]] = ot[0], tt[ot[0]] = '4mDAkcC0nhZTQ.^GSY58[Oe7FJV~b&_WUM"+L1u!:jBPq/l$s`Ev}2|=dzpI({9%]fRH>iw@Ko*Ng6xat;rX,3#?<y)', tt[ot[19]] = "" + (tt[ot[2]] || ""), tt[ot[40]] = tt[ot[19]].length, tt[ot[9]] = [], tt[ot[104]] = ot[2], tt[ot[105]] = ot[2], tt[ot[ … [truncated]
-               if (tt[ot[84]] = tt[ot[0]].indexOf(tt[ot[19]][tt[ot[3]]]), tt[ot[84]] !== -ot[0])
-                 if (tt[ot[103]] < ot[2]) tt[ot[103]] = tt[ot[84]];
+             for (vJ(JJ[gJ[13]] = gJ[2], JJ[gJ[31]] = '>g&~L*PWxAv}_.TwBqDd3]Fl6;2y,Cu)+{(9ONhU/KeH=VMnc0rp8toG$Yk4QE5ma[jZz`?J|<1R^fs#:"iXI@S%!7b', JJ[gJ[21]] = "" + (JJ[gJ[1]] || ""), JJ[gJ[15]] = JJ[gJ[21]].length, JJ[gJ[71]] = [], JJ[gJ[74]] = gJ[1], JJ[gJ[23]] = gJ[1], JJ[gJ[ … [truncated]
+               if (JJ[gJ[6]] = JJ[gJ[31]].indexOf(JJ[gJ[21]][JJ[-gJ[105]]]), JJ[gJ[6]] !== -gJ[2])
+                 if (JJ[gJ[7]] < gJ[1]) JJ[gJ[7]] = JJ[gJ[6]];
```

#### 99. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L1115` → after: `L1124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR1124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L1124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/258.js#L1124) · [Before (L1115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/258.js#L1115)

```diff
-                   Mt(tt[ot[103]] += tt[ot[84]] * ot[38], tt[ot[104]] |= tt[ot[103]] << tt[ot[105]], tt[ot[105]] += (tt[ot[103]] & ot[39]) > ot[40] ? ot[41] : ot[42]);
+                   vJ(JJ[gJ[7]] += JJ[gJ[6]] * gJ[33], JJ[gJ[74]] |= JJ[gJ[7]] << JJ[gJ[23]], JJ[gJ[23]] += (JJ[gJ[7]] & gJ[36]) > gJ[37] ? gJ[18] : gJ[38]);
```

#### 100. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L1117-L1120` → after: `L1126-L1129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR1126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L1126-L1129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/258.js#L1126-L1129) · [Before (L1117-L1120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/258.js#L1117-L1120)

```diff
-                     Mt(tt[ot[9]].push(tt[ot[104]] & ot[10]), tt[ot[104]] >>= ot[3], tt[ot[105]] -= ot[3])
-                   } while (tt[ot[105]] > ot[25]);
-                   tt[ot[103]] = -ot[0]
-                 } return tt[ot[103]] > -ot[0] && tt[ot[9]].push((tt[ot[104]] | tt[ot[103]] << tt[ot[105]]) & ot[10]), it(tt[ot[9]])
+                     vJ(JJ[gJ[71]].push(JJ[gJ[74]] & gJ[12]), JJ[gJ[74]] >>= gJ[11], JJ[gJ[23]] -= gJ[11])
+                   } while (JJ[gJ[23]] > gJ[25]);
+                   JJ[gJ[7]] = -gJ[2]
+                 } return JJ[gJ[7]] > -gJ[2] && JJ[gJ[71]].push((JJ[gJ[74]] | JJ[gJ[7]] << JJ[gJ[23]]) & gJ[12]), qJ(JJ[gJ[71]])
```

#### 101. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L1124` → after: `L1133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR1133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L1133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/258.js#L1133) · [Before (L1124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/258.js#L1124)

```diff
-             return tt[ot[11]] = ot[0], typeof Dt[tt[ot[2]]] === ot[17] ? Dt[tt[ot[2]]] = Xt(Qt[tt[ot[2]]]) : Dt[tt[ot[2]]]
+             return JJ[gJ[13]] = gJ[2], typeof PJ[JJ[gJ[1]]] === gJ[17] ? PJ[JJ[gJ[1]]] = uJ(xJ[JJ[gJ[1]]]) : PJ[JJ[gJ[1]]]
```

#### 102. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L1126` → after: `L1135-L1138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR1135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L1135-L1138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/258.js#L1135-L1138) · [Before (L1126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/258.js#L1126)

```diff
- 
+           MJ *= JJ[gJ[70]][dJ(168) + OJ(gJ[98])]
+         }
+         let YJ = JJ[gJ[70]][dJ(170) + dJ(171) + "ss"] * SJ;
+         if (SJ < .3) {
```

#### 103. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L1128` → after: `L1140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR1140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L1140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/258.js#L1140) · [Before (L1128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/258.js#L1128)

```diff
-             tt[ot[11]] = ot[2];
+             JJ[gJ[13]] = gJ[1];
```

#### 104. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L1130` → after: `L1142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR1142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L1142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/258.js#L1142) · [Before (L1130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/258.js#L1130)

```diff
-             Mt(tt[ot[21]] = class {
+             vJ(JJ[gJ[4]] = class {
```

#### 105. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L1132-L1135` → after: `L1144-L1147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR1144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L1144-L1147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/258.js#L1144-L1147) · [Before (L1132-L1135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/258.js#L1132-L1135)

```diff
-                 tt[ot[11]] = ot[0];
-                 const bt = jt.one.shiftLeft(tt[ot[2]] - ot[0]),
-                   dt = jt.one.shiftLeft(tt[ot[2]]).prev();
-                 for (; ot[78];) {
+                 JJ[gJ[13]] = gJ[2];
+                 const cJ = ZJ.one.shiftLeft(JJ[gJ[1]] - gJ[2]),
+                   eJ = ZJ.one.shiftLeft(JJ[gJ[1]]).prev();
+                 for (;;) {
```

#### 106. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L1137` → after: `L1149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR1149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L1149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/258.js#L1149) · [Before (L1137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/258.js#L1137)

```diff
-                   if (tt.isProbablePrime(ot[106])) return tt
+                   if (JJ.isProbablePrime(256)) return JJ
```

#### 107. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L1140-L1144` → after: `L1152-L1154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR1152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L1152-L1154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/258.js#L1152-L1154) · [Before (L1140-L1144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/258.js#L1140-L1144)

```diff
-               static generate(...tt) {
-                 tt[ot[11]] = ot[0];
-                 const bt = jt(ot[107]);
-                 let dt, qt;
-                 tt[ot[77]] = ot[18];
+               static generate(JJ) {
+                 const cJ = ZJ(65537);
+                 let eJ, sJ, nJ;
```

#### 108. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L1146-L1147` → after: `L1156-L1157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR1156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L1156-L1157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/258.js#L1156-L1157) · [Before (L1146-L1147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/258.js#L1146-L1147)

```diff
-                   Mt(dt = this.randomPrime(tt[ot[2]] / ot[19]), qt = this.randomPrime(tt[ot[2]] / ot[19]), tt[ot[77]] = jt.lcm(dt.prev(), qt.prev()))
-                 } while (jt.gcd(bt, tt[ot[77]]).notEquals(ot[0]) || dt.minus(qt).abs().shiftRight(tt[ot[2]] / ot[19] - ot[87]).isZero());
+                   vJ(eJ = this.randomPrime(JJ / gJ[70]), sJ = this.randomPrime(JJ / gJ[70]), nJ = ZJ.lcm(eJ.prev(), sJ.prev()))
+                 } while (ZJ.gcd(cJ, nJ).notEquals(gJ[2]) || eJ.minus(sJ).abs().shiftRight(JJ / gJ[70] - gJ[106]).isZero());
```

#### 109. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L1151` → after: `L1161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR1161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L1161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/258.js#L1161) · [Before (L1151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/258.js#L1151)

```diff
-                   d: bt.modInv(tt[ot[77]])
+                   d: cJ.modInv(nJ)
```

#### 110. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L1155` → after: `L1165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR1165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L1165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/258.js#L1165) · [Before (L1155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/258.js#L1155)

```diff
-                 return tt[ot[11]] = ot[14], jt(tt[ot[2]]).modPow(tt[ot[19]], tt[ot[0]])
+                 return JJ[gJ[13]] = gJ[15], ZJ(JJ[gJ[1]]).modPow(JJ[gJ[70]], JJ[gJ[2]])
```

#### 111. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L1158` → after: `L1168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR1168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L1168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/258.js#L1168) · [Before (L1158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/258.js#L1158)

```diff
-                 return tt[ot[11]] = ot[14], jt(tt[ot[2]]).modPow(tt[ot[0]], tt[ot[19]])
+                 return JJ[gJ[13]] = gJ[15], ZJ(JJ[gJ[1]]).modPow(JJ[gJ[2]], JJ[gJ[70]])
```

#### 112. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L1160-L1162` → after: `L1170-L1171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR1170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L1170-L1171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/258.js#L1170-L1171) · [Before (L1160-L1162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/258.js#L1160-L1162)

```diff
-               static encode(...tt) {
-                 tt[ot[11]] = ot[0];
-                 const bt = tt[ot[2]].split("").map((tt => tt.charCodeAt())).join("");
+               static encode(JJ) {
+                 const cJ = JJ.split("").map((JJ => JJ.charCodeAt())).join("");
```

#### 113. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L1166-L1171` → after: `L1175-L1180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR1175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L1175-L1180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/258.js#L1175-L1180) · [Before (L1166-L1171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/258.js#L1166-L1171)

```diff
-                 tt[ot[11]] = ot[0];
-                 const jt = tt[ot[2]].toString();
-                 tt[ot[0]] = "";
-                 for (let bt = ot[2]; bt < jt.length; bt += ot[19]) {
-                   let dt = Number(jt.substr(bt, ot[19]));
-                   dt <= ot[108] ? (tt[ot[0]] += String.fromCharCode(Number(jt.substr(bt, ot[14]))), bt++) : tt[ot[0]] += String.fromCharCode(dt)
+                 JJ[gJ[13]] = gJ[2];
+                 const ZJ = JJ[gJ[1]].toString();
+                 JJ[gJ[2]] = "";
+                 for (let cJ = gJ[1]; cJ < ZJ.length; cJ += gJ[70]) {
+                   let eJ = Number(ZJ.substr(cJ, gJ[70]));
+                   eJ <= 30 ? (JJ[gJ[2]] += String.fromCharCode(Number(ZJ.substr(cJ, gJ[15]))), cJ++) : JJ[gJ[2]] += String.fromCharCode(eJ)
```

#### 114. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L1173` → after: `L1182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR1182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L1182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/258.js#L1182) · [Before (L1173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/258.js#L1173)

```diff
-                 return tt[ot[0]]
+                 return JJ[gJ[2]]
```

#### 115. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L1175-L1191` → after: `L1184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR1184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L1184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/258.js#L1184) · [Before (L1175-L1191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/258.js#L1175-L1191)

```diff
-             }, module.exports = tt[ot[21]])
-           }
-           Zt(159) + "R" in Rt && Ft(), ut *= tt[ot[19]][Et(160) + Et(161)]
-         }
-         let gt = tt[ot[19]][Zt(ot[85]) + Zt(163) + "ss"] * pt;
-         if (pt < .3) {
-           function yt(...tt) {
-             for (Mt(tt[ot[11]] = ot[0], tt[ot[110]] = 'bv,=?7&{Oxfr@W!gtq$oTZm#5R+Cw[n^s~UDEy2h.Nlpi:60IS"VKBJ1QAuY/k<jF(a98>G3z*}eMdX`|c_4L;P%]H)', tt[-ot[109]] = "" + (tt[ot[2]] || ""), tt[ot[29]] = tt[-ot[109]].length, tt[ot[16]] = [], tt[ot[15]] = ot[2], tt[ot[49]] = ot[2], t … [truncated]
-               if (tt[-ot[111]] = tt[ot[110]].indexOf(tt[-ot[109]][tt[-ot[16]]]), tt[-ot[111]] !== -ot[0])
-                 if (tt[ot[91]] < ot[2]) tt[ot[91]] = tt[-ot[111]];
-                 else {
-                   Mt(tt[ot[91]] += tt[-ot[111]] * ot[38], tt[ot[15]] |= tt[ot[91]] << tt[ot[49]], tt[ot[49]] += (tt[ot[91]] & ot[39]) > ot[40] ? ot[41] : ot[42]);
-                   do {
-                     Mt(tt[ot[16]].push(tt[ot[15]] & ot[10]), tt[ot[15]] >>= ot[3], tt[ot[49]] -= ot[3])
-                   } while (tt[ot[49]] > ot[25]);
-                   tt[ot[91]] = -ot[0]
- ... (1 more removed lines; see GitHub link above)
+             }, module.exports = JJ[gJ[4]])
```

#### 116. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L1193-L1208` → after: `L1186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR1186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L1186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/258.js#L1186) · [Before (L1193-L1208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/258.js#L1193-L1208)

```diff
- 
-           function Lt(...tt) {
-             return tt[ot[11]] = ot[0], typeof Dt[tt[ot[2]]] === ot[17] ? Dt[tt[ot[2]]] = yt(Qt[tt[ot[2]]]) : Dt[tt[ot[2]]]
-           }
- 
-           function kt(...tt) {
-             Mt(tt[ot[11]] = ot[2], tt[ot[21]] = function(...jt) {
-               return Mt(jt[ot[11]] = ot[14], jt[ot[21]] = {}), jt[ot[19]].length !== jt[ot[2]].length + jt[ot[0]].length ? ot[32] : tt[ot[35]](jt[ot[2]], jt[ot[0]], jt[ot[19]], ot[2], ot[2], ot[2], jt[ot[21]])
-             }, tt[ot[35]] = function(...jt) {
-               return Mt(jt[ot[11]] = ot[25], jt[ot[25]] = ot[32]), jt[ot[7]] >= jt[ot[19]].length ? ot[78] : jt[ot[23]]["" + jt[ot[14]] + jt[ot[16]] + jt[ot[7]]] !== ot[18] ? jt[ot[23]]["" + jt[ot[14]] + jt[ot[16]] + jt[ot[7]]] : (jt[ot[19]][jt[ot[7]]] === jt[ot[2]][jt[ot[14]]] & … [truncated]
-             }, console.log(tt[ot[21]]))
-           }
-           Lt(164) + ot[49] in Rt && kt(), gt *= pt
-         }
-         if (ut > gt) {
-           Zt(165), ut = gt
+           dJ(172) in jJ && KJ(), YJ *= SJ
```

#### 117. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L1210` → after: `L1188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR1188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L1188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/258.js#L1188) · [Before (L1210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/258.js#L1210)

```diff
-         Mt(qt()[Zt(168)](Jt, Jt, ut), tt[ot[16]][Zt(169) + Zt(170)](Jt))
+         MJ > YJ && (MJ = YJ), vJ(sJ()[dJ(173)](iJ, iJ, MJ), JJ[gJ[71]][dJ(174) + dJ(175)](iJ))
```

#### 118. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L1212` → after: `L1190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR1190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L1190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/258.js#L1190) · [Before (L1212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/258.js#L1212)

```diff
-       tt[ot[16]][jt(171) + ot[114]] = tt[ot[19]][jt(172) + jt(ot[55]) + ot[114]] * (Ct ? dt : Wt)
+       JJ[gJ[71]][ZJ(176) + gJ[107]] = JJ[gJ[70]][ZJ(177) + ZJ(gJ[49]) + gJ[107]] * (FJ ? eJ : WJ)
```

#### 119. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L1215` → after: `L1193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR1193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L1193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/258.js#L1193) · [Before (L1215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/258.js#L1215)

```diff
-   39131: (tt, jt, bt) => {
+   39156: (JJ, ZJ, cJ) => {
```

#### 120. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L1218` → after: `L1196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR1196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L1196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/258.js#L1196) · [Before (L1218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/258.js#L1218)

```diff
-       f: () => Dt
+       h: () => PJ
```

#### 121. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L1220-L1221` → after: `L1198-L1199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR1198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L1198-L1199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/258.js#L1198-L1199) · [Before (L1220-L1221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/258.js#L1220-L1221)

```diff
-     var dt = bt(39138),
-       qt = bt(2031);
+     var eJ = cJ(39158),
+       sJ = cJ(2040);
```

#### 122. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L1225` → after: `L1203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR1203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L1203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/258.js#L1203) · [Before (L1225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/258.js#L1225)

```diff
-         AW: 1,
+         RP: 1,
```

#### 123. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L1265` → after: `L1243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR1243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L1243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/258.js#L1243) · [Before (L1265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/258.js#L1265)

```diff
-       if (Qt.speed) return (0, dt.e)(jt, bt, Dt, Qt, Ct, Jt, tt), void(Qt.ticksToReachMaxIdleFriction = Kt);
+       if (xJ.speed) return (0, eJ.d)(ZJ, cJ, PJ, xJ, FJ, iJ, JJ), void(xJ.ticksToReachMaxIdleFriction = nJ);
```

#### 124. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L1270` → after: `L1248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR1248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L1248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/258.js#L1248) · [Before (L1270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/258.js#L1270)

```diff
-         nt = Vt ? It : Tt,
+         tJ = hJ ? RJ : CJ,
```

#### 125. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L1273-L1274` → after: `L1251-L1252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR1251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L1251-L1252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/258.js#L1251-L1252) · [Before (L1273-L1274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/258.js#L1273-L1274)

```diff
-         it = (0, qt.t)(ot, nt, rt);
-       Ct.friction = tt.standingFriction * ((null === pt ? jt.bloxd.getClientPredictedOption(bt, "airMomentumConservation") : pt.airMomentumConservation) ? it : nt), Qt.ticksToReachMaxIdleFriction > 0 && Qt.ticksToReachMaxIdleFriction--
+         qJ = (0, sJ.w)(gJ, tJ, pJ);
+       FJ.friction = JJ.standingFriction * ((null === SJ ? ZJ.bloxd.getClientPredictedOption(cJ, "airMomentumConservation") : SJ.airMomentumConservation) ? qJ : tJ), xJ.ticksToReachMaxIdleFriction > 0 && xJ.ticksToReachMaxIdleFriction--
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/259.js` (2ftl9.b431fc5e → 75ii39.2d2d305d)

- **File**: `bundles/bloxd.io/chunks/js/259.js` (10 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1b)

#### 1. `bundles/bloxd.io/chunks/js/259.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1b) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/259.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/259.js#L4)

```diff
-   41623: (tt, jt, bt) => {
+   41770: (JJ, ZJ, cJ) => {
```

#### 2. `bundles/bloxd.io/chunks/js/259.js` (Changed code · before: `L12-L15` → after: `L12-L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1bR12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1b) · [After (L12-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/259.js#L12-L15) · [Before (L12-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/259.js#L12-L15)

```diff
-     var dt = bt(5212),
-       qt = bt(38485),
-       Kt = bt(10402),
-       Wt = bt(4386);
+     var eJ = cJ(5261),
+       sJ = cJ(38521),
+       nJ = cJ(10541),
+       WJ = cJ(4473);
```

#### 3. `bundles/bloxd.io/chunks/js/259.js` (Changed code · before: `L22` → after: `L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1bR22) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1b) · [After (L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/259.js#L22) · [Before (L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/259.js#L22)

```diff
-         console.warn(`Docs gallery: no default texture for ${Qt.size} names`, [...Qt]), Qt.clear(), Ct = null
+         console.warn(`Docs gallery: no default texture for ${xJ.size} names`, [...xJ]), xJ.clear(), FJ = null
```

#### 4. `bundles/bloxd.io/chunks/js/259.js` (Changed code · before: `L36` → after: `L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1bR36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1b) · [After (L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/259.js#L36) · [Before (L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/259.js#L36)

```diff
-       const Kt = qt.p[tt];
+       const nJ = sJ.j[JJ];
```

#### 5. `bundles/bloxd.io/chunks/js/259.js` (Changed code · before: `L42` → after: `L42`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1bR42) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1b) · [After (L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/259.js#L42) · [Before (L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/259.js#L42)

```diff
-         return "string" === typeof(jt = Qt && Array.isArray(Dt) ? Dt[Qt[tt]] : Dt) ? Vt(jt, Wt.k.BLOCK) : jt && "object" === typeof jt && "animTextures" in jt ? Vt((0, dt.j)(jt), Wt.k.BLOCK) : null;
+         return "string" === typeof(ZJ = xJ && Array.isArray(PJ) ? PJ[xJ[JJ]] : PJ) ? hJ(ZJ, WJ.l.BLOCK) : ZJ && "object" === typeof ZJ && "animTextures" in ZJ ? hJ((0, eJ.m)(ZJ), WJ.l.BLOCK) : null;
```

#### 6. `bundles/bloxd.io/chunks/js/259.js` (Changed code · before: `L47-L48` → after: `L47-L48`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1bR47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1b) · [After (L47-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/259.js#L47-L48) · [Before (L47-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/259.js#L47-L48)

```diff
-         left: null !== (jt = Ct(4)) && void 0 !== jt ? jt : Jt,
-         right: null !== (bt = Ct(0)) && void 0 !== bt ? bt : Jt
+         left: null !== (ZJ = FJ(4)) && void 0 !== ZJ ? ZJ : iJ,
+         right: null !== (cJ = FJ(0)) && void 0 !== cJ ? cJ : iJ
```

#### 7. `bundles/bloxd.io/chunks/js/259.js` (Changed code · before: `L54-L55` → after: `L54-L55`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1bR54) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1b) · [After (L54-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/259.js#L54-L55) · [Before (L54-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/259.js#L54-L55)

```diff
-       const bt = qt.p[tt];
-       return Vt(null !== (jt = null === bt || void 0 === bt ? void 0 : bt.itemTexture) && void 0 !== jt ? jt : "string" === typeof(null === bt || void 0 === bt ? void 0 : bt.textureInfo) ? bt.textureInfo : tt, Wt.k.ITEM)
+       const cJ = sJ.j[JJ];
+       return hJ(null !== (ZJ = null === cJ || void 0 === cJ ? void 0 : cJ.itemTexture) && void 0 !== ZJ ? ZJ : "string" === typeof(null === cJ || void 0 === cJ ? void 0 : cJ.textureInfo) ? cJ.textureInfo : JJ, WJ.l.ITEM)
```

#### 8. `bundles/bloxd.io/chunks/js/259.js` (Changed code · before: `L60-L64` → after: `L60-L64`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1bR60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1b) · [After (L60-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/259.js#L60-L64) · [Before (L60-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/259.js#L60-L64)

```diff
-       return qt.p[tt] ? null !== (jt = null === (bt = pt(tt)) || void 0 === bt ? void 0 : bt.top) && void 0 !== jt ? jt : It(tt) : null
-     }
- 
-     function nt(tt) {
-       return Vt(tt, Wt.k.ICON)
+       return sJ.j[JJ] ? null !== (ZJ = null === (cJ = SJ(JJ)) || void 0 === cJ ? void 0 : cJ.top) && void 0 !== ZJ ? ZJ : RJ(JJ) : null
+     }
+ 
+     function tJ(JJ) {
+       return hJ(JJ, WJ.l.ICON)
```

#### 9. `bundles/bloxd.io/chunks/js/259.js` (Changed code · before: `L69` → after: `L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1bR69) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1b) · [After (L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/259.js#L69) · [Before (L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/259.js#L69)

```diff
-         return bt(4533)(`./${tt}.png`)
+         return cJ(4613)(`./${JJ}.png`)
```

#### 10. `bundles/bloxd.io/chunks/js/259.js` (Changed code · before: `L75` → after: `L75`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1bR75) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1b) · [After (L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/259.js#L75) · [Before (L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/259.js#L75)

```diff
-   38511: (tt, jt, bt) => {
+   38556: (JJ, ZJ, cJ) => {
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/260.js` (2ftl9.b431fc5e → 75ii39.2d2d305d)

- **File**: `bundles/bloxd.io/chunks/js/260.js` (14 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073)

#### 1. `bundles/bloxd.io/chunks/js/260.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/260.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/260.js#L4)

```diff
-   38553: (tt, jt, bt) => {
+   38584: (JJ, ZJ, cJ) => {
```

#### 2. `bundles/bloxd.io/chunks/js/260.js` (Changed code · before: `L7-L8` → after: `L7-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073R7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073) · [After (L7-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/260.js#L7-L8) · [Before (L7-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/260.js#L7-L8)

```diff
-       e: () => dt,
-       i: () => qt
+       d: () => eJ,
+       f: () => sJ
```

#### 3. `bundles/bloxd.io/chunks/js/260.js` (Changed code · before: `L15` → after: `L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073R15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073) · [After (L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/260.js#L15) · [Before (L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/260.js#L15)

```diff
-   38584: (tt, jt, bt) => {
+   38615: (JJ, ZJ, cJ) => {
```

#### 4. `bundles/bloxd.io/chunks/js/260.js` (Changed code · before: `L31` → after: `L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073R31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073) · [After (L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/260.js#L31) · [Before (L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/260.js#L31)

```diff
-       return tt === jt ? tt : Math.random() * (jt - tt) + tt
+       return JJ === ZJ ? JJ : Math.random() * (ZJ - JJ) + JJ
```

#### 5. `bundles/bloxd.io/chunks/js/260.js` (Changed code · before: `L116` → after: `L116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073R116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073) · [After (L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/260.js#L116) · [Before (L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/260.js#L116)

```diff
-       return dt = Math.abs(jt - tt) <= bt ? jt : tt + Math.sign(jt - tt) * bt, dt
+       return eJ = Math.abs(ZJ - JJ) <= cJ ? ZJ : JJ + Math.sign(ZJ - JJ) * cJ, eJ
```

#### 6. `bundles/bloxd.io/chunks/js/260.js` (Changed code · before: `L122` → after: `L122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073R122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073) · [After (L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/260.js#L122) · [Before (L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/260.js#L122)

```diff
-       return qt = -bt < dt && dt < bt ? jt : Bt(tt, jt = tt + dt, bt), qt
+       return sJ = -cJ < eJ && eJ < cJ ? ZJ : LJ(JJ, ZJ = JJ + eJ, cJ), sJ
```

#### 7. `bundles/bloxd.io/chunks/js/260.js` (Changed code · before: `L135` → after: `L135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073R135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073) · [After (L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/260.js#L135) · [Before (L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/260.js#L135)

```diff
-       return 0 === bt ? jt : Ot(jt, bt)
+       return 0 === cJ ? ZJ : HJ(ZJ, cJ)
```

#### 8. `bundles/bloxd.io/chunks/js/260.js` (Changed code · before: `L164` → after: `L164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073R164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073) · [After (L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/260.js#L164) · [Before (L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/260.js#L164)

```diff
-   38543: (tt, jt, bt) => {
+   38576: (JJ, ZJ, cJ) => {
```

#### 9. `bundles/bloxd.io/chunks/js/260.js` (Changed code · before: `L166-L169` → after: `L166-L169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073R166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073) · [After (L166-L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/260.js#L166-L169) · [Before (L166-L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/260.js#L166-L169)

```diff
-       Matrix: () => dt.c,
-       Quaternion: () => dt.e,
-       RegisterMathVector: () => dt.g,
-       TmpVectors: () => dt.j,
+       Matrix: () => eJ.e,
+       Quaternion: () => eJ.f,
+       RegisterMathVector: () => eJ.j,
+       TmpVectors: () => eJ.k,
```

#### 10. `bundles/bloxd.io/chunks/js/260.js` (Changed code · before: `L171-L177` → after: `L171-L177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073R171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073) · [After (L171-L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/260.js#L171-L177) · [Before (L171-L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/260.js#L171-L177)

```diff
-       sI: () => dt.o,
-       Vector4: () => dt.s
-     });
-     var dt = bt(38548);
-     (0, dt.g)()
-   },
-   38561: (tt, jt, bt) => {
+       Jt: () => eJ.o,
+       Vector4: () => eJ.r
+     });
+     var eJ = cJ(38579);
+     (0, eJ.j)()
+   },
+   38590: (JJ, ZJ, cJ) => {
```

#### 11. `bundles/bloxd.io/chunks/js/260.js` (Changed code · before: `L188` → after: `L188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073R188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073) · [After (L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/260.js#L188) · [Before (L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/260.js#L188)

```diff
-       e: () => dt,
+       d: () => eJ,
```

#### 12. `bundles/bloxd.io/chunks/js/260.js` (Changed code · before: `L190` → after: `L190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073R190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073) · [After (L190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/260.js#L190) · [Before (L190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/260.js#L190)

```diff
-       k: () => Wt
+       i: () => WJ
```

#### 13. `bundles/bloxd.io/chunks/js/260.js` (Changed code · before: `L215` → after: `L215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073R215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073) · [After (L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/260.js#L215) · [Before (L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/260.js#L215)

```diff
-   38591: (tt, jt, bt) => {
+   38627: (JJ, ZJ, cJ) => {
```

#### 14. `bundles/bloxd.io/chunks/js/260.js` (Changed code · before: `L217-L218` → after: `L217-L218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073R217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073) · [After (L217-L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/260.js#L217-L218) · [Before (L217-L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/260.js#L217-L218)

```diff
-       c: () => Kt,
-       g: () => qt
+       b: () => nJ,
+       f: () => sJ
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/261.js` (2ftl9.b431fc5e → 75ii39.2d2d305d)

- **File**: `bundles/bloxd.io/chunks/js/261.js` (104 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9)

#### 1. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L1` → after: `L1`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R1) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L1)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/261.js#L1) · [Before (L1)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/261.js#L1)

```diff
- /*! For license information please see 2ftl9.261.4f107fa5.chunk.js.LICENSE.txt */
+ /*! For license information please see 75ii39.261.68b1713d.chunk.js.LICENSE.txt */
```

#### 2. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L5` → after: `L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/261.js#L5) · [Before (L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/261.js#L5)

```diff
-   39771: tt => {
+   39794: JJ => {
```

#### 3. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L10-L13` → after: `L10-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L10-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/261.js#L10-L13) · [Before (L10-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/261.js#L10-L13)

```diff
-   39760: (tt, jt, bt) => {
-     var dt = bt(39762),
-       qt = bt(39765),
-       Kt = bt(39771);
+   39782: (JJ, ZJ, cJ) => {
+     var eJ = cJ(39785),
+       sJ = cJ(39791),
+       nJ = cJ(39794);
```

#### 4. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L135` → after: `L135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/261.js#L135) · [Before (L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/261.js#L135)

```diff
-   39762: (tt, jt) => {
+   39785: (JJ, ZJ) => {
```

#### 5. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L189` → after: `L189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/261.js#L189) · [Before (L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/261.js#L189)

```diff
-   39756: (tt, jt, bt) => {
+   39773: (JJ, ZJ, cJ) => {
```

#### 6. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L205-L207` → after: `L205-L207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L205-L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/261.js#L205-L207) · [Before (L205-L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/261.js#L205-L207)

```diff
-     var dt, qt = bt(39760),
-       Kt = bt(39774),
-       Wt = bt(39779);
+     var eJ, sJ = cJ(39782),
+       nJ = cJ(39796),
+       WJ = cJ(39801);
```

#### 7. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L252` → after: `L252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/261.js#L252) · [Before (L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/261.js#L252)

```diff
-   39787: (tt, jt) => {
+   39810: (JJ, ZJ) => {
```

#### 8. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L291` → after: `L291`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R291) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/261.js#L291) · [Before (L291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/261.js#L291)

```diff
-   39779: (tt, jt, bt) => {
+   39801: (JJ, ZJ, cJ) => {
```

#### 9. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L367-L369` → after: `L367-L369`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L367-L369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/261.js#L367-L369) · [Before (L367-L369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/261.js#L367-L369)

```diff
-     var dt = bt(39760),
-       qt = bt(39762),
-       Kt = bt(39787),
+     var eJ = cJ(39782),
+       sJ = cJ(39785),
+       nJ = cJ(39810),
```

#### 10. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L372-L374` → after: `L372-L374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L372-L374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/261.js#L372-L374) · [Before (L372-L374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/261.js#L372-L374)

```diff
-       Qt = bt(39774),
-       Ct = bt(39789),
-       Jt = bt(39792),
+       xJ = cJ(39796),
+       FJ = cJ(39814),
+       iJ = cJ(39823),
```

#### 11. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L400` → after: `L400`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R400) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/261.js#L400) · [Before (L400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/261.js#L400)

```diff
-       tt: for (var Tt = qt, nt = qt * Vt; Tt < Kt; ++Tt, nt += Vt) {
+       JJ: for (var CJ = sJ, tJ = sJ * hJ; CJ < nJ; ++CJ, tJ += hJ) {
```

#### 12. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L419` → after: `L419`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R419) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/261.js#L419) · [Before (L419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/261.js#L419)

```diff
-       tt: for (var It = dt, Tt = dt * Jt; It < qt; ++It, Tt += Jt) {
+       JJ: for (var RJ = eJ, CJ = eJ * iJ; RJ < sJ; ++RJ, CJ += iJ) {
```

#### 13. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L438` → after: `L438`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R438) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/261.js#L438) · [Before (L438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/261.js#L438)

```diff
-   39789: (tt, jt, bt) => {
+   39814: (JJ, ZJ, cJ) => {
```

#### 14. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L481` → after: `L481`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/261.js#L481) · [Before (L481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/261.js#L481)

```diff
-     var dt = bt(39792)("lo<p0", ["p0"]),
+     var eJ = cJ(39823)("lo<p0", ["p0"]),
```

#### 15. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L496` → after: `L496`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R496) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/261.js#L496) · [Before (L496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/261.js#L496)

```diff
-   39792: tt => {
+   39823: JJ => {
```

#### 16. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L506` → after: `L506`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R506) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/261.js#L506) · [Before (L506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/261.js#L506)

```diff
-   39776: tt => {
+   39798: JJ => {
```

#### 17. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L595` → after: `L595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/261.js#L595) · [Before (L595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/261.js#L595)

```diff
-   39774: (tt, jt, bt) => {
+   39796: (JJ, ZJ, cJ) => {
```

#### 18. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L689` → after: `L689`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R689) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/261.js#L689) · [Before (L689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/261.js#L689)

```diff
-         dt ? Nt = Wt : Yt = Wt;
+         eJ ? bJ = WJ : AJ = WJ;
```

#### 19. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L713` → after: `L713`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R713) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/261.js#L713) · [Before (L713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/261.js#L713)

```diff
-               tt: for (var ht = 0; ht < ct; ++ht) {
+               JJ: for (var uJ = 0; uJ < QJ; ++uJ) {
```

#### 20. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L750` → after: `L750`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R750) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/261.js#L750) · [Before (L750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/261.js#L750)

```diff
-               tt: for (var ct = 0; ct < Nt; ++ct) {
+               JJ: for (var QJ = 0; QJ < bJ; ++QJ) {
```

#### 21. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L773-L775` → after: `L773-L775`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R773) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L773-L775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/261.js#L773-L775) · [Before (L773-L775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/261.js#L773-L775)

```diff
-     var dt = bt(39760),
-       qt = bt(39762),
-       Kt = bt(39776),
+     var eJ = cJ(39782),
+       sJ = cJ(39785),
+       nJ = cJ(39798),
```

#### 22. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L796` → after: `L796`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R796) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/261.js#L796) · [Before (L796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/261.js#L796)

```diff
-   39765: tt => {
+   39791: JJ => {
```

#### 23. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L822` → after: `L822`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R822) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/261.js#L822) · [Before (L822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/261.js#L822)

```diff
-   39735: (tt, jt, bt) => {
+   39738: (JJ, ZJ, cJ) => {
```

#### 24. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L841-L843` → after: `L841-L843`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R841) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L841-L843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/261.js#L841-L843) · [Before (L841-L843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/261.js#L841-L843)

```diff
-         Wt && (Kt.remove(tt), dt.PU && (dt.multi ? (Wt.forEach((jt => {
-           jt && dt.PU(tt, jt)
-         })), Wt.length = 0) : dt.PU(tt, Wt)), Dt.removals.push(Kt), Ct())
+         WJ && (nJ.remove(JJ), eJ.wG && (eJ.multi ? (WJ.forEach((ZJ => {
+           ZJ && eJ.wG(JJ, ZJ)
+         })), WJ.length = 0) : eJ.wG(JJ, WJ)), PJ.removals.push(nJ), FJ())
```

#### 25. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L874` → after: `L874`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R874) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/261.js#L874) · [Before (L874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/261.js#L874)

```diff
-       this.nT = qt, this._systems = Kt, this._renderSystems = Wt, this.K8 = function(jt) {
+       this.Nt = sJ, this._systems = nJ, this._renderSystems = WJ, this.BX = function(ZJ) {
```

#### 26. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L876` → after: `L876`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R876) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/261.js#L876) · [Before (L876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/261.js#L876)

```diff
-         return Array.isArray(jt) && jt.forEach((jt => tt.wZ(dt, jt))), dt
+         return Array.isArray(ZJ) && ZJ.forEach((ZJ => JJ.aY(eJ, ZJ))), eJ
```

#### 27. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L881` → after: `L881`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R881) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/261.js#L881) · [Before (L881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/261.js#L881)

```diff
-       }, this.ldt = function(tt) {
+       }, this.LcJ = function(JJ) {
```

#### 28. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L887` → after: `L887`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R887) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/261.js#L887) · [Before (L887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/261.js#L887)

```diff
-         if (qt[bt]) throw new Error(`Component ${bt} already exists.`);
+         if (sJ[cJ]) throw new Error(`Component ${cJ} already exists.`);
```

#### 29. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L889` → after: `L889`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R889) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/261.js#L889) · [Before (L889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/261.js#L889)

```diff
-         return Dt.name = bt, Dt.multi = !!tt.multi, Dt.order = isNaN(tt.order) ? 99 : tt.order, Dt.stateConstructor = tt.stateConstructor || null, Dt.state = tt.state || {}, Dt.zN = tt.zN || null, Dt.PU = tt.PU || null, Dt.system = tt.system || null, Dt.vN = tt.vN || null, jt[bt] … [truncated]
+         return PJ.name = cJ, PJ.multi = !!JJ.multi, PJ.order = isNaN(JJ.order) ? 99 : JJ.order, PJ.stateConstructor = JJ.stateConstructor || null, PJ.state = JJ.state || {}, PJ.qE = JJ.qE || null, PJ.wG = JJ.wG || null, PJ.system = JJ.system || null, PJ.QE = JJ.QE || null, ZJ[cJ] … [truncated]
```

#### 30. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L892` → after: `L892`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R892) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/261.js#L892) · [Before (L892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/261.js#L892)

```diff
-         if (!dt) throw new Error(`Unknown component: ${tt}`);
+         if (!eJ) throw new Error(`Unknown component: ${JJ}`);
```

#### 31. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L896` → after: `L896`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R896) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/261.js#L896) · [Before (L896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/261.js#L896)

```diff
-         Dt.name = tt, Dt.multi = !!bt.multi, Dt.order = isNaN(bt.order) ? 99 : bt.order, Dt.state = bt.state || {}, Dt.zN = bt.zN || null, Dt.PU = bt.PU || null, Dt.system = bt.system || null, Dt.vN = bt.vN || null, jt[tt] = Dt, qt[tt]._pendingMultiCleanup = !1, qt[tt]._multiClea … [truncated]
+         PJ.name = JJ, PJ.multi = !!cJ.multi, PJ.order = isNaN(cJ.order) ? 99 : cJ.order, PJ.state = cJ.state || {}, PJ.qE = cJ.qE || null, PJ.wG = cJ.wG || null, PJ.system = cJ.system || null, PJ.QE = cJ.QE || null, ZJ[JJ] = PJ, sJ[JJ]._pendingMultiCleanup = !1, sJ[JJ]._multiClea … [truncated]
```

#### 32. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L900` → after: `L900`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R900) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/261.js#L900) · [Before (L900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/261.js#L900)

```diff
-         Dt.vN && Ct < 0 && Wt.push(tt), !Dt.vN && Ct >= 0 && Wt.splice(Ct, 1), Wt.sort(((tt, bt) => jt[tt].order - jt[bt].order));
+         PJ.QE && FJ < 0 && WJ.push(JJ), !PJ.QE && FJ >= 0 && WJ.splice(FJ, 1), WJ.sort(((JJ, cJ) => ZJ[JJ].order - ZJ[cJ].order));
```

#### 33. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L902` → after: `L902`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R902) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/261.js#L902) · [Before (L902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/261.js#L902)

```diff
-         return this.xZ(tt).forEach((tt => {
+         return this.bY(JJ).forEach((JJ => {
```

#### 34. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L904` → after: `L904`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R904) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/261.js#L904) · [Before (L904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/261.js#L904)

```diff
-           Dt.zN && Dt.zN(tt.uZ, tt)
+           PJ.qE && PJ.qE(JJ.EY, JJ)
```

#### 35. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L908` → after: `L908`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R908) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/261.js#L908) · [Before (L908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/261.js#L908)

```diff
-         if (!dt) throw new Error(`Unknown component: ${bt}`);
+         if (!eJ) throw new Error(`Unknown component: ${cJ}`);
```

#### 36. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L910` → after: `L910`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R910) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/261.js#L910) · [Before (L910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/261.js#L910)

```diff
-           tt && Qt(tt.uZ || tt[0].uZ, bt)
+           JJ && xJ(JJ.EY || JJ[0].EY, cJ)
```

#### 37. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L915` → after: `L915`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R915) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/261.js#L915) · [Before (L915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/261.js#L915)

```diff
-       }, this.wZ = function(tt, bt, dt) {
+       }, this.aY = function(JJ, cJ, eJ) {
```

#### 38. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L918-L919` → after: `L918-L919`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R918) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L918-L919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/261.js#L918-L919) · [Before (L918-L919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/261.js#L918-L919)

```diff
-         if (!Dt) throw new Error(`Unknown component: ${bt}.`);
-         if (Dt.hash[tt] && !Wt.multi) throw new Error(`Entity ${tt} already has component: ${bt}.`);
+         if (!PJ) throw new Error(`Unknown component: ${cJ}.`);
+         if (PJ.hash[JJ] && !WJ.multi) throw new Error(`Entity ${JJ} already has component: ${cJ}.`);
```

#### 39. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L921` → after: `L921`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R921) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/261.js#L921) · [Before (L921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/261.js#L921)

```diff
-           if (!(Kt = new Wt.stateConstructor).hasOwnProperty("uZ")) throw new Error(`Component ${Wt.name} stateConstructor type does not have property __id`);
+           if (!(nJ = new WJ.stateConstructor).hasOwnProperty("EY")) throw new Error(`Component ${WJ.name} stateConstructor type does not have property __id`);
```

#### 40. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L924` → after: `L924`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R924) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/261.js#L924) · [Before (L924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/261.js#L924)

```diff
-           uZ: tt,
+           EY: JJ,
```

#### 41. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L928` → after: `L928`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R928) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/261.js#L928) · [Before (L928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/261.js#L928)

```diff
-         if (Kt.uZ = tt, Wt.multi) {
+         if (nJ.EY = JJ, WJ.multi) {
```

#### 42. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L932-L933` → after: `L932-L933`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R932) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L932-L933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/261.js#L932-L933) · [Before (L932-L933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/261.js#L932-L933)

```diff
-         return Wt.zN && Wt.zN(tt, Kt), this
-       }, this.Vbt = function(tt, jt) {
+         return WJ.qE && WJ.qE(JJ, nJ), this
+       }, this.wZJ = function(JJ, ZJ) {
```

#### 43. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L935` → after: `L935`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R935) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/261.js#L935) · [Before (L935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/261.js#L935)

```diff
-         if (!bt) throw new Error(`Unknown component: ${jt}.`);
+         if (!cJ) throw new Error(`Unknown component: ${ZJ}.`);
```

#### 44. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L937-L938` → after: `L937-L938`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R937) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L937-L938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/261.js#L937-L938) · [Before (L937-L938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/261.js#L937-L938)

```diff
-       }, this.RP = function(jt, bt) {
-         if (!qt[bt]) throw new Error(`Unknown component: ${bt}.`);
+       }, this.vY = function(ZJ, cJ) {
+         if (!sJ[cJ]) throw new Error(`Unknown component: ${cJ}.`);
```

#### 45. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L942` → after: `L942`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R942) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/261.js#L942) · [Before (L942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/261.js#L942)

```diff
-         if (!bt) throw new Error(`Unknown component: ${jt}.`);
+         if (!cJ) throw new Error(`Unknown component: ${ZJ}.`);
```

#### 46. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L944` → after: `L944`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R944) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/261.js#L944) · [Before (L944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/261.js#L944)

```diff
-       }, this.xZ = function(tt) {
+       }, this.bY = function(JJ) {
```

#### 47. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L946` → after: `L946`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R946) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/261.js#L946) · [Before (L946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/261.js#L946)

```diff
-         if (!jt) throw new Error(`Unknown component: ${tt}.`);
+         if (!ZJ) throw new Error(`Unknown component: ${JJ}.`);
```

#### 48. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L948-L949` → after: `L948-L949`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R948) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L948-L949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/261.js#L948-L949) · [Before (L948-L949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/261.js#L948-L949)

```diff
-       }, this.Abt = function(tt) {
-         if (!qt[tt]) throw new Error(`Unknown component: ${tt}.`);
+       }, this.ccJ = function(JJ) {
+         if (!sJ[JJ]) throw new Error(`Unknown component: ${JJ}.`);
```

#### 49. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L952-L953` → after: `L952-L953`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R952) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L952-L953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/261.js#L952-L953) · [Before (L952-L953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/261.js#L952-L953)

```diff
-       }, this.Wdt = function(tt) {
-         if (!qt[tt]) throw new Error(`Unknown component: ${tt}.`);
+       }, this.xcJ = function(JJ) {
+         if (!sJ[JJ]) throw new Error(`Unknown component: ${JJ}.`);
```

#### 50. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L956` → after: `L956`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R956) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/261.js#L956) · [Before (L956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/261.js#L956)

```diff
-       }, this.BJ = function(bt) {
+       }, this.rh = function(cJ) {
```

#### 51. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L971` → after: `L971`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R971) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/261.js#L971) · [Before (L971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/261.js#L971)

```diff
-           Dt.vN(bt, Qt.list), Vt()
+           PJ.QE(cJ, xJ.list), hJ()
```

#### 52. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L977` → after: `L977`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R977) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/261.js#L977) · [Before (L977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/261.js#L977)

```diff
-         if (!Qt) throw new Error(`Unknown component: ${dt}.`);
+         if (!xJ) throw new Error(`Unknown component: ${eJ}.`);
```

#### 53. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L983` → after: `L983`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R983) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/261.js#L983) · [Before (L983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/261.js#L983)

```diff
-             Kt && (qt[dt] = null, jt.PU && jt.PU(tt, Kt), Dt.multiComps.push({
+             nJ && (sJ[eJ] = null, ZJ.wG && ZJ.wG(JJ, nJ), PJ.multiComps.push({
```

#### 54. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L991` → after: `L991`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R991) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/261.js#L991) · [Before (L991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/261.js#L991)

```diff
-     var dt = bt(39740)
+     var eJ = cJ(39745)
```

#### 55. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L993` → after: `L993`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R993) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/261.js#L993) · [Before (L993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/261.js#L993)

```diff
-   39740: tt => {
+   39745: JJ => {
```

#### 56. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L1030` → after: `L1030`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R1030) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L1030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/261.js#L1030) · [Before (L1030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/261.js#L1030)

```diff
-   39568: (tt, jt, bt) => {
+   39532: (JJ, ZJ, cJ) => {
```

#### 57. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L1121` → after: `L1121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R1121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L1121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/261.js#L1121) · [Before (L1121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/261.js#L1121)

```diff
-         return tt ? "Symbol(src)_1." + tt : ""
+         return JJ ? "Symbol(src)_1." + JJ : ""
```

#### 58. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L1127` → after: `L1127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R1127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L1127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/261.js#L1127) · [Before (L1127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/261.js#L1127)

```diff
-       Kj = Pt ? xt.fC : void 0,
+       sZ = KJ ? YJ.qh : void 0,
```

#### 59. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L1237` → after: `L1237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R1237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L1237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/261.js#L1237) · [Before (L1237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/261.js#L1237)

```diff
-           if (Et(tt)) return It ? tt : {};
+           if (DJ(JJ)) return RJ ? JJ : {};
```

#### 60. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L1247` → after: `L1247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R1247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L1247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/261.js#L1247) · [Before (L1247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/261.js#L1247)

```diff
-           if (!et[Ut]) return It ? tt : {};
+           if (!kJ[dJ]) return RJ ? JJ : {};
```

#### 61. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L1251` → after: `L1251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R1251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L1251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/261.js#L1251) · [Before (L1251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/261.js#L1251)

```diff
-               case Rt:
+               case jJ:
```

#### 62. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L1253-L1254` → after: `L1253-L1254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R1253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L1253-L1254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/261.js#L1253-L1254) · [Before (L1253-L1254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/261.js#L1253-L1254)

```diff
-               case Wt:
-               case Dt:
+               case WJ:
+               case PJ:
```

#### 63. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L1256` → after: `L1256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R1256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L1256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/261.js#L1256) · [Before (L1256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/261.js#L1256)

```diff
-               case zt:
+               case IJ:
```

#### 64. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L1261-L1269` → after: `L1261-L1269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R1261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L1261-L1269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/261.js#L1261-L1269) · [Before (L1261-L1269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/261.js#L1261-L1269)

```diff
-               case lt:
-               case Bt:
-               case Yt:
-               case Nt:
-               case vt:
-               case Ot:
-               case St:
-               case Mt:
-               case Ht:
+               case wJ:
+               case LJ:
+               case AJ:
+               case bJ:
+               case EJ:
+               case HJ:
+               case aJ:
+               case vJ:
+               case zJ:
```

#### 65. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L1274` → after: `L1274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R1274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L1274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/261.js#L1274) · [Before (L1274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/261.js#L1274)

```diff
-               case Jt:
+               case iJ:
```

#### 66. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L1279-L1280` → after: `L1279-L1280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R1279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L1279-L1280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/261.js#L1279-L1280) · [Before (L1279-L1280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/261.js#L1279-L1280)

```diff
-               case Vt:
-               case ot:
+               case hJ:
+               case gJ:
```

#### 67. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L1282` → after: `L1282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R1282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L1282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/261.js#L1282) · [Before (L1282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/261.js#L1282)

```diff
-               case Tt:
+               case CJ:
```

#### 68. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L1287` → after: `L1287`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R1287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L1287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/261.js#L1287) · [Before (L1287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/261.js#L1287)

```diff
-               case nt:
+               case tJ:
```

#### 69. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L1292` → after: `L1292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R1292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L1292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/261.js#L1292) · [Before (L1292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/261.js#L1292)

```diff
-               case rt:
+               case pJ:
```

#### 70. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L1305` → after: `L1305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R1305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L1305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/261.js#L1305) · [Before (L1305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/261.js#L1305)

```diff
-           return Lj(tt) ? dt : function(tt, jt) {
+           return mZ(JJ) ? eJ : function(JJ, ZJ) {
```

#### 71. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L1319` → after: `L1319`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R1319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L1319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/261.js#L1319) · [Before (L1319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/261.js#L1319)

```diff
-       return !(!Aj(tt) || (jt = tt, tj && tj in jt)) && (wj(tt) || Et(tt) ? qj : st).test(Fj(tt));
+       return !(!TZ(JJ) || (ZJ = JJ, oJ && oJ in ZJ)) && (UZ(JJ) || DJ(JJ) ? eZ : VJ).test(BZ(JJ));
```

#### 72. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L1342` → after: `L1342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R1342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L1342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/261.js#L1342) · [Before (L1342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/261.js#L1342)

```diff
-         return "string" == jt || "number" == jt || "symbol" == jt || "boolean" == jt ? "__proto__" !== tt : null === tt
+         return "string" == ZJ || "number" == ZJ || "symbol" == ZJ || "boolean" == ZJ ? "__proto__" !== JJ : null === JJ
```

#### 73. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L1350` → after: `L1350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R1350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L1350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/261.js#L1350) · [Before (L1350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/261.js#L1350)

```diff
-       return Gj(bt) ? bt : void 0
+       return MZ(cJ) ? cJ : void 0
```

#### 74. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L1367` → after: `L1367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R1367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L1367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/261.js#L1367) · [Before (L1367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/261.js#L1367)

```diff
-       return this.__data__[tt] = Rj && void 0 === jt ? dt : jt, this
+       return this.__data__[JJ] = jZ && void 0 === ZJ ? eJ : ZJ, this
```

#### 75. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L1423` → after: `L1423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R1423) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L1423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/261.js#L1423) · [Before (L1423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/261.js#L1423)

```diff
-       return !!(jt = null == jt ? qt : jt) && ("number" == typeof tt || mt.test(tt)) && tt > -1 && tt % 1 == 0 && tt < jt
+       return !!(ZJ = null == ZJ ? sJ : ZJ) && ("number" == typeof JJ || GJ.test(JJ)) && JJ > -1 && JJ % 1 == 0 && JJ < ZJ
```

#### 76. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L1450` → after: `L1450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R1450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L1450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/261.js#L1450) · [Before (L1450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/261.js#L1450)

```diff
-         case zj:
+         case IZ:
```

#### 77. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L1452` → after: `L1452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R1452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L1452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/261.js#L1452) · [Before (L1452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/261.js#L1452)

```diff
-         case lj:
+         case wZ:
```

#### 78. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L1454` → after: `L1454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R1454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L1454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/261.js#L1454) · [Before (L1454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/261.js#L1454)

```diff
-         case Bj:
+         case LZ:
```

#### 79. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L1456` → after: `L1456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R1456) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L1456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/261.js#L1456) · [Before (L1456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/261.js#L1456)

```diff
-         case Yj:
+         case AZ:
```

#### 80. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L1458` → after: `L1458`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R1458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L1458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/261.js#L1458) · [Before (L1458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/261.js#L1458)

```diff
-         case Nj:
+         case bZ:
```

#### 81. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L1496` → after: `L1496`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R1496) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L1496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/261.js#L1496) · [Before (L1496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/261.js#L1496)

```diff
-   39912: tt => {
+   39940: JJ => {
```

#### 82. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L1520-L1521` → after: `L1520-L1521`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R1520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L1520-L1521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/261.js#L1520-L1521) · [Before (L1520-L1521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/261.js#L1520-L1521)

```diff
-   39206: (tt, jt, bt) => {
-     var dt = bt(39212);
+   39230: (JJ, ZJ, cJ) => {
+     var eJ = cJ(39232);
```

#### 83. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L1553` → after: `L1553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R1553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L1553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/261.js#L1553) · [Before (L1553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/261.js#L1553)

```diff
-   39212: (tt, jt) => {
+   39232: (JJ, ZJ) => {
```

#### 84. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L1607` → after: `L1607`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R1607) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L1607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/261.js#L1607) · [Before (L1607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/261.js#L1607)

```diff
-   38660: (tt, jt, bt) => {
+   38699: (JJ, ZJ, cJ) => {
```

#### 85. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L1610` → after: `L1610`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R1610) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L1610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/261.js#L1610) · [Before (L1610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/261.js#L1610)

```diff
-       d: () => dt.d
+       b: () => eJ.f
```

#### 86. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L1612-L1613` → after: `L1612-L1613`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R1612) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L1612-L1613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/261.js#L1612-L1613) · [Before (L1612-L1613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/261.js#L1612-L1613)

```diff
-     var dt = bt(38663);
-     (0, dt.e)()
+     var eJ = cJ(38702);
+     (0, eJ.g)()
```

#### 87. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L1615` → after: `L1615`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R1615) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L1615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/261.js#L1615) · [Before (L1615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/261.js#L1615)

```diff
-   39236: (tt, jt, bt) => {
+   39259: (JJ, ZJ, cJ) => {
```

#### 88. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L1617` → after: `L1617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R1617) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L1617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/261.js#L1617) · [Before (L1617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/261.js#L1617)

```diff
-       d: () => qt
+       e: () => sJ
```

#### 89. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L1619` → after: `L1619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R1619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L1619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/261.js#L1619) · [Before (L1619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/261.js#L1619)

```diff
-     var dt = bt(39243);
+     var eJ = cJ(39268);
```

#### 90. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L1660` → after: `L1660`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R1660) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L1660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/261.js#L1660) · [Before (L1660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/261.js#L1660)

```diff
-   39243: (tt, jt, bt) => {
+   39268: (JJ, ZJ, cJ) => {
```

#### 91. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L1664` → after: `L1664`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R1664) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L1664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/261.js#L1664) · [Before (L1664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/261.js#L1664)

```diff
-     var dt = bt(38548);
+     var eJ = cJ(38579);
```

#### 92. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L1669` → after: `L1669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R1669) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L1669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/261.js#L1669) · [Before (L1669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/261.js#L1669)

```diff
-       RKt() {
+       gsJ() {
```

#### 93. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L1716` → after: `L1716`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R1716) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L1716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/261.js#L1716) · [Before (L1716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/261.js#L1716)

```diff
-         return It = 0 !== pt ? 1 / pt : 0, this.normal.x = Ct * It, this.normal.y = Jt * It, this.normal.z = Vt * It, this.d = -(this.normal.x * tt.x + this.normal.y * tt.y + this.normal.z * tt.z), this
+         return RJ = 0 !== SJ ? 1 / SJ : 0, this.normal.x = FJ * RJ, this.normal.y = iJ * RJ, this.normal.z = hJ * RJ, this.d = -(this.normal.x * JJ.x + this.normal.y * JJ.y + this.normal.z * JJ.z), this
```

#### 94. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L1736` → after: `L1736`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R1736) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L1736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/261.js#L1736) · [Before (L1736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/261.js#L1736)

```diff
-         return bt.normal.Tm(jt), bt.normal.normalize(), bt.d = -tt.dot(bt.normal), bt
+         return cJ.normal.yV(ZJ), cJ.normal.normalize(), cJ.d = -JJ.dot(cJ.normal), cJ
```

#### 95. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L1743` → after: `L1743`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R1743) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L1743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/261.js#L1743) · [Before (L1743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/261.js#L1743)

```diff
-     qt._TmpMatrix = dt.c.Identity()
+     sJ._TmpMatrix = eJ.e.Identity()
```

#### 96. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L1745` → after: `L1745`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R1745) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L1745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/261.js#L1745) · [Before (L1745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/261.js#L1745)

```diff
-   38543: (tt, jt, bt) => {
+   38576: (JJ, ZJ, cJ) => {
```

#### 97. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L1747-L1750` → after: `L1747-L1750`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R1747) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L1747-L1750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/261.js#L1747-L1750) · [Before (L1747-L1750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/261.js#L1747-L1750)

```diff
-       Matrix: () => dt.c,
-       Quaternion: () => dt.e,
-       RegisterMathVector: () => dt.g,
-       TmpVectors: () => dt.j,
+       Matrix: () => eJ.e,
+       Quaternion: () => eJ.f,
+       RegisterMathVector: () => eJ.j,
+       TmpVectors: () => eJ.k,
```

#### 98. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L1752-L1753` → after: `L1752-L1753`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R1752) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L1752-L1753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/261.js#L1752-L1753) · [Before (L1752-L1753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/261.js#L1752-L1753)

```diff
-       sI: () => dt.o,
-       Vector4: () => dt.s
+       Jt: () => eJ.o,
+       Vector4: () => eJ.r
```

#### 99. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L1755-L1756` → after: `L1755-L1756`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R1755) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L1755-L1756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/261.js#L1755-L1756) · [Before (L1755-L1756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/261.js#L1755-L1756)

```diff
-     var dt = bt(38548);
-     (0, dt.g)()
+     var eJ = cJ(38579);
+     (0, eJ.j)()
```

#### 100. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L1758` → after: `L1758`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R1758) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L1758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/261.js#L1758) · [Before (L1758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/261.js#L1758)

```diff
-   39612: (tt, jt, bt) => {
+   39584: (JJ, ZJ, cJ) => {
```

#### 101. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L1760` → after: `L1760`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R1760) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L1760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/261.js#L1760) · [Before (L1760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/261.js#L1760)

```diff
-       e: () => dt
+       b: () => eJ
```

#### 102. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L1777` → after: `L1777`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R1777) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L1777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/261.js#L1777) · [Before (L1777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/261.js#L1777)

```diff
-   39409: (tt, jt, bt) => {
+   39407: (JJ, ZJ, cJ) => {
```

#### 103. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L1781` → after: `L1781`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R1781) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L1781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/261.js#L1781) · [Before (L1781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/261.js#L1781)

```diff
-         return ("x" === tt ? jt : 3 & jt | 8).toString(16)
+         return ("x" === JJ ? ZJ : 3 & ZJ | 8).toString(16)
```

#### 104. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L1785` → after: `L1785`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R1785) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L1785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/261.js#L1785) · [Before (L1785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/261.js#L1785)

```diff
-       d: () => dt
+       c: () => eJ
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/262.js` (2ftl9.b431fc5e → 75ii39.2d2d305d)

- **File**: `bundles/bloxd.io/chunks/js/262.js` (85 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e)

#### 1. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/262.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/262.js#L4)

```diff
-   42054: (tt, jt, bt) => {
+   42195: (JJ, ZJ, cJ) => {
```

#### 2. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L6-L7` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/262.js#L6-L7) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/262.js#L6-L7)

```diff
-       e: () => Wt,
-       i: () => Dt
+       d: () => WJ,
+       g: () => PJ
```

#### 3. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L9-L11` → after: `L9-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L9-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/262.js#L9-L11) · [Before (L9-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/262.js#L9-L11)

```diff
-     var dt = bt(40187),
-       qt = bt(41818),
-       Kt = bt(42030),
+     var eJ = cJ(40256),
+       sJ = cJ(41968),
+       nJ = cJ(42159),
```

#### 4. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L19` → after: `L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/262.js#L19) · [Before (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/262.js#L19)

```diff
-         this.attached[jt] ? dt.d.Warn("camera input of type " + jt + " already exists on camera") : (this.attached[jt] = tt, tt.camera = this.camera, tt.checkInputs && (this.checkInputs = this._addCheckInputs(tt.checkInputs.bind(tt))), this.attachedToElement && tt.attachControl(t … [truncated]
+         this.attached[ZJ] ? eJ.b.Warn("camera input of type " + ZJ + " already exists on camera") : (this.attached[ZJ] = JJ, JJ.camera = this.camera, JJ.checkInputs && (this.checkInputs = this._addCheckInputs(JJ.checkInputs.bind(JJ))), this.attachedToElement && JJ.attachControl(t … [truncated]
```

#### 5. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L45` → after: `L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/262.js#L45) · [Before (L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/262.js#L45)

```diff
-           tt = !Kt.d.ForceAttachControlToAlwaysPreventDefault && tt, this.attachedToElement = !0, this.noPreventDefault = tt;
+           JJ = !nJ.b.ForceAttachControlToAlwaysPreventDefault && JJ, this.attachedToElement = !0, this.noPreventDefault = JJ;
```

#### 6. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L96` → after: `L96`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR96) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/262.js#L96) · [Before (L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/262.js#L96)

```diff
-   42063: (tt, jt, bt) => {
+   42198: (JJ, ZJ, cJ) => {
```

#### 7. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L98` → after: `L98`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR98) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/262.js#L98) · [Before (L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/262.js#L98)

```diff
-       c: () => dt.d
+       b: () => eJ.d
```

#### 8. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L100-L101` → after: `L100-L101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L100-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/262.js#L100-L101) · [Before (L100-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/262.js#L100-L101)

```diff
-     var dt = bt(42070);
-     (0, dt.e)()
+     var eJ = cJ(42205);
+     (0, eJ.g)()
```

#### 9. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L103` → after: `L103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/262.js#L103) · [Before (L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/262.js#L103)

```diff
-   42070: (tt, jt, bt) => {
+   42205: (JJ, ZJ, cJ) => {
```

#### 10. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L106` → after: `L106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/262.js#L106) · [Before (L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/262.js#L106)

```diff
-       e: () => pt
+       g: () => SJ
```

#### 11. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L108-L114` → after: `L108-L114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L108-L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/262.js#L108-L114) · [Before (L108-L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/262.js#L108-L114)

```diff
-     var dt = bt(41802),
-       qt = bt(41805),
-       Kt = bt(38548),
-       Wt = bt(38663),
-       Dt = bt(42073),
-       Qt = bt(42037),
-       Ct = bt(38591);
+     var eJ = cJ(41949),
+       sJ = cJ(41952),
+       nJ = cJ(38579),
+       WJ = cJ(38702),
+       PJ = cJ(42213),
+       xJ = cJ(42162),
+       FJ = cJ(38627);
```

#### 12. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L124` → after: `L124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/262.js#L124) · [Before (L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/262.js#L124)

```diff
-             super(tt, bt, qt), this.groundColor = (0, dt.l)(this, Ct, new Wt.b(0, 0, 0)), this.direction = ((0, dt.l)(this, Jt), (0, dt.l)(this, Vt, void 0)), (0, dt.l)(this, pt), this.direction = jt || Kt.o.Up()
+             super(JJ, cJ, sJ), this.groundColor = (0, eJ.i)(this, FJ, new WJ.b(0, 0, 0)), this.direction = ((0, eJ.i)(this, iJ), (0, eJ.i)(this, hJ, void 0)), (0, eJ.i)(this, SJ), this.direction = ZJ || nJ.o.Up()
```

#### 13. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L147` → after: `L147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/262.js#L147) · [Before (L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/262.js#L147)

```diff
-             return this._worldMatrix || (this._worldMatrix = Kt.c.Identity()), this._worldMatrix
+             return this._worldMatrix || (this._worldMatrix = nJ.e.Identity()), this._worldMatrix
```

#### 14. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L157` → after: `L157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/262.js#L157) · [Before (L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/262.js#L157)

```diff
-           jt = [(0, qt.n)()], bt = [(0, qt.I)()], (0, dt.i)(null, null, jt, {
+           ZJ = [(0, sJ.l)()], cJ = [(0, sJ.F)()], (0, eJ.h)(null, null, ZJ, {
```

#### 15. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L170` → after: `L170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/262.js#L170) · [Before (L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/262.js#L170)

```diff
-           }, Ct, Jt), (0, dt.i)(null, null, bt, {
+           }, FJ, iJ), (0, eJ.h)(null, null, cJ, {
```

#### 16. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L194` → after: `L194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/262.js#L194) · [Before (L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/262.js#L194)

```diff
-       Vt || (Vt = !0, Qt.b.AddNodeConstructor("Light_Type_3", ((tt, jt) => () => new Jt(tt, Kt.o.Zero(), jt))), (0, Ct.g)("BABYLON.HemisphericLight", Jt))
+       hJ || (hJ = !0, xJ.c.AddNodeConstructor("Light_Type_3", ((JJ, ZJ) => () => new iJ(JJ, nJ.o.Zero(), ZJ))), (0, FJ.f)("BABYLON.HemisphericLight", iJ))
```

#### 17. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L197` → after: `L197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/262.js#L197) · [Before (L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/262.js#L197)

```diff
-   38660: (tt, jt, bt) => {
+   38699: (JJ, ZJ, cJ) => {
```

#### 18. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L200` → after: `L200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/262.js#L200) · [Before (L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/262.js#L200)

```diff
-       d: () => dt.d
+       b: () => eJ.f
```

#### 19. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L202-L203` → after: `L202-L203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L202-L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/262.js#L202-L203) · [Before (L202-L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/262.js#L202-L203)

```diff
-     var dt = bt(38663);
-     (0, dt.e)()
+     var eJ = cJ(38702);
+     (0, eJ.g)()
```

#### 20. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L205` → after: `L205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/262.js#L205) · [Before (L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/262.js#L205)

```diff
-   39236: (tt, jt, bt) => {
+   39259: (JJ, ZJ, cJ) => {
```

#### 21. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L207` → after: `L207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/262.js#L207) · [Before (L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/262.js#L207)

```diff
-       d: () => qt
+       e: () => sJ
```

#### 22. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L209` → after: `L209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/262.js#L209) · [Before (L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/262.js#L209)

```diff
-     var dt = bt(39243);
+     var eJ = cJ(39268);
```

#### 23. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L250` → after: `L250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/262.js#L250) · [Before (L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/262.js#L250)

```diff
-   39243: (tt, jt, bt) => {
+   39268: (JJ, ZJ, cJ) => {
```

#### 24. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L254` → after: `L254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/262.js#L254) · [Before (L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/262.js#L254)

```diff
-     var dt = bt(38548);
+     var eJ = cJ(38579);
```

#### 25. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L259` → after: `L259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/262.js#L259) · [Before (L259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/262.js#L259)

```diff
-       RKt() {
+       gsJ() {
```

#### 26. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L306` → after: `L306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/262.js#L306) · [Before (L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/262.js#L306)

```diff
-         return It = 0 !== pt ? 1 / pt : 0, this.normal.x = Ct * It, this.normal.y = Jt * It, this.normal.z = Vt * It, this.d = -(this.normal.x * tt.x + this.normal.y * tt.y + this.normal.z * tt.z), this
+         return RJ = 0 !== SJ ? 1 / SJ : 0, this.normal.x = FJ * RJ, this.normal.y = iJ * RJ, this.normal.z = hJ * RJ, this.d = -(this.normal.x * JJ.x + this.normal.y * JJ.y + this.normal.z * JJ.z), this
```

#### 27. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L326` → after: `L326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/262.js#L326) · [Before (L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/262.js#L326)

```diff
-         return bt.normal.Tm(jt), bt.normal.normalize(), bt.d = -tt.dot(bt.normal), bt
+         return cJ.normal.yV(ZJ), cJ.normal.normalize(), cJ.d = -JJ.dot(cJ.normal), cJ
```

#### 28. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L333` → after: `L333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/262.js#L333) · [Before (L333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/262.js#L333)

```diff
-     qt._TmpMatrix = dt.c.Identity()
+     sJ._TmpMatrix = eJ.e.Identity()
```

#### 29. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L335` → after: `L335`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR335) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/262.js#L335) · [Before (L335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/262.js#L335)

```diff
-   38543: (tt, jt, bt) => {
+   38576: (JJ, ZJ, cJ) => {
```

#### 30. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L337-L340` → after: `L337-L340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR337) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L337-L340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/262.js#L337-L340) · [Before (L337-L340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/262.js#L337-L340)

```diff
-       Matrix: () => dt.c,
-       Quaternion: () => dt.e,
-       RegisterMathVector: () => dt.g,
-       TmpVectors: () => dt.j,
+       Matrix: () => eJ.e,
+       Quaternion: () => eJ.f,
+       RegisterMathVector: () => eJ.j,
+       TmpVectors: () => eJ.k,
```

#### 31. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L342-L343` → after: `L342-L343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L342-L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/262.js#L342-L343) · [Before (L342-L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/262.js#L342-L343)

```diff
-       sI: () => dt.o,
-       Vector4: () => dt.s
+       Jt: () => eJ.o,
+       Vector4: () => eJ.r
```

#### 32. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L345-L346` → after: `L345-L346`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L345-L346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/262.js#L345-L346) · [Before (L345-L346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/262.js#L345-L346)

```diff
-     var dt = bt(38548);
-     (0, dt.g)()
+     var eJ = cJ(38579);
+     (0, eJ.j)()
```

#### 33. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L348` → after: `L348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/262.js#L348) · [Before (L348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/262.js#L348)

```diff
-   39612: (tt, jt, bt) => {
+   39584: (JJ, ZJ, cJ) => {
```

#### 34. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L350` → after: `L350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/262.js#L350) · [Before (L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/262.js#L350)

```diff
-       e: () => dt
+       b: () => eJ
```
